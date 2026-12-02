import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const imagesDir = path.resolve('public/images')
const MAX_EDGE = 1920
const TARGET_QUALITY = 78

const entries = await fs.readdir(imagesDir)
const webps = entries.filter((n) => n.toLowerCase().endsWith('.webp') && !n.includes('.tmp'))

let changed = 0
for (const name of webps) {
  const file = path.join(imagesDir, name)
  let before
  try {
    before = (await fs.stat(file)).size
  } catch {
    continue
  }

  let meta
  try {
    meta = await sharp(file, { failOn: 'none' }).metadata()
  } catch {
    continue
  }

  const w = meta.width || 0
  const h = meta.height || 0
  const needsResize = Math.max(w, h) > MAX_EDGE
  const needsRecompress = before > 450_000 || needsResize
  if (!needsRecompress) continue

  try {
    let pipeline = sharp(file, { failOn: 'none' })
    if (needsResize) {
      pipeline = pipeline.resize({
        width: w >= h ? MAX_EDGE : undefined,
        height: h > w ? MAX_EDGE : undefined,
        fit: 'inside',
        withoutEnlargement: true,
      })
    }

    const buf = await pipeline.webp({ quality: TARGET_QUALITY, alphaQuality: 90, effort: 5 }).toBuffer()
    if (buf.length < before) {
      await fs.writeFile(file, buf)
      changed += 1
      console.log(
        `OPT ${name}: ${Math.round(before / 1024)}KB -> ${Math.round(buf.length / 1024)}KB` +
          (needsResize ? ` (${w}x${h})` : ''),
      )
    }
  } catch (err) {
    console.error(`FAIL ${name}: ${err.message}`)
  }
}

// cleanup leftover tmp files
for (const name of entries.filter((n) => n.includes('.tmp.webp'))) {
  await fs.unlink(path.join(imagesDir, name)).catch(() => {})
}

console.log(`\nOptimized ${changed} files`)
