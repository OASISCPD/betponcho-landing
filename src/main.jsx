import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUp, ArrowUpRight, Gamepad2, Goal, LogIn, Play, Plus } from 'lucide-react'
import { SportIcon } from './SportIcon'
import { CasinoCarousel } from './CasinoCarousel'
import { JurisdictionDialog } from './JurisdictionDialog'
import logo from './betponcho.png'
import stadium from './estadio.jpg'
import appleLogo from './apple.svg'
import appArtwork from './app-betponcho.jpg'
import responsibleGraphic from './juego-responsable-banner.png'
import './style.css'

const registration = 'https://registro.betponcho.bet.ar/'
const regulator = 'https://www.enrejasalta.com.ar/aplicacion/vista/noticiagrande.php?ID=111'
const help = 'https://www.enrejasalta.com.ar/'
const responsibleGaming = 'https://juegoresponsable.com.ar/'
const ajalar = 'https://ajalar.com.ar/sitio/'
const hasAppleGlyph = /^(Mac|iPhone|iPad|iPod)/.test(navigator.platform)
const androidApp = 'https://android.codeideally.com/v2/mp/prod/18772180/app.apk'
const appTutorial = 'https://www.youtube.com/watch?v=pDkBnViqi1E'
const sports = [
  ['Fútbol', '01-futbol.webp'],
  ['Básquet', '02-basquet.webp'],
  ['Tenis', '03-tenis.webp'],
  ['eSports', '04-esports.webp'],
  ['UFC', '05-ufc.webp'],
  ['Rugby', '06-rugby.webp'],
  ['Boxeo', '07-boxeo.webp'],
  ['Automovilismo', '08-automovilismo.webp'],
  ['Golf', '09-golf.webp'],
  ['Vóley', '10-voley.webp'],
]

const mobileSections = [
  ['casino', 'Casino'],
  ['deportes', 'Deportes'],
  ['app', 'App'],
  ['nosotros', 'Betponcho'],
]

function scrollToSection(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const { hash } = event.currentTarget
  const section = document.getElementById(hash.slice(1))
  if (!section) return

  event.preventDefault()
  if (location.hash !== hash) history.pushState(null, '', hash)
  section.focus({ preventScroll: true })
  section.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function MobileSectionNav() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const sections = mobileSections.map(([id]) => document.getElementById(id))
    const visible = new Set()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target)
        else visible.delete(target)
      })
      setActive(sections.find((section) => visible.has(section))?.id ?? null)
    }, { rootMargin: '-10% 0px -75% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="mobile-section-nav" aria-label="Secciones de Betponcho">
      {mobileSections.map(([id, label]) => (
        <a key={id} href={'#' + id} onClick={scrollToSection} aria-current={active === id ? 'location' : undefined}>{label}</a>
      ))}
    </nav>
  )
}
function ExternalLink({ href, children, className = '', ref }) {
  return <a ref={ref} className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={18} aria-hidden="true" /></a>
}

