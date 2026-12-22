export interface ServiceStartup {
  name: string;
  port: number;
  command: string;
  healthUrl: string;
  notes: string;
}

export interface ApiEndpoint {
  id: string;
  service: 'auth' | 'products' | 'cart' | 'aggregate';
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  protected: boolean;
  description: string;
  defaultBody?: string;
}

export const GATEWAY_BASE_URL =
  process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://localhost:8000';

export const startupServices: ServiceStartup[] = [
  {
    name: 'Consul Discovery Agent',
    port: 8500,
    command:
      'docker run -d --name consul -p 8500:8500 --add-host=host.docker.internal:host-gateway hashicorp/consul:latest agent -dev -ui -client=0.0.0.0',
    healthUrl: 'http://localhost:8500/v1/status/leader',
    notes: 'Service registry & health check UI',
  },
  {
    name: 'API Gateway',
    port: 8000,
    command: 'cd ts-api-gateway && npm run dev',
    healthUrl: 'http://localhost:8000/health',
    notes: 'Central proxy, JWT guard, rate limiter, & aggregator',
  },
  {
    name: 'Auth Service',
    port: 3001,
    command: 'cd auth-service && npm run dev',
    healthUrl: 'http://localhost:8000/api/v1/auth/health',
    notes: 'Public routes: signup, signin, current user',
  },
  {
    name: 'Products Service',
    port: 3002,
    command: 'cd products-service && npm run dev',
    healthUrl: 'http://localhost:8000/api/v1/products/health',
    notes: 'Public catalog & product CRUD',
  },
  {
    name: 'Cart Service',
    port: 3003,
    command: 'cd cart-service && npm run dev',
    healthUrl: 'http://localhost:8000/api/v1/cart/health',
    notes: 'Protected by Gateway JWT (injects x-user-id)',
  },
];

export const apiEndpoints: ApiEndpoint[] = [
  // --- AUTH SERVICE (:3001) ---
  {
    id: 'auth-signup',
    service: 'auth',
    method: 'POST',
    path: '/api/v1/auth/signup',
    protected: false,
    description: 'Register a new user account and auto-capture the returned JWT.',
    defaultBody: JSON.stringify(
      { name: 'Test User', email: 'user@example.com', password: 'password123' },
      null,
      2
    ),
  },
  {
    id: 'auth-signin',
    service: 'auth',
    method: 'POST',
    path: '/api/v1/auth/signin',
    protected: false,
    description: 'Sign in and auto-capture the returned JWT token for Cart requests.',
    defaultBody: JSON.stringify(
      { email: 'user@example.com', password: 'password123' },
      null,
      2
    ),
  },
  {
    id: 'auth-currentuser',
    service: 'auth',
    method: 'GET',
    path: '/api/v1/auth/currentuser',
    protected: false,
    description: 'Check the currently signed-in user session/token payload.',
  },

  // --- PRODUCTS SERVICE (:3002) ---
  {
    id: 'products-list',
    service: 'products',
    method: 'GET',
    path: '/api/v1/products',
    protected: false,
    description: 'Fetch all available products (supports query params like ?page=1&limit=10).',
  },
  {
    id: 'products-get-one',
    service: 'products',
    method: 'GET',
    path: '/api/v1/products/1',
    protected: false,
    description: 'Fetch a single product by ID (edit :id in the URL input above).',
  },
  {
    id: 'products-create',
    service: 'products',
    method: 'POST',
    path: '/api/v1/products',
    protected: false,
    description: 'Create a new product in the catalog.',
    defaultBody: JSON.stringify(
      { title: 'Wireless Keyboard', price: 2499, stock: 25 },
      null,
      2
    ),
  },

  // --- CART SERVICE (:3003 - JWT REQUIRED) ---
  {
    id: 'cart-get',
    service: 'cart',
    method: 'GET',
    path: '/api/v1/cart',
    protected: true,
    description: 'Fetch the authenticated user cart (Gateway injects x-user-id).',
  },
  {
    id: 'cart-add',
    service: 'cart',
    method: 'POST',
    path: '/api/v1/cart',
    protected: true,
    description: 'Add an item to the authenticated user cart.',
    defaultBody: JSON.stringify({ productId: '1', quantity: 2 }, null, 2),
  },
  {
    id: 'cart-update-item',
    service: 'cart',
    method: 'PUT',
    path: '/api/v1/cart/1',
    protected: true,
    description: 'Update item quantity in cart by item/product ID.',
    defaultBody: JSON.stringify({ quantity: 5 }, null, 2),
  },
  {
    id: 'cart-delete-item',
    service: 'cart',
    method: 'DELETE',
    path: '/api/v1/cart/1',
    protected: true,
    description: 'Remove a specific item from the cart by ID.',
  },
  {
    id: 'cart-clear',
    service: 'cart',
    method: 'DELETE',
    path: '/api/v1/cart',
    protected: true,
    description: 'Clear all items from the authenticated user cart.',
  },

  // --- AGGREGATE (:8000) ---
  {
    id: 'aggregate-view',
    service: 'aggregate',
    method: 'GET',
    path: '/api/v1/aggregate',
    protected: false,
    description:
      'Aggregates products + cart in one call (cart is null if unauthenticated).',
  },
];
