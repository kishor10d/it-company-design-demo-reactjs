import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/server.ts'],
  format: ['esm'],
  platform: 'node',
  target: 'node20',
  outDir: 'dist',
  clean: true,
  sourcemap: true,
  // bundle the workspace package so dist/ runs without a TS loader
  noExternal: ['@rana/shared'],
  // resolve @rana/shared to its TypeScript source
  esbuildOptions(options) {
    options.conditions = ['source'];
  },
});
