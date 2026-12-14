import { useLayoutEffect, useState, type MouseEvent } from 'react'
import { createRoot } from 'react-dom/client'
import logo from '../../../assets/brand/logo.svg'
import inverseLogo from '../../../assets/brand/logo-secondary.svg'
import { About } from './About'
import { ProfilePortrait, readAboutPortraitOption, readPortrait } from './ProfilePortrait'
import { IndexHome } from './IndexHome'
import { Work } from './Work'
import { ProjectArt } from './ProjectArt'
import { followSection, useReadingNavigation } from './readingNavigation'
import { projects, projectHref, projectLinkId } from './projects'
import './styles.css'
import './interactions.css'
import './gallery.css'
import './case-navigation.css'

const servicesUrl = 'https://bonyanx.com/#services'
const isCase = document.body.dataset.page === 'case'
const isWork = document.body.dataset.page === 'work'
const isAbout = document.body.dataset.page === 'about'
const isProject = document.body.dataset.page === 'project'
const useIndexHome = import.meta.env.VITE_HOME_INDEX === '1'
const isHome = !isCase && !isWork && !isAbout && !isProject
const query = new URLSearchParams(location.search)
const contributionId = isCase ? 'contribution' : 'project-contribution'
const caseContributionShortcut = (isCase || isProject) && query.get('case-jump') === 'contribution'
const caseEvidenceLink = isCase && caseContributionShortcut && query.get('case-evidence') === 'link'
const showCaseArrival = Boolean(document.documentElement.dataset.caseArrival)
const revealAnnotation = query.get('annotation') === 'reveal'
const abilityLabels = query.get('labels') === 'abilities'
const journey = query.get('journey')
const homeJourney = journey === 'story' || journey === 'collaboration' ? journey : undefined
const storyJourney = homeJourney === 'story'
const storyOnly = storyJourney && query.get('story-action') === 'only'
const staticArrival = query.get('arrival') === 'static'
const splitIntro = query.get('intro') === 'split'
const portrait = readPortrait(query.get('portrait'))
const homePortrait = splitIntro && portrait === 'editorial' ? portrait : undefined
const aboutInk = query.get('surface') === 'ink'
const caseSource = query.get('from')
const fromIndex = useIndexHome && ['home', 'reveal', 'index'].includes(caseSource ?? '')
const hasWorkContext = (isCase || isProject) && (caseSource === 'work' || caseSource === 'case')
const workViewOptions = {
  workGrid: (isWork || hasWorkContext) && query.get('layout') === 'grid',
  workTitleLink: (isWork || hasWorkContext) && query.get('link') === 'title',
}
function workUrl(grid = workViewOptions.workGrid) {
  const params = new URLSearchParams()
  if (grid) params.set('layout', 'grid')
  if (workViewOptions.workTitleLink) params.set('link', 'title')
  return `${isHome ? './' : '../'}work/index.html${params.size ? `?${params}` : ''}`
}

const aboutCase = isProject && document.body.dataset.project === 'kala-chemie' && query.get('from') === 'about'
const aboutOptions = new URLSearchParams()
if (isAbout || aboutCase) {
  const aboutPortraitOption = readAboutPortraitOption(query.get('portrait'))
  if (aboutPortraitOption) aboutOptions.set('portrait', aboutPortraitOption)
  if (aboutInk) aboutOptions.set('surface', 'ink')
  if (query.get('signature') === 'name') aboutOptions.set('signature', 'name')
}
const aboutUrl = `${isHome ? './' : '../'}about/index.html${aboutOptions.size ? `?${aboutOptions}` : ''}`

function rememberSkipPosition(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  history.replaceState({ ...history.state, skipScroll: scrollY }, '')
}

