import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type Lenis from 'lenis'

/** Soft momentum scroll — desktop wheel feels closer to mobile/tablet inertia. */
export function SmoothScroll() {
  const location = useLocation()

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse) return

    let disposed = false
    let instance: Lenis | undefined

    void Promise.all([import('lenis'), import('lenis/dist/lenis.css')]).then(([mod]) => {
      if (disposed) return
      const lenis = new mod.default({
        autoRaf: true,
        // Lerp (not duration) = continuous inertia, closer to touch devices
        lerp: 0.068,
        smoothWheel: true,
        syncTouch: true,
        syncTouchLerp: 0.068,
        touchInertiaExponent: 1.25,
        // Softer wheel steps so momentum can coast
        wheelMultiplier: 0.82,
        touchMultiplier: 1.35,
        overscroll: false,
        anchors: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      })
      instance = lenis
      ;(window as Window & { __lenis?: Lenis }).__lenis = lenis
    })

    return () => {
      disposed = true
      instance?.destroy()
      delete (window as Window & { __lenis?: Lenis }).__lenis
    }
  }, [])

  useEffect(() => {
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [location.pathname])

  return null
}
