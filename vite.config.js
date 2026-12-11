import { existsSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The RADAR Reading pages are plain HTML in public/ (public/radar-reading/index.html, etc.).
// GitHub Pages and `vite preview` serve /radar-reading/ from that folder's index.html, but the
// dev server would hand it to the React app instead, which shows a blank page. This makes
// `npm run dev` behave like the live site.
function publicFolderIndex() {
  return {
    name: 'public-folder-index',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = (req.url || '').split('?')[0]
        if (path.endsWith('/') && path !== '/') {
          const file = join(server.config.publicDir, path, 'index.html')
          if (existsSync(file)) req.url = req.url.replace(path, `${path}index.html`)
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [publicFolderIndex(), react()],
})
