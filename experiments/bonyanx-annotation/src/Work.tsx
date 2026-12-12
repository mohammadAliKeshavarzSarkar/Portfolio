import { useLayoutEffect, useRef, useState } from 'react'
import { ProjectArt } from './ProjectArt'
import { projects, projectHref, projectLinkId } from './projects'

// The art stays next to its own summary in the DOM. When CSS pins the frames,
// follow the reading position and give a visible keyboard target priority.
function useWorkGallery(enabled: boolean) {
  const list = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)

  useLayoutEffect(() => {
    const gallery = list.current
    if (!gallery || !enabled) return
    const frame = gallery.querySelector<HTMLElement>('.work-print')
    const header = document.querySelector('header')
    if (!frame || !header || !window.ResizeObserver) return
    const rows = Array.from(gallery.children)
    let pending = 0
    const sync = () => {
      pending = 0
      if (getComputedStyle(frame).position !== 'sticky') return
      const focused = document.activeElement
      const start = header.getBoundingClientRect().bottom
      if (focused?.matches('a:focus-visible') && gallery.contains(focused)) {
        const box = focused.getBoundingClientRect()
        // Browsers round the scroll offset when tabbing to an edge. Keep the
        // illustration aligned with the focused link while its centre is visible.
        const y = box.top + box.height / 2
        if (y >= start && y <= innerHeight) {
          setCurrent(rows.findIndex(row => row.contains(focused)))
          return
        }
      }
      // On a tall display the last row can never reach the reading line.
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 1
      const centre = (innerHeight + start) / 2
      const next = atEnd ? -1 : rows.findIndex(row => row.getBoundingClientRect().bottom > centre)
      setCurrent(next < 0 ? rows.length - 1 : next)
    }
    const schedule = () => { if (!pending) pending = requestAnimationFrame(sync) }
    const resize = new ResizeObserver(schedule)
    resize.observe(gallery)
    resize.observe(frame)
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    sync()
    return () => {
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
      resize.disconnect()
      cancelAnimationFrame(pending)
    }
  }, [enabled])

  return { list, current, setCurrent }
}

export function Work({ workGrid = false, toggleView }: { workGrid?: boolean; toggleView?: () => void }) {
  const query = new URLSearchParams(location.search)
  const titleLink = query.get('link') === 'title'
  const { list, current, setCurrent } = useWorkGallery(!workGrid)

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <div className="intro work-intro">
        <h1>All projects<span className="dot">.</span></h1>
        {toggleView && <button type="button" className="view-switch" role="switch" aria-checked={workGrid} onClick={toggleView}>
          Compact view<span aria-hidden="true" />
        </button>}
      </div>
      <ul ref={list} className={workGrid ? 'work-list work-list--grid' : 'work-list work-gallery'} role="list">
        {projects.map((project, index) => {
          const { id, name, role, date, summary } = project
          const linkId = projectLinkId(id)
          const caseUrl = projectHref(project, 'work', { workGrid, workTitleLink: titleLink })
          return (
            <li className={workGrid && id === 'bonyanx' ? 'work-item work-item--featured' : 'work-item'} key={id}
              data-current={!workGrid && current === index ? '' : undefined}>
              {!workGrid && <div className="work-sheet" aria-hidden="true">
                <div className="work-print">
                  <ProjectArt id={id} />
                  <div className="print-caption">
                    <span>0{index + 1}</span>{name}
                  </div>
                </div>
              </div>}
              <article aria-labelledby={id} onFocus={() => { if (!workGrid) setCurrent(index) }}
                onPointerMove={event => { if (!workGrid && event.pointerType === 'mouse' && current !== index) setCurrent(index) }}>
                <div className="work-item-heading">
                  {!workGrid && <span className="label work-index" aria-hidden="true">0{index + 1} / 0{projects.length}</span>}
                  <h2 id={id}>
                    {titleLink ? (
                      <a id={linkId} data-project-link className="action work-title-link" href={caseUrl}>{name}</a>
                    ) : name}
                  </h2>
                  <div className="work-meta">
                    <p className="work-role">{role}</p>
                    {date && <p className="label work-date">{date}</p>}
                  </div>
                </div>
                <div className="work-item-detail">
                  <p>{summary}</p>
                  {!titleLink && (
                    <a id={linkId} data-project-link className="action" href={caseUrl}>
                      {`Read the ${name} case study`}
                    </a>
                  )}
                </div>
              </article>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
