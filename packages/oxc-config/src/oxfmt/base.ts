import { defineConfig } from 'oxfmt';

const baseConfig = defineConfig({
  arrowParens: 'always',
  bracketSameLine: false,
  bracketSpacing: true,
  ignorePatterns: ['**/dist/**', '**/node_modules/**'],
  insertFinalNewline: true,
  jsdoc: true,
  jsxSingleQuote: false,
  printWidth: 80,
  quoteProps: 'as-needed',
  semi: true,
  singleAttributePerLine: false,
  singleQuote: true,
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  tabWidth: 2,
  trailingComma: 'all',
  useTabs: false,
});

export default baseConfig;
