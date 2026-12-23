import React, { useEffect, useRef, useState } from 'react'
import { SectionTitle } from './SectionTitle'
import games from './casino-games.json'

const providers = ['Pragmatic Play', 'NetEnt']
const rows = providers.map((provider) => games.filter((game) => game.provider === provider))

export function CasinoCarousel({ onRegister }) {
  const section = useRef(null)
  const touch = useRef(null)
  const dragged = useRef(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [])

  function startGesture(event) {
    dragged.current = false
    if (event.pointerType !== 'mouse') {
      touch.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    }
  }

  function trackGesture(event) {
    const start = touch.current
    if (start?.id === event.pointerId && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) {
      dragged.current = true
    }
  }

  function endGesture(event) {
    if (touch.current?.id !== event.pointerId) return
    if (event.type === 'pointercancel') dragged.current = true
    touch.current = null
  }

  return (
    <section ref={section} id="casino" tabIndex={-1} className="section casino-section" aria-labelledby="casino-title">
      <h2 id="casino-title" className="wrap"><SectionTitle>Casino online</SectionTitle></h2>
      <div
        className="wrap casino-rows"
        data-moving={visible}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-label="Registrate en Betponcho"
        onPointerDown={startGesture}
        onPointerMove={trackGesture}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
        onClick={(event) => {
          if (!event.detail || !dragged.current) onRegister(event)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') event.preventDefault()
        }}
        onKeyUp={(event) => {
          if (event.key === 'Enter' || event.key === ' ') onRegister(event)
        }}
      >
        {rows.map((row, index) => (
          <div key={providers[index]} className="casino-reel">
            <div className="casino-belt">
              {[false, true].map((duplicate) => (
                <ul key={String(duplicate)} className="casino-strip" aria-hidden={duplicate || undefined} aria-label={duplicate ? undefined : providers[index]}>
                  {row.map(({ title, file }) => (
                    <li key={file}>
                      <img src={import.meta.env.BASE_URL + file} alt={duplicate ? '' : title} width="640" height="360" draggable={false} decoding="async" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
