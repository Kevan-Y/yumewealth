# Yumewealth - GitHub Copilot Instructions

Yumewealth is a pnpm monorepo managed by Turborepo.

## Workspaces

| Workspace              | Name                     | Description                                                  |
| ---------------------- | ------------------------ | ------------------------------------------------------------ |
| `app/`                 | `@yumewealth/app`        | React 19 SPA with TanStack Router, Clerk, and Tailwind CSS 4 |
| `services/core/`       | `@yumewealth/core`       | Long-running Node.js API built with Hono                     |
| `packages/sdk/`        | `@yumewealth/sdk`        | Shared TypeScript types and Zod schemas                      |
| `packages/oxc-config/` | `@yumewealth/oxc-config` | Shared Oxlint and Oxfmt presets                              |

## Key Commands

```bash
# Root
pnpm format
pnpm format:fix
pnpm lint
pnpm lint:fix
pnpm tsc
pnpm build

# services/core/
pnpm start
pnpm dev
pnpm debug
pnpm build

# packages/sdk/
pnpm build

# packages/oxc-config/
pnpm build
```

Build the SDK before validating packages that consume it.

## Backend Patterns

- `services/core/src/app.ts` defines the Hono app and routes.
- `services/core/src/index.ts` starts the Node server.
- `GET /ping` returns `{ "message": "pong" }`.
- The server uses `PORT` or defaults to `3001`.
- `services/core/Dockerfile` is an intentionally incomplete learner exercise.
  Do not turn it into a working Dockerfile unless explicitly requested.

## SDK Imports

Use SDK subpaths only:

```ts
import type { SomeType } from '@yumewealth/sdk/types';
import { SomeSchema } from '@yumewealth/sdk/zodSchema';
```

## Frontend Patterns

- `@/*` resolves to `app/src/*`.
- Protected routes live under `routes/_authenticated/`.
- Never edit `routeTree.gen.ts` manually.
- Domain logic lives under `features/<domain>/`.
- Page content lives directly in route files.

## Code Quality

- TypeScript 7 is the authoritative type checker.
- Oxlint runs syntax-only with high-signal correctness, suspicious, and
  performance rules.
- Oxfmt handles formatting, import sorting, package sorting, and Tailwind class
  sorting.
- `pnpm lint` runs Oxlint and checks Oxfmt formatting.
- `pnpm lint:fix` applies safe lint fixes before formatting.
- Every workspace exposes `lint`, `lint:fix`, `format`, and `format:fix`.
- Run quality commands from the repository root for the complete gate, or
  inside a workspace for a focused check.
- Root quality commands use Turborepo and include dedicated root-only tasks.
- Frontend lint uses the React preset; backend lint uses the Node preset;
  framework-neutral packages use the base preset.
- React formatter consumers provide their own Tailwind stylesheet path.
- Root quality commands build the shared config package automatically.

## Keeping Docs Up to Date

If a task changes the documented code structure, ask before updating
`AGENTS.md`.

## Prohibited Actions

- Never run `git commit`.
- Never run `git push` or `git push --force`.
