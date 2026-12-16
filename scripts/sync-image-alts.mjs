import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const IMAGE_DIR = path.join(ROOT, 'public', 'images')
const CURATED_PATH = path.join(ROOT, 'src', 'i18n', 'imageAlts.json')
const GENERATED_PATH = path.join(ROOT, 'src', 'i18n', 'imageAlts.generated.json')

const ROOM_LABEL = {
  'honeymoon-oceanfront-villa-with-private-pool': {
    en: 'Honeymoon Oceanfront Villa With Private Pool',
    th: 'วิลล่าฮันนีมูนโอเชียนฟรอนต์พร้อมสระส่วนตัว',
    zh: '蜜月海滨私人泳池别墅',
  },
  'honeymoon-ocean-view-villa-with-private-pool': {
    en: 'Honeymoon Ocean View Villa With Private Pool',
    th: 'วิลล่าฮันนีมูนวิวทะเลพร้อมสระส่วนตัว',
    zh: '蜜月海景私人泳池别墅',
  },
  'deluxe-ocean-view-villa-with-private-pool': {
    en: 'Deluxe Ocean View Villa With Private Pool',
    th: 'วิลล่าดีลักซ์วิวทะเลพร้อมสระส่วนตัว',
    zh: '豪华海景私人泳池别墅',
  },
  'family-ocean-view-villa-with-private-pool': {
    en: 'Family Ocean View Villa With Private Pool',
    th: 'วิลล่าครอบครัววิวทะเลพร้อมสระส่วนตัว',
    zh: '家庭海景私人泳池别墅',
  },
}

function titleFromFile(file) {
  return file
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
}

function autoAlt(file) {
  const base = file.replace(/\.[^.]+$/, '').toLowerCase()
  const gallery = base.match(/^gallery-(overview|resort|villas|dining)-(\d+)$/)
  if (gallery) {
    const n = Number(gallery[2])
    const cat = gallery[1]
    const thCat =
      cat === 'overview' ? 'ภาพรวม' : cat === 'resort' ? 'รีสอร์ต' : cat === 'villas' ? 'วิลล่า' : 'อาหาร'
    const zhCat =
      cat === 'overview' ? '全景' : cat === 'resort' ? '度假村' : cat === 'villas' ? '别墅' : '餐饮'
    const enCat =
      cat === 'overview' ? 'overview' : cat === 'resort' ? 'resort' : cat === 'villas' ? 'villa' : 'dining'
    return {
      en: `Casa De Lipe ${enCat} gallery photo ${n} on Koh Lipe`,
      th: `ภาพแกลเลอรี${thCat} ที่ Casa De Lipe เกาะหลีเป๊ะ ภาพที่ ${n}`,
      zh: `Casa De Lipe 丽贝岛${zhCat}图库，第 ${n} 张`,
    }
  }

  for (const [slug, names] of Object.entries(ROOM_LABEL)) {
    if (base.startsWith(slug)) {
      const photo = base.match(/photo-(\d+)$/)
      const n = photo ? photo[1] : ''
      return {
        en: `${names.en} at Casa De Lipe on Koh Lipe${n ? `, photo ${n}` : ''}`,
        th: `${names.th} ที่ Casa De Lipe${n ? ` ภาพที่ ${n}` : ''}`,
        zh: `Casa De Lipe ${names.zh}${n ? `，照片 ${n}` : ''}`,
      }
    }
  }

  const dining = base.match(/^(the-deck|the-red-bar)(?:-photo)?-?(\d+)?$/)
  if (dining) {
    const venue = dining[1] === 'the-deck' ? 'The Deck' : 'The Red Bar'
    const n = dining[2]
    return {
      en: `${venue} at Casa De Lipe on Koh Lipe${n ? `, photo ${n}` : ''}`,
      th: `${venue} ที่ Casa De Lipe${n ? ` ภาพที่ ${n}` : ''}`,
      zh: `Casa De Lipe ${venue}${n ? `，照片 ${n}` : ''}`,
    }
  }

  const subject = titleFromFile(file)
  return {
    en: `${subject} at Casa De Lipe on Koh Lipe`,
    th: `${subject} ที่ Casa De Lipe เกาะหลีเป๊ะ`,
    zh: `${subject}，Casa De Lipe 丽贝岛`,
  }
}

function listImages(dir, prefix = '') {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...listImages(full, rel))
    else if (/\.(webp|png|jpe?g|gif|avif)$/i.test(entry.name)) out.push(rel.replace(/\\/g, '/'))
  }
  return out
}

export function syncImageAlts() {
  const curated = JSON.parse(fs.readFileSync(CURATED_PATH, 'utf8'))
  const previous = fs.existsSync(GENERATED_PATH)
    ? JSON.parse(fs.readFileSync(GENERATED_PATH, 'utf8'))
    : {}
  const next = {}
  for (const file of listImages(IMAGE_DIR)) {
    const key = file.split('/').pop()
    if (curated[key] || curated[file]) continue
    next[key] = previous[key] ?? autoAlt(key)
  }
  const json = `${JSON.stringify(next, null, 2)}\n`
  const before = fs.existsSync(GENERATED_PATH) ? fs.readFileSync(GENERATED_PATH, 'utf8') : ''
  if (before !== json) fs.writeFileSync(GENERATED_PATH, json)
  return Object.keys(next).length
}

const isDirect = process.argv[1] && path.normalize(process.argv[1]).endsWith('sync-image-alts.mjs')
if (isDirect) {
  const count = syncImageAlts()
  console.log(`Synced generated alt text for ${count} new image(s).`)
}
