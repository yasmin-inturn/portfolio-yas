import { useRef } from 'react'
import { HEX_COLOR } from '../hexColor'

const LANGUAGES = { pt: 'português', en: 'english' }

const Key = ({ name }) => <>{'  '}<span className="tok-key">{name}</span>: </>

// Texto entre aspas que pode ser editado no lugar, como no inspecionar elemento.
function EditableText({ label, value, maxLength, isValid = v => v.trim() !== '', onChange, onReset }) {
  function onKeyDown(e) {
    if (e.key === 'Escape') onReset()
    if (e.key === 'Enter' || e.key === 'Escape') e.currentTarget.blur()
  }
  return (
    <span className="tok-str">
      "<input
        className="code-edit"
        style={{ width: `${Math.max(value.length, 1)}ch` }}
        value={value}
        maxLength={maxLength}
        aria-label={label}
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        onChange={e => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => { if (!isValid(value)) onReset() }}
      />"
    </span>
  )
}

const Choice = ({ label, value, onClick }) => (
  <button type="button" className="code-edit tok-str" aria-label={`${label}: ${value}`} onClick={onClick}>"{value}"</button>
)

// Cada valor editável muda o site na hora. Nada é salvo: ao recarregar, volta o original.
export default function CodeCard({ t, site, edited, onEdit, onReset }) {
  const cardRef = useRef(null)

  const text = (field, maxLength) => (
    <EditableText
      label={field}
      value={site[field]}
      maxLength={maxLength}
      onChange={value => onEdit(field, value)}
      onReset={() => onEdit(field, undefined)}
    />
  )

  // A luz da borda segue o mouse.
  function followPointer(e) {
    const box = cardRef.current.getBoundingClientRect()
    cardRef.current.style.setProperty('--mx', `${e.clientX - box.left}px`)
    cardRef.current.style.setProperty('--my', `${e.clientY - box.top}px`)
  }

  const lines = [
    <><span className="tok-kw">const</span> <span className="tok-prop">yasmin</span> = {'{'}</>,
    <><Key name="name" />{text('name', 24)},</>,
    <><Key name="role" />{text('role', 32)},</>,
    <><Key name="company" />{text('company', 24)},</>,
    <>
      <Key name="color" />
      <input
        type="color"
        className="code-swatch"
        value={site.accent}
        aria-label={t.codePickColor}
        title={t.codePickColor}
        onChange={e => onEdit('color', e.target.value)}
      />
      <EditableText
        label="color"
        value={site.color}
        maxLength={7}
        isValid={v => HEX_COLOR.test(v)}
        onChange={value => onEdit('color', value)}
        onReset={() => onEdit('color', undefined)}
      />,
    </>,
    <><Key name="theme" /><Choice label="theme" value={site.theme} onClick={() => onEdit('theme', site.theme === 'dark' ? 'light' : 'dark')} />,</>,
    <><Key name="language" /><Choice label="language" value={LANGUAGES[site.lang]} onClick={() => onEdit('lang', site.lang === 'pt' ? 'en' : 'pt')} />,</>,
    <>{'}'} <span className="tok-cmt">// {t.codeComment}</span></>,
  ]

  return (
    <div className="code-card" ref={cardRef} role="group" aria-label={t.codeLabel} onPointerMove={followPointer}>
      <div className="code-bar">
        <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        <span className="code-file">developer.ts{edited && ' •'}</span>
      </div>
      <pre><code>{lines.map((line, i) => <span className="code-line" key={i} style={{ '--i': i }}>{line}</span>)}</code></pre>
      <div className="code-status">
        <span className={edited ? 'is-edited' : undefined}>{edited ? t.codeEdited : t.codeHint}</span>
        {edited && <button type="button" onClick={onReset}>{t.codeReset}</button>}
      </div>
    </div>
  )
}
