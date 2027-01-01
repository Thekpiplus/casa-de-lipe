import { startTransition, useEffect, useState } from 'react'

/** True after the high-priority image has loaded, so later slides do not compete with LCP. */
export function useAfterPriorityImage(selector: string) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const img = document.querySelector<HTMLImageElement>(selector)
    if (!img) {
      setReady(true)
      return
    }
    let timer = 0
    const done = () => {
      const idle = window.requestIdleCallback
      const markReady = () => startTransition(() => setReady(true))
      // requestIdleCallback timeout is a maximum wait, so delay the next slides with a timer.
      timer = window.setTimeout(() => {
        if (typeof idle === 'function') idle(markReady, { timeout: 800 })
        else markReady()
      }, 4500)
    }
    if (img.complete && img.naturalWidth > 0) {
      done()
      return () => window.clearTimeout(timer)
    }
    img.addEventListener('load', done, { once: true })
    img.addEventListener('error', done, { once: true })
    return () => {
      window.clearTimeout(timer)
      img.removeEventListener('load', done)
      img.removeEventListener('error', done)
    }
  }, [selector])

  return ready
}
