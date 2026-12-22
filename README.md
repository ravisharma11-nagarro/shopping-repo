# Node.js TypeScript Microservices & API Gateway

A production-ready microservices architecture built with **Node.js**, **TypeScript**, **Express**, **Consul** service discovery, **Cookie-based JWT authentication**, and a **Next.js (Tailwind CSS)** interactive API documentation portal.

---

## Architecture Overview

```text
                    ┌───────────────────────────────────┐
                    │   Next.js Docs & API Playground   │
                    │       http://localhost:3000       │
                    └─────────────────┬─────────────────┘
                                      │ HTTP + Cookies (credentials: 'include')
                                      ▼
                    ┌───────────────────────────────────┐
                    │       Express API Gateway         │
                    │       http://localhost:8000       │
                    │  • Rate Limiting & Helmet CORS    │
                    │  • Cookie JWT Auth Guard          │
                    │  • Response Aggregation           │
                    └───────┬─────────┬─────────┬───────┘
                            │         │         │
          ┌─────────────────┘         │         └─────────────────┐
          ▼ (Public)                  ▼ (Public)                  ▼ (JWT Cookie)
┌──────────────────┐        ┌──────────────────┐        ┌──────────────────┐
│   Auth Service   │        │ Products Service │        │   Cart Service   │
│  localhost:3001  │        │  localhost:3002  │        │  localhost:3003  │
└────────┬─────────┘        └────────┬─────────┘        └────────┬─────────┘
         │                           │                           │
         └───────────────────────────┼───────────────────────────┘
                                     ▼ Service Registration & Health Checks
                    ┌───────────────────────────────────┐
                    │      HashiCorp Consul Agent       │
                    │       http://localhost:8500       │
                    └───────────────────────────────────┘
```

---

## Services & Ports

| Service | Port | Gateway Prefix | Auth Required? | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Next.js API Docs** | `3000` | — | No | Interactive API playground & live health dashboard |
| **API Gateway** | `8000` | `/` | Mixed | Central reverse proxy, rate limiter, & aggregator |
| **Auth Service** | `3001` | `/api/v1/auth` | **No** (Public) | User signup, signin (sets HTTP cookie), & session check |
| **Products Service** | `3002` | `/api/v1/products` | **No** (Public) | Product catalog listing, details, & creation |
| **Cart Service** | `3003` | `/api/v1/cart` | **Yes (Cookie JWT)** | User shopping cart operations (`x-user-id` injected) |
| **Consul Agent** | `8500` | — | No | Dynamic service registry & `/health` polling |

---

## Prerequisites

* **Node.js** `v18+` (for native `fetch` and `AbortSignal.timeout`)
* **Docker Desktop** (for running Consul locally on Windows/macOS/Linux)
* **npm**

---

## Environment Variables

Create a `.env` file in the root of `ts-api-gateway`:

```env
PORT=8000
JWT_SECRET=super-secret-jwt-key
CONSUL_URL=http://localhost:8500
FRONTEND_URL=http://localhost:3000
```

For each microservice (`auth`, `products`, `cart`), optional environment overrides:

```env
CONSUL_URL=http://localhost:8500
SERVICE_HOST=127.0.0.1
CONSUL_HEALTH_HOST=host.docker.internal
```

---

## Getting Started

### 1. Start Consul (Service Discovery)
Run Consul in Docker so it can reach your local Windows services via `host.docker.internal`:

```bash
docker run -d --name consul -p 8500:8500 --add-host=host.docker.internal:host-gateway hashicorp/consul:latest agent -dev -ui -client=0.0.0.0
```
* **Consul Web UI:** `http://localhost:8500`

### 2. Start the API Gateway (`:8000`)
```bash
cd ts-api-gateway
npm install
npm run dev
```

### 3. Start the Microservices (`:3001`, `:3002`, `:3003`)
Open separate terminals for each service:

```bash
# Auth Service (:3001)
cd auth-service && npm install && npm run dev

# Products Service (:3002)
cd products-service && npm install && npm run dev

# Cart Service (:3003)
cd cart-service && npm install && npm run dev
```

### 4. Start the Next.js API Docs & Playground (`:3000`)
```bash
cd api-docs
npm install
npm run dev
```
Open **`http://localhost:3000`** in your browser.

---

## Health Check Endpoints

| Target | URL | Notes |
| :--- | :--- | :--- |
| **Gateway Liveness** | `http://localhost:8000/health` | Verifies API Gateway is running |
| **All Services Combined** | `http://localhost:8000/health/services` | Aggregated health status of all 3 services |
| **Auth Health (via Gateway)** | `http://localhost:8000/api/v1/auth/health` | Public |
| **Products Health (via Gateway)** | `http://localhost:8000/api/v1/products/health` | Public |
| **Cart Health (via Gateway)** | `http://localhost:8000/api/v1/cart/health` | Requires valid JWT cookie |
| **Consul Healthy Instances** | `http://localhost:8500/v1/health/service/<name>?passing=true` | Replace `<name>` with `auth`, `products`, or `cart` |

---

## API Routes Reference

### Auth (`:3001` via `:8000/api/v1/auth`)
* `POST /api/v1/auth/signup` — Register a new user and set JWT cookie
* `POST /api/v1/auth/signin` — Authenticate user and set JWT cookie
* `GET /api/v1/auth/currentuser` — Retrieve current user payload

### Products (`:3002` via `:8000/api/v1/products`)
* `GET /api/v1/products` — List all products
* `GET /api/v1/products/:id` — Get single product details
* `POST /api/v1/products` — Create a new product

### Cart (`:3003` via `:8000/api/v1/cart` — **Requires JWT Cookie**)
* `GET /api/v1/carts/items` — Get current user's cart
* `POST /api/v1/carts/items` — Add item to cart
* `PUT /api/v1/carts/items/:id` — Update cart item quantity
* `DELETE /api/v1/carts/items/:id` — Remove single item from cart
* `DELETE /api/v1/carts/items` — Clear entire cart

### Aggregator (`:8000/api/v1/aggregate`)
* `GET /api/v1/aggregate` — Returns `{ products, cart }` in a single request (`cart` is `null` for unauthenticated guests).

---

## Troubleshooting

* **Consul shows `Critical` for a service:** Ensure the service binds to `0.0.0.0` (`app.listen(port, '0.0.0.0')`) and exposes `GET /api/v1/<service>/health`. Test container connectivity with:
  ```bash
  docker exec consul wget -qO- http://docker.internal
  ```
* **Cookies not sent from Next.js (`:3000`) to Gateway (`:8000`):**
  1. Ensure `cors({ origin: 'http://localhost:3000', credentials: true })` is set on the Gateway.
  2. Ensure `fetch` requests use `credentials: 'include'`.
  3. On local HTTP (`localhost`), set cookies with `secure: false` and `sameSite: 'lax'`.
