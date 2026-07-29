import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@clients': path.resolve(__dirname, './src/clients'),
      '@constants': path.resolve(__dirname, './src/constants'),
      '@db': path.resolve(__dirname, './src/db'),
      '@features': path.resolve(__dirname, './src/features'),
      '@helpers': path.resolve(__dirname, './src/helpers'),
      '@mappers': path.resolve(__dirname, './src/mappers'),
      '@models': path.resolve(__dirname, './src/models'),
      '@utils': path.resolve(__dirname, './src/utils'),
    },
  },
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
    env: {
      STARTER_TABLE_NAME: 'test-starter-table',
      USERS_TABLE_NAME: 'test-users-table',
    },
    environment: 'node',
    globals: true,
  },
});