function Header({ compact }: { compact: boolean }) {
  const homeUrl = isHome ? './index.html' : '../index.html'
  const currentSection = useReadingNavigation(isHome ? 'work' : isAbout ? 'contact' : undefined)
  return (
    <>
      <a id="skip-link" className="skip" href="#main" onClick={rememberSkipPosition}>Skip to content</a>
      <header className="site-header frame">
        <a id="home-nav" className="brand" href={homeUrl} aria-label="Mohammad Ali Keshavarz home">
          <img src={isAbout && aboutInk ? inverseLogo : logo} width="45" height="29" alt="" />
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a id="selected-work-nav" href={isHome ? '#work' : `${homeUrl}#work`}
            onClick={isHome ? followSection : undefined} aria-current={currentSection === 'work' ? 'location' : undefined}>Selected work</a>
          <a id="projects-nav" href={workUrl(compact)} aria-current={isWork ? 'page' : undefined}>All projects</a>
          <a id="about-nav" href={aboutUrl} aria-current={isAbout && !currentSection ? 'page' : undefined}>About</a>
          <a id="contact-nav" href={isAbout ? '#contact' : `${aboutUrl}#contact`}
            aria-current={currentSection === 'contact' ? 'location' : undefined}>Contact</a>
        </nav>
      </header>
    </>
  )
}

function ServicesDetail({ reveal = false }: { reveal?: boolean }) {
  return (
    <figure className={reveal ? 'evidence evidence--reveal' : 'evidence'}>
      <div className="service">
        <p className="label">BonyanX services</p>
        <p className="service-name">AI and intelligent systems</p>
      </div>
      <figcaption className="annotation">
        <div className="annotation-copy">
          <span className="label">Example use</span>
          <p>Automating repetitive work</p>
          <small>English paraphrase of the public services entry.</small>
        </div>
      </figcaption>
    </figure>
  )
}

