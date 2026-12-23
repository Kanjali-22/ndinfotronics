import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('.', import.meta.url))

const publicPaths = [
  '/',
  '/about',
  '/services',
  '/services/web-development',
  '/portfolio',
  '/process',
  '/contact',
  '/get-a-quote',
  '/privacy-policy',
  '/terms',
]

const incompletePaths = [
  '/careers',
  '/services/software-development',
  '/services/ecommerce-development',
  '/services/mobile-app-development',
  '/services/wordpress-development',
  '/services/ai-automation',
  '/services/digital-marketing',
  '/services/ui-ux-design',
]

function seoFilesPlugin(siteUrl: string): Plugin {
  return {
    name: 'ndi-seo-files',
    closeBundle() {
      const origin = siteUrl.replace(/\/$/, '')
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicPaths.map((path) => `  <url><loc>${origin}${path === '/' ? '/' : path}</loc></url>`).join('\n')}
</urlset>
`
      const robots = `User-agent: *
Allow: /
${incompletePaths.map((path) => `Disallow: ${path}`).join('\n')}

Sitemap: ${origin}/sitemap.xml
`
      const outDir = resolve(rootDir, 'dist')
      writeFileSync(resolve(outDir, 'sitemap.xml'), sitemap)
      writeFileSync(resolve(outDir, 'robots.txt'), robots)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = env.VITE_SITE_URL || 'http://localhost:4173'

  // The /api proxy is only for the local Vite dev and preview servers.
  // Production static hosting must call the deployed API through VITE_API_BASE_URL.
  const localApiProxy = {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    },
  }

  return {
    plugins: [react(), tailwindcss(), seoFilesPlugin(siteUrl)],
    server: {
      port: 5173,
      proxy: localApiProxy,
    },
    preview: {
      port: 4173,
      proxy: localApiProxy,
    },
  }
})
