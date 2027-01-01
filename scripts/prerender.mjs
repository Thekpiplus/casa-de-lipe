/**
 * Renders every route to static HTML + Markdown after `vite build`, and writes
 * sitemap.xml, llms.txt, 404.html and site-data.json for crawlers and AI agents.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'
import TurndownService from 'turndown'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const server = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const {
  render,
  pages,
  notFoundMeta,
  pageJsonLd,
  absoluteUrl,
  markdownPath,
  siteData,
  SITE_URL,
  LANG_TAG,
  OG_LOCALE,
  missingTranslations,
  SHARE_IMAGE,
  shareImagePath,
  shareSource,
  gallery,
  site,
  getImageAlt,
} = server

const template = readFileSync(path.join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

const escAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const jsonForScript = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c')

/** The same page in every language, English first. */
const alternatesOf = (meta) => pages.filter((p) => p.basePath === meta.basePath)

function hreflangTags(meta) {
  const alts = alternatesOf(meta)
  const en = alts.find((p) => p.lang === 'en')
  return [
    ...alts.map((p) => `<link rel="alternate" hreflang="${LANG_TAG[p.lang]}" href="${absoluteUrl(p.path)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${absoluteUrl(en.path)}" />`,
  ]
}

/** Google Search Console HTML-tag verification; Google only checks the homepage. */
const GSC_TOKEN = process.env.VITE_GSC_VERIFICATION?.trim() ?? ''

function headTags(meta, { missing = false } = {}) {
  const url = absoluteUrl(meta.path)
  const ogImage = absoluteUrl(shareImagePath(meta))
  const tags = [
    `<meta name="description" content="${escAttr(meta.description)}" />`,
    missing
      ? '<meta name="robots" content="noindex" />'
      : [
          `<link rel="canonical" href="${url}" />`,
          ...hreflangTags(meta),
          `<link rel="alternate" type="text/markdown" href="${markdownPath(meta.path)}" title="Markdown version" />`,
        ].join('\n    '),
    '<link rel="sitemap" type="application/xml" href="/sitemap.xml" />',
    '<link rel="help" type="text/plain" href="/llms.txt" title="llms.txt" />',
    '<link rel="ard" type="application/json" href="/.well-known/ard.json" title="ARD manifest" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Casa De Lipe Pool Villa" />`,
    `<meta property="og:locale" content="${OG_LOCALE[meta.lang]}" />`,
    ...Object.entries(OG_LOCALE)
      .filter(([l]) => l !== meta.lang)
      .map(([, locale]) => `<meta property="og:locale:alternate" content="${locale}" />`),
    `<meta property="og:title" content="${escAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escAttr(meta.description)}" />`,
    missing ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    '<meta property="og:image:type" content="image/jpeg" />',
    `<meta property="og:image:width" content="${SHARE_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${SHARE_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${escAttr(getImageAlt(shareSource(meta), meta.lang, meta.title))}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<meta name="twitter:image:alt" content="${escAttr(getImageAlt(shareSource(meta), meta.lang, meta.title))}" />`,
    GSC_TOKEN && meta.path === '/' ? `<meta name="google-site-verification" content="${escAttr(GSC_TOKEN)}" />` : '',
    `<script type="application/ld+json">${jsonForScript(pageJsonLd(meta))}</script>`,
  ]
  return tags.filter(Boolean).join('\n    ')
}

/** Point the LCP preload at the AVIF candidates the picture element will download. */
function avifPreload(tag) {
  if (!tag || tag.includes('.avif')) return tag
  const rewritten = tag.replace(/imageSrcSet="([^"]*)"/, (_, srcset) => {
    const avif = srcset
      .split(', ')
      .filter((part) => part.includes('/_img/'))
      .map((part) => part.replace(/\.webp(?=[\s?]|$)/, '.avif'))
      .join(', ')
    return `imageSrcSet="${avif}"`
  })
  return rewritten.includes('type=') ? rewritten : rewritten.replace('<link ', '<link type="image/avif" ')
}

/** React stops emitting an image preload once the LCP photo sits inside picture. */
function lcpPreload(html) {
  const existing = html.match(/<link rel="preload" as="image"[^>]*>/)?.[0]
  if (existing) return avifPreload(existing)
  const picture = html.match(
    /<picture><source type="image\/avif" srcSet="([^"]+)" sizes="([^"]+)"\/><img[^>]*fetchPriority="high"/,
  )
  if (!picture) return ''
  return `<link rel="preload" as="image" type="image/avif" imageSrcSet="${picture[1]}" imageSizes="${picture[2]}" fetchPriority="high"/>`
}

