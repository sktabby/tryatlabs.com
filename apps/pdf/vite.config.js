import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  resolve: {
    // Use pdf.js's legacy build: the default one hangs on browsers without
    // Promise.try (Chrome < 128, older Safari), which includes many phones.
    alias: [
      { find: /^pdfjs-dist(\/build\/pdf(\.mjs)?)?$/, replacement: "pdfjs-dist/legacy/build/pdf.mjs" },
      {
        find: /^pdfjs-dist\/build\/pdf\.worker\.min(\.mjs)?(?=\?|$)/,
        replacement: "pdfjs-dist/legacy/build/pdf.worker.min.mjs"
      }
    ]
  },
  plugins: [react()],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          router: ["react-router-dom"],
          helmet: ["react-helmet-async"]
        }
      }
    }
  },
  server: {
     host: true,
    port: 5177
  }
});