function Home() {
  // Keep explicit layout trials and existing case return URLs intact.
  const showPortrait = homePortrait || (!query.has('intro') && !query.has('portrait'))
  const [featured, ...otherProjects] = projects
  const source = revealAnnotation ? 'reveal' : 'home'
  const homeOptions = { abilityLabels, journey: homeJourney, storyOnly, staticArrival, splitIntro, portrait: homePortrait } as const
  const kalaChemie = projects.find(project => project.id === 'kala-chemie')
  const exampleUrl = kalaChemie && projectHref(kalaChemie, source, { ...homeOptions, reflectionEntry: true })
  const [destination, setDestination] = useState(() => location.hash)

  useLayoutEffect(() => {
    // Continue the prerendered entrance from its current frame when React mounts.
    const root = document.documentElement
    if (root.dataset.introStart) {
      const elapsed = performance.now() - Number(root.dataset.introStart)
      if (elapsed >= 610 || scrollY || location.hash) delete root.dataset.introStart
      else root.style.setProperty('--intro-delay', `-${elapsed}ms`)
    }
    const syncDestination = (event: HashChangeEvent) => {
      if (event.newURL !== location.href) return
      const hash = location.hash
      setDestination(hash)
      if (!hash) {
        const origin = history.state?.sectionOrigin
        const link = origin && document.getElementById(origin.id)
        if (link instanceof HTMLAnchorElement && link.hash === new URL(event.oldURL).hash) {
          link.focus({ preventScroll: true })
          const restore = () => window.scrollTo({ top: origin.scroll, behavior: 'instant' })
          restore()
          // An interrupted native smooth scroll can deliver one last frame
          // after Back. Leave any new navigation or keyboard focus alone.
          requestAnimationFrame(() => {
            if (!location.hash && document.activeElement === link && scrollY !== origin.scroll) restore()
          })
        }
        return
      }
      if (hash !== '#work' && hash !== '#home-story') return

      // Same-page history can update the fragment without moving focus or scroll.
      const heading = document.getElementById(hash.slice(1))
      if (!heading) return
      // Native anchor navigation has already focused the heading and may
      // still be scrolling. Only repair history entries that lost focus.
      if (document.activeElement !== heading) {
        heading.focus({ preventScroll: true })
        heading.scrollIntoView()
      }
    }
    addEventListener('hashchange', syncDestination)
    return () => removeEventListener('hashchange', syncDestination)
  }, [])

  if (useIndexHome) return <IndexHome />
  return (
    <main id="main" className="frame" data-arrival={staticArrival ? 'static' : undefined} tabIndex={-1}>
      <section className={splitIntro || showPortrait ? 'intro home-intro home-intro--split' : 'intro home-intro'}
        data-portrait={showPortrait ? 'editorial' : undefined} aria-labelledby="name">
        <p className="label">UI/UX designer &amp; front-end developer</p>
        <h1 id="name" aria-label="Mohammad Ali Keshavarz">
          <span className="name-line"><span>
            <span className="name-word"><span className="initial">M</span>ohammad</span>{' '}
            <span className="name-word"><span className="initial">A</span>li</span>
          </span></span>{' '}
          <span className="name-line"><span>
            <span className="name-word"><span className="initial">K</span>eshavarz</span><span className="dot">.</span>
          </span></span>
        </h1>
        <div className="home-intro-detail">
          <div className="home-intro-copy">
            <p className="home-lead">I design and build websites that help people understand what a business does and find what they need.</p>
            <div className="home-intro-actions">
              <a id="home-intro-primary" className="action home-intro-primary" onClick={followSection} href={storyJourney ? '#home-story' : '#work'}>{storyJourney ? 'See how I work' : 'Explore my work'}</a>
              {storyJourney && !storyOnly && <a id="home-intro-secondary" className="action" onClick={followSection} href="#work">Browse projects</a>}
            </div>
          </div>
          {showPortrait && (
            <a id="portrait-link" className="home-portrait" href="./about/index.html" aria-label="About me">
              <ProfilePortrait variant="editorial" className="portrait-photo"
                sizes="(min-width: 62rem) min(26rem, 32vw), (min-width: 43.01rem) 38vw, min(22rem, 88vw)" />
              <span className="portrait-caption">About me</span>
            </a>
          )}
          <dl className="home-facts">
            <div><dt>Current work</dt><dd>At BonyanX, I work on content structure, interface design, and front-end development.</dd></div>
            <div><dt>Currently studying</dt><dd>Master’s in Computer Science at Islamic Azad University, Central Tehran Branch. My focus is soft computing and AI.</dd></div>
            <div><dt>Exploring</dt><dd>I’m exploring systems analysis and solution architecture, and how AI can help with practical problems.</dd></div>
          </dl>
        </div>
      </section>

      {storyJourney && exampleUrl ? (
        <section className="home-section home-approach" aria-labelledby="home-story">
          <h2 id="home-story" data-arrival-target={destination === '#home-story' || undefined} tabIndex={-1}>Before I built the catalog, I read the code</h2>
          <div>
            <p>Kala Chemie needed a product catalog page, and it was my first time extending another developer’s site. I read the code to see how its parts worked together, then built the page within the existing structure.</p>
            <p>I enjoyed figuring out where the page belonged. It made me more curious about how software systems are organized.</p>
            <a id="kala-story-link" data-project-link className="action" href={exampleUrl}>
              Read the Kala Chemie case
            </a>
          </div>
        </section>
      ) : (
        <section className="home-section home-approach" aria-labelledby="approach">
          <h2 id="approach">How I work</h2>
          <div>
            <p>I start with two questions. What does the business need to say? What do visitors need to find? The answers shape how I organize the content and design the interface.</p>
            {homeJourney === 'collaboration' ? (
              <p>On Poushesh Caspian, the client’s team and I sometimes had different ideas about the interface. Explaining my choices and listening to their requirements helped me think through both the catalog visitors would browse and the tools the team would use to manage it.</p>
            ) : exampleUrl && (
              <>
                <a id="kala-story-link" data-project-link className="action" href={exampleUrl}>
                  <svg className="approach-mark" viewBox="0 0 32 24" width="32" height="24" aria-hidden="true"
                    fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M9 5 2 12l7 7m14-14 7 7-7 7" />
                    <path className="code-slash" d="M19 2l-6 20" />
                  </svg>
                  Kala Chemie
                </a>
                <p>This was my first time working in another developer’s codebase. Before I added a product catalog page, I traced how the rest of the site fit together.</p>
              </>
            )}
            <a id="home-about-link" className="action" href="./about/index.html">More about me</a>
          </div>
        </section>
      )}

      <section aria-labelledby="work">
        <div className="home-section home-work-title">
          <h2 id="work" data-arrival-target={destination === '#work' || undefined} tabIndex={-1}>Selected work</h2>
          <p>See what each project needed and what I contributed, from explaining services to building product catalogs.</p>
        </div>
        <article className="project project--featured" aria-labelledby="project-title">
          <div className="project-summary">
            <ProjectArt id={featured.id} />
            <h3 id="project-title">BonyanX</h3>
            <p>I helped design and build a website that explains BonyanX’s services.</p>
            <a id="case-link" data-project-link className="action" href={projectHref(featured, source, homeOptions)}>
              {abilityLabels ? 'Explain a technology brand’s services' : 'Read the BonyanX case study'}
            </a>
          </div>
          <ServicesDetail reveal={revealAnnotation} />
        </article>
        <ul className="home-projects" role="list">
          {otherProjects.map(project => (
            <li key={project.id}>
              <a id={projectLinkId(project.id)} data-project-link className="project-row" href={projectHref(project, source, homeOptions)}
                aria-labelledby={project.id} aria-describedby={`${project.id}-summary`}>
                <ProjectArt id={project.id} />
                <h3 id={project.id}>{abilityLabels ? project.story?.title : project.name}</h3>
                <p id={`${project.id}-summary`}>{abilityLabels ? project.name : project.story?.homeCaption}</p>
              </a>
            </li>
          ))}
        </ul>
        <a id="home-projects-link" className="action" href="./work/index.html">View all projects</a>
      </section>

      <section className="home-section home-contact" aria-labelledby="home-contact">
        <h2 id="home-contact">Get in touch</h2>
        <div>
          <p>If you’re planning a website or improving an interface, tell me what you’re working on.</p>
          <a id="home-contact-link" className="action" href="./about/index.html#contact">Contact me</a>
        </div>
      </section>
    </main>
  )
}

