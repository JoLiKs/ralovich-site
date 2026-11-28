import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import checkRequisites from './scripts/check-requisites.mjs'

export default defineConfig({
  plugins: [react(), checkRequisites()],
  build: {
    outDir: 'build',
    assetsDir: 'static',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        offer: resolve(__dirname, 'offer/index.html'),
      },
    },
  },
})
