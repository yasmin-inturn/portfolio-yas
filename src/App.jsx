import { useState, useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react'
import { gsap } from 'gsap'
import Header from './components/Header'
import Footer from './components/Footer'
import { T } from './i18n'
import { viewFromHash } from './links'

const Home = lazy(() => import('./components/views/Home'))
const About = lazy(() => import('./components/views/About'))
const Projects = lazy(() => import('./components/views/Projects'))
const Contact = lazy(() => import('./components/views/Contact'))
const LiquidEther = lazy(() => import('./components/LiquidEther'))

// Fora do componente: uma lista nova a cada render reiniciaria a simulação.
const FLUID_COLORS = ['#d63c83', '#f062a4', '#ff9cc8', '#ffd3e8']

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

export default function App() {
  const [view, setView] = useState(() => viewFromHash(window.location.hash))
  const viewRef = useRef(null)
  const isFirstRender = useRef(true)
  const [theme, setTheme] = useState(() => safeGet('yi-theme', 'light'))
  const [lang, setLang] = useState(() => safeGet('yi-lang', 'pt'))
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

  function toggleTheme() {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light'
      safeSet('yi-theme', next)
      return next
    })
  }

  function toggleLang() {
    setLang(prev => {
      const next = prev === 'pt' ? 'en' : 'pt'
      safeSet('yi-lang', next)
      document.documentElement.lang = next
      return next
    })
  }

  useEffect(() => { document.documentElement.dataset.pfTheme = theme }, [theme])
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  const t = T[lang]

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
              colors={FLUID_COLORS}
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
              {view === 'home' && <Home t={t} lang={lang} />}
              {view === 'about' && <About t={t} />}
              {view === 'projects' && <Projects t={t} />}
              {view === 'contact' && <Contact t={t} />}
            </Suspense>
          </div>
        </main>
        <Footer t={t} />
      </div>
    </>
  )
}
