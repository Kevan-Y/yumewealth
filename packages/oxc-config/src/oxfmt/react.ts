import { defineConfig, type OxfmtConfig } from 'oxfmt';

import baseConfig from './base.js';

const DEFAULT_TAILWIND_FUNCTIONS = ['clsx', 'cn', 'cva'] as const;

export interface ReactConfigOptions {
  stylesheet: string;
  functions?: string[];
  ignorePatterns?: string[];
}

export const createReactConfig = ({
  stylesheet,
  functions = [],
  ignorePatterns = [],
}: ReactConfigOptions): OxfmtConfig =>
  defineConfig({
    ...baseConfig,
    ignorePatterns: [...(baseConfig.ignorePatterns ?? []), ...ignorePatterns],
    sortTailwindcss: {
      functions: [...DEFAULT_TAILWIND_FUNCTIONS, ...functions],
      stylesheet,
    },
  });
