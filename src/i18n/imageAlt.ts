import catalog from './imageAlts.json'
import generated from './imageAlts.generated.json'
import type { Lang } from './LanguageContext'

export type LocalizedAlt = { en: string; th: string; zh: string }

const CURATED = catalog as Record<string, LocalizedAlt>
const GENERATED = generated as Record<string, LocalizedAlt>

const ROOM_LABEL: Record<string, LocalizedAlt> = {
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

export function imageFileName(src: string) {
  const clean = src.split('?')[0] ?? src
  return clean.split('/').pop() || clean
}

function titleFromFile(file: string) {
  return file
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
}

export function autoImageAlt(src: string, lang: Lang, hint?: string): string {
  const file = imageFileName(src)
  const base = file.replace(/\.[^.]+$/, '').toLowerCase()

  const gallery = base.match(/^gallery-(overview|resort|villas|dining)-(\d+)$/)
  if (gallery) {
    const n = Number(gallery[2])
    const cat = gallery[1]
    if (lang === 'th') {
      const thCat =
        cat === 'overview' ? 'ภาพรวม' : cat === 'resort' ? 'รีสอร์ต' : cat === 'villas' ? 'วิลล่า' : 'อาหาร'
      return `ภาพแกลเลอรี${thCat} ที่ Casa De Lipe เกาะหลีเป๊ะ ภาพที่ ${n}`
    }
    if (lang === 'zh') {
      const zhCat =
        cat === 'overview' ? '全景' : cat === 'resort' ? '度假村' : cat === 'villas' ? '别墅' : '餐饮'
      return `Casa De Lipe 丽贝岛${zhCat}图库，第 ${n} 张`
    }
    const enCat =
      cat === 'overview' ? 'overview' : cat === 'resort' ? 'resort' : cat === 'villas' ? 'villa' : 'dining'
    return `Casa De Lipe ${enCat} gallery photo ${n} on Koh Lipe`
  }

  for (const [slug, names] of Object.entries(ROOM_LABEL)) {
    if (base.startsWith(slug)) {
      const photo = base.match(/photo-(\d+)$/)
      const n = photo ? photo[1] : ''
      if (lang === 'th') return `${names.th} ที่ Casa De Lipe${n ? ` ภาพที่ ${n}` : ''}`
      if (lang === 'zh') return `Casa De Lipe ${names.zh}${n ? `，照片 ${n}` : ''}`
      return `${names.en} at Casa De Lipe on Koh Lipe${n ? `, photo ${n}` : ''}`
    }
  }

  const dining = base.match(/^(the-deck|the-red-bar)(?:-photo)?-?(\d+)?$/)
  if (dining) {
    const venue = dining[1] === 'the-deck' ? 'The Deck' : 'The Red Bar'
    const n = dining[2]
    if (lang === 'th') return `${venue} ที่ Casa De Lipe${n ? ` ภาพที่ ${n}` : ''}`
    if (lang === 'zh') return `Casa De Lipe ${venue}${n ? `，照片 ${n}` : ''}`
    return `${venue} at Casa De Lipe on Koh Lipe${n ? `, photo ${n}` : ''}`
  }

  const subject = hint?.trim() || titleFromFile(file)
  if (lang === 'th') return `${subject} ที่ Casa De Lipe เกาะหลีเป๊ะ`
  if (lang === 'zh') return `${subject}，Casa De Lipe 丽贝岛`
  return `${subject} at Casa De Lipe on Koh Lipe`
}

export function getImageAlt(src: string | undefined, lang: Lang, hint?: string) {
  if (!src) return autoImageAlt('casa-de-lipe.webp', lang, hint)
  const file = imageFileName(src)
  const entry = CURATED[file] ?? GENERATED[file]
  if (entry?.[lang]) return entry[lang]
  return autoImageAlt(src, lang, hint)
}
