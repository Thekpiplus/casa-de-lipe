/**
 * Converts every PNG/JPEG/GIF/BMP/TIFF/AVIF under public/ and src/assets/ to WebP,
 * deletes the original and rewrites references to it in src/, scripts/ and index.html.
 *
 * Quality: lossless for PNG/GIF/BMP/TIFF (pixel-identical); JPEG/AVIF are already lossy,
 * so they are re-encoded at quality 95 with no resizing, which keeps them visually identical.
 *
 * Runs before `npm run dev` / `npm run build`, and on files added while the dev server runs.
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = process.cwd()
const IMAGE_DIRS = ['public', 'src/assets'].map((d) => path.join(ROOT, d))
const REFERENCE_DIRS = ['src', 'scripts'].map((d) => path.join(ROOT, d))
const REFERENCE_FILES = [path.join(ROOT, 'index.html')]
const CONVERTIBLE = /\.(png|jpe?g|gif|bmp|tiff?|avif)$/i
const LOSSLESS = /\.(png|gif|bmp|tiff?)$/i
const TEXT_FILE = /\.(tsx?|mjs|cjs|js|json|css|html|md)$/i

/** App icons must stay PNG for iOS and Android (see build-icons.mjs). */
const KEEP_FORMAT_DIRS = [path.join(ROOT, 'public', 'icons')]
/** Responsive copies, including AVIF, are generated and must not be converted back to WebP. */
const SKIP_DIRS = [path.join(ROOT, 'public', '_img')]

function walk(dir, match) {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (KEEP_FORMAT_DIRS.includes(full) || SKIP_DIRS.includes(full)) continue
    if (entry.isDirectory()) out.push(...walk(full, match))
    else if (match.test(entry.name)) out.push(full)
  }
  return out
}

async function toWebp(file) {
  const out = file.replace(CONVERTIBLE, '.webp')
  if (fs.existsSync(out)) throw new Error(`${path.relative(ROOT, out)} already exists`)
  const lossless = LOSSLESS.test(file)
  const animated = /\.gif$/i.test(file)
  await sharp(file, { animated, failOn: 'none' })
    .rotate()
    .webp(lossless ? { lossless: true, effort: 6 } : { quality: 95, smartSubsample: true, effort: 6 })
    .toFile(out)
  const before = fs.statSync(file).size
  const after = fs.statSync(out).size
  fs.unlinkSync(file)
  return { from: path.basename(file), to: path.basename(out), before, after, lossless }
}

function rewriteReferences(renames) {
  if (!renames.length) return []
  const files = [...REFERENCE_DIRS.flatMap((d) => walk(d, TEXT_FILE)), ...REFERENCE_FILES].filter(
    (f) => fs.existsSync(f) && !f.endsWith(`${path.sep}convert-images.mjs`),
  )
  const patterns = renames.map(({ from, to }) => ({
    re: new RegExp(`(?<![\\w.-])${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w.-])`, 'g'),
    to,
  }))
  const changed = []
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8')
    let next = text
    for (const { re, to } of patterns) next = next.replace(re, to)
    if (next !== text) {
      fs.writeFileSync(file, next)
      changed.push(path.relative(ROOT, file))
    }
  }
  return changed
}

export async function convertImages(files = IMAGE_DIRS.flatMap((d) => walk(d, CONVERTIBLE))) {
  const renames = []
  for (const file of files) {
    if (!CONVERTIBLE.test(file) || !fs.existsSync(file)) continue
    if ([...KEEP_FORMAT_DIRS, ...SKIP_DIRS].some((dir) => path.resolve(file).startsWith(dir + path.sep))) continue
    try {
      const r = await toWebp(file)
      renames.push(r)
      console.log(
        `[webp] ${path.relative(ROOT, file)} -> ${r.to} (${Math.round(r.before / 1024)}KB -> ${Math.round(r.after / 1024)}KB, ${r.lossless ? 'lossless' : 'q95'})`,
      )
    } catch (err) {
      console.error(`[webp] FAILED ${path.relative(ROOT, file)}: ${err.message}`)
      process.exitCode = 1
    }
  }
  const updated = rewriteReferences(renames)
  if (updated.length) console.log(`[webp] Updated references in: ${updated.join(', ')}`)
  return renames.length
}

const isDirect = process.argv[1] && path.normalize(process.argv[1]).endsWith('convert-images.mjs')
if (isDirect) {
  const count = await convertImages()
  if (!count) console.log('[webp] All images are already WebP.')
}
