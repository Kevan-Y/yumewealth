# Yumewealth

A learning-first pnpm monorepo with a React 19 frontend, a long-running
Node.js/Hono backend, a shared TypeScript SDK, and reusable Oxc presets.

See **AGENTS.md** for the architecture, commands, and repository conventions.

## Prohibited Actions

- Never run `git commit`; leave changes unstaged for review.
- Never run `git push` or `git push --force`.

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

Oxlint provides syntax-only linting, Oxfmt handles formatting, and TypeScript 7
is the authoritative type checker. Frontend code uses the shared React preset,
backend code uses the Node preset, and root quality commands build the config
package automatically.

The backend exposes `GET /ping` on port `3001` by default. Its Dockerfile is an
intentionally incomplete learner exercise.
