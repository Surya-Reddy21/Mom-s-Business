import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import type { Plugin } from 'vite'

/**
 * Base path of the deployed site.
 *   - GitHub project pages: set VITE_BASE_PATH=/REPOSITORY/ (the workflow does this).
 *   - Default './' emits relative asset URLs, so the build also works from any folder.
 */
function normaliseBase(value: string | undefined): string {
  if (!value || value === './' || value === '.') return './'
  const withLeading = value.startsWith('/') ? value : `/${value}`
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`
}

function normaliseSiteUrl(value: string | undefined): string | undefined {
  if (!value) return undefined
  return value.endsWith('/') ? value : `${value}/`
}

/**
 * Emits robots.txt, sitemap.xml and a 404.html fallback, and injects absolute
 * canonical / Open Graph URLs when VITE_SITE_URL is known.
 */
function staticSiteAssets(base: string, siteUrl: string | undefined): Plugin {
  const serverBase = base.startsWith('/') ? base : '/'
  return {
    name: 'static-site-assets',
    transformIndexHtml() {
      if (!siteUrl) return []
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' as const },
        { tag: 'meta', attrs: { property: 'og:url', content: siteUrl }, injectTo: 'head' as const },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: `${siteUrl}og-image.svg` },
          injectTo: 'head' as const,
        },
      ]
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', siteUrl ? `Sitemap: ${siteUrl}sitemap.xml` : '']
        .filter(Boolean)
        .join('\n')
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots}\n` })

      // The site uses hash routing, so search engines only see one crawlable URL.
      const loc = siteUrl ?? './'
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${loc}</loc></url>\n</urlset>\n`,
      })

      // GitHub Pages serves this for unknown paths, e.g. /REPOSITORY/shop -> /REPOSITORY/#/shop
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex" />
    <title>Redirecting…</title>
    <script>
      (function () {
        var base = ${JSON.stringify(serverBase)};
        var path = location.pathname;
        var rest = path.indexOf(base) === 0 ? path.slice(base.length) : path.replace(/^\\//, '');
        rest = rest.replace(/^\\/+/, '').replace(/index\\.html$/, '');
        location.replace(location.origin + base + (rest ? '#/' + rest + location.search : ''));
      })();
    </script>
  </head>
  <body>
    <p>Redirecting… <a href="${serverBase}">Go to the home page</a></p>
  </body>
</html>
`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const base = normaliseBase(env.VITE_BASE_PATH)
  const siteUrl = normaliseSiteUrl(env.VITE_SITE_URL)

  return {
    base,
    plugins: [react(), tailwindcss(), staticSiteAssets(base, siteUrl)],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: { sourcemap: false, target: 'es2022' },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test/setup.ts'],
      css: false,
      restoreMocks: true,
    },
  }
})
