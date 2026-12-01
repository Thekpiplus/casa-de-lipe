import { useCallback, useRef, type PointerEvent as ReactPointerEvent } from 'react'

const SWIPE_THRESHOLD = 48

type Options = {
  enabled: boolean
  length: number
  onChange: (index: number) => void
  onDragStateChange?: (dragging: boolean) => void
}

/** Mouse / touch swipe to change slides (pointer events). */
export function useSlideSwipe({ enabled, length, onChange, onDragStateChange }: Options) {
  const drag = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    moved: false,
  })
  const indexRef = useRef(0)

  const bindIndex = useCallback((index: number) => {
    indexRef.current = index
  }, [])

  const onPointerDown = useCallback(
    (e: ReactPointerEvent) => {
      if (!enabled || length < 2) return
      if (e.button !== 0 && e.pointerType === 'mouse') return
      const target = e.target as HTMLElement
      if (target.closest('a, button, input, textarea, select, label')) return

      drag.current = {
        active: true,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        moved: false,
      }
      onDragStateChange?.(true)
      e.currentTarget.setPointerCapture?.(e.pointerId)
    },
    [enabled, length, onDragStateChange],
  )

  const onPointerMove = useCallback((e: ReactPointerEvent) => {
    if (!drag.current.active || e.pointerId !== drag.current.pointerId) return
    drag.current.lastX = e.clientX
    const dx = e.clientX - drag.current.startX
    const dy = e.clientY - drag.current.startY
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) drag.current.moved = true
  }, [])

  const finish = useCallback(
    (e: ReactPointerEvent) => {
      if (!drag.current.active || e.pointerId !== drag.current.pointerId) return
      const dx = drag.current.lastX - drag.current.startX
      const dy = Math.abs(e.clientY - drag.current.startY)
      const { moved } = drag.current
      drag.current.active = false
      onDragStateChange?.(false)

      try {
        e.currentTarget.releasePointerCapture?.(e.pointerId)
      } catch {
        /* already released */
      }

      if (!moved || Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < dy) return

      const current = indexRef.current
      if (dx < 0) onChange((current + 1) % length)
      else onChange((current - 1 + length) % length)
    },
    [length, onChange, onDragStateChange],
  )

  return {
    bindIndex,
    swipeHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finish,
      onPointerCancel: finish,
    },
  }
}
