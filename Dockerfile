FROM node:22-slim AS base
# bun берём из официального образа, а Next.js будет работать на Node
COPY --from=oven/bun:1 /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app

# 1. Установка зависимостей (кешируется, пока не менялись package.json и bun.lock)
FROM base AS deps
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# 2. Сборка
FROM base AS builder
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build

# 3. Запуск
FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=builder /app ./
EXPOSE 3000
CMD ["bun", "run", "start"]