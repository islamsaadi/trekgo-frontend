import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.[jt]sx?$/,
    exclude: []
  },
  server: {
    hmr: {
      overlay: false  // Disable error overlay temporarily
    },
    port: 3000,
    open: true
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  define: {
    global: 'globalThis'
  },
  optimizeDeps: {
    include: ['leaflet', 'groq-sdk'],
    esbuildOptions: {
      loader: {
        '.js': 'jsx'
      }
    }
  }
})