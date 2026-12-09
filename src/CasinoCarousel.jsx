import React, { useEffect, useRef } from 'react'
import games from './casino-games.json'

const providers = ['Pragmatic Play', 'NetEnt']
const rows = providers.map((provider) => games.filter((game) => game.provider === provider))

function cycleWidth(track) {
  return track.children[rows[0].length].offsetLeft - track.firstElementChild.offsetLeft
}

export function CasinoCarousel({ registration }) {
  const section = useRef(null)
  const tracks = useRef([])
  const touch = useRef(null)
  const resumeAt = useRef(0)
  const dragged = useRef(false)

  function startGesture(event) {
    dragged.current = false
    if (event.pointerType === 'mouse') return
    touch.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    resumeAt.current = Infinity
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
    resumeAt.current = performance.now() + 1400
  }

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame = 0
    let last = 0
    let carry = 0
    let idleTimer = 0
    let widths = tracks.current.map(cycleWidth)
    const resize = new ResizeObserver(() => { widths = tracks.current.map(cycleWidth) })
    tracks.current.forEach((track) => resize.observe(track))

    function advance(time) {
      if (last && time >= resumeAt.current && !section.current.matches(':has(:focus-visible)')) {
        carry += Math.min(time - last, 50) * .032
        const distance = Math.floor(carry)
        carry -= distance
        if (distance) {
          tracks.current.forEach((track, index) => {
            const width = widths[index]
            const next = track.scrollLeft + (index === 0 ? distance : -distance)
            if (width) track.scrollLeft = (next % width + width) % width
          })
        }
      }
      last = time
      frame = requestAnimationFrame(advance)
    }

    function sync() {
      cancelAnimationFrame(frame)
      last = 0
      if (visible && !idleTimer && !motion.matches && !document.hidden) {
        frame = requestAnimationFrame(advance)
      }
    }

    function pauseForScroll() {
      cancelAnimationFrame(frame)
      clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        idleTimer = 0
        sync()
      }, 200)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(section.current)
    window.addEventListener('scroll', pauseForScroll, { passive: true })
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      clearTimeout(idleTimer)
      window.removeEventListener('scroll', pauseForScroll)
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <section ref={section} id="casino" className="section casino-section" aria-labelledby="casino-title">
      <h2 id="casino-title" className="wrap">Casino online</h2>
      <a className="wrap casino-rows" href={registration} target="_blank" rel="noopener noreferrer" aria-label="Registrate en Betponcho (abre en una pestaña nueva)"
        onPointerDown={startGesture}
        onPointerMove={trackGesture}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
        onClick={(event) => {
          if (event.detail && dragged.current) event.preventDefault()
        }}
      >
        {rows.map((row, index) => (
          <ul key={providers[index]} className="casino-reel" ref={(track) => { tracks.current[index] = track }} aria-label={providers[index]}>
            {[...row, ...row].map(({ title, file }, position) => {
              const duplicate = position >= row.length
              return (
                <li key={file + position} aria-hidden={duplicate || undefined}>
                  <img src={import.meta.env.BASE_URL + file} alt={duplicate ? '' : title} width="640" height="360" draggable={false} decoding="async" />
                </li>
              )
            })}
          </ul>
        ))}
      </a>
    </section>
  )
}
