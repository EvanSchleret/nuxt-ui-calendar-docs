FROM oven/bun:1.4.3-alpine AS build
WORKDIR /app
COPY . .
RUN bun install --frozen-lockfile
RUN bun run build

FROM oven/bun:1.4.3-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    NITRO_HOST=0.0.0.0 \
    NITRO_PORT=3000
COPY --from=build --chown=bun:bun /app/.output ./.output
RUN mkdir -p .data/content && chown -R bun:bun .data
USER bun
EXPOSE 3000
CMD ["bun", "run", ".output/server/index.mjs"]
