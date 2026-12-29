import { useEffect, useRef, useState } from 'react'

/**
 * Tracks which `[data-panel]` descendant is crossing the middle of the
 * viewport. Attach the returned ref to the element that contains the panels.
 */
export function useActivePanel<T extends HTMLElement>() {
  const containerRef = useRef<T>(null)
  const [activePanel, setActivePanel] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActivePanel(Number((entry.target as HTMLElement).dataset.panel))
          }
        }
      },
      // Shrinks the observed area to a line across the middle of the viewport.
      { rootMargin: '-50% 0px -50% 0px' },
    )

    for (const panel of container.querySelectorAll('[data-panel]')) {
      observer.observe(panel)
    }

    return () => observer.disconnect()
  }, [])

  return { containerRef, activePanel }
}
