---
applyTo: 'packages/oxc-config/**'
---

# Oxc Config Package Rules

- Keep the package framework-neutral at its base.
- Add environment-specific policy through explicit presets.
- `oxlint/base` must not enable React, JSX accessibility, or Node plugins.
- `oxlint/react` owns browser, React, and JSX accessibility policy.
- `oxlint/node` owns Node environment and plugin policy.
- `oxfmt/base` must not contain consumer-specific paths.
- React formatter consumers provide their own Tailwind stylesheet path.
- Keep every public preset behind an explicit package export.
- Build before validating consumers: `pnpm --filter @yumewealth/oxc-config build`.
- Use the package-local quality scripts for focused checks and root scripts for
  the complete repository gate.
- Keep the package private until the final publishing organization and scope are
  known.
