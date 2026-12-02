import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const imagesDir = path.resolve('public/images')
const exts = new Set(['.jpg', '.jpeg', '.png'])
const MAX_EDGE = 1920

async function convertFile(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  if (!exts.has(ext)) return null
  const outPath = filePath.slice(0, -ext.length) + '.webp'
  const input = sharp(filePath, { failOn: 'none' })
  const meta = await input.metadata()
  const w = meta.width || 0
  const h = meta.height || 0
  const isPng = ext === '.png'
  let pipeline = sharp(filePath, { failOn: 'none' })
  if (Math.max(w, h) > MAX_EDGE) {
    pipeline = pipeline.resize({
      width: w >= h ? MAX_EDGE : undefined,
      height: h > w ? MAX_EDGE : undefined,
      fit: 'inside',
      withoutEnlargement: true,
    })
  }
  const buf = await pipeline
    .webp({
      quality: isPng && meta.hasAlpha ? 90 : 78,
      alphaQuality: 90,
      effort: 5,
    })
    .toBuffer()
  await fs.writeFile(outPath, buf)
  const inStat = await fs.stat(filePath)
  return {
    from: path.basename(filePath),
    to: path.basename(outPath),
    before: inStat.size,
    after: buf.length,
  }
}

const entries = await fs.readdir(imagesDir)
const targets = entries
  .filter((name) => exts.has(path.extname(name).toLowerCase()))
  .map((name) => path.join(imagesDir, name))

let ok = 0
let fail = 0
let saved = 0
for (const file of targets) {
  try {
    const result = await convertFile(file)
    if (!result) continue
    ok += 1
    saved += result.before - result.after
    console.log(`OK ${result.from} -> ${result.to} (${Math.round(result.after / 1024)}KB)`)
  } catch (err) {
    fail += 1
    console.error(`FAIL ${path.basename(file)}: ${err.message}`)
  }
}

console.log(`\nConverted ${ok}/${targets.length}, failed ${fail}, saved ${Math.round(saved / 1024 / 1024)}MB`)
