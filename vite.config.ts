import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { syncImageAlts } from './scripts/sync-image-alts.mjs'

function imageAltPlugin(): Plugin {
  const imageDir = path.resolve('public/images')
  return {
    name: 'casa-image-alts',
    buildStart() {
      syncImageAlts()
    },
    configureServer(server) {
      syncImageAlts()
      server.watcher.add(imageDir)
      const refresh = (file: string) => {
        if (file.replace(/\\/g, '/').includes('/public/images/')) syncImageAlts()
      }
      server.watcher.on('add', refresh)
      server.watcher.on('unlink', refresh)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), imageAltPlugin()],
  build: {
    copyPublicDir: !isSsrBuild,
  },
  server: {
    port: 5173,
    host: true,
  },
}))
