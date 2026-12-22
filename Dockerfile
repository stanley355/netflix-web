FROM oven/bun:1-alpine AS builder

ARG NEXT_PUBLIC_HOST_URL=$NEXT_PUBLIC_HOST_URL
ARG NEXT_PUBLIC_TMDB_API_URL=$NEXT_PUBLIC_TMDB_API_URL
ARG NEXT_PUBLIC_TMDB_IMAGE_URL=$NEXT_PUBLIC_TMDB_IMAGE_URL
ARG NEXT_PUBLIC_VIDY_URL=$NEXT_PUBLIC_VIDY_URL
ARG TMDB_API_READ_ACCESS_TOKEN=$TMDB_API_READ_ACCESS_TOKEN
ARG NEXT_PUBLIC_GA_ID=$NEXT_PUBLIC_GA_ID
ARG NEXT_PUBLIC_SENTRY_DSN=$NEXT_PUBLIC_SENTRY_DSN
ARG SENTRY_AUTH_TOKEN=$SENTRY_AUTH_TOKEN

# Set the working directory inside the container
WORKDIR /app

COPY bun.lock .
COPY package.json .
RUN bun install
COPY . .
RUN bun run build

FROM node:26-alpine AS runner

WORKDIR /app

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone .
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

ENTRYPOINT [ "node" , "server.js" ]
