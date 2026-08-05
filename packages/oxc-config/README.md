# @yumewealth/oxc-config

Shared Oxlint and Oxfmt presets for Yumewealth projects.

This workspace is private while the future publishing organization and package
scope are being decided.

## Oxlint

Use the base preset for framework-neutral packages:

```ts
import baseConfig from '@yumewealth/oxc-config/oxlint/base';

export default baseConfig;
```

Use the Node preset for backend services:

```ts
import nodeConfig from '@yumewealth/oxc-config/oxlint/node';

export default nodeConfig;
```

Use the React preset for browser applications:

```ts
import reactConfig from '@yumewealth/oxc-config/oxlint/react';

export default reactConfig;
```

## Oxfmt

Use the base preset for common formatting:

```ts
import baseConfig from '@yumewealth/oxc-config/oxfmt/base';

export default baseConfig;
```

React consumers supply their own Tailwind v4 stylesheet path:

```ts
import { createReactConfig } from '@yumewealth/oxc-config/oxfmt/react';

export default createReactConfig({
  stylesheet: './src/styles/app.css',
});
```

Use `functions` to add project-specific Tailwind class helpers and
`ignorePatterns` for generated files.

## Publishing Later

1. Move the package to the final organization scope.
2. Remove `"private": true`.
3. Add the registry-specific `publishConfig`.
4. Authenticate the final scope in the consuming repository.
5. Run `pnpm pack --dry-run` before publishing.
