/**
 * Renders every route to static HTML + Markdown after `vite build`, and writes
 * sitemap.xml, llms.txt, 404.html and site-data.json for crawlers and AI agents.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import TurndownService from 'turndown'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const server = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const { render, pages, notFoundMeta, pageJsonLd, absoluteUrl, markdownPath, siteData, SITE_URL } = server

const template = readFileSync(path.join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

const escAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const jsonForScript = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c')

function headTags(meta, { missing = false } = {}) {
  const url = absoluteUrl(meta.path)
  const ogImage = `${SITE_URL}/images/hero-aerial.webp`
  const tags = [
    `<meta name="description" content="${escAttr(meta.description)}" />`,
    missing
      ? '<meta name="robots" content="noindex" />'
      : [
          `<link rel="canonical" href="${url}" />`,
          `<link rel="alternate" type="text/markdown" href="${markdownPath(meta.path)}" title="Markdown version" />`,
        ].join('\n    '),
    '<link rel="sitemap" type="application/xml" href="/sitemap.xml" />',
    '<link rel="help" type="text/plain" href="/llms.txt" title="llms.txt" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Casa De Lipe Pool Villa" />`,
    `<meta property="og:title" content="${escAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escAttr(meta.description)}" />`,
    missing ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${jsonForScript(pageJsonLd(meta))}</script>`,
  ]
  return tags.filter(Boolean).join('\n    ')
}

function buildHtml(meta, body, opts) {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escText(meta.title)}</title>`)
    .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, '')
    .replace('</head>', `    ${headTags(meta, opts)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' })
turndown.remove(['script', 'style', 'svg', 'button', 'iframe', 'form', 'video', 'noscript'])
turndown.addRule('absoluteLinks', {
  filter: (node) => node.nodeName === 'A' && node.getAttribute('href'),
  replacement: (content, node) => {
    const href = node.getAttribute('href')
    const text = content.trim()
    if (!text) return ''
    const abs = href.startsWith('/') ? `${SITE_URL}${href}` : href
    return `[${text}](${abs})`
  },
})
turndown.addRule('absoluteImages', {
  filter: 'img',
  replacement: (_content, node) => {
    const src = (node.getAttribute('src') || '').split('?')[0]
    if (!src) return ''
    const alt = (node.getAttribute('alt') || '').replace(/[[\]]/g, '')
    return `\n\n![${alt}](${src.startsWith('/') ? SITE_URL + src : src})\n\n`
  },
})

function buildMarkdown(meta, body) {
  const main = body.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? body
  const content = turndown
    .turndown(main)
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  const s = siteData.site
  return [
    '---',
    `title: ${JSON.stringify(meta.title)}`,
    `description: ${JSON.stringify(meta.description)}`,
    `url: ${absoluteUrl(meta.path)}`,
    '---',
    '',
    content,
    '',
    '---',
    '',
    `**Casa De Lipe Pool Villa** · ${s.address}`,
    `Telephone: ${s.telephone} · Email: ${s.email} · Book online: ${s.booking.url}`,
    '',
  ].join('\n')
}

function outFile(routePath, ext) {
  const rel = routePath === '/' ? `index.${ext}` : `${routePath.slice(1)}.${ext}`
  const file = path.join(dist, rel)
  mkdirSync(path.dirname(file), { recursive: true })
  return file
}

for (const meta of pages) {
  const body = await render(meta.path)
  if (!body.includes('<h1')) throw new Error(`No <h1> rendered for ${meta.path}`)
  writeFileSync(outFile(meta.path, 'html'), buildHtml(meta, body))
  writeFileSync(outFile(meta.path, 'md'), buildMarkdown(meta, body))
}

const notFoundBody = await render('/__not-found__')
writeFileSync(path.join(dist, '404.html'), buildHtml(notFoundMeta, notFoundBody, { missing: true }))

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(
    (p) =>
      `  <url><loc>${absoluteUrl(p.path)}</loc><lastmod>${today}</lastmod><priority>${(p.priority ?? 0.5).toFixed(1)}</priority></url>`,
  ),
  '</urlset>',
  '',
].join('\n')
writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)

const md = (p) => `${SITE_URL}${markdownPath(p)}`
const byPrefix = (prefix) => pages.filter((p) => p.path.startsWith(prefix))
const link = (p, label) => `- [${label ?? p.title.split(' | ')[0]}](${md(p.path)}): ${p.description}`
const page = (p) => pages.find((x) => x.path === p)
const s = siteData.site

const llms = [
  '# Casa De Lipe Pool Villa',
  '',
  '> Casa De Lipe is an exclusive ten-villa pool resort on the sunset (west) side of Koh Lipe, Satun, Thailand, inside Tarutao National Park. It has a private beach, private-pool ocean-view villas, beachfront dining, island tours, spa treatments and beach weddings.',
  '',
  `- Address: ${s.address}`,
  `- Telephone: ${s.telephone}`,
  `- Email: ${s.email}`,
  `- Book online: ${s.booking.url}`,
  `- Social: [Facebook](${s.social.facebook}), [Instagram](${s.social.instagram}), [LINE](${s.social.line})`,
  '',
  'Every page is available as HTML at its normal URL and as Markdown by adding `.md` (or by sending `Accept: text/markdown`).',
  '',
  '## Main pages',
  link(page('/'), 'Home'),
  link(page('/about')),
  link(page('/location')),
  link(page('/contact')),
  link(page('/offers')),
  '',
  '## Villas',
  link(page('/villas'), 'All villas'),
  ...byPrefix('/villas/').map((p) => link(p)),
  '',
  '## Dining',
  link(page('/dining'), 'Dining overview'),
  ...byPrefix('/dining/').map((p) => link(p)),
  '',
  '## Experiences',
  link(page('/experiences'), 'All experiences'),
  ...byPrefix('/experiences/').map((p) => link(p)),
  '',
  '## Weddings and events',
  link(page('/events'), 'Special events'),
  ...byPrefix('/events/').map((p) => link(p)),
  '',
  '## Policies',
  link(page('/terms')),
  link(page('/privacy')),
  '',
  '## Optional',
  link(page('/gallery')),
  link(page('/villas-for-sale')),
  `- [Lunch & dinner menu (PDF)](${SITE_URL}/CasaDeLipe-Lunch-Dinner-Menu.pdf)`,
  `- [Residences brochure (PDF)](${SITE_URL}/CasaDeLipe-Residences-Brochure.pdf)`,
  `- [Structured site data (JSON)](${SITE_URL}/site-data.json): villas, dining, experiences, weddings and FAQs`,
  `- [MCP server card](${SITE_URL}/.well-known/mcp/server-card.json): read-only MCP server at ${SITE_URL}/mcp`,
  `- [Sitemap](${SITE_URL}/sitemap.xml)`,
  '',
].join('\n')
writeFileSync(path.join(dist, 'llms.txt'), llms)

writeFileSync(path.join(dist, 'site-data.json'), JSON.stringify(siteData, null, 2))

rmSync(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${pages.length} pages + 404, sitemap.xml, llms.txt, site-data.json`)
