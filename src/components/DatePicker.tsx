import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { resortToday } from '../dates'
import type { Lang } from '../i18n/paths'
import { useT } from '../i18n/useT'

const WEEKDAYS: Record<Lang, string[]> = {
  en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  th: ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'],
  zh: ['日', '一', '二', '三', '四', '五', '六'],
}

const LOCALE: Record<Lang, string> = { en: 'en-GB', th: 'th-TH', zh: 'zh-CN' }

function parseISO(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function toISO(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function formatDisplay(iso: string, lang: Lang) {
  return parseISO(iso).toLocaleDateString(LOCALE[lang], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function monthLabel(date: Date, lang: Lang) {
  return date.toLocaleDateString(LOCALE[lang], { month: 'long', year: 'numeric' })
}

type DatePickerProps = {
  id: string
  label: string
  value: string
  min?: string
  onChange: (value: string) => void
}

export function DatePicker({ id, label, value, min, onChange }: DatePickerProps) {
  const panelId = useId()
  const { t, lang } = useT()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const selected = value ? parseISO(value) : null
  const minDate = min ? startOfDay(parseISO(min)) : null
  const [view, setView] = useState(() => selected ?? new Date())

  const wasOpenRef = useRef(false)
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      const base = value ? parseISO(value) : new Date()
      setView(new Date(base.getFullYear(), base.getMonth(), 1))
    }
    wasOpenRef.current = open
  }, [open, value])

  useEffect(() => {
    if (!open) return

    function onPointer(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const cells = useMemo(() => {
    const year = view.getFullYear()
    const month = view.getMonth()
    const first = new Date(year, month, 1)
    const startPad = first.getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const items: Array<{ key: string; date: Date | null; iso: string; disabled: boolean; selected: boolean; today: boolean }> = []

    for (let i = 0; i < startPad; i++) {
      items.push({ key: `e-${i}`, date: null, iso: '', disabled: true, selected: false, today: false })
    }

    const today = resortToday()
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const iso = toISO(date)
      const disabled = Boolean(minDate && date < minDate)
      items.push({
        key: iso,
        date,
        iso,
        disabled,
        selected: Boolean(selected && toISO(selected) === iso),
        today: today === iso,
      })
    }

    return items
  }, [view, minDate, selected])

  function pick(iso: string) {
    onChange(iso)
    setOpen(false)
  }

  function shiftMonth(delta: number) {
    setView((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1))
  }

  return (
    <div className={`date-picker${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        id={id}
        type="button"
        className="date-picker-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        data-iso={value}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="date-picker-label">{label}</span>
        <span className="date-picker-value">{value ? formatDisplay(value, lang) : t('Select date')}</span>
      </button>

      {open ? (
        <div className="date-picker-panel" id={panelId} role="dialog" aria-label={label}>
          <div className="date-picker-head">
            <button
              type="button"
              className="date-picker-nav"
              aria-label={t('Previous month')}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                shiftMonth(-1)
              }}
            >
              ‹
            </button>
            <p className="date-picker-month">{monthLabel(view, lang)}</p>
            <button
              type="button"
              className="date-picker-nav"
              aria-label={t('Next month')}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                shiftMonth(1)
              }}
            >
              ›
            </button>
          </div>

          <div className="date-picker-weekdays">
            {WEEKDAYS[lang].map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="date-picker-grid">
            {cells.map((cell) =>
              cell.date ? (
                <button
                  key={cell.key}
                  type="button"
                  className={[
                    'date-picker-day',
                    cell.selected ? 'is-selected' : '',
                    cell.today ? 'is-today' : '',
                    cell.disabled ? 'is-disabled' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  disabled={cell.disabled}
                  onClick={() => pick(cell.iso)}
                >
                  {cell.date.getDate()}
                </button>
              ) : (
                <span key={cell.key} className="date-picker-day is-empty" />
              ),
            )}
          </div>
        </div>
      ) : null}
    </div>
  )
}
