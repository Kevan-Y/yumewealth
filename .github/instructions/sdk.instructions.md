---
applyTo: 'packages/sdk/**'
---

# SDK Rules (`packages/sdk/`)

## After Any Change

Always rebuild before testing consumers: `pnpm --filter @yumewealth/sdk build`
The build generates `dist/types/` and `dist/zodSchema/` — without it, workspace imports will fail.
Run `pnpm lint` from `packages/sdk/` after editing SDK source, then use root
`pnpm lint` for the complete repository gate.
The SDK inherits framework-neutral policy from
`@yumewealth/oxc-config/oxlint/base`.

## Exports

Only two subpath exports exist — keep it that way:

- `@yumewealth/sdk/types` → types only (no runtime code)
- `@yumewealth/sdk/zodSchema` → Zod schemas (runtime)

Never add default or named exports at the package root.

## Adding a New Type or Schema

1. Add the type file to `src/types/` and re-export from `src/types/index.ts`.
2. Add the schema file to `src/zodSchema/` and re-export from `src/zodSchema/index.ts`.
3. Infer types from schemas with `z.infer<typeof MySchema>` — don't duplicate definitions.
4. Run `pnpm build` and verify `dist/` is updated before committing.
