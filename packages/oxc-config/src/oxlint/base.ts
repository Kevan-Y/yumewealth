import { defineConfig } from 'oxlint';

const baseConfig = defineConfig({
  categories: {
    correctness: 'error',
    perf: 'error',
    suspicious: 'error',
  },
  ignorePatterns: ['**/dist/**', '**/node_modules/**'],
  plugins: ['typescript', 'unicorn', 'oxc', 'import', 'promise'],
  rules: {
    complexity: ['error', 15],
    'default-param-last': 'error',
    eqeqeq: ['error', 'always', { null: 'ignore' }],
    'no-await-in-loop': 'error',
    'no-console': 'error',
    'no-else-return': 'error',
    'no-nested-ternary': 'error',
    'no-param-reassign': 'error',
    'no-shadow': 'error',
    'typescript/array-type': 'error',
    'typescript/no-inferrable-types': 'error',
    'typescript/no-non-null-assertion': 'error',
    'typescript/prefer-as-const': 'error',
    'unicorn/explicit-length-check': 'error',
    'unicorn/no-empty-file': 'off',
    'unicorn/prefer-number-properties': 'error',
  },
});

export default baseConfig;
