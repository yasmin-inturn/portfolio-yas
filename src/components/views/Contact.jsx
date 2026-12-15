export default function Contact({ t }) {
  return (
    <section id="view-contact" className="view active">
      <div className="contact-head">
        <div className="contact-kicker">✉ <span>{t.contactKicker}</span></div>
        <h2>{t.contactTitle}</h2>
        <p className="contact-desc">{t.contactDesc}</p>
      </div>
      <div className="contact-grid">
        <a className="contact-card" href="mailto:inturnyasmin@gmail.com">
          <span className="label">EMAIL</span>
          <span className="value">inturnyasmin@gmail.com</span>
        </a>
        <a className="contact-card" href="https://github.com/yasmin-inturn" target="_blank" rel="noopener">
          <span className="label">GITHUB</span>
          <span className="value">yasmin-inturn</span>
        </a>
        <a className="contact-card" href="https://www.linkedin.com/in/yasmin-inturn-894279315/" target="_blank" rel="noopener">
          <span className="label">LINKEDIN</span>
          <span className="value">yasmin-inturn</span>
        </a>
        <a className="contact-card" href="https://www.instagram.com/yas.inturn" target="_blank" rel="noopener">
          <span className="label">INSTAGRAM</span>
          <span className="value">@yas.inturn</span>
        </a>
        <a className="contact-card wide" href="https://www.tiktok.com/@yas.int" target="_blank" rel="noopener">
          <span className="label">TIKTOK</span>
          <span className="value">@yas.int</span>
        </a>
      </div>
    </section>
  )
}
