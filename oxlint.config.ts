import baseConfig from '@yumecraft/oxc-config/oxlint/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig],
  ignorePatterns: ['app/**', 'packages/**', 'services/**'],
});