function CaseReturn({ id }: { id: string }) {
  if (fromIndex) {
    return <a id="case-return" className="return-link" href={`../index.html#${projectLinkId(id)}`}>Back to selected work</a>
  }
  const from = caseSource
  // Older Home comparisons carried their treatment in the URL without a source.
  const directEntry = !from && !abilityLabels && !homeJourney
  if (hasWorkContext || directEntry) {
    const label = from === 'work' ? 'Back to all projects' : 'View all projects'
    return <a id="case-return" className="return-link" href={`${workUrl()}#${projectLinkId(id)}`}>{label}</a>
  }
  if (from === 'about' && id === 'kala-chemie') {
    return <a id="case-return" className="return-link" href={`${aboutUrl}#${projectLinkId(id)}`}>Back to About</a>
  }
  const params = new URLSearchParams()
  if (from === 'reveal') params.set('annotation', 'reveal')
  if (abilityLabels) params.set('labels', 'abilities')
  if (homeJourney) params.set('journey', homeJourney)
  if (storyOnly) params.set('story-action', 'only')
  if (staticArrival) params.set('arrival', 'static')
  if (splitIntro) params.set('intro', 'split')
  if (homePortrait) params.set('portrait', 'editorial')
  const reflectionEntry = homeJourney !== 'collaboration' && id === 'kala-chemie' && query.get('entry') === 'reflection'
  const treatment = params.size ? `?${params}` : ''
  const reflectionLabel = storyJourney ? 'Back to the Home story' : 'Back to How I work'
  const label = id === 'bonyanx' ? 'Back to featured project' : reflectionEntry ? reflectionLabel : 'Back to selected work'

  return <a id="case-return" className="return-link" href={`../index.html${treatment}#${reflectionEntry ? 'kala-story-link' : projectLinkId(id)}`}>{label}</a>
}

