// biome-ignore-all lint/suspicious/noConsole: build script
import path from 'node:path';
import * as esbuild from 'esbuild';

const normalizePath = (...paths: string[]) => path.join(__dirname, ...paths);

esbuild
  .build({
    bundle: true,
    entryNames: '[dir]/[name]/index',
    entryPoints: [normalizePath('../src/features/**/*Handler.ts')],
    logLevel: 'info',
    minify: true,
    outdir: normalizePath('../dist'),
    platform: 'node',
    sourcemap: 'external',
    target: 'node24',
    tsconfig: normalizePath('../tsconfig.json'),
  })
  .catch((e) => {
    console.error(e);
  });
