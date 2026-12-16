import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'

// Move o elemento `.slider` do container até o item com aria-current, esticando no caminho.
export default function useSlider(active) {
  const ref = useRef(null)
  const placed = useRef(false)

  function place(animate) {
    const box = ref.current
    const item = box?.querySelector('[aria-current]')
    if (!item || !item.offsetWidth) return
    const slider = box.querySelector('.slider')
    const to = { x: item.offsetLeft, y: item.offsetTop, width: item.offsetWidth, height: item.offsetHeight }

    gsap.killTweensOf(slider)
    if (!animate) {
      gsap.set(slider, { ...to, scaleX: 1, scaleY: 1, opacity: 1 })
      return
    }
    const vertical = Math.abs(to.y - gsap.getProperty(slider, 'y')) > 1
    gsap.to(slider, { ...to, duration: 0.5, ease: 'back.out(1.5)' })
    gsap.fromTo(slider,
      vertical ? { scaleX: 0.9, scaleY: 1.25 } : { scaleX: 1.15, scaleY: 0.8 },
      { scaleX: 1, scaleY: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
  }

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    place(placed.current && !reduced)
    placed.current = true
  }, [active])

  // Idioma, fonte e tamanho da tela mudam a largura dos itens.
  useEffect(() => {
    const observer = new ResizeObserver(() => place(false))
    ref.current.querySelectorAll('a, button').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return ref
}
