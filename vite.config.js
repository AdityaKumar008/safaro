// ============================================
// 01. IMPORTS
// ============================================
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ============================================
// 02. CONFIG
// ============================================
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
});