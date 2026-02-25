import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Forward frontend calls to backend during local dev
      '/api': 'http://localhost:5050'
    }
  }
})
