import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

/** Limits a callback to one call per animation frame. */
function rafThrottle(callback: () => void) {
  let frame = 0
  return () => {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      callback()
    })
  }
}

/** How far the viewport has travelled through an element, from 0 to 1. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      if (!ref.current) return
      const { top, height } = ref.current.getBoundingClientRect()
      const travelled = -top / (height - window.innerHeight)
      setProgress(Math.min(Math.max(travelled, 0), 1))
    }

    update()
    window.addEventListener('scroll', rafThrottle(update), { passive: true })
    window.addEventListener('resize', rafThrottle(update))

    return () => {
      window.removeEventListener('scroll', rafThrottle(update))
      window.removeEventListener('resize', rafThrottle(update))
    }
  }, [ref])

  return progress
}
