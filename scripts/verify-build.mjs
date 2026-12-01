/**
 * Builds the site the way GitHub Pages will serve it (under /REPOSITORY/) and checks the output.
 *
 *   node scripts/verify-build.mjs [--base /REPOSITORY/] [--site-url https://USER.github.io/REPOSITORY/]
 *
 * Output goes to dist-verify/, which is safe to delete.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..')
const arg = (name, fallback) => {
  const index = process.argv.indexOf(`--${name}`)
  return index > -1 ? process.argv[index + 1] : fallback
}

const base = arg('base', '/sri-tripura-storefront/')
const siteUrl = arg('site-url', `https://example.github.io${base}`)
const outDir = join(root, 'dist-verify')

rmSync(outDir, { recursive: true, force: true })
execFileSync(process.execPath, [join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'build', '--outDir', outDir, '--emptyOutDir'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, VITE_BASE_PATH: base, VITE_SITE_URL: siteUrl, VITE_API_MODE: 'mock' },
})

const failures = []
const check = (condition, message) => {
  if (!condition) failures.push(message)
}

for (const file of ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'favicon.svg', 'og-image.svg']) {
  check(existsSync(join(outDir, file)), `missing ${file}`)
}

const html = readFileSync(join(outDir, 'index.html'), 'utf8')
const assetUrls = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]).filter((url) => /\.(js|css|svg)$/.test(url))
check(assetUrls.length >= 3, 'index.html should reference JS, CSS and the favicon')
for (const url of assetUrls) check(url.startsWith(base) || url === `${siteUrl}og-image.svg`, `asset URL ${url} does not start with ${base}`)
check(html.includes(`rel="canonical" href="${siteUrl}"`), 'canonical URL missing')
check(html.includes(`property="og:image" content="${siteUrl}og-image.svg"`), 'og:image missing')
check(html.includes('property="og:title"'), 'og:title missing')
check(html.includes('name="description"'), 'meta description missing')

const notFound = readFileSync(join(outDir, '404.html'), 'utf8')
check(notFound.includes(JSON.stringify(base)), '404.html does not redirect using the base path')

const robots = readFileSync(join(outDir, 'robots.txt'), 'utf8')
check(robots.includes(`Sitemap: ${siteUrl}sitemap.xml`), 'robots.txt should point to the sitemap')
check(readFileSync(join(outDir, 'sitemap.xml'), 'utf8').includes(`<loc>${siteUrl}</loc>`), 'sitemap.xml should list the site URL')

const assets = readdirSync(join(outDir, 'assets'))
const jsFiles = assets.filter((name) => name.endsWith('.js'))
check(jsFiles.length > 5, `expected code-split chunks, found ${jsFiles.length} JS files`)
check(assets.some((name) => name.endsWith('.css')), 'no CSS bundle')

const bundle = jsFiles.map((name) => readFileSync(join(outDir, 'assets', name), 'utf8')).join('\n')
check(!/api[_-]?key|bot[_-]?token|sk-[a-z0-9]{20}/i.test(bundle), 'bundle may contain a secret-looking string')
check(!/openai|anthropic|telegram/i.test(bundle), 'bundle references AI/Telegram services that belong to the backend')

if (failures.length > 0) {
  console.error(`\nBuild verification FAILED:\n - ${failures.join('\n - ')}`)
  process.exit(1)
}
console.log(`\nBuild verification passed (${jsFiles.length} JS chunks, base ${base}).`)
