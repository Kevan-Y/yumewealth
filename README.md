# Yumewealth

A learning-first project that can grow into a product. It uses a React frontend,
a small long-running Hono API, a shared TypeScript SDK, and reusable quality
presets in a pnpm monorepo.

## Stack

- Frontend: React 19, TanStack Start, Tailwind CSS 4, Clerk
- Backend: Hono, Node.js, TypeScript 7
- Shared contracts: TypeScript and Zod
- Tooling: pnpm, Turborepo, Oxlint, Oxfmt

## Workspaces

| Directory              | Package                  | Purpose                    |
| ---------------------- | ------------------------ | -------------------------- |
| `app/`                 | `@yumewealth/app`        | Browser application        |
| `services/core/`       | `@yumewealth/core`       | Hono HTTP server           |
| `packages/sdk/`        | `@yumewealth/sdk`        | Shared types and schemas   |
| `packages/oxc-config/` | `@yumewealth/oxc-config` | Shared Oxlint/Oxfmt policy |

## Getting Started

```bash
pnpm install
pnpm --filter @yumewealth/core dev
```

The API listens on `http://localhost:3001` by default. Verify it in another
terminal:

```bash
curl http://localhost:3001/ping
```

Expected response:

```json
{ "message": "pong" }
```

To run the frontend:

```bash
cp app/.env.example app/.env.local
pnpm --filter @yumewealth/app dev
```

## Commands

```bash
# Root
pnpm build
pnpm format
pnpm format:fix
pnpm lint
pnpm lint:fix
pnpm tsc

# services/core/
pnpm start       # Run once
pnpm dev         # Watch and restart
pnpm debug       # Watch with the Node inspector
pnpm build       # Compile TypeScript to dist/

# packages/sdk/
pnpm build
```

Each workspace exposes `pnpm lint`, `pnpm lint:fix`, `pnpm format`, and
`pnpm format:fix` for focused local checks. Root commands use Turborepo to run
the corresponding task across every workspace plus root-only files.

`pnpm lint` runs syntax-only Oxlint rules and checks Oxfmt formatting.
TypeScript 7 remains the authoritative type checker through `pnpm tsc`.
`pnpm lint:fix` applies safe lint fixes before formatting the repository.
Quality commands build `@yumewealth/oxc-config` automatically.

## Shared Oxc Presets

`@yumewealth/oxc-config` exports framework-neutral, React, and Node Oxlint
presets plus base and React Oxfmt presets. Frontend consumers provide their own
Tailwind stylesheet path; backend consumers do not load React rules.

The package is local and private until it moves to the future publishing
organization. See `packages/oxc-config/README.md` for imports and publishing
steps.

Set `PORT` to override the backend's default port.

## Docker Exercise

`services/core/Dockerfile` contains comments and TODO prompts only. It is
intentionally not runnable so a learner can practice containerizing the Hono
server.

## Backend CRUD Exercise

See [`services/core/EXERCISE.md`](services/core/EXERCISE.md) for a guided
in-memory transaction CRUD API exercise.
