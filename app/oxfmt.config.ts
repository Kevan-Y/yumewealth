import { createReactConfig } from '@yumecraft/oxc-config/oxfmt/react';
import type { OxfmtConfig } from 'oxfmt';

const config: OxfmtConfig = createReactConfig({
  ignorePatterns: ['src/routeTree.gen.ts'],
  stylesheet: './src/styles/app.css',
});

export default config;
