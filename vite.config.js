import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const noStoreMediaPlugin = () => ({
  name: 'no-store-media-cache',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && /\.(mp4|webm|ogg)(\?|$)/i.test(req.url)) {
        res.setHeader('Cache-Control', 'no-store')
      }
      next()
    })
  },
})

export default defineConfig({
  plugins: [react(), noStoreMediaPlugin()],
  base: '/', // Fix base URL for proper asset loading in SPA routes
})
