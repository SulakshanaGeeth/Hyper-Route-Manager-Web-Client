import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const orderService = 'http://localhost:8081'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // The order service only accepts WebSocket connections from this origin
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': orderService,
      '/ws': { target: orderService, ws: true },
    },
  },
})
