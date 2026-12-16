import { useEffect, useState } from 'react'

// Carregadas antes do ciclo começar, para o título nunca aparecer numa fonte reserva.
const FONT_FACES = [
  '700 1em "Playfair Display"', 'italic 700 1em "Playfair Display"', '700 1em "JetBrains Mono"', '800 1em "Baloo 2"',
  '700 1em Caveat', '700 1em "Space Grotesk"', '1em "Press Start 2P"',
]
const FONTS = ['nf-base', 'nf-serif', 'nf-mono', 'nf-baloo', 'nf-hand', 'nf-grotesk', 'nf-serif-italic', 'nf-pixel']

const FITS_UP_TO = 14 // caracteres que cabem no tamanho original

// O título troca de fonte sozinho. A altura é fixa no CSS, então nada em volta se mexe.
export default function AnimatedTitle({ children }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id
    let cancelled = false
    Promise.allSettled(FONT_FACES.map(face => document.fonts.load(face))).then(() => {
      if (!cancelled) id = setInterval(() => setIndex(i => (i + 1) % FONTS.length), 1600)
    })
    return () => {
      cancelled = true
      clearInterval(id)
    }
  }, [])

  const fit = Math.min(1, FITS_UP_TO / children.length)

  return (
    <h1 className="animated-title" aria-label={children} style={fit < 1 ? { transform: `scale(${fit})` } : undefined}>
      <span key={index} className={FONTS[index]} aria-hidden="true">{children}</span>
    </h1>
  )
}
