import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const imagesDir = path.resolve('public/images')
const remotes = [
  { id: '2348', ext: 'png', out: 'logo-casa.webp' },
  { id: '2349', ext: 'jpg', out: 'about-architecture.webp' },
  { id: '2350', ext: 'jpg', out: 'gallery-hero.webp' },
  { id: '2472', ext: 'jpg', out: 'staff.webp' },
  { id: '2469', ext: 'jpg', out: 'wedding-western.webp' },
  { id: '2470', ext: 'jpg', out: 'wedding-thai.webp' },
  { id: '2597x800x600', ext: 'jpg', out: 'story.webp' },
]

for (const item of remotes) {
  const url = `https://www.casadelipe.com/images/${item.id}.${item.ext}`
  const outPath = path.join(imagesDir, item.out)
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    await sharp(buf, { failOn: 'none' })
      .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82, alphaQuality: 90, effort: 5 })
      .toFile(outPath)
    const size = (await fs.stat(outPath)).size
    console.log(`OK ${item.out} from ${url} (${Math.round(size / 1024)}KB)`)
  } catch (err) {
    console.error(`FAIL ${item.out}: ${err.message}`)
  }
}
