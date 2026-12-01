import { useEffect, useId, useRef, useState } from 'react'

function guestLabel(n: number) {
  return `${n} ${n === 1 ? 'Adult' : 'Adults'}`
}

type GuestPickerProps = {
  id: string
  value: string
  onChange: (value: string) => void
}

export function GuestPicker({ id, value, onChange }: GuestPickerProps) {
  const panelId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const count = Number(value) || 2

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
        <span className="guest-picker-label">Guests</span>
        <span className="guest-picker-value">
          {guestLabel(count)}
          <span className="guest-picker-caret" aria-hidden="true" />
        </span>
      </button>

      {open ? (
        <div className="guest-picker-panel" id={panelId} role="dialog" aria-label="Guests">
          <p className="guest-picker-title">Guests</p>
          <div className="guest-picker-stepper">
            <button
              type="button"
              className="guest-picker-step"
              aria-label="Fewer guests"
              disabled={count <= 1}
              onClick={() => adjust(-1)}
            >
              −
            </button>
            <div className="guest-picker-count">
              <strong>{count}</strong>
              <span>{count === 1 ? 'Adult' : 'Adults'}</span>
            </div>
            <button
              type="button"
              className="guest-picker-step"
              aria-label="More guests"
              disabled={count >= 6}
              onClick={() => adjust(1)}
            >
              +
            </button>
          </div>
          <button type="button" className="guest-picker-done" onClick={() => setOpen(false)}>
            Done
          </button>
        </div>
      ) : null}
    </div>
  )
}
