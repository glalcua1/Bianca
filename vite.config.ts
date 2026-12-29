import { defineConfig } from 'vite'
import path from 'path'
import fs from 'fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { consultationApiPlugin } from './server/vite-consultation-api-plugin.js'
import { instagramApiPlugin } from './server/vite-instagram-api-plugin.js'
import { goldenRatioApiPlugin } from './server/vite-golden-ratio-api-plugin.js'
import { exchangeRatesApiPlugin } from './server/vite-exchange-rates-api-plugin.js'
import { jppApiPlugin } from './server/vite-jpp-api-plugin.js'

/** First-level public/ subfolders copied into dist (copyPublicDir is off). */
function getPublicSubdirectories(publicDir: string): string[] {
  if (!fs.existsSync(publicDir)) return []

  return fs.readdirSync(publicDir).filter((name) => {
    const fullPath = path.join(publicDir, name)
    return fs.statSync(fullPath).isDirectory()
  })
}

const ROOT_MEDIA_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.svg',
  '.PNG',
  '.JPG',
  '.JPEG',
  '.WEBP',
  '.mp4',
  '.webm',
  '.webmanifest',
  '.ico',
  // Crawl / discovery files (robots + sitemap must land in dist/)
  '.txt',
  '.xml',
])

/** All root-level media in public/ — avoids manual whitelist drift on Vercel. */
function getPublicRootMediaFiles(publicDir: string): string[] {
  if (!fs.existsSync(publicDir)) return []

  return fs.readdirSync(publicDir).filter((name) => {
    const fullPath = path.join(publicDir, name)
    return (
      fs.statSync(fullPath).isFile() &&
      ROOT_MEDIA_EXTENSIONS.has(path.extname(name))
    )
  })
}

// Resolve Figma asset imports (figma:asset/*) to images in public folder
function figmaAssetPlugin() {
  const publicDir = path.resolve(__dirname, 'public')
  const placeholder = path.resolve(__dirname, 'public/placeholder.png')
  return {
    name: 'figma-asset-resolver',
    resolveId(source: string) {
      if (source.startsWith('figma:asset/')) {
        const filename = source.replace('figma:asset/', '')
        const assetPath = path.join(publicDir, filename)
        return fs.existsSync(assetPath) ? assetPath : placeholder
      }
    },
  }
}

/**
 * SPA route `/media` collides with `public/media/` in Vite’s public middleware.
 * Rewrite exact `/media` navigations to index.html; leave `/media/...` assets alone.
 */
function spaMediaRoutePlugin() {
  return {
    name: 'spa-media-route',
    configureServer(server: {
      middlewares: { use: (fn: (req: { url?: string }, res: unknown, next: () => void) => void) => void }
    }) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? ''
        if (url === '/media' || url === '/media/' || url.startsWith('/media?')) {
          req.url = '/index.html'
        }
        next()
      })
    },
  }
}

/** Copy URL-referenced public folders into dist (Cannes media, rings, etc.). */
function copyPublicUrlDirsPlugin() {
  const publicDir = path.resolve(__dirname, 'public')
  let outDir = path.resolve(__dirname, 'dist')

  return {
    name: 'copy-public-url-dirs',
    configResolved(config: { root: string; build: { outDir: string } }) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      for (const dir of getPublicSubdirectories(publicDir)) {
        const src = path.join(publicDir, dir)
        const dest = path.join(outDir, dir)
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true })
        }
      }

      for (const file of getPublicRootMediaFiles(publicDir)) {
        const src = path.join(publicDir, file)
        const dest = path.join(outDir, file)
        fs.copyFileSync(src, dest)
      }

      // Apache/cPanel SPA fallback for FTP deployments (refresh on deep links).
      fs.writeFileSync(
        path.join(outDir, '.htaccess'),
        `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} !^/api/
  RewriteRule . /index.html [L]
</IfModule>
`,
      )
    },
  }
}

export default defineConfig({
  base: '/',
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },
  plugins: [
    spaMediaRoutePlugin(),
    figmaAssetPlugin(),
    copyPublicUrlDirsPlugin(),
    consultationApiPlugin(),
    instagramApiPlugin(),
    goldenRatioApiPlugin(),
    exchangeRatesApiPlugin(),
    jppApiPlugin(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],

  // Figma assets are bundled via figma:asset imports. URL-path media (Cannes, Rings, Mens)
  // are copied by copyPublicUrlDirsPlugin — not the full public/ tree (~duplicate figma PNGs).
  build: {
    copyPublicDir: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              id.includes('react-dom') ||
              id.includes('/react/') ||
              id.includes('react-router') ||
              id.includes('scheduler')
            ) {
              return 'vendor-react'
            }
            if (id.includes('framer-motion') || id.includes('motion-dom')) {
              return 'vendor-motion'
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons'
            }
          }
          // Do NOT force MacBookPro into a manual chunk — that pulls shared
          // modules (nav, hooks, site contact) into it and modulepreloads the
          // whole artboard on every mobile visit. Lazy import() already splits it.
        },
      },
    },
  },
})