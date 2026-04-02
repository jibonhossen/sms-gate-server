# ──────────────────────────────────────────────
# Stage 1 — install ALL deps + native modules
# ──────────────────────────────────────────────
FROM node:22-bookworm-slim AS deps
RUN apt-get update && apt-get install -y python3 make g++ && rm -rf /var/lib/apt/lists/*
RUN npm install -g bun
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# ──────────────────────────────────────────────
# Stage 2 — build the AdonisJS application
# ──────────────────────────────────────────────
FROM deps AS build
COPY . .
RUN bun run build

# ──────────────────────────────────────────────
# Stage 3 — production dependencies only
# ──────────────────────────────────────────────
FROM deps AS production-deps
COPY --from=build /app/build /app/build
COPY bun.lock /app/build/bun.lock
WORKDIR /app/build
RUN bun install --production --frozen-lockfile

# ──────────────────────────────────────────────
# Stage 4 — final slim production image
# ──────────────────────────────────────────────
FROM node:22-bookworm-slim AS production

WORKDIR /app

# Copy the built app with production node_modules
COPY --from=production-deps /app/build /app

# Create the tmp directory for SQLite
RUN mkdir -p /app/tmp

# Copy the entrypoint script
COPY docker-entrypoint.sh /app/docker-entrypoint.sh
RUN chmod +x /app/docker-entrypoint.sh

EXPOSE 3333

ENTRYPOINT ["/app/docker-entrypoint.sh"]
