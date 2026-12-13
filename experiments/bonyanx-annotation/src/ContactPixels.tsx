import { useEffect, useRef } from 'react'

// A short, grid-snapped trace confined to the contact panel. No idle loop.
export function ContactPixels() {
  const layer = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const field = layer.current!
    const panel = field.parentElement!
    const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)')
    const cells = Array.from({ length: 12 }, () => document.createElement('i'))
    let last = ''
    let next = 0
    function clear() {
      last = ''
      field.getAnimations?.({ subtree: true }).forEach(animation => animation.cancel())
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || event.buttons) return
      const box = field.getBoundingClientRect()
      const x = Math.floor((event.clientX - box.left) / 14)
      const y = Math.floor((event.clientY - box.top) / 14)
      const key = x + ',' + y
      if (last === key) return
      last = key
      const cell = cells[next]
      next = (next + 1) % cells.length
      cell.getAnimations().forEach(animation => animation.cancel())
      cell.style.transform = 'translate(' + (14 * x + 2) + 'px,' + (14 * y + 2) + 'px)'
      cell.animate([{ opacity: .86 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' })
    }
    function reset() {
      panel.removeEventListener('pointermove', move)
      clear()
      field.replaceChildren()
    }
    function configure() {
      reset()
      if (!enabled.matches || !field.animate || !field.getAnimations) return
      field.append(...cells)
      panel.addEventListener('pointermove', move)
    }
    configure()
    enabled.addEventListener('change', configure)
    panel.addEventListener('pointerleave', clear)
    return () => {
      reset()
      enabled.removeEventListener('change', configure)
      panel.removeEventListener('pointerleave', clear)
    }
  }, [])
  return <div className="contact-pixels" aria-hidden="true" ref={layer} />
}
