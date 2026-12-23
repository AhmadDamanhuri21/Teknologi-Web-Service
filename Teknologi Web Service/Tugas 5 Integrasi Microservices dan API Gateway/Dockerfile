
FROM node:24-bookworm-slim

WORKDIR /app

RUN apt-get update \
    && apt-get install -y openssl \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm ci

COPY . .

RUN DATABASE_URL="mysql://root:temporary_password@localhost:3306/wisataku" \
    npx prisma generate --config prisma7.config.ts

RUN npm run build

EXPOSE 3000 5001 5002

CMD ["node", "dist/main.js"]