function FaqSection() {
  const questions = [
    ['¿Cómo creo mi cuenta?', <>Usá el <ExternalLink className="text-link" href={registration}>registro único de Betponcho</ExternalLink> para crear tu cuenta.</>],
    ['¿Por qué tengo que elegir una provincia?', <>El acceso a Betponcho depende de tu jurisdicción. Al elegir <strong>Empezá a jugar</strong> o <strong>Iniciar sesión</strong>, seleccioná Salta o La Rioja para ir a la plataforma correspondiente.</>],
    ['¿Cómo instalo la app en Android?', <>Descargá el APK desde la <a className="text-link" href="#app" onClick={scrollToSection}>sección App</a> y seguí los pasos del tutorial de instalación.</>],
    ['¿Dónde encuentro información sobre juego responsable?', <>Consultá los <a className="text-link" href="#juego-responsable" onClick={scrollToSection}>recursos de juego responsable</a> de la landing o visitá <ExternalLink className="text-link" href={responsibleGaming}>Juego Responsable</ExternalLink>.</>],
  ]

  return (
    <section id="preguntas" tabIndex={-1} className="wrap section faq-section" aria-labelledby="faq-title">
      <h2 id="faq-title">Preguntas frecuentes</h2>
      <div className="faq-list">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<Plus size={22} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function App() {
  const selector = useRef(null)
  const trigger = useRef(null)
  const [intent, setIntent] = useState('platform')
  const hero = useRef(null)
  const header = useRef(null)
  const heroRegistration = useRef(null)
  const [showRegistrationDock, setShowRegistrationDock] = useState(false)

  useEffect(() => {
    const topBar = header.current
    const registrationButton = heroRegistration.current
    let observer

    function observeRegistration() {
      observer?.disconnect()
      const headerHeight = Math.ceil(topBar.getBoundingClientRect().height)
      observer = new IntersectionObserver(([entry]) => {
        setShowRegistrationDock(entry.boundingClientRect.bottom <= headerHeight)
      }, { rootMargin: `-${headerHeight}px 0px 0px 0px` })
      observer.observe(registrationButton)
    }

    const resize = new ResizeObserver(observeRegistration)
    resize.observe(topBar)
    observeRegistration()
    return () => {
      resize.disconnect()
      observer?.disconnect()
    }
  }, [])
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setShowBackToTop(entry.boundingClientRect.bottom <= 0)
    })
    observer.observe(hero.current)
    return () => observer.disconnect()
  }, [])

  function chooseJurisdiction(event, nextIntent = 'platform') {
    trigger.current = event.currentTarget
    setIntent(nextIntent)
    selector.current.showModal()
  }
  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <div id="inicio" tabIndex={-1} />
      <div className="sticky-header" ref={header}>
        <header className="wrap site-header">
          <a className="header-brand" href="#inicio" onClick={scrollToSection} aria-label="Betponcho, inicio">
            <img src={logo} alt="Betponcho" width="357" height="91" />
          </a>
          <nav className="header-nav" aria-label="Secciones de Betponcho">
            <a href="#casino" onClick={scrollToSection}>Casino</a>
            <a href="#deportes" onClick={scrollToSection}>Deportes</a>
            <a href="#app" onClick={scrollToSection}>App</a>
            <a href="#nosotros" onClick={scrollToSection}>Sobre Betponcho</a>
          </nav>
          <button type="button" className="login-button" aria-haspopup="dialog" onClick={(event) => chooseJurisdiction(event, 'login')}><LogIn size={17} aria-hidden="true" /> Iniciar sesión</button>
        </header>
        <MobileSectionNav />
      </div>
      <JurisdictionDialog dialogRef={selector} intent={intent} registration={registration} onClose={() => trigger.current?.focus()} />
      <main id="contenido">
        <section ref={hero} className="hero" aria-labelledby="hero-title" data-enter>
          <img className="hero-photo" src={stadium} alt="" width="1672" height="941" fetchPriority="high" />
          <div className="wrap hero-content">
            <h1 id="hero-title"><span>Jugá</span>{' '}<em>de local</em></h1>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button type="button" className="action" aria-haspopup="dialog" onClick={chooseJurisdiction}>Empezá a jugar <ArrowUpRight size={18} aria-hidden="true" /></button>
              <ExternalLink ref={heroRegistration} className="register-link" href={registration}>Creá tu cuenta</ExternalLink>
            </div>
          </div>
        </section>

        <CasinoCarousel registration={registration} />
        <section id="deportes" tabIndex={-1} className="wrap section sports-section" aria-labelledby="sports-title">
          <h2 id="sports-title">Apuestas deportivas</h2>
          <ul className="sports-grid">
            {sports.map(([sport, image]) => (
              <li className="sport-tile" key={sport}>
                <a className="sport-link" href={registration} target="_blank" rel="noopener noreferrer" aria-label={sport + ": abrir registro de Betponcho en una pestaña nueva"}>
                  <img
                    src={import.meta.env.BASE_URL + 'miniaturas-deportes/' + image}
                    alt=""
                    width="640"
                    height="360"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="sport-label"><SportIcon sport={sport} />{sport}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="app" tabIndex={-1} className="wrap app-banner" aria-labelledby="app-title">
          <div>
            <h2 id="app-title">App de Betponcho</h2>
            <p className="mt-3 text-lg text-neutral-200">Descargá la app para Android y seguí el tutorial de instalación.</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <ExternalLink className="action" href={androidApp}>Descargar APK para Android</ExternalLink>
            </div>
            <p className="app-store-notice">
              {hasAppleGlyph ? (
                <span className="apple-glyph" aria-hidden="true">{'\uF8FF'}</span>
              ) : (
                <img src={appleLogo} alt="" width="20" height="20" />
              )}
              Próximamente en App Store
            </p>
          </div>
          <a className="app-art app-tutorial" href={appTutorial} target="_blank" rel="noopener noreferrer" aria-label="Ver tutorial de instalación en YouTube, abre en una pestaña nueva">
            <img src={appArtwork} alt="" width="960" height="720" loading="lazy" decoding="async" />
            <span className="app-tutorial-play" aria-hidden="true"><Play size={24} fill="currentColor" /></span>
            <span className="app-tutorial-label">Ver tutorial en YouTube <ArrowUpRight size={18} aria-hidden="true" /></span>
          </a>
        </section>

        <section id="nosotros" tabIndex={-1} className="wrap section about" aria-labelledby="about-title">
          <h2 id="about-title">Sobre Betponcho</h2>
          <div className="mt-6 grid gap-7 md:grid-cols-2">
            <div>
              <h3><Goal aria-hidden="true" /> Nuestra plataforma</h3>
              <p>Betponcho ofrece apuestas deportivas y casino online. Consultá la disponibilidad y las condiciones en la plataforma de tu jurisdicción.</p>
              <ExternalLink className="text-link mt-4" href={regulator}>Habilitación en Salta</ExternalLink>
            </div>
            <div id="juego-responsable" tabIndex={-1}>
              <h3><Gamepad2 aria-hidden="true" /> Juego responsable</h3>
              <p>Si decidís apostar, fijá límites de tiempo y dinero. Si sentís que te cuesta parar, buscá orientación.</p>
              <div className="responsible-links">
                <ExternalLink className="text-link" href={help}>Recursos de ENREJA en Salta</ExternalLink>
                <ExternalLink className="text-link" href={responsibleGaming}>Visitar Juego Responsable</ExternalLink>
              </div>
            </div>
          </div>
        </section>
        <section id="metodos-de-pago" className="wrap section border-t border-[var(--line)]" aria-labelledby="payments-title">
          <h2 id="payments-title">Nuestros métodos de pago</h2>
          <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-neutral-200">
            Hacé tus depósitos en pesos mediante transferencia bancaria, Mercado Pago o QR, según disponibilidad. Consultá las opciones habilitadas en tu cuenta y verificá tus datos para solicitar retiros a tu cuenta bancaria registrada.
          </p>
        </section>

        <FaqSection />
      </main>

      <footer className="site-footer">
        <div className="wrap footer-content">
          <div className="footer-regulators">
            <h2>Organismos reguladores</h2>
            <ul className="footer-marks">
              <li>
                <a className="footer-mark footer-mark-light" href={help} target="_blank" rel="noopener noreferrer" aria-label="ENREJA, Salta">
                  <img src={import.meta.env.BASE_URL + 'enreja.png'} alt="ENREJA" width="773" height="279" loading="lazy" />
                </a>
                <span>Salta</span>
              </li>
              <li>
                <a className="footer-mark footer-mark-dark" href={ajalar} target="_blank" rel="noopener noreferrer" aria-label="AJALAR, La Rioja">
                  <img src={import.meta.env.BASE_URL + 'AJALAR.webp'} alt="AJALAR" width="515" height="160" loading="lazy" />
                </a>
                <span>La Rioja</span>
              </li>
            </ul>
          </div>
          <div className="footer-responsible">
            <span className="age" aria-hidden="true">18+</span>
            <div>
              <strong>Solo para mayores de 18 años</strong>
              <p>El juego compulsivo es perjudicial para la salud.</p>
              <a className="footer-responsible-mark" href={responsibleGaming} target="_blank" rel="noopener noreferrer" aria-label="Juego Responsable, abre en una pestaña nueva">
                <img src={responsibleGraphic} alt="" width="622" height="306" loading="lazy" />
              </a>
            </div>
          </div>
        </div>
      </footer>
      <div className="registration-dock" data-visible={showRegistrationDock} inert={!showRegistrationDock}>
        <ExternalLink className="action" href={registration}>Registrate</ExternalLink>
      </div>
      <a
        className="back-to-top"
        data-visible={showBackToTop || showRegistrationDock}
        inert={!(showBackToTop || showRegistrationDock)}
        href="#inicio"
        onClick={scrollToSection}
        aria-label="Volver arriba"
      >
        <ArrowUp size={18} aria-hidden="true" />
        <span aria-hidden="true">Volver arriba</span>
      </a>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
