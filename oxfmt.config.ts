import baseConfig from '@yumewealth/oxc-config/oxfmt/base';
import { defineConfig } from 'oxfmt';

export default defineConfig({
  ...baseConfig,
  ignorePatterns: [
    ...(baseConfig.ignorePatterns ?? []),
    'app/src/routeTree.gen.ts',
    'app/**',
    'packages/**',
    'services/**',
  ],
});
