import Icon from './Icon'
import useSlider from './useSlider'
import { ROUTES } from '../links'

const NAV = [
  { view: 'home', label: 'navHome', icon: 'home' },
  { view: 'about', label: 'navAbout', icon: 'user' },
  { view: 'projects', label: 'navProjects', icon: 'projects' },
  { view: 'contact', label: 'navContact', icon: 'mail' },
]

export default function Header({ t, view, lang, theme, toggleLang, toggleTheme }) {
  const navRef = useSlider(view)

  return (
    <header className="site-header">
      <a className="brand" href={ROUTES.home} aria-label="Yasmin Inturn">YI</a>

      <nav className="site-nav" ref={navRef} aria-label={t.navLabel}>
        <span className="slider" aria-hidden="true" />
        {NAV.map(item => (
          <a key={item.view} href={ROUTES[item.view]} aria-current={view === item.view ? 'page' : undefined}>
            <Icon name={item.icon} size={16} />
            {t[item.label]}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button onClick={toggleLang} aria-label={t.langToggle} title={t.langToggle}>
          {lang === 'pt' ? 'EN' : 'PT'}
        </button>
        <button onClick={toggleTheme} aria-label={t.themeToggle} title={t.themeToggle}>
          <Icon name={theme === 'light' ? 'moon' : 'sun'} size={17} />
        </button>
      </div>
    </header>
  )
}
