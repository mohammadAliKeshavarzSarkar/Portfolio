import { useLayoutEffect, useState, type MouseEvent } from 'react'

// Home uses manual history restoration. Save the departure before the native
// jump creates its entry, including for visitors who prefer instant scrolling.
export function followSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (!location.hash) {
    history.replaceState({ ...history.state, sectionOrigin: { id: event.currentTarget.id, scroll: scrollY } }, '')
  }
  // Smooth only the intentional jump, never Tab or Back/Forward.
  if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return
  const root = document.documentElement
  root.style.scrollBehavior = 'smooth'
  requestAnimationFrame(() => root.style.removeProperty('scroll-behavior'))
}

type Section = 'work' | 'contact' | undefined

export function useReadingNavigation(section: Section) {
  const [current, setCurrent] = useState<Section>()
  useLayoutEffect(() => {
    const header = document.querySelector('header')
    if (!header || !window.ResizeObserver) return
    const root = document.documentElement
    const region = section && document.getElementById(section)?.closest('section')
    let observer: IntersectionObserver | undefined
    const measure = () => {
      const height = header.offsetHeight
      // Let the header scroll away in landscape or when enlarged text wraps.
      const offset = height <= innerHeight / 5 ? height : 0
      root.toggleAttribute('data-docked', offset > 0)
      root.style.setProperty('--header-offset', `${offset}px`)
      if (!region || !window.IntersectionObserver) return
      observer?.disconnect()
      // Wait until Work reaches the reading area. Contact is the last block,
      // so its heading may never reach the middle on a tall screen.
      const below = section === 'work' ? Math.round(innerHeight * .5) : 0
      observer = new IntersectionObserver(([entry]) => {
        setCurrent(entry.isIntersecting ? section : undefined)
      }, { rootMargin: `-${offset}px 0px -${below}px 0px` })
      observer.observe(region)
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(header)
    addEventListener('resize', measure)
    return () => {
      removeEventListener('resize', measure)
      resize.disconnect()
      observer?.disconnect()
      root.removeAttribute('data-docked')
      root.style.removeProperty('--header-offset')
    }
  }, [section])
  return current
}
