ARG NODE_VERSION=24-alpine

FROM node:${NODE_VERSION} AS base
WORKDIR /app

# 1. Prune the monorepo for the "auth" workspace
FROM base AS prepare
RUN npm install -g turbo
COPY . .
RUN turbo prune auth --docker

# 2. Install dependencies and build
FROM base AS builder
# out/json/ contains the pruned package.json files and package-lock.json
COPY --from=prepare /app/out/json/ .
RUN npm ci

# Copy full pruned source and build only auth + its dependencies
COPY --from=prepare /app/out/full/ .
RUN npx turbo build --filter=auth

# 3. Production runner
FROM base AS runner
ENV NODE_ENV=production

# Don't run production as root
RUN addgroup --system --gid 1001 authuser && \
    adduser --system --uid 1001 authuser

# Copy built files with proper ownership
COPY --from=builder --chown=authuser:authuser /app .

USER authuser
CMD ["node", "apps/api/auth/dist/index.js"]
