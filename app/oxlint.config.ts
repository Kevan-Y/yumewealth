import reactConfig from '@yumecraft/oxc-config/oxlint/react';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [reactConfig],
  ignorePatterns: ['src/routeTree.gen.ts'],
});
