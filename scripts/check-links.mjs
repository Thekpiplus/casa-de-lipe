/**
 * Finds broken links in dist/ after prerender: every internal href/src/srcset in the
 * HTML pages, Markdown copies, sitemap and llms.txt, plus /images, /fonts etc.
 * referenced from the JS/CSS bundles, must point at a real file or page (and at a
 * real id when it has a #fragment). Pass --external to also request outside links.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const dist = path.join(process.cwd(), 'dist')
const SITE = 'https://casadelipe.com'
const checkExternal = process.argv.includes('--external')

/** Server-side redirects from public/.htaccess. */
const redirects = [
  [/^(\/th|\/zh)?\/stays\/?$/, '$1/villas'],
  [/^(\/th|\/zh)?\/stays\/([^/]+)\/?$/, '$1/villas/$2'],
  [/^(\/th|\/zh)?\/faq\/?$/, '$1/contact'],
  [/^(\/th|\/zh)?\/contactus\/?$/, '$1/contact'],
  [/^(\/th|\/zh)?\/our-story\/?$/, '$1/about'],
  [/^(\/th|\/zh)?\/special-events\/?$/, '$1/events'],
  [/^(\/th|\/zh)?\/wedding-packages\/?$/, '$1/events'],
  [/^(\/th|\/zh)?\/wedding-packages\/romantic-western-wedding-package\/?$/, '$1/events/romantic-western-wedding'],
  [/^(\/th|\/zh)?\/wedding-packages\/thai-serenity-wedding-experience\/?$/, '$1/events/thai-serenity-wedding'],
  [/^\/mcp\/?$/, '/mcp.php'],
]

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const file = path.join(dir, name)
    return statSync(file).isDirectory() ? walk(file) : [file]
  })
const files = walk(dist)
const rel = (file) => '/' + path.relative(dist, file).split(path.sep).join('/')
const routeOf = (file) => {
  const r = rel(file).replace(/\.html$/, '')
  return r === '/index' ? '/' : r.replace(/\/index$/, '')
}

const idsByRoute = new Map()
for (const file of files.filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8')
  idsByRoute.set(routeOf(file), new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])))
}

function resolveFile(p) {
  for (const [re, to] of redirects) if (re.test(p)) p = p.replace(re, to)
  if (p.length > 1) p = p.replace(/\/$/, '')
  const candidates = p === '/' ? ['/index.html'] : [p, `${p}.html`, `${p}/index.html`]
  for (const c of candidates) {
    const file = path.join(dist, decodeURIComponent(c))
    if (existsSync(file) && statSync(file).isFile()) return { file, route: c.endsWith('.html') ? p : null }
  }
  return null
}

const broken = new Map()
const external = new Map()
const note = (map, target, where) => {
  if (!map.has(target)) map.set(target, new Set())
  map.get(target).add(where)
}

function checkUrl(raw, where, fromRoute) {
  let url = raw.trim().replace(/&amp;/g, '&')
  if (!url || /^(mailto:|tel:|data:|javascript:|blob:)/i.test(url)) return
  if (url.startsWith(SITE)) url = url.slice(SITE.length) || '/'
  if (/^(https?:)?\/\//i.test(url)) return note(external, url.startsWith('//') ? `https:${url}` : url, where)
  if (url.startsWith('#')) url = `${fromRoute ?? '/'}${url}`
  else if (!url.startsWith('/')) return
  const [pathPart, hash] = url.split('#')
  const p = pathPart.split('?')[0] || '/'
  const hit = resolveFile(p)
  if (!hit) return note(broken, url, where)
  if (hash && hit.route != null) {
    const ids = idsByRoute.get(hit.route)
    if (ids && !ids.has(decodeURIComponent(hash))) note(broken, url, where)
  }
}

for (const file of files) {
  const where = rel(file)
  const ext = path.extname(file)
  const text = ['.html', '.md', '.xml', '.txt', '.js', '.css', '.json'].includes(ext) ? readFileSync(file, 'utf8') : ''
  if (ext === '.html') {
    const route = routeOf(file)
    const html = text.replace(/<link\b[^>]*\srel="(?:preconnect|dns-prefetch)"[^>]*>/g, '')
    for (const [, attr, value] of html.matchAll(/\s(href|src|content|poster)="([^"]*)"/g)) {
      if (attr === 'content' && !/^(https?:|\/)/.test(value)) continue
      checkUrl(value, where, route)
    }
    for (const [, set] of text.matchAll(/\s(?:srcset|srcSet|imageSrcSet)="([^"]*)"/g))
      for (const part of set.split(',')) checkUrl(part.trim().split(/\s+/)[0], where, route)
  } else if (ext === '.md' || ext === '.txt') {
    for (const [, url] of text.matchAll(/\]\(([^)\s]+)\)/g)) checkUrl(url, where)
  } else if (ext === '.xml') {
    for (const [, url] of text.matchAll(/<(?:loc|image:loc|video:thumbnail_loc|video:content_loc)>([^<]+)/g)) checkUrl(url, where)
    for (const [, url] of text.matchAll(/href="([^"]+)/g)) checkUrl(url, where)
  } else if (ext === '.js' || ext === '.css') {
    for (const [, url] of text.matchAll(/["'(`](\/(?:images|fonts|assets|videos?)\/[^"'`)\s?#]+)/g))
      if (!url.includes('${')) checkUrl(url, where)
  }
}

if (checkExternal) {
  const results = await Promise.all(
    [...external.keys()].map(async (url) => {
      try {
        const res = await fetch(url, {
          redirect: 'follow',
          headers: { 'user-agent': 'Mozilla/5.0 (compatible; CasaDeLipeLinkCheck/1.0)' },
          signal: AbortSignal.timeout(15000),
        })
        await res.body?.cancel()
        return [url, res.status]
      } catch (err) {
        return [url, err.name === 'TimeoutError' ? 'timeout' : err.message]
      }
    }),
  )
  const bad = results.filter(([, status]) => status === 404 || status === 410 || typeof status === 'string')
  console.log(`Checked ${results.length} external link(s).`)
  for (const [url, status] of bad) console.warn(`  ${status} ${url}  (on ${[...external.get(url)].slice(0, 3).join(', ')})`)
}

if (broken.size) {
  console.error(`\nBroken internal links (${broken.size}):`)
  for (const [url, where] of broken) console.error(`  ${url}  <- ${[...where].slice(0, 5).join(', ')}${where.size > 5 ? ` +${where.size - 5} more` : ''}`)
  process.exitCode = 1
} else {
  console.log(`Link check: no broken internal links across ${files.length} files.`)
}
