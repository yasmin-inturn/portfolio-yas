import AnimatedTitle from '../AnimatedTitle'
import CodeCard from '../CodeCard'
import Icon from '../Icon'
import ProjectCard from '../ProjectCard'
import Reveal from '../Reveal'
import { CV_FILES, LINKS, ROUTES } from '../../links'

const STACK = [
  ['nodejs', 'Node.js'], ['postgresql', 'PostgreSQL'], ['typescript', 'TypeScript'], ['react', 'React'],
  ['nestjs', 'NestJS'], ['python', 'Python'], ['docker', 'Docker'], ['gitlab', 'GitLab CI/CD'],
  ['git', 'Git'], ['tailwind', 'Tailwind CSS'], ['vite', 'Vite'], ['selenium', 'Selenium'],
]

export default function Home({ t, lang, site, edited, onEdit, onReset }) {
  return (
    <section className="home">
      <div className="hero">
        <div className="hero-copy">
          <AnimatedTitle>{site.name}</AnimatedTitle>
          <p className="hero-role">{site.role}, {t.heroIntern} <span className="company">{site.company}</span></p>
          <p className="hero-desc">{t.heroDesc}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={ROUTES.projects}>{t.heroProjects}</a>
            <a className="btn" href={CV_FILES[lang] || CV_FILES.pt} download>
              <Icon name="download" size={17} /> {t.heroCv}
            </a>
          </div>
        </div>
        <CodeCard t={t} site={site} edited={edited} onEdit={onEdit} onReset={onReset} />
      </div>

      <div className="marquee" role="list" aria-label={t.stackLabel}>
        <div className="marquee-track">
          {[0, 1].map(copy => STACK.map(([icon, label]) => (
            <span key={`${copy}-${icon}`} role={copy ? undefined : 'listitem'} aria-hidden={copy ? true : undefined}>
              <Icon name={icon} size={20} /> {label}
            </span>
          )))}
        </div>
      </div>

      <div className="home-section">
        <div className="section-head">
          <h2>{t.projectsTitle}</h2>
          <a className="text-link" href={ROUTES.projects}>{t.seeAllProjects} <Icon name="arrow" size={16} /></a>
        </div>
        <div className="project-grid">
          {t.projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 120}><ProjectCard project={p} t={t} /></Reveal>
          ))}
        </div>
      </div>

      <div className="home-section">
        <div className="section-head"><h2>{t.communityTitle}</h2></div>
        <Reveal className="community">
          <a className="community-discord" href={LINKS.discord} target="_blank" rel="noopener">
            <img src="/assets/images/banner-dev-comunity.png" alt="" loading="lazy" decoding="async" />
            <div>
              <h3>{t.discordName}</h3>
              <p>{t.discordDesc}</p>
              <span className="text-link">{t.discordCta} <Icon name="external" size={16} /></span>
            </div>
          </a>
          <div className="community-creator">
            <h3>{t.creatorTitle}</h3>
            <p>{t.creatorDesc}</p>
            <div className="community-links">
              <a className="btn" href={LINKS.instagram} target="_blank" rel="noopener"><Icon name="instagram" size={16} /> Instagram</a>
              <a className="btn" href={LINKS.tiktok} target="_blank" rel="noopener"><Icon name="tiktok" size={16} /> TikTok</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
