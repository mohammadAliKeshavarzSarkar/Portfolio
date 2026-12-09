import { useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import logo from '../../../assets/brand/logo.svg'
import inverseLogo from '../../../assets/brand/logo-secondary.svg'
import { About } from './About'
import { ProfilePortrait, readPortrait } from './ProfilePortrait'
import { Work } from './Work'
import { projects, projectHref, projectLinkId } from './projects'
import './styles.css'

const servicesUrl = 'https://bonyanx.com/#services'
const isCase = document.body.dataset.page === 'case'
const isWork = document.body.dataset.page === 'work'
const isAbout = document.body.dataset.page === 'about'
const isProject = document.body.dataset.page === 'project'
const isHome = !isCase && !isWork && !isAbout && !isProject
const query = new URLSearchParams(location.search)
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

const aboutCase = isProject && document.body.dataset.project === 'kala-chemie' && query.get('from') === 'about'
const aboutOptions = new URLSearchParams()
if (isAbout || aboutCase) {
  if (portrait) aboutOptions.set('portrait', portrait)
  if (aboutInk) aboutOptions.set('surface', 'ink')
  if (query.get('signature') === 'name') aboutOptions.set('signature', 'name')
}
const aboutUrl = `${isHome ? './' : '../'}about/index.html${aboutOptions.size ? `?${aboutOptions}` : ''}`

function Header() {
  const homeUrl = isHome ? './index.html' : '../index.html'
  const workUrl = isHome ? './work/index.html' : '../work/index.html'
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header frame">
        <a className="brand" href={homeUrl} aria-label="Mohammad Ali Keshavarz home">
          <img src={isAbout && aboutInk ? inverseLogo : logo} width="45" height="29" alt="" />
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href={isHome ? '#work' : `${homeUrl}#work`}>Selected work</a>
          <a href={workUrl} aria-current={isWork ? 'page' : undefined}>All projects</a>
          <a href={aboutUrl} aria-current={isAbout ? 'page' : undefined}>About</a>
          <a href={isAbout ? '#contact' : `${aboutUrl}#contact`}>Contact</a>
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
  const [featured, ...otherProjects] = projects
  const source = revealAnnotation ? 'reveal' : 'home'
  const homeOptions = { abilityLabels, journey: homeJourney, storyOnly, staticArrival, splitIntro, portrait: homePortrait } as const
  const kalaChemie = projects.find(project => project.id === 'kala-chemie')
  const [destination, setDestination] = useState(() => location.hash)

  useLayoutEffect(() => {
    const syncDestination = () => {
      const hash = location.hash
      setDestination(hash)
      if (hash !== '#work' && hash !== '#home-story') return

      // Same-page history can update the fragment without moving focus or scroll.
      const heading = document.getElementById(hash.slice(1))
      if (!heading) return
      const needsFocus = document.activeElement !== heading
      if (needsFocus) heading.focus({ preventScroll: true })
      const { top } = heading.getBoundingClientRect()
      if (needsFocus || top < 0 || top >= innerHeight) heading.scrollIntoView()
    }
    addEventListener('hashchange', syncDestination)
    return () => removeEventListener('hashchange', syncDestination)
  }, [])

  return (
    <main id="main" className="frame" data-arrival={staticArrival ? 'static' : undefined} tabIndex={-1}>
      <section className={splitIntro ? 'intro home-intro home-intro--split' : 'intro home-intro'}
        data-portrait={homePortrait ? 'editorial' : undefined} aria-labelledby="name">
        <p className="label">UI/UX designer &amp; front-end developer</p>
        <h1 id="name">Mohammad Ali<br />Keshavarz<span className="dot">.</span></h1>
        <div className="home-intro-detail">
          <div className="home-intro-copy">
            <p className="home-lead">I design and build websites that help people understand what a business does and find what they need.</p>
            <div className="home-intro-actions">
              <a className="action home-intro-primary" href={storyJourney ? '#home-story' : '#work'}>{storyJourney ? 'See how I work' : 'Explore my work'}</a>
              {storyJourney && !storyOnly && <a className="action" href="#work">Browse projects</a>}
            </div>
          </div>
          {homePortrait && (
            <ProfilePortrait variant={homePortrait} className="home-portrait"
              sizes="(min-width: 62rem) min(26rem, 32vw), (min-width: 43.01rem) 38vw, min(22rem, 88vw)" />
          )}
          <dl className="home-facts">
            <div><dt>Current work</dt><dd>I design and build websites at BonyanX.</dd></div>
            <div><dt>Currently studying</dt><dd>Computer Science master’s at Islamic Azad University, Central Tehran Branch, with a focus on Soft Computing and AI.</dd></div>
            <div><dt>Exploring</dt><dd>I’m interested in how software systems fit together and where AI can help in practice. I’m exploring systems analysis and solution architecture.</dd></div>
          </dl>
        </div>
      </section>

      {storyJourney && kalaChemie ? (
        <section className="home-section home-approach" aria-labelledby="home-story">
          <h2 id="home-story" data-arrival-target={destination === '#home-story' || undefined} tabIndex={-1}>Before I built the catalog, I read the code</h2>
          <div>
            <p>Kala Chemie needed a product catalog page, and it was my first time extending another developer’s site. I read the code to see how its parts worked together, then built the page within the existing structure.</p>
            <p>I enjoyed figuring out where the page belonged. It made me more curious about how software systems are organized.</p>
            <a id="kala-story-link" data-project-link className="action" href={projectHref(kalaChemie, source, { ...homeOptions, reflectionEntry: true })}>
              Read the Kala Chemie case
            </a>
          </div>
        </section>
      ) : (
        <section className="home-section home-approach" aria-labelledby="approach">
          <h2 id="approach">How I work</h2>
          <div>
            <p>I start with two questions. What does the business need to communicate, and what do visitors need to find? Those answers guide how I organize the content, design the interface, and build it.</p>
            {homeJourney === 'collaboration' ? (
              <p>On Poushesh Caspian, the client’s team and I sometimes had different ideas about the interface. Explaining my choices and listening to their requirements helped me think through both the catalog visitors would browse and the tools the team would use to manage it.</p>
            ) : (
              <p>The starting point changes with the brief. At BonyanX, I helped make a technology company’s services easier to understand. On Kala Chemie, I started by reading the existing code. For a one-day corporate site, I focused on the pages and information the client needed most.</p>
            )}
            <a className="action" href="./about/index.html">More about me</a>
          </div>
        </section>
      )}

      <section aria-labelledby="work">
        <div className="home-section home-work-title">
          <h2 id="work" data-arrival-target={destination === '#work' || undefined} tabIndex={-1}>Selected work</h2>
          <p>See how I approached company websites, product catalogs, and the different constraints behind each project.</p>
        </div>
        <article className="project project--featured" aria-labelledby="project-title">
          <div className="project-summary">
            <h3 id="project-title">BonyanX</h3>
            <p>UI/UX and front-end work on a website that explains a technology company’s services.</p>
            <a id="case-link" data-project-link className="action" href={projectHref(featured, source, homeOptions)}>
              {abilityLabels ? 'Explain a technology brand’s services' : 'Read the BonyanX case study'}
            </a>
          </div>
          <ServicesDetail reveal={revealAnnotation} />
        </article>
        <ul className="home-projects" role="list">
          {otherProjects.map(project => (
            <li key={project.id}>
              <h3>
                <a id={projectLinkId(project.id)} data-project-link className="action" href={projectHref(project, source, homeOptions)}>
                  {abilityLabels ? project.story?.title : project.name}
                </a>
              </h3>
              <p>{abilityLabels ? project.name : project.story?.title}</p>
            </li>
          ))}
        </ul>
        <a className="action" href="./work/index.html">View all projects</a>
      </section>

      <section className="home-section home-contact" aria-labelledby="home-contact">
        <h2 id="home-contact">Get in touch</h2>
        <div>
          <p>Planning a website, improving an interface, or looking for someone to work with?</p>
          <a className="action" href="./about/index.html#contact">Contact me</a>
        </div>
      </section>
    </main>
  )
}

function CaseReturn({ id }: { id: string }) {
  const from = query.get('from')
  // Older Home comparisons carried their treatment in the URL without a source.
  const directEntry = !from && !abilityLabels && !homeJourney
  if (from === 'case' || directEntry) {
    return <a className="return-link" href={`../work/index.html#${projectLinkId(id)}`}>View all projects</a>
  }
  if (from === 'about' && id === 'kala-chemie') {
    return <a className="return-link" href={`${aboutUrl}#${projectLinkId(id)}`}>Back to About</a>
  }
  const destination = from === 'work' ? '../work/index.html' : '../index.html'
  const params = new URLSearchParams()
  if (from === 'reveal') params.set('annotation', 'reveal')
  if (from !== 'work' && abilityLabels) params.set('labels', 'abilities')
  if (from !== 'work' && homeJourney) params.set('journey', homeJourney)
  if (from !== 'work' && storyOnly) params.set('story-action', 'only')
  if (from !== 'work' && staticArrival) params.set('arrival', 'static')
  if (from !== 'work' && splitIntro) params.set('intro', 'split')
  if (from !== 'work' && homePortrait) params.set('portrait', 'editorial')
  if (from === 'work' && query.get('layout') === 'grid') params.set('layout', 'grid')
  const reflectionEntry = from !== 'work' && storyJourney && id === 'kala-chemie' && query.get('entry') === 'reflection'
  const treatment = params.size ? `?${params}` : ''
  const label = from === 'work' ? 'Back to all projects' : id === 'bonyanx' ? 'Back to featured project' : reflectionEntry ? 'Back to the Home story' : 'Back to selected work'

  return <a className="return-link" href={`${destination}${treatment}#${reflectionEntry ? 'kala-story-link' : projectLinkId(id)}`}>{label}</a>
}

function CaseNavigation({ id }: { id: string }) {
  const index = projects.findIndex(project => project.id === id)
  const next = projects[index + 1]

  return (
    <nav className="case-navigation" aria-label="Case navigation">
      <CaseReturn id={id} />
      {next && (
        <a className="action" href={projectHref(next, 'case')}>Next project · {next.name}</a>
      )}
      <a className="action" href={`${aboutUrl}#contact`}>Get in touch</a>
    </nav>
  )
}

function CaseStudy() {
  const showRoleAtServices = query.get('role') !== 'opening'

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <section className="intro case-intro" aria-labelledby="case-title">
        <p className="label">UI/UX design &amp; front-end development</p>
        <h1 id="case-title">BonyanX<span className="dot">.</span></h1>
        <p className="lede">
          BonyanX needed a website that reflected its identity and explained its services in
          practical terms. I contributed to the site’s UI/UX design and front-end development.
        </p>
      </section>
      <section className="project" aria-labelledby="services-detail">
        <div className="project-summary">
          <h2 id="services-detail" aria-describedby={showRoleAtServices ? 'services-role' : undefined} tabIndex={-1}>How BonyanX explains an AI service</h2>
          {showRoleAtServices && (
            <p id="services-role"><strong>My role:</strong> UI/UX design and front-end development for the BonyanX website.</p>
          )}
          <p>The company’s public services page pairs its AI offering with a concrete use. Automating repetitive work is one example.</p>
          <a className="action" href={servicesUrl}>See the services on BonyanX</a>
        </div>
        <ServicesDetail />
      </section>
      <section className="home-section" aria-labelledby="contribution">
        <h2 id="contribution">My contribution</h2>
        <p>I worked on page structure, visual design, navigation, content, and search engine optimization. The brief called for a site that visitors could navigate and understand while still recognizing BonyanX’s visual identity.</p>
      </section>
      <CaseNavigation id="bonyanx" />
    </main>
  )
}

