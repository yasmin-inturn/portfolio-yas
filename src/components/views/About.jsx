import { useState } from 'react'
import { CyberScanCover } from '../ProjectCover'

const LRX_TAGS = ['ADVPL', 'SQL', 'TOTVS Protheus', 'TDS VSCode', 'CNAB', 'Git']
const LITE_TAGS = ['Node.js', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GitLab CI/CD', 'Docker']

export default function About({ t }) {
  const [photoError, setPhotoError] = useState(false)

  return (
    <section id="view-about" className="view active">
      <aside className="about-aside">
        <div className="profile-photo-frame">
          {!photoError ? (
            <img src="/assets/images/pfp-yas.jpeg" alt="Yasmin Inturn" loading="lazy" decoding="async" onError={() => setPhotoError(true)} />
          ) : (
            <div className="initials">YI</div>
          )}
        </div>
        <div className="about-id">
          <div className="about-name">Yasmin Inturn</div>
          <div className="about-subtitle">{t.aboutSubtitle}</div>
          <div className="about-location">✦ Itajaí, Santa Catarina — Brasil</div>
        </div>
        <div className="about-links">
          <a href="https://github.com/yasmin-inturn" target="_blank" rel="noopener">GitHub</a>
          <a href="https://linkedin.com/in/yasmin-inturn" target="_blank" rel="noopener">LinkedIn</a>
          <a href="mailto:inturnyasmin@gmail.com">Email</a>
        </div>
        <div className="about-langs">{t.languages}</div>
      </aside>

      <div className="about-main">
        <div className="block">
          <div className="block-label">✦ <span>{t.introLabel}</span></div>
          <p className="intro-1">{t.intro1}</p>
          <p className="intro-2">{t.intro2}</p>
        </div>

        <div className="block">
          <div className="block-label">★ <span>{t.currentLabel}</span></div>
          <div className="card">
            <div className="card-head">
              <div className="card-title">LITE / Univali</div>
              <div className="card-sub">{t.liteRole}</div>
              <div className="card-period">{t.litePeriod}</div>
            </div>
            <div className="card-location">{t.liteLocation}</div>
            <ul>
              {t.liteBullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
            <div className="tag-row">
              {LITE_TAGS.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </div>

        <div className="block">
          <div className="block-label">◆ <span>{t.prevLabel}</span></div>
          <div className="card">
            <div className="card-head">
              <div className="card-title">LRX TECH</div>
              <div className="card-sub">{t.lrxRole} · Freelance</div>
              <div className="card-period">{t.lrxPeriod}</div>
            </div>
            <div className="card-location">Itajaí, SC · {t.remote}</div>
            <ul>
              {t.lrxBullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
            <div className="tag-row">
              {LRX_TAGS.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </div>

        <div className="block">
          <div className="block-label">✦ <span>{t.projectsLabel}</span></div>
          {t.projects.map((p, i) => (
            <div className={`card${p.id === 'cyber-scanning' ? ' project-cover-wrap' : ''}`} key={i}>
              {p.id === 'cyber-scanning' && <CyberScanCover />}
              <div className="card-head">
                <div className="card-title sm">{p.title}{p.status ? ` ${p.status}` : ''}</div>
              </div>
              <p>{p.desc}</p>
              <div className="tag-row">
                {p.tags.map(tag => <span key={tag}>{tag}</span>)}
              </div>
              {p.link && (
                <a className="cta" href={p.link} target="_blank" rel="noopener">
                  {t.repoLabel} →
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="block">
          <div className="block-label">✎ <span>{t.eduLabel}</span></div>
          <div className="card">
            <div className="card-head">
              <div className="card-title sm">Universidade do Vale do Itajaí — UNIVALI</div>
              <div className="card-period">2026 — 2028</div>
            </div>
            <div className="card-sub" style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--pf-text)' }}>
              {t.eduCourse}
            </div>
          </div>
        </div>

        <div className="block">
          <div className="block-label">⚔ <span>{t.volLabel}</span></div>
          <div className="card">
            <div className="card-head">
              <div className="card-title sm">Servidor dos Programadores</div>
              <div className="card-sub">{t.volRole}</div>
              <div className="card-period">{t.volPeriod}</div>
            </div>
            <p>{t.volDesc}</p>
            <a className="cta" href="https://discord.gg/programador" target="_blank" rel="noopener">
              {t.volCta} →
            </a>
          </div>
        </div>

        <div className="block">
          <div className="block-label">⚑ <span>{t.extraLabel}</span></div>
          <div className="card">
            <ul>
              {t.extraBullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        </div>

        <div className="block">
          <div className="block-label">✎ <span>{t.skillsLabel}</span></div>
          <div className="skills-grid">
            {t.skillGroups.map((g, i) => (
              <div key={i} className="skill-group">
                <div className="skill-group-head">
                  <div className="name">{g.name}</div>
                  <div className="count">{String(g.items.length).padStart(2, '0')}</div>
                </div>
                <div className="items">
                  {g.items.map((it, j) => <span key={j}>{it}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
