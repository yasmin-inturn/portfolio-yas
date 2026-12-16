import AnimatedTitle from '../AnimatedTitle'
import Icon from '../Icon'
import ProjectCard from '../ProjectCard'
import Reveal from '../Reveal'
import { CV_FILES, LINKS, ROUTES } from '../../links'

const STACK = [
  ['nodejs', 'Node.js'], ['postgresql', 'PostgreSQL'], ['typescript', 'TypeScript'], ['react', 'React'],
  ['nestjs', 'NestJS'], ['python', 'Python'], ['docker', 'Docker'], ['gitlab', 'GitLab CI/CD'],
  ['git', 'Git'], ['tailwind', 'Tailwind CSS'], ['vite', 'Vite'], ['selenium', 'Selenium'],
]

const Str = ({ children }) => <span className="tok-str">"{children}"</span>
const Prop = ({ name, children }) => <>{'  '}<span className="tok-key">{name}</span>: {children},</>

function CodeCard({ t }) {
  const lines = [
    <><span className="tok-kw">const</span> <span className="tok-prop">yasmin</span> = {'{'}</>,
    <Prop name="role"><Str>Back-end Developer</Str></Prop>,
    <Prop name="company"><Str>LITE / Univali</Str></Prop>,
    <Prop name="stack">[<Str>Node.js</Str>, <Str>PostgreSQL</Str>, <Str>React</Str>]</Prop>,
    <Prop name="focus">[<Str>APIs</Str>, <Str>CI/CD</Str>]</Prop>,
    <Prop name="studying"><Str>Internet Systems</Str></Prop>,
    <Prop name="location"><Str>Itajaí, SC</Str></Prop>,
    <Prop name="status"><Str>Open to work</Str></Prop>,
    <>{'}'} <span className="tok-cmt">// {t.codeComment}</span></>,
  ]
  return (
    <div className="code-card">
      <div className="code-bar">
        <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        <span className="code-file">developer.ts</span>
      </div>
      <pre><code>{lines.map((line, i) => <span className="code-line" key={i} style={{ '--i': i }}>{line}</span>)}</code></pre>
    </div>
  )
}

export default function Home({ t, lang }) {
  return (
    <section className="home">
      <div className="hero">
        <div className="hero-copy">
          <AnimatedTitle>Yasmin Inturn</AnimatedTitle>
          <p className="hero-role">{t.heroRole} <span className="company">LITE / Univali</span></p>
          <p className="hero-desc">{t.heroDesc}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={ROUTES.projects}>{t.heroProjects}</a>
            <a className="btn" href={CV_FILES[lang] || CV_FILES.pt} download>
              <Icon name="download" size={17} /> {t.heroCv}
            </a>
          </div>
        </div>
        <CodeCard t={t} />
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
