# starter

A minimal project template. Replace `starter` with your project name to get started.

## Stack

**Backend**: AWS Lambda · API Gateway · DynamoDB · Pulumi · Hono · TypeScript  
**Frontend**: Vercel · TanStack Start · React · Tailwind CSS 4 · shadcn/ui · Vite · Clerk

## Getting Started

1. Clone this repo and rename `starter` → your project name (global find-and-replace).
2. Update `Pulumi.dev.yaml` and `Pulumi.prod.yaml` with your AWS region and Clerk config.
3. Copy `.envTemplate` to `.env` in `services/core/` and fill in values.
4. Copy `app/.env.example` to `app/.env.local` and fill in values.
5. Run `pnpm install` from the root.
6. Build the SDK: `pnpm --filter @starter/sdk build`

## Commands

```bash
# Root (Turborepo)
pnpm lint          # Biome check across all packages
pnpm lint:fix      # Biome check --write
pnpm tsc           # TypeScript type-check (no emit)

# app/
pnpm dev           # Vite dev server on :3000
pnpm build         # Production Vite build

# services/core/
pnpm build         # esbuild bundles all *Handler.ts → dist/
pnpm test:run      # vitest run (CI)

# packages/sdk/
pnpm build         # tsc declarations + esbuild JS → dist/

# Pulumi (dry-run only — never run pulumi up locally)
cd services/core/infra && pulumi preview
cd services/api/infra  && pulumi preview
```

## Build Order

SDK → `services/core/` build → Pulumi infra (preview only).

## Renaming from `starter`

This template uses `starter` as a placeholder throughout. Follow these steps every time you create a new project from it.

### Step 1 — Decide your names

| Placeholder | What to use | Example |
|-------------|-------------|---------|
| `starter` | project name, **lowercase, underscores** | `nova` |
| `@starter/` | npm scope + package | `@nova/` |
| `Starter` | project name, **title case** | `Nova` |
| `starter-api` | Clerk JWT audience slug | `nova-api` |

### Step 2 — Global find-and-replace

Run these in order (order matters — do `@starter/` before `starter`):

```bash
# 1. npm scope (must come first to avoid double-replacing)
grep -r "@starter/" --include="*.ts" --include="*.tsx" --include="*.json" --include="*.yaml" --include="*.yml" --include="*.md" -l | xargs sed -i 's/@starter\//@nova\//g'

# 2. lowercase slug (package names, Pulumi project names, SSM prefixes, tags)
grep -r "starter" --include="*.ts" --include="*.tsx" --include="*.json" --include="*.yaml" --include="*.yml" --include="*.md" -l | xargs sed -i 's/starter/nova/g'

# 3. title case (UI labels, doc headings)
grep -r "Starter" --include="*.ts" --include="*.tsx" --include="*.md" -l | xargs sed -i 's/Starter/Nova/g'
```

> On macOS, add `''` after `-i`: `sed -i '' 's/.../.../'`

### Step 3 — Files to verify manually

These files need review beyond a simple text replacement:

| File | What to update |
|------|---------------|
| `services/core/infra/Pulumi.dev.yaml` | `aws.region`, `stackTag` |
| `services/core/infra/Pulumi.prod.yaml` | `aws.region`, `stackTag` |
| `services/api/infra/Pulumi.dev.yaml` | `aws.region`, `clerk.issuerUrl`, `clerk.audience`, `stackTag` |
| `services/api/infra/Pulumi.prod.yaml` | `aws.region`, `clerk.issuerUrl`, `clerk.audience`, `stackTag` |
| `services/core/.envTemplate` | Table names, `POWERTOOLS_SERVICE_NAME` |
| `app/.env.example` | `VITE_CLERK_PUBLISHABLE_KEY`, `VITE_API_BASE_URL` |
| `app/src/routes/__root.tsx` | `SITE_TITLE`, `SITE_DESCRIPTION` |
| `app/src/routes/index.tsx` | Hero text, tagline |
| `README.md` | Project title and description |
| `AGENTS.md` | Project title |
| `CLAUDE.md` | Project title |

### Step 4 — Clerk JWT template

In the Clerk dashboard, create a JWT Template named after your project (e.g. `nova`) with:
```json
{ "aud": "nova-api" }
```
Then update `getToken({ template: 'nova' })` in your frontend API calls.

### Step 5 — Verify

```bash
pnpm install
pnpm --filter @nova/sdk build
pnpm lint
pnpm tsc
```

No remaining `starter` references should appear:
```bash
grep -r "starter" --include="*.ts" --include="*.tsx" --include="*.json" --include="*.yaml" --include="*.md" . --exclude-dir=node_modules --exclude-dir=.git
```
