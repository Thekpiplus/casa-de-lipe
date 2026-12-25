import { useEffect, useId, useRef, useState } from 'react'
import { useT } from '../i18n/useT'

type GuestPickerProps = {
  id: string
  value: string
  onChange: (value: string) => void
}

export function GuestPicker({ id, value, onChange }: GuestPickerProps) {
  const panelId = useId()
  const { t } = useT()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const count = Number(value) || 1
  const unit = count === 1 ? t('Adult') : t('Adults')

  useEffect(() => {
    if (!open) return

    function onPointer(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function adjust(delta: number) {
    const next = Math.min(6, Math.max(1, count + delta))
    onChange(String(next))
  }

  return (
    <div className={`guest-picker${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        id={id}
        type="button"
        className="guest-picker-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="guest-picker-label">{t('Guests')}</span>
        <span className="guest-picker-value">
          {count} {unit}
          <span className="guest-picker-caret" aria-hidden="true" />
        </span>
      </button>

      {open ? (
        <div className="guest-picker-panel" id={panelId} role="dialog" aria-label={t('Guests')}>
          <p className="guest-picker-title">{t('Guests')}</p>
          <div className="guest-picker-stepper">
            <button
              type="button"
              className="guest-picker-step"
              aria-label={t('Fewer guests')}
              disabled={count <= 1}
              onClick={() => adjust(-1)}
            >
              −
            </button>
            <div className="guest-picker-count">
              <strong>{count}</strong>
              <span>{unit}</span>
            </div>
            <button
              type="button"
              className="guest-picker-step"
              aria-label={t('More guests')}
              disabled={count >= 6}
              onClick={() => adjust(1)}
            >
              +
            </button>
          </div>
          <button type="button" className="guest-picker-done" onClick={() => setOpen(false)}>
            {t('Done')}
          </button>
        </div>
      ) : null}
    </div>
  )
}
