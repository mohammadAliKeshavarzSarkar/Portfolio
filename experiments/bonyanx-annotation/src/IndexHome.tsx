import { useLayoutEffect, useRef } from 'react'
import { ProfilePortrait } from './ProfilePortrait'
import { ProjectArt } from './ProjectArt'
import { projects, projectHref, projectLinkId } from './projects'
import { followSection } from './readingNavigation'
import './index-home.css'

export function IndexHome() {
  const profile = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const panel = profile.current
    if (!panel) return
    // Recheck after font changes, text enlargement and viewport resizing.
    const update = () => {
      const inset = parseFloat(getComputedStyle(panel).top)
      panel.toggleAttribute('data-fits', panel.offsetHeight + inset <= window.innerHeight)
    }
    const observer = new ResizeObserver(update)
    observer.observe(panel)
    window.addEventListener('resize', update)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [])

  return <main className="frame index-home" id="main" tabIndex={-1}>
    <section ref={profile} className="index-profile" aria-labelledby="name">
      <div className="index-photo">
        <ProfilePortrait variant="editorial" className="index-image" sizes="(min-width: 1000px) 300px, 145px" />
      </div>
      <p className="label">UI/UX designer &amp; front-end developer</p>
      <h1 id="name">Mohammad Ali<br />Keshavarz<span className="dot">.</span></h1>
      <p>I design and build websites for the people who use them and the teams who keep them up to date.</p>
      <a className="action" id="home-intro-primary" href="#work" onClick={followSection}>Explore my work</a>
    </section>
    <div>
      <section aria-labelledby="work">
        <h2 id="work" tabIndex={-1}>Selected work <sup>{String(projects.length).padStart(2,'0')}</sup></h2>
        <ol className="index-rows" role="list">
          {projects.map((project,i) => <li key={project.id}>
            <a id={projectLinkId(project.id)} data-project-link href={projectHref(project,'home')}
              aria-labelledby={project.id} aria-describedby={project.id+'-summary'}>
              <span aria-hidden="true" className="label">0{i+1}</span>
              <ProjectArt id={project.id} />
              <h3 id={project.id}>{project.name}</h3>
              <p id={project.id+'-summary'}>{project.story?.homeCaption ?? 'I helped design and build a site that explains BonyanX’s services.'}</p>
              <span aria-hidden="true" className="index-arrow">→</span>
            </a>
          </li>)}
        </ol>
      </section>
      <section className="index-more">
        <h2>How I work</h2>
        <p>I like figuring out how a site fits together. At Kala Chemie, I started by reading another developer’s code. At Poushesh Caspian, I learned from the people who would be updating the catalog.</p>
        <p>I work on design and front-end development at BonyanX. I’m studying soft computing and AI as part of my master’s in Computer Science. I want to take what I’ve learned from building interfaces into systems analysis and solution architecture.</p>
        <a className="action" id="index-about" data-project-link href="./about/index.html">More about me</a>
      </section>
      <section className="index-more">
        <h2>Get in touch</h2>
        <p>What are you building, and who will use it?</p>
        <a className="action" id="home-contact-link" href="./about/index.html#contact">Contact me</a>
      </section>
    </div>
  </main>
}
