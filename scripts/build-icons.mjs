/**
 * Draws the Casa De Lipe three-wave mark as a vector and writes every browser/app icon from it:
 *   public/favicon.svg, public/favicon.ico (16/32/48), public/icons/*.png, public/site.webmanifest
 * Run `npm run icons` after changing the colours or shape; the outputs are committed.
 * public/icons is skipped by convert-images (iOS and Android need real PNG files).
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const BLUE = '#3b6ab5'
const RED = '#ea1e26'
const PAPER = '#fffcf7'

/** Three sine-wave strokes, crest to crest (three periods in the logo). */
function waves({ size = 64, inset = 6, stroke = 5.2, gap = 15, amplitude = 2.6, periods = 3 }) {
  const left = inset
  const right = size - inset
  const mid = size / 2
  const rows = [
    { y: mid - gap, color: BLUE },
    { y: mid, color: RED },
    { y: mid + gap, color: BLUE },
  ]
  const steps = 72
  return rows
    .map(({ y, color }) => {
      const pts = Array.from({ length: steps + 1 }, (_, i) => {
        const x = left + ((right - left) * i) / steps
        const yy = y - amplitude * Math.cos((i / steps) * periods * 2 * Math.PI)
        return `${x.toFixed(2)} ${yy.toFixed(2)}`
      })
      return `<path d="M${pts.join('L')}" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
    })
    .join('')
}

function svg({ background, scale = 1, ...opts }) {
  const size = 64
  const inner = waves({ size, ...opts })
  const body =
    scale === 1 ? inner : `<g transform="translate(${(size * (1 - scale)) / 2} ${(size * (1 - scale)) / 2}) scale(${scale})">${inner}</g>`
  const bg = background ? `<rect width="${size}" height="${size}" fill="${background}"/>` : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">${bg}${body}</svg>`
}

const png = (markup, px) => sharp(Buffer.from(markup), { density: 72 * Math.ceil(px / 64) * 2 }).resize(px, px).png().toBuffer()

/** ICO container holding PNG images (supported by every browser that still asks for /favicon.ico). */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ px, data }, i) => {
    const e = 6 + i * 16
    header.writeUInt8(px >= 256 ? 0 : px, e)
    header.writeUInt8(px >= 256 ? 0 : px, e + 1)
    header.writeUInt16LE(1, e + 4)
    header.writeUInt16LE(32, e + 6)
    header.writeUInt32LE(data.length, e + 8)
    header.writeUInt32LE(offset, e + 12)
    offset += data.length
  })
  return Buffer.concat([header, ...images.map((i) => i.data)])
}

const tab = svg({})
// Tiny sizes need bolder strokes and less wiggle to stay readable.
const tiny = svg({ inset: 6, stroke: 7, gap: 18, amplitude: 3.2, periods: 2 })
const app = svg({ background: PAPER, scale: 0.8 })
const maskable = svg({ background: PAPER, scale: 0.64 })

const out = (rel, data) => {
  const file = path.join(ROOT, rel)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, data)
  console.log(`[icons] ${rel} (${Math.round(data.length / 1024) || '<1'}KB)`)
}

out('public/favicon.svg', tab)
out(
  'public/favicon.ico',
  ico([
    { px: 16, data: await png(tiny, 16) },
    { px: 32, data: await png(tiny, 32) },
    { px: 48, data: await png(tab, 48) },
  ]),
)
out('public/icons/apple-touch-icon.png', await png(app, 180))
out('public/icons/icon-192.png', await png(app, 192))
out('public/icons/icon-512.png', await png(app, 512))
out('public/icons/icon-maskable-512.png', await png(maskable, 512))
out(
  'public/site.webmanifest',
  `${JSON.stringify(
    {
      name: 'Casa De Lipe Pool Villa',
      short_name: 'Casa De Lipe',
      start_url: '/',
      display: 'browser',
      background_color: PAPER,
      theme_color: '#ffffff',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  )}\n`,
)
