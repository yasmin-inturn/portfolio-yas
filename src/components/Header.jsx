const NAV_VIEWS = ['home', 'about', 'contact']

export default function Header({ view, theme, lang, setView, toggleTheme, toggleLang, t }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="brand" onClick={() => setView('home')}>
          <span className="spark">✦</span>
          <span className="name">Yasmin Inturn</span>
        </button>
        <nav className="site-nav">
          {NAV_VIEWS.map(v => (
            <button
              key={v}
              data-active={String(view === v)}
              onClick={() => setView(v)}
            >
              {t[`nav${v.charAt(0).toUpperCase() + v.slice(1)}`]}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <button id="lang-toggle" className="pill-btn" title="Português / English" onClick={toggleLang}>
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>
          <button id="theme-toggle" className="pill-btn" title="Light / Dark" onClick={toggleTheme}>
            {theme === 'light' ? '☾' : '☀'}
          </button>
        </div>
      </div>
    </header>
  )
}
