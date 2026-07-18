import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import PillNav from './components/PillNav'
import Home from './components/views/Home'
import About from './components/views/About'
import Contact from './components/views/Contact'
import LiquidEther from './components/LiquidEther'
import { T } from './i18n'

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

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)')
    const handler = e => setIsDesktop(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  function setView(v) {
    if (v === view) return
    window.scrollTo(0, 0)

    const el = viewRef.current
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--pf-bg').trim()
    gsap.killTweensOf(el)
    gsap.set(el, { backgroundColor: bg })

    gsap.to(el, {
      opacity: 0,
      y: -10,
      duration: 0.16,
      ease: 'power2.in',
      onComplete: () => setViewState(v)
    })
  }

  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    const el = viewRef.current
    const tween = gsap.fromTo(el,
      { opacity: 0, y: 14 },
      {
        opacity: 1, y: 0, duration: 0.32, ease: 'power3.out',
        onComplete: () => gsap.set(el, { clearProps: 'backgroundColor' })
      }
    )
    return () => {
      tween.kill()
      gsap.set(el, { opacity: 0, y: 14 })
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

  useEffect(() => {
    document.documentElement.dataset.pfTheme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const t = T[lang]

  const navItems = [
    { label: t.navHome, view: 'home' },
    { label: t.navAbout, view: 'about' },
    { label: t.navContact, view: 'contact' },
  ]

  return (
    <>
      {isDesktop && (
        <div className="liquid-global-bg">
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
            {view === 'home' && <Home t={t} setView={setView} />}
            {view === 'about' && <About t={t} />}
            {view === 'contact' && <Contact t={t} />}
          </div>
        </main>
        <footer className="site-footer">{t.footer}</footer>
      </div>
    </>
  )
}
