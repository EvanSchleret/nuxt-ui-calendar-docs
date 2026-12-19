# Nuxt UI Calendar documentation

This site documents [Nuxt UI Calendar](https://github.com/EvanSchleret/nuxt-ui-calendar) v2.2.0 at https://nuxt-ui-calendar.evanschleret.ch. Use Bun 1.4.3 as in CI.

```sh
bun install --frozen-lockfile
bun run dev
```

In another terminal, adjust the port to match the development server.

```sh
bun run lint
bun run typecheck
bun run check:docs http://localhost:3000
git diff --check
```

Edit guides in content/docs and shortcuts in docs.config.ts. Keep the installation example aligned with the published npm version. Follow AGENTS.md and verify the example in a fresh Nuxt consumer. The package source lives in ../nuxt-ui-calendar.

SITE_URL overrides the canonical URL. GITHUB_TOKEN is optional and server-only. The site exposes /llms.txt, /raw/docs/getting-started.md and /mcp.

## Ecosystem

Set `ecosystem` to false to hide the menu, footer links and catalogue. The `portfolio` setting points to the portfolio’s `/api/oss-packages` metadata feed. Its sibling `/api/oss-catalog` provides categories, descriptions, documentation links and artwork paths. Update entries in the portfolio’s `server/utils/oss-ecosystem.ts` and SVGs in `public/img/packages`. Deploy the portfolio first. The docs cache the catalogue for 15 minutes.

## Docker

The [Dockerfile.d Nuxt template](https://github.com/EvanSchleret/Dockerfile.d/tree/main/nuxt) is adapted for Nuxt Content. Use this repository root as the Docker build context. Nuxt Content uses Bun’s built-in SQLite connector during preparation, development and production. The container runs as the unprivileged `bun` user.

```sh
docker build -t nuxt-ui-calendar-docs .
docker run --rm -p 127.0.0.1:3000:3000 nuxt-ui-calendar-docs
```

Route traffic to port 3000 and check `/docs/getting-started` for a successful response. Keep `/app/.data/content` writable for the SQLite database. The image uses the canonical URL in `docs.config.ts`. If needed, supply `NUXT_GITHUB_TOKEN` as a runtime secret. Docker excludes local environment files.
