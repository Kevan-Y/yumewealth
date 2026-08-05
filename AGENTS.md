# Yumewealth - Agent Guide

## Prohibited Actions

- Never run `git commit`; leave changes unstaged for user review.
- Never run `git push` or `git push --force`.

## Keeping This File Up to Date

If a task changes the documented structure, such as adding a workspace,
renaming a path alias, or changing a convention, stop and ask before updating
this file.

## Architecture

Yumewealth is a pnpm monorepo managed by Turborepo with four workspaces:

| Workspace              | Package                  | Responsibility                          |
| ---------------------- | ------------------------ | --------------------------------------- |
| `app/`                 | `@yumewealth/app`        | React 19 SPA                            |
| `services/core/`       | `@yumewealth/core`       | Long-running Node.js/Hono API           |
| `packages/sdk/`        | `@yumewealth/sdk`        | Shared TypeScript types and Zod schemas |
| `packages/oxc-config/` | `@yumewealth/oxc-config` | Shared Oxlint and Oxfmt presets         |

The backend is a normal Node.js process.

## Key Commands

```bash
# Root
pnpm build
pnpm format
pnpm format:fix
pnpm lint
pnpm lint:fix
pnpm tsc

# app/
pnpm dev
pnpm build

# services/core/
pnpm start
pnpm dev
pnpm debug
pnpm build
pnpm tsc

# packages/sdk/
pnpm build

# packages/oxc-config/
pnpm build
```

Build the SDK before validating consumers when SDK output is missing.

## Code Quality

- TypeScript 7 is the authoritative type checker.
- Oxlint runs syntax-only with correctness, suspicious, and performance rules.
- Oxfmt formats all supported files except generated
  `app/src/routeTree.gen.ts`.
- `pnpm lint` runs Oxlint and then checks Oxfmt formatting.
- `pnpm lint:fix` applies safe lint fixes before formatting.
- `pnpm format` checks formatting; `pnpm format:fix` writes formatting.
- Every workspace exposes the same focused quality scripts.
- Run quality commands from the repository root for the complete repository
  gate, or inside a workspace for a focused check.
- Root quality commands use Turborepo; root-only tasks cover files outside the
  workspaces.
- Oxfmt sorts imports, package scripts, and Tailwind classes.
- Root quality commands build `@yumewealth/oxc-config` before loading presets.
- Root/base lint, frontend React lint, and backend Node lint run separately so
  environment-specific plugins do not leak across workspaces.
- Biome-only rules without exact Oxlint equivalents are not enforced, including
  bans on `forEach`, accumulating spread, and non-top-level regular
  expressions.

## Backend (`services/core/`)

```text
services/core/
  Dockerfile       # Comments-only learner exercise
  src/
    app.ts         # Hono application and routes
    index.ts       # Node server startup
```

- `GET /ping` returns `{ "message": "pong" }`.
- The server reads `PORT` and defaults to `3001`.
- Keep app construction separate from process startup.
- `pnpm dev` watches and restarts the server.
- `pnpm debug` also enables the Node inspector.
- Do not complete the Dockerfile unless the user explicitly asks; it is
  intentionally a learning exercise.

## Frontend (`app/`)

- TanStack Start runs in SPA mode.
- `@/*` resolves to `src/*`.
- Never edit `src/routeTree.gen.ts` manually.
- Protected routes live under `src/routes/_authenticated/`.
- Page content lives directly in route files.
- Domain logic belongs in `src/features/<domain>/`.
- Shared custom components belong in `src/components/`.
- `src/components/ui/` is reserved for shadcn/ui primitives.
- API calls go through `src/client/clientApi.ts`.
- Local API configuration uses `VITE_API_BASE_URL=http://localhost:3001`.

## SDK (`packages/sdk/`)

Import published subpaths only:

```ts
import type { SomeType } from '@yumewealth/sdk/types';
import { SomeSchema } from '@yumewealth/sdk/zodSchema';
```

Run `pnpm --filter @yumewealth/sdk build` after SDK changes.

## Oxc Config (`packages/oxc-config/`)

- `oxlint/base` is framework-neutral.
- `oxlint/react` adds browser, React, and JSX accessibility policy.
- `oxlint/node` adds Node environment and policy.
- `oxfmt/base` contains path-independent formatting policy.
- `oxfmt/react` exports a factory; consumers provide their Tailwind stylesheet.
- Keep all public presets behind explicit subpath exports.
- The package is private until the final organization scope is known.
- Before publishing later, change the scope, remove `private`, add
  `publishConfig`, authenticate the final registry scope, and inspect a dry-run
  package.

## Copilot Coding Agent Environment

`.github/workflows/copilot-setup-steps.yml` installs Node, pnpm, dependencies,
and builds the SDK. The repository's `copilot` environment must provide
`NPM_GITHUB_AUTH_TOKEN` for the private `@yumecraft/tsconfig` package.
