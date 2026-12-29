import { useEffect } from 'react'
import type { RefObject } from 'react'

const STEPS: Record<string, number> = { j: 1, k: -1 }

/** Moves to the next panel with J and the previous one with K. */
export function usePanelKeys(
  containerRef: RefObject<HTMLElement | null>,
  activePanel: number,
) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return

      const step = STEPS[event.key.toLowerCase()]
      if (!step) return

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      containerRef.current
        ?.querySelector(`[data-panel="${activePanel + step}"]`)
        ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [containerRef])
}
