import React from 'react'
import { ArrowUpRight, X } from 'lucide-react'
const jurisdictions = [
  { name: 'Salta', platform: 'https://www.betponcho.bet.ar/es/', login: 'https://www.betponcho.bet.ar/es/?profile=open' },
  { name: 'La Rioja', platform: 'https://www.betponcho-larioja.bet.ar/', login: 'https://www.betponcho-larioja.bet.ar/es/?profile=open' },
]

export function JurisdictionDialog({ dialogRef, intent, registration, onClose }) {
  const isLogin = intent === 'login'

  function closeFromBackdrop(event) {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }

  return (
    <dialog ref={dialogRef} className="jurisdiction-dialog" aria-labelledby="jurisdiction-title" aria-describedby="jurisdiction-help" onClose={onClose} onClick={closeFromBackdrop}>
      <div className="jurisdiction-panel">
        <header className="jurisdiction-header">
          <form method="dialog" className="dialog-close">
            <button type="submit" className="close-dialog" aria-label="Cerrar selector" autoFocus>
              <X size={20} aria-hidden="true" />
            </button>
          </form>
          <h2 id="jurisdiction-title">Elegí tu provincia</h2>
        </header>
        <ul className="jurisdiction-options">
          {jurisdictions.map(({ name, platform, login }) => (
            <li key={name}>
              <a className="jurisdiction-link" href={isLogin ? login : platform} target="_blank" rel="noopener noreferrer" onClick={() => dialogRef.current.close()}>
                <span>{name}</span>
                <span className="jurisdiction-arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>
              </a>
            </li>
          ))}
        </ul>
        <p id="jurisdiction-help" className="jurisdiction-register">
          Si no tenés cuenta, registrate{' '}
          <a href={registration} target="_blank" rel="noopener noreferrer" aria-label="Acá, abrir el registro en una pestaña nueva" onClick={() => dialogRef.current.close()}>ACÁ</a>.
        </p>
      </div>
    </dialog>
  )
}
