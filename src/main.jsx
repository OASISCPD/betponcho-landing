import React, { useEffect, useRef, useState } from 'react'
import { SectionTitle } from './SectionTitle'
import { createRoot } from 'react-dom/client'
import { ArrowUp, ArrowUpRight, Gamepad2, Goal, LogIn, Play, Plus } from 'lucide-react'
import { SportIcon } from './SportIcon'
import { CasinoCarousel } from './CasinoCarousel'
import { JurisdictionDialog } from './JurisdictionDialog'
import logo from './betponcho.png'
import stadium from './estadio.jpg'
import heroVideo from './hero-betponcho.mp4'
import appleLogo from './apple.svg'
import appArtwork from './app-betponcho.jpg'
import responsibleGraphic from './juego-responsable-banner.png'
import './style.css'

const registration = 'https://registro.betponcho.bet.ar/'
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

const navigationSections = [
  ['casino', 'Casino'],
  ['deportes', 'Deportes'],
  ['app', 'App'],
  ['nosotros', 'Nosotros'],
  ['metodos-de-pago', 'Medios de pago'],
  ['preguntas', 'Preguntas frecuentes'],
]

const paymentMethods = [
  ['Transferencia bancaria', 'transferencia.png'],
  ['Mercado Pago', 'mercado-pago.png'],
  ['TotalCoin', 'totalcoin.png'],
  ['PayRetailers', 'payretailers.webp'],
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
    const sections = navigationSections.map(([id]) => document.getElementById(id))
    const visible = new Set()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target)
        else visible.delete(target)
      })
      setActive(sections.findLast((section) => visible.has(section))?.id ?? null)
    }, { rootMargin: '-10% 0px -75% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="mobile-section-nav" aria-label="Secciones de Betponcho">
      {navigationSections.map(([id, label]) => (
        <a key={id} href={'#' + id} onClick={scrollToSection} aria-current={active === id ? 'location' : undefined}>{label}</a>
      ))}
    </nav>
  )
}
function ExternalLink({ href, children, className = '', ref }) {
  return <a ref={ref} className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={18} aria-hidden="true" /></a>
}

