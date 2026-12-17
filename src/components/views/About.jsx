import AnimatedTitle from '../AnimatedTitle'
import Icon from '../Icon'
import Reveal from '../Reveal'
import SectionIndex from '../SectionIndex'
import SkillGroup from '../SkillGroup'
import { LINKS } from '../../links'

const LITE_TAGS = ['Node.js', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GitLab CI/CD', 'Docker']
const LRX_TAGS = ['SQL', 'ADVPL', 'TOTVS Protheus', 'TDS VSCode', 'CNAB', 'Git']

const UNIVALI_LOGO = '/assets/images/logo-univali.jpg'
const LRX_LOGO = '/assets/images/logo-lrx-tech.png'

// Mesma ordem de skillGroups no i18n.
const GROUP_ICONS = ['server', 'layout', 'code', 'database', 'deploy', 'eye', 'plug', 'tool', 'sparkle']

function Entry({ logo, icon, title, subtitle, period, location, bullets, tags, children }) {
  return (
    <Reveal className="entry">
      <div className={`entry-badge${icon ? ` badge-${icon}` : ''}`}>
        {logo ? <img src={logo} alt="" width="52" height="52" /> : <Icon name={icon} size={26} />}
      </div>
      <div className="entry-body">
        <div className="entry-head">
          <h3>{title}</h3>
          {period && <span className="entry-period">{period}</span>}
        </div>
        {subtitle && <div className="entry-sub">{subtitle}{location && <span> · {location}</span>}</div>}
        {children}
        {bullets && <ul className="bullets">{bullets.map(b => <li key={b}>{b}</li>)}</ul>}
        {tags && <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
      </div>
    </Reveal>
  )
}

export default function About({ t, emailCopied, onCopyEmail }) {
  const sections = [
    { id: 'experience', icon: 'briefcase', label: t.experienceLabel },
    { id: 'skills', icon: 'code', label: t.skillsLabel },
    { id: 'education', icon: 'cap', label: t.eduLabel },
    { id: 'community', icon: 'people', label: t.communityTitle },
  ]

  return (
    <section className="page about">
      <aside className="about-aside">
        <img src="/assets/images/pfp-yas.jpeg" alt="Yasmin Inturn" width="176" height="176" decoding="async" />
        <div className="about-facts">
          <span><Icon name="pin" size={16} /> Itajaí, SC</span>
          <span>{t.languages}</span>
        </div>
        <SectionIndex sections={sections} label={t.onThisPage} />
      </aside>

      <div className="about-main">
        <header>
          <AnimatedTitle>Yasmin Inturn</AnimatedTitle>
          <p className="about-role">{t.aboutSubtitle}</p>
          <div className="about-links">
            <a className="btn" href={LINKS.github} target="_blank" rel="noopener"><Icon name="github" size={16} /> GitHub</a>
            <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener"><Icon name="linkedin" size={15} /> LinkedIn</a>
            <button type="button" className="btn" onClick={onCopyEmail} title={t.emailCopy}>
              <Icon name={emailCopied ? 'check' : 'mail'} size={16} /> Email
            </button>
          </div>
          <p>{t.intro1}</p>
          <p>{t.intro2}</p>
        </header>

        <section id="experience">
          <h2>{t.experienceLabel}</h2>
          <Entry logo={UNIVALI_LOGO} title="LITE / Univali" subtitle={t.liteRole} location={t.liteLocation} period={t.litePeriod}
            bullets={t.liteBullets} tags={LITE_TAGS} />
          <Entry logo={LRX_LOGO} title="LRX TECH" subtitle={`${t.lrxRole}, freelance`} location={t.remote} period={t.lrxPeriod}
            bullets={t.lrxBullets} tags={LRX_TAGS} />
        </section>

        <section id="skills">
          <h2>{t.skillsLabel}</h2>
          <div className="skills">
            {t.skillGroups.map((g, i) => (
              <SkillGroup key={g.name} group={g} icon={GROUP_ICONS[i]} delay={i ? ((i - 1) % 2) * 100 : 0} />
            ))}
          </div>
        </section>

        <section id="education">
          <h2>{t.eduLabel}</h2>
          <Entry logo={UNIVALI_LOGO} title="Universidade do Vale do Itajaí (Univali)" subtitle={t.eduCourse} period="2026 – 2028" />
        </section>

        <section id="community">
          <h2>{t.communityTitle}</h2>
          <Entry icon="code" title="Servidor dos Programadores" subtitle={t.volRole} period={t.volPeriod}>
            <p>{t.volDesc}</p>
            <a className="text-link" href={LINKS.discord} target="_blank" rel="noopener">
              {t.discordCta} <Icon name="external" size={16} />
            </a>
          </Entry>
          {t.extras.map(e => <Entry key={e.title} icon={e.icon} title={e.title}><p>{e.desc}</p></Entry>)}
        </section>
      </div>
    </section>
  )
}
