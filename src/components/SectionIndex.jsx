import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import useSlider from './useSlider'

// Índice lateral: acompanha a rolagem e destaca a seção que está sendo lida.
export default function SectionIndex({ sections, label }) {
  const [active, setActive] = useState(sections[0].id)
  const ref = useSlider(active)
  // Depois de um clique, vale a seção escolhida até a pessoa rolar por conta própria.
  const pinned = useRef(false)
  const ids = sections.map(s => s.id).join(' ')

  useEffect(() => {
    const onScroll = () => {
      if (pinned.current) return
      const list = ids.split(' ')
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = list.filter(id => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * 0.4)
      setActive(atEnd ? list.at(-1) : passed.at(-1) || list[0])
    }
    const unpin = () => { pinned.current = false }
    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    inputs.forEach(type => window.addEventListener(type, unpin, { passive: true }))
    return () => {
      window.removeEventListener('scroll', onScroll)
      inputs.forEach(type => window.removeEventListener(type, unpin))
    }
  }, [ids])

  function goTo(id) {
    pinned.current = true
    setActive(id)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <nav className="section-index" ref={ref} aria-label={label}>
      <span className="slider" aria-hidden="true" />
      {sections.map(s => (
        <button key={s.id} onClick={() => goTo(s.id)} aria-current={active === s.id ? 'true' : undefined}>
          <Icon name={s.icon} size={18} />
          {s.label}
        </button>
      ))}
    </nav>
  )
}