/** Start the LCP image before fonts, scripts, and the large JSON-LD block. */
function prioritizeLcp(html) {
  const image = lcpPreload(html)
  const fonts = [...html.matchAll(/[ \t]*<link rel="preload" href="\/fonts\/[^"]+" as="font"[^>]*>\n?/g)].map((match) => match[0])
  let next = html
  const original = html.match(/<link rel="preload" as="image"[^>]*>/)?.[0]
  for (const font of fonts) next = next.replace(font, '')
  if (original) {
    next = next.replace(original, '')
    // Keep one copy in the body so hydration still matches the prerendered tree.
    if (image) next = next.replace('<div id="root">', `<div id="root">${image}`)
  }
  if (image) next = next.replace(/<meta\s+name="viewport"[^>]*>/, (viewport) => `${viewport}\n    ${image}`)
  if (fonts.length) next = next.replace('</head>', `${fonts.join('')}  </head>`)
  return next
}

function buildHtml(meta, body, opts) {
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${LANG_TAG[meta.lang]}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escText(meta.title)}</title>`)
    .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, '')
    .replace(
      '</head>',
      `    ${
        meta.lang === 'th'
          ? '<link rel="preload" href="/fonts/noto-sans-thai-normal-thai.woff2" as="font" type="font/woff2" crossorigin fetchpriority="low" />\n    <link rel="preload" href="/fonts/noto-serif-thai-normal-thai.woff2" as="font" type="font/woff2" crossorigin fetchpriority="low" />\n    '
          : ''
      }${headTags(meta, opts)}\n  </head>`,
    )
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  return prioritizeLcp(html)
}

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' })
turndown.remove(['script', 'style', 'svg', 'button', 'iframe', 'form', 'video', 'noscript'])
turndown.addRule('tourChapters', {
  filter: (node) => node.nodeName === 'BUTTON' && Boolean(node.closest('.tour-chapters')),
  replacement: (_content, node) => Array.from(node.children, (child) => child.textContent.trim()).join(' '),
})
const hasClass = (node, name) => (node.getAttribute?.('class') || '').split(/\s+/).includes(name)
const absoluteHref = (node) => {
  const href = node.getAttribute('href')
  return href.startsWith('/') ? `${SITE_URL}${href}` : href
}

turndown.addRule('galleryThumbs', {
  filter: (node) => node.nodeName === 'BUTTON' && node.classList.contains('gallery-thumb'),
  replacement: (content) => `\n\n${content}\n\n`,
})
turndown.addRule('absoluteLinks', {
  filter: (node) => node.nodeName === 'A' && node.getAttribute('href'),
  replacement: (content, node) => {
    const abs = absoluteHref(node)
    const text = content.trim() || node.getAttribute('aria-label') || ''
    if (!text) return ''
    // A whole card wrapped in one link: keep its blocks and move the link onto the heading.
    if (node.querySelector('h2, h3, h4')) {
      return `\n\n${text.replace(/^(#{2,4}) (.+)$/m, (_, hashes, title) => `${hashes} [${title}](${abs})`)}\n\n`
    }
    if (hasClass(node, 'contact-info-card')) {
      const label = node.querySelector('.contact-info-label').textContent.trim()
      return `- ${label}: [${node.querySelector('strong').textContent.trim()}](${abs})\n`
    }
    const next = node.nextSibling
    const gap = next?.nodeName === 'A' ? (next.getAttribute('aria-label') ? ' · ' : '\n\n') : ''
    return `[${text}](${abs})${gap}`
  },
})
turndown.addRule('contactSocials', {
  filter: (node) => node.nodeName === 'DIV' && hasClass(node, 'contact-info-card'),
  replacement: (content, node) => {
    const label = node.querySelector('.contact-info-label').textContent.trim()
    return `- ${label}: ${content.trim().slice(label.length).trim()}\n\n`
  },
})
turndown.addRule('faqQuestion', {
  filter: 'summary',
  replacement: (_content, node) => `\n\n### ${turndown.escape(node.firstChild.textContent.trim())}\n\n`,
})
turndown.addRule('headingLabel', {
  filter: (node) => hasClass(node, 'section-heading-wave-label'),
  replacement: (content) => `${content.trim()}: `,
})
turndown.addRule('heroName', {
  filter: (node) => hasClass(node, 'hero-name'),
  replacement: (content) => `${content.trim()}:`,
})
turndown.addRule('photoGrid', {
  filter: (node) => node.nodeName === 'BUTTON' && hasClass(node, 'dining-photo-item'),
  replacement: (content) => content,
})
turndown.addRule('tourVideo', {
  filter: 'video',
  replacement: (_content, node) => {
    const src = (node.getAttribute('src') || '').split('?')[0]
    return src ? `\n\n[${node.getAttribute('aria-label') || 'Video'}](${SITE_URL}${src})\n\n` : ''
  },
})
turndown.addRule('relatedVillaButton', {
  filter: (node) => hasClass(node, 'villa-detail-btn') && Boolean(node.closest('.related-villa')),
  replacement: () => '',
})
turndown.addRule('slideCaption', {
  filter: (node) => hasClass(node, 'page-hero-title-swap'),
  replacement: () => '',
})
turndown.addRule('absoluteImages', {
  filter: 'img',
  replacement: (_content, node) => {
    const src = (node.getAttribute('src') || '').split('?')[0]
    // Skip icons and keep only the first photo of a hero slideshow.
    const laterSlide = /hero-slides/.test(node.parentNode.getAttribute('class') || '') && node.parentNode.firstElementChild !== node
    if (!src || hasClass(node, 'point-icon') || laterSlide) return ''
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
    // Start with the page title; the hero photo and kicker follow it.
    .replace(/^([\s\S]+?)\n\n(# [^\n]+)/, '$2\n\n$1')
  const s = siteData.site
  return [
    '---',
    `title: ${JSON.stringify(meta.title)}`,
    `description: ${JSON.stringify(meta.description)}`,
    `url: ${absoluteUrl(meta.path)}`,
    `lang: ${LANG_TAG[meta.lang]}`,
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

/** Text in a Thai or Chinese page that still reads as an English sentence (4+ Latin words). */
const untranslated = new Map()
const latinAllowed = [
  /Casa De Lipe/gi,
  /Pool Villa/g,
  /The (Deck|Red Bar)/g,
  /The KPI Plus/g,
  /\S+@\S+/g,
  /Hoteliers\.Guru/g,
  /88 M\.8 Koh Lipe.*Thailand/g,
]
const missingAlts = []
function checkImageAlts(where, body) {
  for (const [tag] of body.matchAll(/<img\b[^>]*>/g)) {
    const alt = tag.match(/\salt="([^"]*)"/)?.[1]
    if (!alt?.trim()) missingAlts.push(`${where}: ${tag.match(/\ssrc="([^"]*)"/)?.[1] ?? tag}`)
  }
}

function scanUntranslated(meta, body) {
  const text = body
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&[a-z#0-9]+;/gi, ' ')
  for (const raw of text.split('\n')) {
    let line = raw.trim()
    if (!line || /[\u0E00-\u0E7F\u4E00-\u9FFF]/.test(line)) continue
    for (const re of latinAllowed) line = line.replace(re, '')
    if (/(?:[A-Za-z][\w’'-]*[\s,.]+){3,}[A-Za-z]/.test(line)) {
      const key = `${meta.lang}: ${raw.trim()}`
      if (!untranslated.has(key)) untranslated.set(key, meta.path)
    }
  }
}

mkdirSync(path.join(dist, 'og'), { recursive: true })
const shareImages = new Map([...pages, notFoundMeta].map((meta) => [shareImagePath(meta), shareSource(meta)]))
/** Keep the subject in frame where the automatic crop cuts it off. */
const shareCrop = { '/og/exp-island-tour-join.jpg': 'top', '/og/the-red-bar.jpg': 'top' }
for (const [target, source] of shareImages) {
  await sharp(path.join(dist, source))
    .resize(SHARE_IMAGE.width, SHARE_IMAGE.height, {
      fit: 'cover',
      position: shareCrop[target] ?? sharp.strategy.attention,
    })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(dist, target))
}

for (const meta of pages) {
  const body = await render(meta.path)
  const h1Count = body.match(/<h1[\s>]/g)?.length ?? 0
  if (h1Count !== 1) throw new Error(`Expected one <h1> for ${meta.path}, found ${h1Count}`)
  checkImageAlts(meta.path, body)
  if (meta.lang !== 'en') scanUntranslated(meta, body)
  writeFileSync(outFile(meta.path, 'html'), buildHtml(meta, body))
  writeFileSync(outFile(meta.path, 'md'), buildMarkdown(meta, body))
}

const notFoundBody = await render('/__not-found__')
checkImageAlts('404', notFoundBody)
writeFileSync(path.join(dist, '404.html'), buildHtml(notFoundMeta, notFoundBody, { missing: true }))

const galleryImages = gallery.map((item) => item.src.split('?')[0])

/** Content photos on a page. Logos and icons stay out of the image sitemap. */
function imagesIn(html) {
  const found = []
  const seen = new Set()
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (/\b(?:point-icon|logo)\b/.test(tag)) continue
    const src = (tag.match(/\ssrc="([^"]+)"/)?.[1] || '').split('?')[0]
    if (!src.startsWith('/images/') || /\/(?:logo-|icon-|the-kpi-plus)/.test(src) || seen.has(src)) continue
    seen.add(src)
    found.push(src)
  }
  return found
}

function isoDurationSeconds(iso) {
  const match = String(iso).match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return null
  return Number(match[1] || 0) * 3600 + Number(match[2] || 0) * 60 + Number(match[3] || 0)
}

const imagesByPath = new Map()
for (const meta of pages) {
  const html = readFileSync(outFile(meta.path, 'html'), 'utf8')
  const images = imagesIn(html)
  if (meta.basePath === '/gallery') {
    for (const src of galleryImages) if (!images.includes(src)) images.push(src)
  }
  imagesByPath.set(meta.path, images)
}

const tourSeconds = isoDurationSeconds(site.tourDuration)
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
  ...pages.map((p) =>
    [
      `  <url>`,
      `    <loc>${absoluteUrl(p.path)}</loc>`,
      ...alternatesOf(p).map(
        (a) => `    <xhtml:link rel="alternate" hreflang="${LANG_TAG[a.lang]}" href="${absoluteUrl(a.path)}" />`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(p.basePath)}" />`,
      `    <lastmod>${today}</lastmod>`,
      `    <priority>${(p.priority ?? 0.5).toFixed(1)}</priority>`,
      ...(imagesByPath.get(p.path) ?? []).map(
        (src) => `    <image:image><image:loc>${absoluteUrl(src)}</image:loc></image:image>`,
      ),
      ...(p.basePath === '/'
        ? [
            '    <video:video>',
            `      <video:thumbnail_loc>${absoluteUrl(site.tourPoster.split('?')[0])}</video:thumbnail_loc>`,
            '      <video:title>A Day at Casa De Lipe</video:title>',
            '      <video:description>A short walk through Casa De Lipe, from the private beach and pool villas to dinner by the sea as the sun goes down.</video:description>',
            `      <video:content_loc>${absoluteUrl(site.tourVideo.split('?')[0])}</video:content_loc>`,
            tourSeconds ? `      <video:duration>${tourSeconds}</video:duration>` : '',
            '      <video:family_friendly>yes</video:family_friendly>',
            '    </video:video>',
          ].filter(Boolean)
        : []),
      `  </url>`,
    ].join('\n'),
  ),
  '</urlset>',
  '',
].join('\n')
writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)

const enPages = pages.filter((p) => p.lang === 'en')
const md = (p) => `${SITE_URL}${markdownPath(p)}`
const byPrefix = (prefix) => enPages.filter((p) => p.path.startsWith(prefix))
const link = (p, label) => `- [${label ?? p.title.split(' | ')[0]}](${md(p.path)}): ${p.description}`
const page = (p) => enPages.find((x) => x.path === p)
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
  `Every page is also published in Thai under ${SITE_URL}/th and in Simplified Chinese under ${SITE_URL}/zh (for example ${SITE_URL}/th/villas); the links below are the English versions.`,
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
  `- [MCP server card](${SITE_URL}/.well-known/mcp/server-card.json): read-only MCP server at ${SITE_URL}/mcp.php`,
  `- [Sitemap](${SITE_URL}/sitemap.xml)`,
  '',
].join('\n')
writeFileSync(path.join(dist, 'llms.txt'), llms)

writeFileSync(path.join(dist, 'site-data.json'), JSON.stringify(siteData, null, 2))

rmSync(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${pages.length} pages + 404, sitemap.xml, llms.txt, site-data.json`)

if (untranslated.size) {
  console.warn(`\nPossibly untranslated text (${untranslated.size}):`)
  for (const [line, where] of untranslated) console.warn(`  [${where}] ${line}`)
}
if (missingAlts.length) {
  console.error(`\nImages without alt text (${missingAlts.length}), add them to src/i18n/imageAlts.json:`)
  for (const line of missingAlts) console.error(`  ${line}`)
  process.exitCode = 1
}
const missing = missingTranslations()
const missingCount = missing.th.length + missing.zh.length
if (missingCount) {
  console.error(`\nMissing translations in src/i18n/translations.ts (${missingCount}):`)
  for (const lang of ['th', 'zh']) for (const key of missing[lang]) console.error(`  ${lang}: ${JSON.stringify(key)}`)
  process.exitCode = 1
}
