import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Absolute base ('/') for both dev and production. BrowserRouter needs an
// absolute base so deep-link refreshes resolve their assets correctly. This
// assumes the app is served from the (sub)domain root, e.g.
// https://learn.tryatlabs.com/. Deploying into a subfolder? Set base to
// '/that-subfolder/'. See README deploy notes.
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      // Split big libs into their own long-cached chunks — for the CLIENT build
      // only. The `--ssr` prerender build externalises react/framer-motion, so
      // manualChunks must be disabled there or Rollup errors.
      output: isSsrBuild
        ? {}
        : {
            manualChunks: {
              react: ['react', 'react-dom', 'react-router-dom'],
              motion: ['framer-motion'],
            },
          },
    },
  },
}));
