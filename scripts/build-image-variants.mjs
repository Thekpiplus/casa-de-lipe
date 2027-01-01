/**
 * Builds smaller copies of every photo in public/images so phones and tablets can download
 * a size that fits their screen instead of the full-size original.
 *
 *   public/images/gallery/foo.webp (1920px) -> public/_img/gallery/foo-480.webp, -960, -1440
 *   plus matching .avif copies so phones can download a smaller LCP file.
 *
 * public/_img is generated (git-ignored). src/data/image-variants.json lists, for each image,
 * the widths that exist plus the original width; SiteImage turns that into a srcset.
 * Variants are only rebuilt when the original's contents change (tracked in .cache/,
 * so a restored CI cache stays valid even though checkout resets file times).
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const IMAGE_DIR = path.join(ROOT, 'public', 'images')
const OUT_DIR = path.join(ROOT, 'public', '_img')
const MANIFEST = path.join(ROOT, 'src', 'data', 'image-variants.json')
const SIZES = path.join(ROOT, 'src', 'data', 'image-size.json')
const HASHES = path.join(ROOT, '.cache', 'image-variants-hashes.json')
const AVIF_HASHES = path.join(ROOT, '.cache', 'image-avif-hashes.json')
const WIDTHS = [480, 720, 960, 1440]
const ENCODE = { quality: 82, smartSubsample: true, effort: 5 }
/** Mobile LCP uses 720px; desktop LCP uses 1440px. Those copies are compressed harder. */
const QUALITY_BY_WIDTH = { 720: 42, 1440: 62 }
/** AVIF is the file phones actually download for photos with a srcset. */
const AVIF_QUALITY_BY_WIDTH = { 480: 42, 720: 38, 960: 45, 1440: 48 }
const AVIF_ENCODE = { effort: 4 }

function encodeFor(width) {
  return { ...ENCODE, quality: QUALITY_BY_WIDTH[width] ?? ENCODE.quality }
}

function avifEncodeFor(width) {
  return { ...AVIF_ENCODE, quality: AVIF_QUALITY_BY_WIDTH[width] ?? 50 }
}
/** Icons and logos are already small enough to ship as-is. */
const MIN_SOURCE_WIDTH = 720

function walk(dir, exts = ['.webp']) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return walk(full, exts)
    return exts.some((ext) => entry.name.endsWith(ext)) ? [full] : []
  })
}

function variantPath(file, width, ext = 'webp') {
  const rel = path.relative(IMAGE_DIR, file).replace(/\.webp$/, `-${width}.${ext}`)
  return path.join(OUT_DIR, rel)
}

function readHashes(file = HASHES) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch {
    return {}
  }
}

export async function buildImageVariants() {
  const manifest = {}
  const sizes = {}
  const expected = new Set()
  const previous = readHashes()
  const previousAvif = readHashes(AVIF_HASHES)
  const hashes = {}
  const avifHashes = {}
  let built = 0

  for (const file of walk(IMAGE_DIR).sort()) {
    const { width, height } = await sharp(file).metadata()
    const url = `/${path.relative(path.join(ROOT, 'public'), file).replace(/\\/g, '/')}`
    if (width && height) sizes[url] = [width, height]
    if (!width || width < MIN_SOURCE_WIDTH) continue
    const widths = WIDTHS.filter((w) => w < width * 0.9)
    const key = path.relative(IMAGE_DIR, file).replace(/\\/g, '/')
    const bytes = fs.readFileSync(file)
    const hash = crypto
      .createHash('sha1')
      .update(bytes)
      .update(JSON.stringify({ ENCODE, QUALITY_BY_WIDTH }))
      .digest('hex')
    const avifHash = crypto
      .createHash('sha1')
      .update(bytes)
      .update(JSON.stringify({ AVIF_ENCODE, AVIF_QUALITY_BY_WIDTH }))
      .digest('hex')
    hashes[key] = hash
    avifHashes[key] = avifHash
    for (const w of widths) {
      const out = variantPath(file, w)
      const avifOut = variantPath(file, w, 'avif')
      expected.add(out)
      expected.add(avifOut)
      fs.mkdirSync(path.dirname(out), { recursive: true })
      if (!(previous[key] === hash && fs.existsSync(out))) {
        await sharp(file).resize({ width: w }).webp(encodeFor(w)).toFile(out)
        built++
      }
      if (!(previousAvif[key] === avifHash && fs.existsSync(avifOut))) {
        await sharp(file).resize({ width: w }).avif(avifEncodeFor(w)).toFile(avifOut)
        built++
      }
    }
    manifest[url] = [...widths, width]
  }

  for (const stale of walk(OUT_DIR, ['.webp', '.avif'])) {
    if (!expected.has(stale)) fs.unlinkSync(stale)
  }
  fs.mkdirSync(path.dirname(HASHES), { recursive: true })
  fs.writeFileSync(HASHES, JSON.stringify(hashes))
  fs.writeFileSync(AVIF_HASHES, JSON.stringify(avifHashes))

  const json = `${JSON.stringify(manifest, null, 2)}\n`
  if (!fs.existsSync(MANIFEST) || fs.readFileSync(MANIFEST, 'utf8') !== json) fs.writeFileSync(MANIFEST, json)
  const sizeJson = `${JSON.stringify(sizes, null, 2)}\n`
  if (!fs.existsSync(SIZES) || fs.readFileSync(SIZES, 'utf8') !== sizeJson) fs.writeFileSync(SIZES, sizeJson)

  console.log(`[variants] ${Object.keys(manifest).length} images, ${built} sizes built`)
  return built
}

const isDirect = process.argv[1] && path.normalize(process.argv[1]).endsWith('build-image-variants.mjs')
if (isDirect) await buildImageVariants()
