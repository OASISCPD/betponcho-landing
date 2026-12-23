import React, { useLayoutEffect, useRef } from 'react'

export function SectionTitle({ children }) {
  const title = useRef(null)
  const label = useRef(null)
  const accent = useRef(null)

  useLayoutEffect(() => {
    const container = title.current
    const text = label.current
    const decoration = accent.current
    function positionAccent() {
      const range = document.createRange()
      range.selectNodeContents(text)
      const lines = Array.from(range.getClientRects())
      if (!lines.length) return

      // Prefer the final line when the two widths are effectively equal.
      const shortest = lines.reduce((best, line) => line.width <= best.width + 0.5 ? line : best)
      const bounds = container.getBoundingClientRect()
      decoration.style.left = `${shortest.right - bounds.left}px`
      decoration.style.top = `${(shortest.top + shortest.bottom) / 2 - bounds.top}px`
      decoration.style.visibility = 'visible'
    }

    positionAccent()
    const observer = new ResizeObserver(positionAccent)
    observer.observe(container)
    observer.observe(container.parentElement)
    document.fonts.addEventListener('loadingdone', positionAccent)
    return () => {
      observer.disconnect()
      document.fonts.removeEventListener('loadingdone', positionAccent)
    }
  }, [children])

  return (
    <span className="section-title" ref={title}>
      <span className="section-title-plate" ref={label}>{children}</span>
      <span className="section-title-accent" ref={accent} aria-hidden="true" />
    </span>
  )
}
