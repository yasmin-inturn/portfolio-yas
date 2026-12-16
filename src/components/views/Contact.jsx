import AnimatedTitle from '../AnimatedTitle'
import Icon from '../Icon'
import { LINKS } from '../../links'

const CHANNELS = [
  { icon: 'linkedin', name: 'LinkedIn', value: 'Yasmin Inturn', href: LINKS.linkedin },
  { icon: 'github', name: 'GitHub', value: 'yasmin-inturn', href: LINKS.github },
  { icon: 'instagram', name: 'Instagram', value: '@yas.inturn', href: LINKS.instagram },
  { icon: 'tiktok', name: 'TikTok', value: '@yas.int', href: LINKS.tiktok },
]

export default function Contact({ t }) {
  return (
    <section className="page contact">
      <header className="page-head">
        <AnimatedTitle>{t.contactTitle}</AnimatedTitle>
        <p>{t.contactDesc}</p>
        <a className="contact-email" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
      </header>
      <ul className="channels">
        {CHANNELS.map(c => (
          <li key={c.name}>
            <a href={c.href} target="_blank" rel="noopener">
              <Icon name={c.icon} size={20} />
              <span className="channel-name">{c.name}</span>
              <span className="channel-value">{c.value}</span>
              <Icon name="external" size={18} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
