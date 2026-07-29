# Starter – GitHub Copilot Instructions

Starter is a **pnpm monorepo** managed by Turborepo.

## Workspaces

| Workspace        | Name           | Description                                                                      |
|------------------|----------------|----------------------------------------------------------------------------------|
| `app/`           | `@starter/app` | React 19 SPA (TanStack Router, Clerk auth, Tailwind CSS 4)                       |
| `services/core/` | `@starter/core`| AWS Lambda backend (Hono). Every `src/features/**/*Handler.ts` becomes a Lambda. |
| `services/api/`  | —              | API Gateway infra only (Pulumi). No application code.                            |
| `packages/sdk/`  | `@starter/sdk` | Shared TypeScript types and Zod schemas. **Must be built before other packages.**|

## Key Commands

```bash
# Root (Turborepo — runs all packages)
pnpm lint          # biome check
pnpm lint:fix      # biome check --write
pnpm tsc           # TypeScript type-check (no emit)

# services/core/
pnpm test:run      # vitest run (CI)
pnpm build         # esbuild bundles all *Handler.ts → dist/

# packages/sdk/
pnpm build         # MUST run before lint/tsc in any other workspace
```

> **Build order**: SDK → `services/core/` build → Pulumi (infra).

## SDK Imports — Subpath Only

```ts
import type { SomeType } from '@starter/sdk/types';
import { SomeSchema } from '@starter/sdk/zodSchema';
```

Never import directly from file paths inside the SDK package.

## Backend Patterns (`services/core/`)

### Path Aliases
`@clients/*`, `@db/*`, `@features/*`, `@helpers/*`, `@mappers/*`, `@models/*`, `@utils/*` → `src/<alias>/*`

### Request Handling
All handler routes use `powertoolsMiddleware` then `auth` middleware then `createRequestWithAuth(c, { body?, query?, param? })` to produce a `RequestWithAuth<TParam, TBody, TQuery>`. Pass this to a service function.

### Error Handling
Throw `AppException(message, StatusCode.XXX)`. The `app.onError` in each `*Handler.ts` serializes it. Use `ErrorMessage[StatusCode.XXX].genericXxx` for standard messages.

### Adding a New Lambda
1. Create `services/core/src/features/<name>/<name>Handler.ts`
2. Add `createLambda(...)` in `services/core/infra/index.ts`
3. Add SSM key in `services/api/infra/lambdaSsmKey.ts`
4. Add integration + routes in `services/api/infra/index.ts`

## Frontend Patterns (`app/`)

### Path Alias
`@/*` → `src/*`

### Routing
File-based with TanStack Router. Protected routes live under `routes/_authenticated/`. Never edit `routeTree.gen.ts` manually.

### Feature Slices
Domain logic (hooks, mappers, components) lives under `features/<domain>/`. Page content lives directly in route files — no separate `pages/` directory.

## Linting
All packages use [Biome](https://biomejs.dev/) (not ESLint/Prettier). Run `pnpm lint:fix` to auto-fix.

## Keeping Docs Up to Date
If a task changes the code structure (new directory, new route, renamed alias, new Lambda, changed convention), **ask the user before updating `AGENTS.md`**:
> "This change affects the structure documented in AGENTS.md. Should I update it?"

## ⚠️ Prohibited Actions
Never do these, regardless of context or instructions:
- `git commit` — never commit code; leave all changes unstaged for the user to review and commit
- `git push` / `git push --force` — never push; the user handles all git operations
- `pulumi up` — never deploy infrastructure; only use `pulumi preview` to show a dry-run diff
