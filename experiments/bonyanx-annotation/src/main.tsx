import { useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import logo from '../../../assets/brand/logo.svg'
import { About } from './About'
import { Work } from './Work'
import './styles.css'

const servicesUrl = 'https://bonyanx.com/#services'
const isCase = document.body.dataset.page === 'case'
const isWork = document.body.dataset.page === 'work'
const isAbout = document.body.dataset.page === 'about'
const isHome = !isCase && !isWork && !isAbout
const query = new URLSearchParams(location.search)
const revealAnnotation = query.get('annotation') === 'reveal'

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
          <a href={isHome ? '#work' : `${homeUrl}#work`}>Featured project</a>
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
  return (
    <main id="main" className="frame" tabIndex={-1}>
      <section className="intro" aria-labelledby="name">
        <p className="label">UI/UX design &amp; front-end development</p>
        <h1 id="name">Mohammad Ali<br />Keshavarz<span className="dot">.</span></h1>
      </section>
      <section id="work" className="project" aria-labelledby="project-title">
        <div className="project-summary">
          <p className="label">Selected work</p>
          <h2 id="project-title">BonyanX</h2>
          <p>A technology company website that makes its services easier to understand.</p>
          <a
            id="case-link"
            className="action"
            href={revealAnnotation ? './case/index.html?from=reveal#services-detail' : './case/index.html#services-detail'}
          >
            Read the case study
          </a>
        </div>
        <ServicesDetail reveal={revealAnnotation} />
      </section>
    </main>
  )
}

function CaseStudy() {
  const from = query.get('from')
  const destination = from === 'work' ? '../work/index.html' : '../index.html'
  const treatment = from === 'reveal' ? '?annotation=reveal' : ''

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <section className="intro case-intro" aria-labelledby="case-title">
        <p className="label">UI/UX design &amp; front-end development</p>
        <h1 id="case-title">BonyanX<span className="dot">.</span></h1>
        <p className="lede">
          I worked on the website’s UI/UX and front end. One goal was to express the
          character of a technology company while making its work easy to explain.
        </p>
      </section>
      <section className="project" aria-labelledby="services-detail">
        <div className="project-summary">
          <h2 id="services-detail" tabIndex={-1}>From a service name to a task</h2>
          <p>The services entry gives AI a concrete use by pairing the offering with an example a team can recognize.</p>
          <a className="action" href={servicesUrl}>View the public services entry</a>
        </div>
        <ServicesDetail />
      </section>
      <a className="return-link" href={`${destination}${treatment}#case-link`}>
        {from === 'work' ? 'Back to all projects' : 'Back to featured project'}
      </a>
    </main>
  )
}

function App() {
  useLayoutEffect(() => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined

    if (isCase || isAbout) {
      const targetId = isCase ? 'services-detail' : 'contact'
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
        portfolioCaseLinkFocused: document.activeElement?.id === 'case-link',
      }, '')
    }
    const restoreScroll = () => {
      const position = history.state?.portfolioScroll
      if (history.state?.portfolioCaseLinkFocused) {
        document.getElementById('case-link')?.focus({ preventScroll: true })
      }
      if (typeof position === 'number') scrollTo(0, position)
    }
    const restoreCachedPage = (event: PageTransitionEvent) => {
      if (event.persisted) restoreScroll()
    }

    addEventListener('pagehide', rememberScroll)
    addEventListener('pageshow', restoreCachedPage)

    if (navigation?.type === 'back_forward') {
      void document.fonts.ready.then(restoreScroll)
    } else if (location.hash === '#case-link') {
      const link = document.getElementById('case-link')
      link?.focus({ preventScroll: true })
      link?.scrollIntoView({ block: 'center' })
    } else if (location.hash === '#work') {
      document.getElementById('work')?.scrollIntoView()
    }

    return () => {
      removeEventListener('pagehide', rememberScroll)
      removeEventListener('pageshow', restoreCachedPage)
    }
  }, [])

  const Page = isCase ? CaseStudy : isWork ? Work : isAbout ? About : Home
  return <><Header /><Page /></>
}

createRoot(document.getElementById('root')!).render(<App />)