function FaqSection({ onRegister }) {
  const questions = [
    ['¿Por qué necesito estar registrado?', 'Betponcho es una plataforma de juego online que cumple con las normas y regulaciones de las loterías provinciales. Registrar tu cuenta en el sitio es un requerimiento formal de dichas entidades y es además una certificación de seguridad de que tu perfil corresponde a una persona mayor de edad y está respaldado por las normativas vigentes de tu jurisdicción.'],
    ['¿Cómo puedo registrarme en el sitio web?', <>Para registrarte en nuestro sitio web, haz clic en el botón <button type="button" className="text-link" aria-haspopup="dialog" onClick={onRegister}>Creá tu cuenta</button>, seleccioná tu provincia y completa el formulario de registro. Por favor, sé cuidadoso al completar los datos y ten en cuenta los requisitos de registro propuestos para evitar futuros problemas. Te recomendamos que te familiarices con nuestras reglas de forma anticipada.</>],
    ['¿Por qué debo especificar mis datos personales al registrarme?', 'La exactitud de tus datos es una condición indispensable para utilizar nuestros productos. La gestión de tu dinero en la cuenta de "Betponcho" se implementa de forma similar a una cuenta bancaria. Necesitamos conocer tu nombre y apellidos, así como tu dirección de residencia actual. Al introducir tu fecha de nacimiento, confirmas que tienes la edad legal para utilizar los servicios de la "Empresa". Es importante para nosotros contar con tu dirección de correo electrónico para que, en caso de que olvides tu contraseña o quieras recibir notificaciones, podamos ponernos en contacto contigo por este medio.'],
    ['¿Por qué es necesario rellenar los datos de documento de identidad?', 'Esto se hace por motivos de seguridad. En caso de obtener ganancias, solo podrás recibirlas si presentas tu documento de identificación.'],
    ['¿Asumo alguna obligación al registrarme en el sitio web de "Betponcho"?', 'No. Tu registro no te compromete de ninguna manera y no estás obligado a hacer depósitos regulares ni a realizar un número determinado de apuestas. Sin embargo, al registrarte aceptas nuestros Términos y Condiciones Generales (TCG).'],
    ['¿Puedo cambiar mis datos personales después del registro?', 'Ten en cuenta que ya no podrás modificar tus datos básicos, tales como tu nombre y apellidos, fecha de nacimiento, la moneda de tu cuenta en "Betponcho" o la configuración de país. La seriedad y la confiabilidad son las máximas prioridades para la "Empresa". Sin embargo, podrás cambiar otros datos incluso después del registro. En casos especiales (por ejemplo, si los datos personales se completaron incorrectamente, etc.), "Betponcho" verificará y aceptará los cambios en tus datos básicos si envías el documento de confirmación correspondiente.'],
  ]

  return (
    <section id="preguntas" tabIndex={-1} className="wrap section faq-section" aria-labelledby="faq-title">
      <h2 id="faq-title"><SectionTitle>Preguntas frecuentes</SectionTitle></h2>
      <div className="faq-list">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary><span>{question}</span><Plus size={22} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function HeroBackground() {
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  return (
    <video
      key={String(reducedMotion)}
      className="hero-video"
      src={reducedMotion ? undefined : heroVideo}
      poster={stadium}
      autoPlay={!reducedMotion}
      muted
      loop
      playsInline
      aria-hidden="true"
    />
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

  function openRegistration(event) {
    chooseJurisdiction(event, 'register')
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
            {navigationSections.map(([id, label]) => (
              <a key={id} href={'#' + id} onClick={scrollToSection}>{label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button type="button" className="login-button" aria-haspopup="dialog" onClick={(event) => chooseJurisdiction(event, 'login')}><LogIn size={17} aria-hidden="true" /> Iniciar sesión</button>
            <button type="button" className="action header-registration" aria-haspopup="dialog" onClick={openRegistration}>Creá tu cuenta</button>
          </div>
        </header>
        <MobileSectionNav />
      </div>
      <JurisdictionDialog dialogRef={selector} intent={intent} registration={registration} onRegister={() => setIntent('register')} onClose={() => trigger.current?.focus()} />
      <main id="contenido">
        <section ref={hero} className="hero" aria-labelledby="hero-title" data-enter>
          <HeroBackground />
          <div className="wrap hero-content">
            <h1 id="hero-title"><span>Jugá</span>{' '}<em>de local</em></h1>
            <div className="hero-actions mt-7 flex flex-wrap items-center gap-4">
              <button type="button" className="action" aria-haspopup="dialog" onClick={chooseJurisdiction}>Empezá a jugar <ArrowUpRight size={18} aria-hidden="true" /></button>
              <button ref={heroRegistration} type="button" className="register-link" aria-haspopup="dialog" onClick={openRegistration}>Creá tu cuenta <ArrowUpRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
        </section>

        <CasinoCarousel onRegister={openRegistration} />
        <section id="deportes" tabIndex={-1} className="wrap section sports-section" aria-labelledby="sports-title">
          <h2 id="sports-title"><SectionTitle>Apuestas deportivas</SectionTitle></h2>
          <ul className="sports-grid">
            {sports.map(([sport, image]) => (
              <li className="sport-tile" key={sport}>
                <button type="button" className="sport-link" aria-haspopup="dialog" onClick={openRegistration} aria-label={sport + ': registrate en Betponcho'}>
                  <img
                    src={import.meta.env.BASE_URL + 'miniaturas-deportes/' + image}
                    alt=""
                    width="640"
                    height="360"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="sport-label"><SportIcon sport={sport} />{sport}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section id="app" tabIndex={-1} className="wrap app-banner" aria-labelledby="app-title">
          <div>
            <h2 id="app-title"><SectionTitle>App de Betponcho</SectionTitle></h2>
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
          <h2 id="about-title"><SectionTitle>Sobre Nosotros</SectionTitle></h2>
          <div className="mt-6 grid gap-7 md:grid-cols-2">
            <div>
              <h3><Goal aria-hidden="true" /> Nuestra plataforma</h3>
              <p>Betponcho es un sitio legal y regulado por las entidades oficiales de las provincias de Salta y La Rioja. Nuestro sitio es de uso exclusivo para mayores de 18 años.</p>
            </div>
            <div id="juego-responsable" tabIndex={-1}>
              <h3><Gamepad2 aria-hidden="true" /> Juego responsable</h3>
              <p>En nuestro sitio encontrarás herramientas para limitar y alertarte sobre los tiempos de juego y los montos de dinero.</p>
            </div>
          </div>
        </section>
        <section id="metodos-de-pago" tabIndex={-1} className="wrap section payment-section border-t border-[var(--line)]" aria-labelledby="payments-title">
          <h2 id="payments-title"><SectionTitle>Medios de pago</SectionTitle></h2>
          <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-neutral-200">
            Hacé tus depósitos en pesos mediante transferencia bancaria, Mercado Pago o QR, según disponibilidad. Consultá las opciones habilitadas en tu cuenta y verificá tus datos para solicitar retiros a tu cuenta bancaria registrada.
          </p>
          <ul className="payment-methods" aria-label="Opciones de pago">
            {paymentMethods.map(([name, file]) => (
              <li key={file}>
                <img src={import.meta.env.BASE_URL + 'medios-de-pago/' + file} alt={name} loading="lazy" />
              </li>
            ))}
          </ul>
        </section>

        <FaqSection onRegister={openRegistration} />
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
                <a className="footer-mark footer-mark-light" href={ajalar} target="_blank" rel="noopener noreferrer" aria-label="AJALAR, La Rioja">
                  <img src={import.meta.env.BASE_URL + 'ajalar2.png'} alt="AJALAR" width="332" height="124" loading="lazy" />
                </a>
                <span>La Rioja</span>
              </li>
            </ul>
          </div>
          <div className="footer-responsible">
            <h2>
              <a className="footer-responsible-mark" href={responsibleGaming} target="_blank" rel="noopener noreferrer" aria-label="Juego Responsable, abre en una pestaña nueva">
                <img src={responsibleGraphic} alt="Juego Responsable" width="622" height="306" loading="lazy" />
              </a>
            </h2>
            <p><strong>Solo para mayores de 18 años</strong></p>
            <p className="footer-health-warning"><strong>18+</strong> <span>El juego compulsivo es perjudicial para la salud.</span></p>
          </div>
          <div className="footer-legal">
            <p>BetPoncho.bet.ar es administrado en la Provincia de Salta por New Gaming S.R.L con domicilio legal en 24 de Septiembre n° 304, San Miguel de Tucuman, Tucuman, autorizada para la explotación y comercialización de apuestas bajo la modalidad online en la Provincia de Salta por el Ente Regulador del Juego de Azar de la Provincia de Salta ("ENREJA") de acuerdo al Decreto n° 252/22 y la Resolución 203/25 y demás normas complementarias.</p>
            <p>En la provincia de La Rioja BetPoncho es administrado por Gammalink S.A. con domicilio legal en Avenida Jujuy n° 2075, Ciudad Autónoma de Buenos Aires, autorizada para la explotación y comercialización de apuestas bajo la modalidad online en la Provincia de La Rioja por el Ente Regulador de Administración provincial de juegos de Azar de dicha provincia (“AJALAR”), de acuerdo a la Resolución AJALAR N°0203.</p>
          </div>
        </div>
      </footer>
      <div className="registration-dock" data-visible={showRegistrationDock} inert={!showRegistrationDock}>
        <button type="button" className="action" aria-haspopup="dialog" onClick={openRegistration}>Registrate <ArrowUpRight size={18} aria-hidden="true" /></button>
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
