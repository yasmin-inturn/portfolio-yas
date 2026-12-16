import Icon from './Icon'
import Reveal from './Reveal'
import { BRAND_COLORS } from './brandPaths'

const SKILL_ICONS = {
  'Node.js': 'nodejs', 'APIs REST': 'plug', 'REST APIs': 'plug', Streams: 'waves', FastAPI: 'fastapi', 'Spring Boot': 'spring',
  React: 'react', Vite: 'vite', 'React Router': 'router', 'Tailwind CSS': 'tailwind', HTML: 'html', CSS: 'css', 'Three.js/WebGL': 'three',
  JavaScript: 'javascript', TypeScript: 'typescript', Python: 'python', SQL: 'database', AdvPL: 'code', Java: 'java',
  PostgreSQL: 'postgresql', 'SQL Server': 'server', 'Modelagem de dados': 'schema', 'Data modeling': 'schema',
  'GitLab CI/CD': 'gitlab', 'GitLab Runner': 'gitlab', Docker: 'docker', Linux: 'ubuntu', Apache: 'apache', 'cPanel/FTP': 'cpanel',
  OpenCV: 'opencv', MediaPipe: 'mediapipe', Selenium: 'selenium', 'Integração bancária': 'bank', 'Banking integration': 'bank',
  Git: 'git', GitHub: 'github', 'VS Code': 'code', Figma: 'figma',
  Debug: 'bug', Debugging: 'bug', 'Suporte técnico': 'support', 'Tech support': 'support', 'Código limpo': 'sparkle', 'Clean code': 'sparkle',
}

// "Java (acadêmico)" vira nome + observação.
function parse(item) {
  const [, name, note] = item.match(/^(.*?)(?: \((.*)\))?$/)
  return { name, note, icon: SKILL_ICONS[name] || 'code' }
}

export default function SkillGroup({ group, icon, delay }) {
  return (
    <Reveal className="skill-group" delay={delay}>
      <h3><span className="skill-group-icon"><Icon name={icon} size={18} /></span>{group.name}</h3>
      <ul>
        {group.items.map((item, i) => {
          const skill = parse(item)
          return (
            <li key={item} style={{ '--i': i, '--brand': BRAND_COLORS[skill.icon] }}>
              <Icon name={skill.icon} size={18} />
              {skill.name}
              {skill.note && <small>{skill.note}</small>}
            </li>
          )
        })}
      </ul>
    </Reveal>
  )
}
