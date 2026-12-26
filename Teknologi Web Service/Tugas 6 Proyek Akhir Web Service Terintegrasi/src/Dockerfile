# ==========================================
# STAGE 1: BUILDER
# ==========================================
FROM node:24-bookworm-slim AS builder

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm ci

COPY . .

# Generate Prisma Client
RUN DATABASE_URL="mysql://root:build_only@localhost:3306/wisataku" \
    npx prisma generate --config prisma7.config.ts

# Build NestJS
RUN npm run build


# ==========================================
# STAGE 2: RUNTIME
# ==========================================
FROM node:24-bookworm-slim AS runtime

WORKDIR /app

ENV NODE_ENV=production

RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

# Install production dependencies only.
# Prisma CLI remains available because it is in dependencies.
COPY package*.json ./
RUN npm ci --omit=dev

# Copy compiled application
COPY --from=builder /app/dist ./dist

# Copy Prisma runtime assets
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma7.config.ts ./prisma7.config.ts

EXPOSE 3000 5001 5002

CMD ["node", "dist/main.js"]
