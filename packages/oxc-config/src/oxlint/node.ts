import { defineConfig } from 'oxlint';

import baseConfig from './base.js';

const nodeConfig = defineConfig({
  extends: [baseConfig],
  env: {
    node: true,
  },
  plugins: ['typescript', 'unicorn', 'oxc', 'import', 'promise', 'node'],
});

export default nodeConfig;