function CaseNavigation({ id }: { id: string }) {
  const index = projects.findIndex(project => project.id === id)
  const next = projects[index + 1]

  return (
    <nav className="case-navigation" aria-label="Case navigation">
      <div className="case-exits">
        <CaseReturn id={id} />
        <a id="case-contact" className="action" href={`${aboutUrl}#contact`}>Get in touch</a>
      </div>
      <a className="case-preview" id={next ? 'case-next' : 'case-about'}
        href={next ? projectHref(next, fromIndex ? 'index' : 'case', workViewOptions) : aboutUrl}
        aria-labelledby="preview-label preview-title" aria-describedby="preview-question">
        <span className="preview-print" aria-hidden="true">
          {next ? <ProjectArt id={next.id} /> : (
            <ProfilePortrait variant="editorial" className="preview-portrait"
              sizes="(max-width: 48rem) 5rem, min(18vw, 16rem)" />
          )}
        </span>
        <span className="preview-heading label">
          <span id="preview-label">{next ? 'Next project' : 'About me'}</span>
          {next && <span className="preview-order">{String(index + 2).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>}
        </span>
        <span className="preview-title" id="preview-title">{next?.name ?? 'Mohammad Ali Keshavarz'}</span>
        <span className="preview-question" id="preview-question">
          {next?.story?.question ?? 'What I enjoy about working with people, what I’m studying and where I’m headed.'}
        </span>
        <svg className="preview-arrow" aria-hidden="true" focusable="false" viewBox="0 0 56 40">
          <path d="M2 20H52M34 2L52 20 34 38" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      </a>
    </nav>
  )
}

function rememberCaseJump(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  history.replaceState({
    ...history.state,
    // Re-entering the same fragment can create an unnumbered history entry
    // after mount. Save the origin index together with its link and scroll.
    caseJumpIndex: history.state?.caseJumpIndex ?? 0,
    caseJumpOrigin: { id: event.currentTarget.id, scroll: scrollY },
  }, '')
}

function ContributionShortcut() {
  if (!caseContributionShortcut) return null
  return <a id="case-contribution-link" className="action case-contribution-link" href={`#${contributionId}`} onClick={rememberCaseJump}>Jump to my contribution</a>
}

function ContributionHeading() {
  const [arrived, setArrived] = useState(() => showCaseArrival && location.hash === `#${contributionId}`)

  useLayoutEffect(() => {
    if (!showCaseArrival) return
    const syncArrival = () => setArrived(location.hash === `#${contributionId}`)
    addEventListener('hashchange', syncArrival)
    return () => removeEventListener('hashchange', syncArrival)
  }, [])

  return <h2 id={contributionId} className="contribution-heading" data-case-arrived={arrived ? '' : undefined} tabIndex={-1}>My contribution</h2>
}

function CaseStudy() {
  const showRoleAtServices = query.get('role') !== 'opening'

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <section className="intro case-intro" aria-labelledby="case-title">
        <div className="case-byline">
          <ProjectArt id="bonyanx" />
          <p className="label">UI/UX design &amp; front-end development</p>
        </div>
        <h1 id="case-title">BonyanX<span className="dot">.</span></h1>
        <p className="lede">
          BonyanX needed a website that reflected its identity and explained its services in
          practical terms. I contributed to the site’s UI/UX design and front-end development.
        </p>
        <ContributionShortcut />
      </section>
      <section className="project" aria-labelledby="services-detail">
        <div className="project-summary">
          <h2 id="services-detail" aria-describedby={showRoleAtServices ? 'services-role' : undefined} tabIndex={-1}>How BonyanX explains an AI service</h2>
          {showRoleAtServices && (
            <p id="services-role"><strong>My role:</strong> UI/UX design and front-end development for the BonyanX website.</p>
          )}
          <p>The company’s services page gives automating repetitive work as an example of how its AI offering can be used.</p>
          <a id="case-source" className="action" href={servicesUrl}>See the services on BonyanX</a>
        </div>
        <ServicesDetail />
      </section>
      <section className="home-section" aria-labelledby="contribution">
        <ContributionHeading />
        <div>
          <p>I worked on page structure, visual design, navigation, content, and search engine optimization. The goal was to make the site easy to use while keeping BonyanX’s visual identity recognizable.</p>
          {caseEvidenceLink && (
            <a id="case-evidence-link" className="action" href="#services-detail" onClick={rememberCaseJump}>Read the services example</a>
          )}
        </div>
      </section>
      <CaseNavigation id="bonyanx" />
    </main>
  )
}

function ProjectStory() {
  const project = projects.find(item => item.id === document.body.dataset.project)
  if (!project?.story) return <Work />

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <section className="intro case-intro" aria-labelledby="project-story">
        <div className="case-byline">
          <ProjectArt id={project.id} />
          <p className="label">{project.role}{project.date && ` · ${project.date}`}</p>
        </div>
        <h1 id="project-story" tabIndex={-1}>{project.name}<span className="dot">.</span></h1>
        <p className="home-lead">{project.story.title}</p>
        <ContributionShortcut />
      </section>
      <section className="home-section" aria-labelledby="project-brief">
        <h2 id="project-brief">The brief</h2><p>{project.story.problem}</p>
      </section>
      <section className="home-section" aria-labelledby="project-contribution">
        <ContributionHeading />
        <div>
          <p>{project.story.contribution}</p>
          {project.id === 'kala-chemie' && (
            <figure className="catalog-scope">
              <figcaption>Contribution diagram</figcaption>
              <div className="catalog-site">
                <span>Another developer built</span>
                <strong>Existing website</strong>
                <div className="catalog-addition">
                  <span>I added</span>
                  <strong>Product catalog page</strong>
                </div>
              </div>
            </figure>
          )}
        </div>
      </section>
      <section className="home-section" aria-labelledby="project-lesson">
        <h2 id="project-lesson">What I learned</h2><p>{project.story.lesson}</p>
      </section>
      <CaseNavigation id={project.id} />
    </main>
  )
}

