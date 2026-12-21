ARG NODE_VERSION=24-alpine

FROM node:${NODE_VERSION} AS base
WORKDIR /app

# 1. Prune the monorepo for the "auth" workspace
FROM base AS prepare
RUN npm install -g turbo
COPY . .
RUN turbo prune product --docker

# 2. Install dependencies and build
FROM base AS builder
# out/json/ contains the pruned package.json files and package-lock.json
COPY --from=prepare /app/out/json/ .
RUN npm ci

# Copy full pruned source and build only product + its dependencies
COPY --from=prepare /app/out/full/ .
RUN npx turbo build --filter=product

# 3. Production runner
FROM base AS runner
ENV NODE_ENV=production

# Don't run production as root
RUN addgroup --system --gid 1001 productuser && \
    adduser --system --uid 1001 productuser

# Copy built files with proper ownership
COPY --from=builder --chown=productuser:productuser /app .

USER productuser
CMD ["node", "apps/api/product/dist/index.js"]
