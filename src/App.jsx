import { useState, useEffect } from 'react'
import Header from './components/Header'
import Home from './components/views/Home'
import About from './components/views/About'
import Contact from './components/views/Contact'
import { T } from './i18n'

function safeGet(key, fallback) {
  try { return localStorage.getItem(key) || fallback } catch { return fallback }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value) } catch {}
}

export default function App() {
  const [view, setViewState] = useState('home')
  const [theme, setTheme] = useState(() => safeGet('yi-theme', 'light'))
  const [lang, setLang] = useState(() => safeGet('yi-lang', 'pt'))

  function setView(v) {
    setViewState(v)
    window.scrollTo(0, 0)
  }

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

  return (
    <>
      <Header
        view={view}
        theme={theme}
        lang={lang}
        setView={setView}
        toggleTheme={toggleTheme}
        toggleLang={toggleLang}
        t={t}
      />
      <main>
        {view === 'home' && <Home t={t} setView={setView} />}
        {view === 'about' && <About t={t} />}
        {view === 'contact' && <Contact t={t} />}
      </main>
      <footer className="site-footer">{t.footer}</footer>
    </>
  )
}
