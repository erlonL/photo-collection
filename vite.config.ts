import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/photo-collection/' : '/',
  plugins: [vue()],
  build: {
    // The Three.js tactile viewer is isolated in a lazy chunk and never blocks first paint.
    chunkSizeWarningLimit: 550,
  },
  server: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
})
