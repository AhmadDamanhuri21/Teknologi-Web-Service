# ==========================================
# STAGE 1: BUILDER
# ==========================================
FROM node:24-bookworm-slim AS builder

WORKDIR /app

# Instalasi OpenSSL untuk Prisma
RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

# Salin package dan lock file
COPY package*.json ./

# Instal seluruh dependency
RUN npm ci

# Salin seluruh source code
COPY . .

# Generate Prisma Client
RUN DATABASE_URL="mysql://root:temporary_password@localhost:3306/wisataku" \
    npx prisma generate --config prisma7.config.ts

# Build aplikasi NestJS
RUN npm run build


# ==========================================
# STAGE 2: PRODUCTION
# ==========================================
FROM node:24-bookworm-slim AS production

WORKDIR /app

ENV NODE_ENV=production

# Instalasi OpenSSL untuk Prisma
RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

# Salin package dan lock file
COPY package*.json ./

# Instal dependency produksi saja
RUN npm ci --omit=dev

# Salin hasil build dari builder
COPY --from=builder /app/dist ./dist

# Salin Prisma schema dan migration
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma7.config.ts ./prisma7.config.ts

# Salin Prisma Client hasil generate
COPY --from=builder /app/src/generated/prisma ./src/generated/prisma

# Port Gateway dan microservices
EXPOSE 3000 5001 5002

# Jalankan API Gateway secara default
CMD ["node", "dist/main.js"]
