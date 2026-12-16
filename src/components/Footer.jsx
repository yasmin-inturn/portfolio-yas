import Icon from './Icon'
import { LINKS } from '../links'

export default function Footer({ t }) {
  return (
    <footer className="site-footer">
      <span>{t.footer}</span>
      <div className="footer-links">
        <a href={LINKS.github} target="_blank" rel="noopener" aria-label="GitHub"><Icon name="github" /></a>
        <a href={LINKS.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><Icon name="linkedin" /></a>
        <a href={`mailto:${LINKS.email}`} aria-label="Email"><Icon name="mail" /></a>
      </div>
    </footer>
  )
}
