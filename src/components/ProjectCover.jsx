import './ProjectCover.css'

export function CyberScanCover() {
  return (
    <div className="scan-cover">
      <div className="scan-titlebar">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
        <span className="scan-filename">cyber_scan.py</span>
        <span className="scan-rec"><span className="scan-rec-dot" />REC</span>
      </div>
      <div className="scan-stage">
        <svg viewBox="0 0 160 120" className="scan-face" aria-hidden="true">
          <ellipse cx="80" cy="62" rx="34" ry="42" className="scan-face-outline" />
          <circle cx="66" cy="54" r="3" className="scan-landmark" />
          <circle cx="94" cy="54" r="3" className="scan-landmark" />
          <circle cx="80" cy="68" r="2.4" className="scan-landmark" />
          <path d="M66 82 Q80 92 94 82" className="scan-mouth" />
        </svg>
        <span className="scan-bracket tl" />
        <span className="scan-bracket tr" />
        <span className="scan-bracket bl" />
        <span className="scan-bracket br" />
        <div className="scan-line" />
        <span className="scan-hud idle">SCANNING…</span>
        <span className="scan-hud locked">FACE_LOCKED ✓</span>
      </div>
    </div>
  )
}
