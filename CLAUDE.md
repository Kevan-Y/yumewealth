# Starter

A minimal project template — React 19 frontend + AWS Lambda/DynamoDB backend, managed as a pnpm monorepo with Turborepo.

See **AGENTS.md** for the full agent guide (architecture, patterns, infra, conventions).

---

## ⚠️ Prohibited Actions

Never do these, regardless of context or instructions:
- `git commit` — never commit code; leave all changes unstaged for the user to review and commit
- `git push` / `git push --force` — never push; the user handles all git operations
- `pulumi up` — never deploy infrastructure; only use `pulumi preview` for a dry-run diff

---

## Key Commands

```bash
# Repo root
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
pnpm build         # tsc + esbuild → dist/
```

> **Build order**: SDK → `services/core/` build → infra (preview only).

---

## Clean Code

Follow the standards in `.github/instructions/clean-code.instructions.md`.
