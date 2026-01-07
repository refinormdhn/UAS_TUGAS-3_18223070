import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/patrol': {
        target: 'http://18223066.tesatepadang.space',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/patrol/, ''),
      },
      '/api/incident': {
        target: 'http://18223070.tesatepadang.space',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/incident/, ''),
      },
    }
  }
})
