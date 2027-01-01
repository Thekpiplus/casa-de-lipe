import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { buildImageVariants } from './scripts/build-image-variants.mjs'
import { convertImages } from './scripts/convert-images.mjs'
import { i18nSplitPlugin } from './scripts/i18n-split-plugin.mjs'
import { syncImageAlts } from './scripts/sync-image-alts.mjs'

const CONVERTIBLE_IMAGE = /\.(png|jpe?g|gif|bmp|tiff?|avif)$/i

function imageAltPlugin(): Plugin {
  return {
    name: 'casa-image-alts',
    buildStart() {
      syncImageAlts()
    },
    configureServer(server) {
      syncImageAlts()
      server.watcher.add([path.resolve('public'), path.resolve('src/assets')])
      const refresh = (file: string) => {
        const normalized = file.replace(/\\/g, '/')
        if (normalized.includes('/public/_img/')) return
        if (!normalized.includes('/public/images/')) return
        syncImageAlts()
        void buildImageVariants()
      }
      server.watcher.on('add', (file) => {
        const normalized = file.replace(/\\/g, '/')
        const inImageDir = normalized.includes('/public/') || normalized.includes('/src/assets/')
        if (inImageDir && CONVERTIBLE_IMAGE.test(file)) {
          // Wait for the copy to finish before reading the file.
          setTimeout(() => void convertImages([file]), 500)
          return
        }
        refresh(file)
      })
      server.watcher.on('unlink', refresh)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), imageAltPlugin(), i18nSplitPlugin()],
  build: {
    copyPublicDir: !isSsrBuild,
  },
  server: {
    port: 5173,
    host: true,
  },
}))
