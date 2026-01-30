import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["webgi"]
  },
  build: {
    commonjsOptions: {
      include: [/webgi/, /node_modules/]
    }
  }
})
