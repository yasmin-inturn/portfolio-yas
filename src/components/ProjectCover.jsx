import './ProjectCover.css'

function CoverWindow({ filename, children }) {
  return (
    <div className="cover">
      <div className="cover-bar">
        <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        <span className="cover-file">{filename}</span>
      </div>
      {children}
    </div>
  )
}

function CyberScanCover() {
  return (
    <CoverWindow filename="cyber_scan.py">
      <div className="scan-stage">
        <svg viewBox="0 0 160 120" className="scan-face" aria-hidden="true">
          <ellipse cx="80" cy="60" rx="34" ry="42" className="scan-outline" />
          <circle cx="66" cy="52" r="3" className="scan-landmark" />
          <circle cx="94" cy="52" r="3" className="scan-landmark" />
          <circle cx="80" cy="66" r="2.4" className="scan-landmark" />
          <path d="M66 80 Q80 90 94 80" className="scan-mouth" />
        </svg>
        <span className="scan-bracket tl" />
        <span className="scan-bracket tr" />
        <span className="scan-bracket bl" />
        <span className="scan-bracket br" />
        <div className="scan-line" />
      </div>
    </CoverWindow>
  )
}

const BOLHA_STACK = [
  ['api', 'NestJS'],
  ['database', 'PostgreSQL'],
  ['mobile', 'Expo'],
  ['web', 'Next.js'],
  ['voice', 'Python'],
]

function BolhaCover() {
  return (
    <CoverWindow filename="bolha.yml">
      <div className="yml-stage">
        {BOLHA_STACK.map(([key, value]) => (
          <div key={key}><span className="tok-key">{key}</span>: <span className="tok-str">{value}</span></div>
        ))}
      </div>
    </CoverWindow>
  )
}

const COVERS = { 'cyber-scanning': CyberScanCover, bolha: BolhaCover }

export default function ProjectCover({ id }) {
  const Cover = COVERS[id]
  return Cover ? <Cover /> : null
}
