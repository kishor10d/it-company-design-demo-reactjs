import { fileURLToPath, URL } from 'node:url';
import { defaultClientConditions, defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // Babel-based (no native SWC binary needed)

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    // use the TypeScript source of the shared workspace package
    conditions: ['source', ...defaultClientConditions],
  },
  server: { port: 3000 },
  preview: { port: 3000 },
  build: {
    rollupOptions: {
      output: {
        // keep rarely-changing libraries in their own cached chunks
        manualChunks: {
          react: ['react', 'react-dom', 'react-router'],
          forms: ['react-hook-form', '@hookform/resolvers', 'zod'],
        },
      },
    },
  },
});
