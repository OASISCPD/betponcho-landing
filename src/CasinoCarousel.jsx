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

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame = 0
    let last = 0
    let carry = 0

    function advance(time) {
      if (last && !section.current.matches(':focus-within')) {
        carry += Math.min(time - last, 50) * .032
        const distance = Math.floor(carry)
        carry -= distance
        if (distance) {
          tracks.current.forEach((track, index) => {
            const width = cycleWidth(track)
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
      if (visible && !motion.matches && !document.hidden) {
        frame = requestAnimationFrame(advance)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(section.current)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <section ref={section} id="casino" className="section casino-section" aria-labelledby="casino-title">
      <h2 id="casino-title" className="wrap">Casino online</h2>
      <a className="wrap casino-rows" href={registration} target="_blank" rel="noopener noreferrer" aria-label="Registrate en Betponcho (abre en una pestaña nueva)">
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
