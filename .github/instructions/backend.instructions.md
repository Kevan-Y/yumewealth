---
applyTo: 'services/core/**'
---

# Backend Rules (`services/core/`)

## Before Committing

- Run `pnpm lint` from `services/core/` for a focused quality check.
- Run root `pnpm lint` for the complete repository quality gate.
- Run `pnpm tsc` and `pnpm build` from `services/core/`.
- Backend lint policy comes from `@yumewealth/oxc-config/oxlint/node`.
- Backend formatting comes from `@yumewealth/oxc-config/oxfmt/base`.

## Structure

- `src/app.ts` owns the Hono application and routes.
- `src/index.ts` owns Node.js process startup through `@hono/node-server`.
- Keep route definitions independent from process startup so the app can be
  tested without opening a network port.
- The server uses `PORT` when provided and defaults to port `3001`.

## Scripts

- `pnpm start` runs the server once.
- `pnpm dev` watches source files and restarts the server.
- `pnpm debug` watches source files with the Node inspector enabled.

## Docker Exercise

`Dockerfile` is intentionally comments-only. It is a learner exercise, not a
working image definition. Do not complete it unless the user explicitly asks.
