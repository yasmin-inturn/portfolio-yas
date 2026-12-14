import { useEffect, useRef, useState } from 'react'

const NAME_FONTS = ['nf-baloo', 'nf-serif', 'nf-mono', 'nf-grotesk', 'nf-hand', 'nf-serif-italic', 'nf-pixel']

const STACK_ITEMS = ['Node.js', 'React', 'TypeScript', 'PostgreSQL', 'Python', 'SQL', 'APIs', 'Docker', 'GitLab CI/CD', 'Git · GitHub', 'Selenium', 'CNAB', 'AdvPL']
const MARQUEE_ITEMS = [...STACK_ITEMS, ...STACK_ITEMS]

function buildCodeHtml(comment) {
  return `<span class="tok-kw">const</span> <span class="tok-prop">yasmin</span> = {
  <span class="tok-key">role</span>: <span class="tok-str">"Back-end Developer"</span>,
  <span class="tok-key">status</span>: <span class="tok-str">"Open to work"</span>,
  <span class="tok-key">stack</span>: [<span class="tok-str">"Node.js"</span>, <span class="tok-str">"PostgreSQL"</span>, <span class="tok-str">"React"</span>],
  <span class="tok-key">focus</span>: <span class="tok-str">"Back-end • APIs • CI/CD"</span>,
  <span class="tok-key">studying</span>: <span class="tok-str">"Internet Systems @ UNIVALI"</span>,
  <span class="tok-key">contact</span>: <span class="tok-str">"inturnyasmin@gmail.com"</span>,
}; <span class="tok-cmt">// ${comment}</span>`
}

const CV_FILES = {
  pt: '/assets/cv/yasmin-inturn-cv-pt.pdf',
  en: '/assets/cv/yasmin-inturn-cv-en.pdf',
}

export default function Home({ t, setView, lang }) {
  const stripsRef = useRef(null)
  const [fontIdx, setFontIdx] = useState(0)
  const cvHref = CV_FILES[lang] || CV_FILES.pt

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setFontIdx(i => (i + 1) % NAME_FONTS.length), 1600)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const el = stripsRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); observer.disconnect() } },
      { threshold: 0.15 }
    )

    const onScroll = () => {
      window.removeEventListener('scroll', onScroll)
      observer.observe(el)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <section id="view-home" className="view active">
      <div className="hero-screen">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker">✦ <span>{t.heroKicker}</span></div>
            <h1 className="hero-name">
              <span key={fontIdx} className={NAME_FONTS[fontIdx]}>Yasmin Inturn.</span>
            </h1>
            <h2 className="hero-role">{t.heroRole}</h2>
            <p className="hero-desc">{t.heroDesc}</p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={() => setView('about')}>{t.heroCta1}</button>
              <a className="btn-secondary" href={cvHref} download>{t.heroCta2}</a>
            </div>
          </div>

          <div className="code-card">
            <div className="titlebar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="filename">developer.ts</span>
            </div>
            <pre>
              <code dangerouslySetInnerHTML={{ __html: buildCodeHtml(t.codeComment) }} />
            </pre>
            <div className="statusbar">
              <span>TypeScript · UTF-8</span>
              <span>Ln 8, Col 2</span>
            </div>
          </div>
        </div>

        <div className="marquee-wrap">
          <div className="marquee-label">{t.stackLabel}</div>
          <div className="marquee-mask">
            <div className="marquee-track">
              {MARQUEE_ITEMS.map((item, i) => <span key={i}>{item}</span>)}
            </div>
          </div>
        </div>
      </div>

      <div className="social-strips" ref={stripsRef}>
        <div className="creator-strip">
          <div className="creator-copy">
            <div className="creator-kicker">★ <span>{t.creatorKicker}</span></div>
            <div className="creator-desc">{t.creatorDesc}</div>
          </div>
          <div className="creator-links">
            <a href="https://www.instagram.com/yas.inturn" target="_blank" rel="noopener">Instagram</a>
            <a href="https://www.tiktok.com/@yas.int" target="_blank" rel="noopener">TikTok</a>
          </div>
        </div>

        <a
          href="https://discord.gg/programador"
          target="_blank"
          rel="noopener noreferrer"
          className="discord-card"
        >
          <img
            src="/assets/images/banner-dev-comunity.png"
            alt="Servidor dos Programadores"
            className="discord-banner"
            loading="lazy"
            decoding="async"
          />
          <div className="discord-card-foot">
            <div className="discord-copy">
              <div className="discord-kicker">♦ {t.discordKicker}</div>
              <div className="discord-name">{t.discordName}</div>
              <div className="discord-desc">{t.discordDesc}</div>
            </div>
            <span className="discord-cta-btn">{t.discordCta} →</span>
          </div>
        </a>
      </div>
    </section>
  )
}
