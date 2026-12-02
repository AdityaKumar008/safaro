// ============================================
// 01. IMPORTS
// ============================================
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ============================================
// 02. GITHUB PAGES SPA FALLBACK
// GitHub Pages has no server-side routing, so refreshing a deep link
// (e.g. /safaro/browse) would 404. Copying index.html to 404.html makes
// GitHub Pages serve the app for every unknown path, and React Router
// then renders the right page.
// ============================================
function spaFallback() {
  let outDir = 'dist';
  return {
    name: 'safaro-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexHtml = resolve(outDir, 'index.html');
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, resolve(outDir, '404.html'));
      }
    },
  };
}

// ============================================
// 03. CONFIG
// ============================================
export default defineConfig({
  plugins: [react(), spaFallback()],
  base: '/safaro/',
  server: {
    port: 5173,
    open: true,
  },
});
