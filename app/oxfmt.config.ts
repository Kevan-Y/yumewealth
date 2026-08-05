import { createReactConfig } from '@yumewealth/oxc-config/oxfmt/react';

export default createReactConfig({
  ignorePatterns: ['src/routeTree.gen.ts'],
  stylesheet: './src/styles/app.css',
});
