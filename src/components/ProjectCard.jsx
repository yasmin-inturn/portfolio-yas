import Icon from './Icon'
import ProjectCover from './ProjectCover'

// `detailed` mostra os destaques técnicos (página Projetos); sem ele é a versão curta da Home.
export default function ProjectCard({ project, t, detailed = false }) {
  const Title = detailed ? 'h2' : 'h3'
  return (
    <article className={`project${detailed ? ' project-detailed' : ''}`}>
      <div className="project-cover"><ProjectCover id={project.id} /></div>
      <div className="project-body">
        <div className="project-head">
          <Title>{project.title}</Title>
          {project.status && <span className="status">{project.status}</span>}
        </div>
        <p>{project.desc}</p>
        {detailed && (
          <ul className="bullets">
            {project.highlights.map(h => <li key={h}>{h}</li>)}
          </ul>
        )}
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        {project.link && (
          <a className="text-link" href={project.link} target="_blank" rel="noopener">
            {t.repoLabel} <Icon name="external" size={16} />
          </a>
        )}
      </div>
    </article>
  )
}
