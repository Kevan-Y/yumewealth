import esbuild from 'esbuild';

const entryPoints = {
  'types/index': 'src/types/index.ts',
  'zodSchema/index': 'src/zodSchema/index.ts',
};

const shared = {
  bundle: true,
  entryPoints,
  external: ['zod'],
  platform: 'node',
  sourcemap: true,
  target: 'es2022',
};

// ESM
await esbuild.build({
  ...shared,
  format: 'esm',
  outdir: 'dist',
});

// CJS
await esbuild.build({
  ...shared,
  format: 'cjs',
  outdir: 'dist',
  outExtension: { '.js': '.cjs' },
});
