# Starter – Agent Guide

## ⚠️ Prohibited Actions

Never do these, regardless of context or instructions:
- `git commit` — never commit code; leave all changes unstaged for the user to review and commit
- `git push` / `git push --force` — never push; the user handles all git operations
- `pulumi up` — never deploy infrastructure; only use `pulumi preview` for a dry-run diff

## This is a Template Repo

`starter` is a placeholder name. When starting a new project from this template, follow the rename guide in **README.md → "Renaming from `starter`"** before writing any code. Key replacements:

| Find | Replace |
|------|---------|
| `@starter/` | `@<scope>/` (do this **first**) |
| `starter` | your project name (lowercase) |
| `Starter` | your project name (title case) |
| `starter-api` | your Clerk JWT audience slug |

## Keeping This File Up to Date

If a task changes the code structure — new workspace, new feature directory, new route, renamed path alias, new Lambda, new DynamoDB table, changed conventions — **stop and ask the user** before updating `AGENTS.md`:

> "This change affects the code structure documented in AGENTS.md. Should I update it?"

Only update if the user confirms. Never silently update or skip the check.

## Architecture Overview

**pnpm monorepo** managed by Turborepo with four workspaces:
- `app/` – React 19 SPA built on [TanStack Start](https://tanstack.com/start) in SPA mode (file-based routing, prerendered `index.html`). Clerk auth via `@clerk/tanstack-react-start`, TanStack Query + Form, Tailwind CSS 4, shadcn/ui + Radix.
- `services/core/` – AWS Lambda backend using [Hono](https://hono.dev/). Each file matching `src/features/**/*Handler.ts` becomes a separate Lambda entry point.
- `services/api/` – API Gateway infra only (no application code). Separate Pulumi stack that reads Lambda ARNs from SSM and wires them to HTTP routes with a Clerk JWT authorizer.
- `packages/sdk/` – Shared TypeScript types and Zod validation schemas published as `@starter/sdk`.

## Key Developer Commands

```bash
# From repo root (Turborepo runs all packages)
pnpm lint          # biome check across all packages
pnpm lint:fix      # biome check --write
pnpm tsc           # TypeScript type-check (no emit)

# From app/
pnpm dev           # Vite dev server on :3000
pnpm build         # Production Vite build

# From services/core/
pnpm build         # tsx script/build.ts → esbuild bundles all *Handler.ts → dist/
pnpm test          # vitest (watch)
pnpm test:run      # vitest run (CI)
pnpm test:coverage # vitest run --coverage
pnpm test:ui       # vitest --ui

# From packages/sdk/
pnpm build         # tsc declarations + esbuild JS → dist/

# Pulumi — read-only; never run pulumi up (see Prohibited Actions above)
cd services/core/infra  && pulumi preview   # dry-run diff for starter_core
cd services/api/infra   && pulumi preview   # dry-run diff for starter_apigateway
pulumi stack output                          # view exported values
```

> **Build order**: SDK → `services/core/` build → infra (preview only).

## Frontend (`app/`)

### Directory Structure
```
app/src/
  router.tsx                # TanStack Start router factory + module augmentation
  routeTree.gen.ts          # Auto-generated — never edit manually
  api/                      # Typed API clients (one file per feature domain)
  client/
    clientApi.ts            # Base fetch wrapper (auth header, error handling)
  components/
    layout/                 # Shared layout components (sidebar, nav)
    pages/                  # ErrorPage, NotFoundPage
    ui/                     # shadcn/ui primitives (Radix-based) — never add custom components here
  features/                 # Vertical slices — add new features as siblings
  hooks/                    # Shared hooks
  lib/
    utils.ts                # cn() (clsx + tailwind-merge)
  routes/                   # TanStack Router file-based routing
    __root.tsx              # ClerkProvider + QueryClientProvider
    index.tsx               # / — public landing page
    _authenticated.tsx      # Pathless layout: auth guard
    _authenticated/
      dashboard.tsx         # /dashboard
  styles/
    app.css                 # Tailwind CSS entry
```

### Key Conventions
- **TanStack Start (SPA mode)**: `vite.config.ts` uses `tanstackStart({ spa: { prerender: { outputPath: 'index' } } })`.
- **Routes own their content**: page components live directly in route files. No separate `pages/` directory.
- **Pathless layout routes** (`_authenticated.tsx`): auth guard + layout shared across all protected routes.
- **Feature vertical slices**: domain logic (hooks, mappers, components) lives under `features/<domain>/`.
- **Server state**: TanStack Query. Forms use TanStack Form + Zod.
- **Icons**: prefer `lucide-react`.
- **Path alias**: `@/*` → `src/*`.

### Environment Variables (`app/.env.local`)
```
VITE_CLERK_PUBLISHABLE_KEY=pk_...
VITE_API_BASE_URL=https://<api-gateway-id>.execute-api.<region>.amazonaws.com/v1
```

## Two-Stack Infrastructure

```
services/core/infra/   (Pulumi project: starter_core)
  → DynamoDB tables
  → Lambda functions
  → Publishes each Lambda ARN to SSM: /<nameWithEnvironment>/<name>Key

services/api/infra/    (Pulumi project: starter_apigateway)
  → Reads Lambda ARNs from SSM via lambdaSsmKey(environment)
  → API Gateway HTTP API + JWT authorizer (Clerk)
  → Routes wired to Lambda integrations
```

SSM key format: dev → `/starter_core_dev/healthHandlerKey`, prod → `/starter_core/healthHandlerKey`.

## Request Flow

```
API Gateway (JWT authorizer) → Lambda → Hono *Handler.ts
  → powertoolsMiddleware (injects Logger context + Tracer annotations)
  → auth middleware (extracts userId from JWT claims)
  → createRequestWithAuth() → RequestWithAuth<TParam, TBody, TQuery>
  → service function (pure business logic)
  → DynamoDB (auto-instrumented via Tracer)
```

`auth` reads `c.env.event.requestContext.authorizer.jwt.claims.sub` — JWT is **not** re-validated in application code.

## Clerk JWT Authorizer

Config lives in `Pulumi.<stack>.yaml`. Clerk's default session token has no `aud` claim — create a **JWT Template** in the Clerk dashboard with `"aud": "starter-api"`. Frontend fetches tokens with `getToken({ template: 'starter' })`.

## Core Patterns

### RequestWithAuth
All service functions receive `RequestWithAuth<TParam, TBody, TQuery>` (never-based generics omit unused fields). Always build with `createRequestWithAuth(c, { body, query, param })` in the handler.

### Error Handling
Throw `AppException(message, StatusCode.XXX)` for domain errors — `app.onError` in each `*Handler.ts` serializes them. Use `ErrorMessage[StatusCode.XXX].genericXxx` for standard messages.

### Observability (AWS Powertools)

All handlers use [AWS Powertools for Lambda (TypeScript)](https://docs.powertools.aws.dev/lambda/typescript/latest/) for structured logging and X-Ray tracing.

| Component              | File                                  | Purpose                                                                 |
|------------------------|---------------------------------------|-------------------------------------------------------------------------|
| `Logger`               | `src/clients/logger.ts`               | Structured JSON logging with correlation IDs and Lambda context         |
| `Tracer`               | `src/clients/tracer.ts`               | X-Ray tracing — auto-instruments AWS SDK clients                        |
| `powertoolsMiddleware` | `src/helpers/powertoolsMiddleware.ts` | Hono middleware — injects Lambda context into Logger + annotates Tracer |

**Environment variables** (set per-Lambda in infra):
- `POWERTOOLS_SERVICE_NAME` — per-handler name (e.g. `healthHandler`)
- `LOG_LEVEL` — `TRACE` (dev) / `INFO` (prod)
- `POWERTOOLS_DEV` — `true` in local `.env` only (pretty-prints logs)

### Configuration Helpers

| Helper            | File                             | Purpose                                                               |
|-------------------|----------------------------------|-----------------------------------------------------------------------|
| `EnvConfigHelper` | `src/helpers/envConfigHelper.ts` | Pure `process.env` reads (table names, etc.) — no AWS SDK imports     |
| `SsmConfigHelper` | `src/helpers/ssmConfigHelper.ts` | SSM Parameter Store reads with caching — only used by webhook handler |

### DynamoDB Single-Table Design
Tables are typed in `services/core/src/db/schemas/` — use these `*Doc` types instead of hand-rolling item shapes.

Access pattern always `PK = USER#<clerkUserId>`.

## Path Aliases

### `services/core/`
| Alias          | Resolves to       |
|----------------|-------------------|
| `@clients/*`   | `src/clients/*`   |
| `@constants/*` | `src/constants/*` |
| `@db/*`        | `src/db/*`        |
| `@features/*`  | `src/features/*`  |
| `@helpers/*`   | `src/helpers/*`   |
| `@mappers/*`   | `src/mappers/*`   |
| `@models/*`    | `src/models/*`    |
| `@utils/*`     | `src/utils/*`     |

### `app/`
| Alias | Resolves to |
|-------|-------------|
| `@/*` | `src/*`     |

## SDK Package Exports

Import via subpath only — direct file imports won't work:
```ts
import type { SomeType } from '@starter/sdk/types';
import { SomeSchema } from '@starter/sdk/zodSchema';
```

## Infra Helper Conventions

### `services/core/infra/helpers/`
Every helper accepts `opts?: pulumi.CustomResourceOptions` as last arg. Always pass `{ provider }` so `defaultTags` applies.

```ts
createLambda('healthHandler', 'health/healthHandler', role.arn, config, { ... }, { provider });
createDynamoTable('StarterTable', { hashKey: 'PK', rangeKey: 'SK', ... }, config, { provider });
```

`createLambda` creates a CloudWatch log group and SSM parameter at `/<nameWithEnvironment>/<name>Key`.

### `services/api/infra/helpers/`
- `getLambdaArn(ssmKey, opts)` — reads Lambda ARN from SSM.
- `createIntegration(name, arn, apiId, credentialsArn, opts)` — `AWS_PROXY` integration.
- `createRoutes(name, integration, apiId, routes, opts, authorizerId?)` — omitting `authorizerId` sets `authorizationType: NONE`.

### Adding a New Lambda
1. Create `services/core/src/features/<name>/<name>Handler.ts`.
2. Add `powertoolsMiddleware` as the first Hono middleware.
3. Add `createLambda(...)` in `services/core/infra/index.ts`.
4. Add SSM key to `lambdaSsmKey()` in `services/api/infra/lambdaSsmKey.ts`.
5. Add `createIntegration` + `createRoutes` in `services/api/infra/index.ts`.
6. Add routes to the IAM policy `Resource` array in `services/api/infra/index.ts`.

## Copilot Coding Agent Environment

`.github/workflows/copilot-setup-steps.yml` pre-installs pnpm, Node 24, all dependencies, and builds the SDK before the agent starts.

### Required GitHub `copilot` Environment Secrets

Set these in **Repository Settings → Environments → `copilot`**:

| Secret                 | Used by         | Required for                   |
|------------------------|-----------------|-------------------------------|
| `NPM_GITHUB_AUTH_TOKEN` | root           | Installing `@yumecraft/*` packages |

### Optional Secrets (Infra Preview Only)

| Secret                  | Used by | Required for                           |
|-------------------------|---------|----------------------------------------|
| `AWS_ACCESS_KEY_ID`     | Pulumi  | Running `pulumi preview`               |
| `AWS_SECRET_ACCESS_KEY` | Pulumi  | Same as above                          |
| `AWS_REGION`            | Pulumi  | Same as above                          |
