import { Fragment, type ReactNode } from 'react'

/**
 * Browsers break Thai by dictionary, so place names and compounds that are not in it get
 * split across lines ("เกาะหลี / เป๊ะ"). Wrapping them in a nowrap span keeps each on one
 * line without changing the text itself, so search engines and screen readers see the
 * same words.
 */
const WORDS = [
  'หลีเป๊ะ',
  'อาดัง',
  'ตะรุเตา',
  'อันดามัน',
  'สาหร่าย',
  'นอร์ทพอยต์',
  'ประทับใจ',
  'ประสาทสัมผัส',
  'ประสบการณ์',
  'พระอาทิตย์ตก',
  'พระอาทิตย์',
  'ที่ซึ่ง',
  'รับประทาน',
  'พูลวิลล่า',
  'วิลล่า',
  'ฮันนีมูน',
  'ดีลักซ์',
  'ซูพีเรียร์',
  'คาตามารัน',
  'คายัค',
  'รีสอร์ต',
  'ผู้เข้าพัก',
  'ผู้ใหญ่',
]

const pattern = new RegExp(`(${[...WORDS].sort((a, b) => b.length - a.length).join('|')})`)

export function keepThaiWords(node: ReactNode): ReactNode {
  if (typeof node !== 'string' || !/[\u0E00-\u0E7F]/.test(node)) return node
  const parts = node.split(pattern)
  if (parts.length === 1) return node
  return parts.map((part, i) =>
    i % 2 ? (
      <span className="nowrap" key={i}>
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}