function App({ initialFocus }: { initialFocus?: { id: string; scroll: number } }) {
  const [compact, setCompact] = useState(workViewOptions.workGrid)
  function toggleView() {
    const url = new URL(location.href)
    if (compact) url.searchParams.delete('layout')
    else url.searchParams.set('layout', 'grid')
    history.replaceState(history.state, '', url)
    setCompact(!compact)
  }

  useLayoutEffect(() => {
    if (!isWork) return
    document.documentElement.dataset.workReady = ''
    const syncView = () => setCompact(new URLSearchParams(location.search).get('layout') === 'grid')
    addEventListener('popstate', syncView)
    return () => {
      delete document.documentElement.dataset.workReady
      removeEventListener('popstate', syncView)
    }
  }, [])

  useLayoutEffect(() => {
    const targetId = isAbout ? 'contact' : caseContributionShortcut ? contributionId : null
    const targetHash = targetId ? `#${targetId}` : null
    let caseJumpIndex = history.state?.caseJumpIndex ?? 0
    if (caseContributionShortcut && history.state?.caseJumpIndex === undefined) {
      history.replaceState({ ...history.state, caseJumpIndex }, '')
    }
    // Back can arrive before the browser delivers the first hashchange. Tag
    // new fragment entries at popstate so the previous index is still known.
    const numberNewEntry = () => {
      if (history.state?.caseJumpIndex === undefined) {
        caseJumpIndex += 1
        history.replaceState({ ...history.state, caseJumpIndex }, '')
      }
    }
    const syncSection = (event: HashChangeEvent) => {
      if (event.newURL !== location.href) return
      const hash = location.hash
      const previousHash = new URL(event.oldURL).hash
      const entryIndex = history.state?.caseJumpIndex
      const goingBack = typeof entryIndex === 'number' && entryIndex < caseJumpIndex
      if (caseContributionShortcut) {
        if (entryIndex === undefined) numberNewEntry()
        else caseJumpIndex = entryIndex
      }
      const origin = history.state?.caseJumpOrigin
      const link = goingBack && caseContributionShortcut && origin && document.getElementById(origin.id)
      const skipScroll = history.state?.skipScroll
      if (previousHash === '#main' && typeof skipScroll === 'number') {
        document.getElementById('skip-link')?.focus({ preventScroll: true })
        scrollTo(0, skipScroll)
        return
      }
      if (link instanceof HTMLAnchorElement && link.hash === previousHash) {
        link.focus({ preventScroll: true })
        scrollTo(0, origin.scroll)
      } else if (hash === '#main' || hash === targetHash || (caseEvidenceLink && hash === '#services-detail')) {
        const heading = document.getElementById(hash.slice(1))
        if (heading) {
          heading.focus({ preventScroll: true })
          const { top, bottom } = heading.getBoundingClientRect()
          if (top < 0 || bottom > innerHeight) heading.scrollIntoView()
        }
      } else if (isAbout && previousHash === targetHash && !hash) {
        document.getElementById('contact-nav')?.focus({ preventScroll: true })
      }
    }

    if (caseContributionShortcut) addEventListener('popstate', numberNewEntry)
    addEventListener('hashchange', syncSection)
    return () => {
      removeEventListener('popstate', numberNewEntry)
      removeEventListener('hashchange', syncSection)
    }
  }, [])

  useLayoutEffect(() => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined

    // The browser can restore before the client-rendered page reaches its full height.
    // Keep native scroll restoration for the case and About section jumps.
    if (!isAbout && !caseContributionShortcut) history.scrollRestoration = 'manual'
    const departureLinks = '.index-home [data-project-link], .site-header a, #portrait-link, #kala-story-link, #home-contact-link, #case-contact, .case-preview, #contact-link, #case-source'
    const historyLink = `[data-project-link], .case-navigation a[id], #case-contribution-link, #case-evidence-link, #skip-link, ${departureLinks}`
    const fragmentTarget = document.getElementById(location.hash.slice(1))
    const headingTargets = isCase ? ['services-detail', contributionId] : isProject ? ['project-story', contributionId] : isAbout ? ['contact'] : []
    headingTargets.push('main')
    let departureLink: string | undefined
    const rememberScroll = () => {
      const activeLink = document.activeElement?.matches(historyLink) ? document.activeElement.id : null
      history.replaceState({
        ...history.state,
        portfolioLocation: location.href,
        portfolioScroll: scrollY,
        portfolioProjectLink: departureLink ?? activeLink,
      }, '')
    }
    const rememberPageExit = () => {
      // WebKit can expose the incoming entry's state during the old page's pagehide.
      const savedLocation = history.state?.portfolioLocation
      if (savedLocation && savedLocation !== location.href) return
      rememberScroll()
    }
    const rememberDeparture = (event: globalThis.MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>(departureLinks)
      if (!link || link.getAttribute('href')?.startsWith('#')) return
      // Record the originating link before an external page opens or a tap leaves focus on the document.
      departureLink = link.id
      rememberScroll()
    }
    const restoreScroll = () => {
      const position = history.state?.portfolioScroll
      const link = document.getElementById(history.state?.portfolioProjectLink ?? '')
      if (link?.matches(historyLink)) link.focus({ preventScroll: true })
      else if (headingTargets.includes(location.hash.slice(1))) {
        document.getElementById(location.hash.slice(1))?.focus({ preventScroll: true })
      }
      if (typeof position === 'number') scrollTo(0, position)
    }
    let restoreFocusFrame = 0
    const restoreHistoryPage = (event: PageTransitionEvent) => {
      departureLink = undefined
      if (event.persisted) restoreScroll()
      if (event.persisted || navigation?.type === 'back_forward') {
        // Native history focus can run after the app has restored a link.
        restoreFocusFrame = requestAnimationFrame(() => {
          if (document.activeElement === document.body && history.state?.portfolioProjectLink) restoreScroll()
        })
      }
    }

    document.addEventListener('click', rememberDeparture)
    addEventListener('pagehide', rememberPageExit)
    addEventListener('pageshow', restoreHistoryPage)

    // A visitor may have reached a section or link before the bundle arrived.
    const hasSavedHistory = navigation?.type === 'back_forward' && typeof history.state?.portfolioScroll === 'number'
    const focusedElement = initialFocus && document.getElementById(initialFocus.id)
    if (initialFocus && focusedElement && (!hasSavedHistory || focusedElement instanceof HTMLAnchorElement)) {
      focusedElement.focus({ preventScroll: true })
      scrollTo(0, initialFocus.scroll)
    } else if (hasSavedHistory) {
      void document.fonts.ready.then(restoreScroll)
    } else if (fragmentTarget?.matches('[data-project-link], .case-preview')) {
      fragmentTarget.focus({ preventScroll: true })
      fragmentTarget.scrollIntoView({ block: 'center' })
    } else if (fragmentTarget && (headingTargets.includes(fragmentTarget.id) || (isHome && ['work', 'home-story'].includes(fragmentTarget.id)))) {
      fragmentTarget.focus({ preventScroll: true })
      fragmentTarget.scrollIntoView()
    }

    return () => {
      cancelAnimationFrame(restoreFocusFrame)
      document.removeEventListener('click', rememberDeparture)
      removeEventListener('pagehide', rememberPageExit)
      removeEventListener('pageshow', restoreHistoryPage)
    }
  }, [initialFocus])

  const Page = isCase ? CaseStudy : isProject ? ProjectStory : isAbout ? About : Home
  return <><Header compact={compact} />{isWork ? <Work workGrid={compact} toggleView={toggleView} /> : <Page />}</>
}

const root = document.getElementById('root')!
const activeElement = document.activeElement
const initialFocus = activeElement?.matches('#root :is(a, [tabindex="-1"])[id]') ? { id: activeElement.id, scroll: scrollY } : undefined
createRoot(root).render(<App initialFocus={initialFocus} />)
