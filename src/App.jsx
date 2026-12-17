import { useState, useEffect, useLayoutEffect, useMemo, useRef, lazy, Suspense } from 'react'
import { gsap } from 'gsap'
import Header from './components/Header'
import Footer from './components/Footer'
import EmailToast from './components/EmailToast'
import { HEX_COLOR } from './hexColor'
import { T } from './i18n'
import { LINKS, viewFromHash } from './links'

const Home = lazy(() => import('./components/views/Home'))
const About = lazy(() => import('./components/views/About'))
const Projects = lazy(() => import('./components/views/Projects'))
const Contact = lazy(() => import('./components/views/Contact'))
const LiquidEther = lazy(() => import('./components/LiquidEther'))

const FLUID_COLORS = ['#d63c83', '#f062a4', '#ff9cc8', '#ffd3e8']

const ACCENTS = { light: '#b03a70', dark: '#f3a6c8' } // iguais ao --accent do CSS

const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
const lighten = (hex, amount) =>
  '#' + rgb(hex).map(v => Math.round(v + (255 - v) * amount).toString(16).padStart(2, '0')).join('')
const readableOn = hex => {
  const [r, g, b] = rgb(hex)
  return r * .299 + g * .587 + b * .114 > 150 ? '#1c171d' : '#ffffff'
}

function canRunLiquidBg() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return false
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ''
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return !/swiftshader|software|llvmpipe/i.test(renderer)
  } catch {
    return false
  }
}

function safeGet(key, fallback) {
  try { return localStorage.getItem(key) || fallback } catch { return fallback }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value) } catch {}
}

// Vale a última escolha no botão PT/EN. Sem ela, a língua do navegador: português ou, para qualquer outra, inglês.
function initialLang() {
  const saved = safeGet('yi-lang', null)
  if (saved === 'pt' || saved === 'en') return saved
  return /^pt\b/i.test(navigator.language) ? 'pt' : 'en'
}

export default function App() {
  const [view, setView] = useState(() => viewFromHash(window.location.hash))
  const viewRef = useRef(null)
  const isFirstRender = useRef(true)
  const [savedTheme, setSavedTheme] = useState(() => safeGet('yi-theme', 'light'))
  // O que a pessoa mudou pelo card de código. Fica só na memória: recarregar volta ao original.
  const [edits, setEdits] = useState({})
  const theme = edits.theme ?? savedTheme
  const [savedLang, setSavedLang] = useState(initialLang)
  const lang = edits.lang ?? savedLang
  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth > 768)
  const [liquidOk] = useState(canRunLiquidBg)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)')
    const handler = e => setIsDesktop(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const onHashChange = () => setView(viewFromHash(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = viewRef.current
    const tween = gsap.fromTo(el,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out', clearProps: 'all' }
    )
    return () => {
      tween.kill()
      gsap.set(el, { clearProps: 'all' })
    }
  }, [view])

  const [emailStatus, setEmailStatus] = useState(null)
  const emailTimer = useRef()

  async function copyEmail() {
    let status = 'copied'
    try { await navigator.clipboard.writeText(LINKS.email) } catch { status = 'failed' }
    setEmailStatus(status)
    clearTimeout(emailTimer.current)
    emailTimer.current = setTimeout(() => setEmailStatus(null), 6000)
  }

  const emailProps = { emailCopied: emailStatus === 'copied', onCopyEmail: copyEmail }

  function editSite(field, value) {
    setEdits(prev => {
      const next = { ...prev, [field]: value }
      if (value === undefined) delete next[field]
      return next
    })
  }

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    safeSet('yi-theme', next)
    setSavedTheme(next)
    editSite('theme', undefined)
  }

  function toggleLang() {
    const next = lang === 'pt' ? 'en' : 'pt'
    safeSet('yi-lang', next)
    setSavedLang(next)
    editSite('lang', undefined)
  }

  useEffect(() => { document.documentElement.dataset.pfTheme = theme }, [theme])
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  const t = T[lang]

  const customColor = HEX_COLOR.test(edits.color ?? '') ? edits.color : null
  const site = {
    name: 'Yasmin Inturn', role: t.heroRole, company: 'LITE / Univali',
    color: ACCENTS[theme], ...edits, theme, lang,
    accent: customColor ?? ACCENTS[theme],
  }
  const fluidColors = useMemo(
    () => (customColor ? [0, .2, .45, .75].map(amount => lighten(customColor, amount)) : FLUID_COLORS),
    [customColor],
  )

  useEffect(() => {
    const { style } = document.documentElement
    const vars = { '--accent': customColor, '--code-accent': customColor, '--on-accent': customColor && readableOn(customColor) }
    for (const [name, value] of Object.entries(vars)) {
      if (value) style.setProperty(name, value)
      else style.removeProperty(name)
    }
  }, [customColor])

  useEffect(() => {
    const page = { about: t.navAbout, projects: t.navProjects, contact: t.navContact }[view]
    document.title = page ? `${page} | Yasmin Inturn` : `Yasmin Inturn | ${t.aboutSubtitle}`
  }, [view, t])

  return (
    <>
      {view === 'home' && isDesktop && liquidOk && (
        <div className="liquid-global-bg">
          <Suspense fallback={null}>
            <LiquidEther
              colors={fluidColors}
              mouseForce={20}
              cursorSize={100}
              resolution={0.5}
              autoDemo={true}
              autoSpeed={0.5}
              autoIntensity={2.2}
              takeoverDuration={0.25}
              autoResumeDelay={3000}
              autoRampDuration={0.6}
              isBounce={false}
              isViscous={false}
            />
          </Suspense>
        </div>
      )}
      <div className="app-content">
        <Header t={t} view={view} lang={lang} theme={theme} toggleLang={toggleLang} toggleTheme={toggleTheme} />
        <main>
          <div ref={viewRef}>
            <Suspense fallback={null}>
              {view === 'home' && (
                <Home
                  t={t}
                  lang={lang}
                  site={site}
                  edited={Object.keys(edits).length > 0}
                  onEdit={editSite}
                  onReset={() => setEdits({})}
                />
              )}
              {view === 'about' && <About t={t} {...emailProps} />}
              {view === 'projects' && <Projects t={t} />}
              {view === 'contact' && <Contact t={t} {...emailProps} />}
            </Suspense>
          </div>
        </main>
        <Footer t={t} onCopyEmail={copyEmail} />
        <EmailToast t={t} status={emailStatus} />
      </div>
    </>
  )
}
