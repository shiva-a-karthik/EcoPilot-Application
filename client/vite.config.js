import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy API calls to Express backend during development
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        // Forward cookies so HTTP-only auth token is included
        cookieDomainRewrite: 'localhost',
      }
    }
  },
  build: {
    outDir: '../public/app',
    emptyOutDir: true,
  }
})
