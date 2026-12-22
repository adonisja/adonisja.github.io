import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Two real HTML entry points instead of a client-side router.
// GitHub Pages serves static files only, so /asheflow/ must exist as
// dist/asheflow/index.html for a direct link to work.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        asheflow: resolve(__dirname, 'asheflow/index.html'),
      },
    },
  },
})
