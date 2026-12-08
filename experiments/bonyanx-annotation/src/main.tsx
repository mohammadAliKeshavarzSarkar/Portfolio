import { useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import logo from '../../../assets/brand/logo.svg'
import { About } from './About'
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

function Header() {
  const homeUrl = isHome ? './index.html' : '../index.html'
  const workUrl = isHome ? './work/index.html' : '../work/index.html'
  const aboutUrl = isHome ? './about/index.html' : '../about/index.html'
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header frame">
        <a className="brand" href={homeUrl} aria-label="Mohammad Ali Keshavarz home">
          <img src={logo} width="45" height="29" alt="" />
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
  const homeOptions = { abilityLabels, journey: homeJourney } as const
  const kalaChemie = projects.find(project => project.id === 'kala-chemie')

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <section className="intro home-intro" aria-labelledby="name">
        <p className="label">UI/UX designer &amp; front-end developer</p>
        <h1 id="name">Mohammad Ali<br />Keshavarz<span className="dot">.</span></h1>
        <div className="home-intro-detail">
          <div>
            <p className="home-lead">I turn business requirements into websites people can understand and use.</p>
            <div className="home-intro-actions">
              <a className="action" href={storyJourney ? '#home-story' : '#work'}>{storyJourney ? 'See how I work' : 'Explore my work'}</a>
              {storyJourney && <a className="action" href="#work">Browse projects</a>}
            </div>
          </div>
          <dl className="home-facts">
            <div><dt>Current work</dt><dd>I design and build websites at BonyanX.</dd></div>
            <div><dt>Currently studying</dt><dd>Computer Science master’s at Islamic Azad University, Central Tehran Branch, with a focus on Soft Computing and AI.</dd></div>
            <div><dt>Exploring</dt><dd>Working in an existing codebase got me interested in how systems fit together. I’m exploring systems analysis, solution architecture, and applied AI.</dd></div>
          </dl>
        </div>
      </section>

      {storyJourney && kalaChemie ? (
        <section className="home-section home-approach" aria-labelledby="home-story">
          <h2 id="home-story" tabIndex={-1}>Before I added a page, I had to understand the site</h2>
          <div>
            <p>Kala Chemie was the first time I worked in another developer’s codebase. The brief was to add a product catalog page. I started by reading the existing project and tracing how its parts worked together. Once I saw where the new page fit, I built it within the existing structure.</p>
            <p>That experience made me more interested in how systems are organized. I enjoyed understanding how the site worked and using that understanding to decide where to make the change.</p>
            <a id="kala-story-link" data-project-link className="action" href={projectHref(kalaChemie, source, { ...homeOptions, reflectionEntry: true })}>
              Read the Kala Chemie case
            </a>
          </div>
        </section>
      ) : (
        <section className="home-section home-approach" aria-labelledby="approach">
          <h2 id="approach">How I work</h2>
          <div>
            <p>I start by finding out what the business needs and what visitors need to understand. Then I map the content, design the interface, and build it.</p>
            {homeJourney === 'collaboration' ? (
              <p>On Poushesh Caspian, I worked closely with the client’s team to build a site for a large product catalog. We sometimes had different ideas about the interface. I had to explain my reasoning, listen to what the team needed, and keep the client’s requirements in view as I explored ways to manage the catalog.</p>
            ) : (
              <p>My experience ranges from designing a technology brand’s website to extending someone else’s code and delivering a corporate site in a day. Each project required a different decision about what to prioritize.</p>
            )}
            <a className="action" href="./about/index.html">More about me</a>
          </div>
        </section>
      )}

      <section aria-labelledby="work">
        <div className="home-section home-work-title">
          <h2 id="work" tabIndex={-1}>Selected work</h2>
          <p>Explore the brief, my contribution, and what I learned from each project.</p>
        </div>
        <article className="project project--featured" aria-labelledby="project-title">
          <div className="project-summary">
            <h3 id="project-title">BonyanX</h3>
            <p>A technology company website that makes its services easier to understand.</p>
            <a id="case-link" data-project-link className="action" href={projectHref(featured, source, homeOptions)}>
              {abilityLabels ? 'Explain a technology brand’s services' : 'Read the case study'}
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
        <a className="action" href="./work/index.html">View the project directory</a>
      </section>

      <section className="home-section home-contact" aria-labelledby="home-contact">
        <h2 id="home-contact">Get in touch</h2>
        <div>
          <p>Have a web project or an interface you’d like to talk through?</p>
          <a className="action" href="./about/index.html#contact">Contact me</a>
        </div>
      </section>
    </main>
  )
}

function CaseReturn({ id }: { id: string }) {
  const from = query.get('from')
  if (from === 'case') {
    return <a className="return-link" href={`../work/index.html#${projectLinkId(id)}`}>View all projects</a>
  }
  if (from === 'about' && id === 'kala-chemie') {
    return <a className="return-link" href={`../about/index.html#${projectLinkId(id)}`}>Back to About</a>
  }
  const destination = from === 'work' ? '../work/index.html' : '../index.html'
  const params = new URLSearchParams()
  if (from === 'reveal') params.set('annotation', 'reveal')
  if (from !== 'work' && abilityLabels) params.set('labels', 'abilities')
  if (from !== 'work' && homeJourney) params.set('journey', homeJourney)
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
          BonyanX needed a site that felt like a technology company and made its services
          easy to understand. I worked on the website’s UI/UX and front end.
        </p>
      </section>
      <section className="project" aria-labelledby="services-detail">
        <div className="project-summary">
          <h2 id="services-detail" aria-describedby={showRoleAtServices ? 'services-role' : undefined} tabIndex={-1}>From a service name to a task</h2>
          {showRoleAtServices && (
            <p id="services-role"><strong>My role:</strong> UI/UX design and front-end development for the BonyanX website.</p>
          )}
          <p>In BonyanX’s public services section, the AI offering is paired with a task a team can recognize, such as automating repetitive work.</p>
          <a className="action" href={servicesUrl}>View the public services entry</a>
        </div>
        <ServicesDetail />
      </section>
      <section className="home-section" aria-labelledby="contribution">
        <h2 id="contribution">My contribution</h2>
        <p>I worked on how the pages were organized, how they looked, and how visitors moved through them. My work also included content and SEO. The website had to help people find and understand the services while still feeling like BonyanX.</p>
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
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined

    if (isCase || isProject || (isAbout && location.hash === '#contact')) {
      const targetId = isCase ? 'services-detail' : isAbout ? 'contact' : 'project-story'
      if (location.hash === `#${targetId}`) {
        const heading = document.getElementById(targetId)
        heading?.focus({ preventScroll: true })
        heading?.scrollIntoView()
      }
      return
    }

    // The browser can restore before the client-rendered page reaches its full height.
    history.scrollRestoration = 'manual'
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
      } else if (target?.id === 'work' || target?.id === 'home-story') {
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
