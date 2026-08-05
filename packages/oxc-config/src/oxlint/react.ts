import { defineConfig } from 'oxlint';

import baseConfig from './base.js';

const reactConfig = defineConfig({
  extends: [baseConfig],
  env: {
    browser: true,
  },
  plugins: [
    'typescript',
    'unicorn',
    'oxc',
    'import',
    'promise',
    'react',
    'jsx-a11y',
  ],
  rules: {
    'react/react-in-jsx-scope': 'off',
    'react/self-closing-comp': 'error',
  },
});

export default reactConfig;
