import AnimatedTitle from '../AnimatedTitle'
import Icon from '../Icon'
import ProjectCard from '../ProjectCard'
import Reveal from '../Reveal'
import { LINKS } from '../../links'

export default function Projects({ t }) {
  return (
    <section className="page">
      <header className="page-head">
        <AnimatedTitle>{t.projectsTitle}</AnimatedTitle>
        <p>{t.projectsDesc}</p>
      </header>
      <div className="project-list">
        {t.projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 120}><ProjectCard project={p} t={t} detailed /></Reveal>
        ))}
      </div>
      <a className="text-link" href={LINKS.github} target="_blank" rel="noopener">
        {t.moreOnGithub} <Icon name="external" size={16} />
      </a>
    </section>
  )
}
