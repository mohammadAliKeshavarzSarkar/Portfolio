import inverseLogo from '../../../assets/brand/logo-secondary.svg'
import { projects, projectHref, projectLinkId } from './projects'

const kalaChemie = projects.find(project => project.id === 'kala-chemie')
const linkedIn = 'https://www.linkedin.com/in/mohammad-ali-keshavarz-202996449/'

export function About() {
  return (
    <main id="main" className="frame" tabIndex={-1}>
      <section className="intro about-intro" aria-labelledby="about-title">
        <h1 id="about-title">About<span className="dot">.</span></h1>
        <p className="about-lede">
          I’m Mohammad Ali Keshavarz, a UI/UX designer and front-end developer at BonyanX.
        </p>
        <p className="about-summary">
          I design and build websites, from working through business requirements to implementing
          the interface. My interests include systems analysis, rapid prototyping, and applied AI.
        </p>
      </section>
      <section className="home-section" aria-labelledby="working-style">
        <h2 id="working-style">What I like about the work</h2>
        <div>
          <p>I like figuring out how a site fits together before I change it. On Kala Chemie, I read through another developer’s code to work out where a new product catalog page belonged.</p>
          <p>On Poushesh Caspian, I worked through different ideas about the interface with the client’s team. That project showed me how understanding what a team needs can shape the design.</p>
          {kalaChemie && (
            <a className="action" id={projectLinkId(kalaChemie.id)} data-project-link href={projectHref(kalaChemie, 'about')}>
              Read the Kala Chemie case
            </a>
          )}
        </div>
      </section>
      <section className="about-education" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <dl className="education-list">
          <div>
            <dt>Master’s in Computer Science</dt>
            <dd>In progress · Soft Computing and Artificial Intelligence</dd>
            <dd>Islamic Azad University, Central Tehran Branch</dd>
          </div>
          <div>
            <dt>Bachelor’s in Computer Engineering</dt>
            <dd>Islamic Azad University, South Tehran Branch</dd>
          </div>
        </dl>
      </section>
      <section className="contact" aria-labelledby="contact">
        <div className="contact-copy">
          <h2 id="contact" tabIndex={-1}>Contact</h2>
          <a className="action" href={linkedIn}>Connect on LinkedIn</a>
        </div>
        <img className="contact-mark" src={inverseLogo} width="106" height="69" alt="" />
      </section>
    </main>
  )
}
