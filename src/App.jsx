import { useState, useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react'
import { gsap } from 'gsap'
import PillNav from './components/PillNav'
import { T } from './i18n'

const Home = lazy(() => import('./components/views/Home'))
const About = lazy(() => import('./components/views/About'))
const Contact = lazy(() => import('./components/views/Contact'))
const LiquidEther = lazy(() => import('./components/LiquidEther'))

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
  const [view, setViewState] = useState('home')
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

  function setView(v) {
    if (v === view) return

    const el = viewRef.current
    gsap.killTweensOf(el)

    gsap.to(el, {
      opacity: 0,
      y: -10,
      duration: 0.16,
      ease: 'power2.in',
      onComplete: () => {
        window.scrollTo({ top: 0, behavior: 'instant' })
        setViewState(v)
      }
    })
  }

  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    const el = viewRef.current
    gsap.killTweensOf(el)
    const tween = gsap.fromTo(el,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out', clearProps: 'all' }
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

  const navItems = [
    { label: t.navHome, view: 'home' },
    { label: t.navAbout, view: 'about' },
    { label: t.navContact, view: 'contact' },
  ]

  return (
    <>
      {isDesktop && liquidOk && (
        <div className="liquid-global-bg">
          <Suspense fallback={null}>
            <LiquidEther
              colors={['#b04f80', '#d97aa6', '#f3a6c8', '#fdeef5']}
              mouseForce={20}
              cursorSize={100}
              resolution={0.5}
              autoDemo={true}
              autoSpeed={0.55}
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
        <div className="top-nav">
          <div />
          <PillNav
            items={navItems}
            activeView={view}
            onNavigate={setView}
            baseColor="var(--pf-surface)"
            pillColor="var(--pf-heading)"
            pillTextColor="var(--pf-bg)"
            hoveredPillTextColor="var(--pf-heading)"
            ease="power2.out"
          />
          <div className="top-nav-actions">
            <button id="lang-toggle" className="pill-btn" title="Português / English" onClick={toggleLang}>
              {lang === 'pt' ? 'EN' : 'PT'}
            </button>
            <button id="theme-toggle" className="pill-btn" title="Light / Dark" onClick={toggleTheme}>
              {theme === 'light' ? '☾' : '☀'}
            </button>
          </div>
        </div>
        <main>
          <div ref={viewRef}>
            <Suspense fallback={null}>
              {view === 'home' && <Home t={t} setView={setView} lang={lang} />}
              {view === 'about' && <About t={t} />}
              {view === 'contact' && <Contact t={t} />}
            </Suspense>
          </div>
        </main>
      </div>
    </>
  )
}