function ProjectStory() {
  const project = projects.find(item => item.id === document.body.dataset.project)
  if (!project?.story) return <Work />
  const compactTitle = query.get('case-type') === 'compact'

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <section className="intro case-intro" data-case-type={compactTitle ? 'compact' : undefined} aria-labelledby="project-story">
        <p className="label">{project.role}{project.date && ` · ${project.date}`}</p>
        <h1 id="project-story" tabIndex={-1}>{project.name}<span className="dot">.</span></h1>
        <p className="home-lead">{project.story.title}</p>
      </section>
      <section className="home-section" aria-labelledby="project-brief">
        <h2 id="project-brief">The brief</h2><p>{project.story.problem}</p>
      </section>
      <section className="home-section" aria-labelledby="project-contribution">
        <h2 id="project-contribution">My contribution</h2><p>{project.story.contribution}</p>
      </section>
      <section className="home-section" aria-labelledby="project-lesson">
        <h2 id="project-lesson">What I learned</h2><p>{project.story.lesson}</p>
      </section>
      <CaseNavigation id={project.id} />
    </main>
  )
}

function App() {
  useLayoutEffect(() => {
    if (!isAbout) return

    let previousHash = location.hash
    const syncContact = () => {
      const hash = location.hash
      if (hash === '#contact') {
        const heading = document.getElementById('contact')
        if (heading) {
          heading.focus({ preventScroll: true })
          const { top, bottom } = heading.getBoundingClientRect()
          if (top < 0 || bottom > innerHeight) heading.scrollIntoView()
        }
      } else if (!hash && previousHash === '#contact') {
        document.querySelector<HTMLAnchorElement>('.site-nav a[href="#contact"]')?.focus({ preventScroll: true })
      }
      previousHash = hash
    }

    addEventListener('hashchange', syncContact)
    return () => removeEventListener('hashchange', syncContact)
  }, [])

  useLayoutEffect(() => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined

    if (isCase || isProject) {
      const targetId = isCase ? 'services-detail' : 'project-story'
      if (location.hash === `#${targetId}`) {
        const heading = document.getElementById(targetId)
        heading?.focus({ preventScroll: true })
        heading?.scrollIntoView()
      }
      return
    }

    // The browser can restore before the client-rendered page reaches its full height.
    // About also uses native restoration for its same-document Contact link.
    if (!isAbout) history.scrollRestoration = 'manual'
    const rememberScroll = () => {
      history.replaceState({
        ...history.state,
        portfolioScroll: scrollY,
        portfolioProjectLink: document.activeElement?.matches('[data-project-link]') ? document.activeElement.id : null,
      }, '')
    }
    const restoreScroll = () => {
      const position = history.state?.portfolioScroll
      const link = document.getElementById(history.state?.portfolioProjectLink ?? '')
      if (link?.matches('[data-project-link]')) link.focus({ preventScroll: true })
      else if (isAbout && location.hash === '#contact') document.getElementById('contact')?.focus({ preventScroll: true })
      if (typeof position === 'number') scrollTo(0, position)
    }
    const restoreCachedPage = (event: PageTransitionEvent) => {
      if (event.persisted) restoreScroll()
    }

    addEventListener('pagehide', rememberScroll)
    addEventListener('pageshow', restoreCachedPage)

    if (navigation?.type === 'back_forward') {
      void document.fonts.ready.then(restoreScroll)
    } else {
      const target = document.getElementById(location.hash.slice(1))
      if (target?.matches('[data-project-link]')) {
        target.focus({ preventScroll: true })
        target.scrollIntoView({ block: 'center' })
      } else if (target?.id === 'work' || target?.id === 'home-story' || (isAbout && target?.id === 'contact')) {
        target.focus({ preventScroll: true })
        target.scrollIntoView()
      }
    }

    return () => {
      removeEventListener('pagehide', rememberScroll)
      removeEventListener('pageshow', restoreCachedPage)
    }
  }, [])

  const Page = isCase ? CaseStudy : isProject ? ProjectStory : isWork ? Work : isAbout ? About : Home
  return <><Header /><Page /></>
}

createRoot(document.getElementById('root')!).render(<App />)
