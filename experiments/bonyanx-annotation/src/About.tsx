import { ContactPixels } from './ContactPixels'
import inverseLogo from '../../../assets/brand/logo-secondary.svg'
import { ProfilePortrait, readAboutPortraitOption } from './ProfilePortrait'
import { projects, projectHref, projectLinkId } from './projects'

const kalaChemie = projects.find(project => project.id === 'kala-chemie')
const linkedIn = 'https://www.linkedin.com/in/mohammad-ali-keshavarz-202996449/'

export function About() {
  const query = new URLSearchParams(location.search)
  const portraitOption = readAboutPortraitOption(query.get('portrait'))
  const portrait = portraitOption === 'none' ? undefined : portraitOption ?? 'editorial'
  const aboutInk = query.get('surface') === 'ink'
  const contactSignature = query.get('signature') === 'name'
  const contactMark = <img className="contact-mark" src={inverseLogo} width="106" height="69" alt="" />

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <section className={portrait ? 'intro about-intro about-intro--portrait' : 'intro about-intro'} aria-labelledby="about-title">
        <div>
          <h1 id="about-title">About<span className="dot">.</span></h1>
          <p className="about-lede">
            I’m Mohammad Ali Keshavarz, a UI/UX designer and front-end developer at BonyanX.
          </p>
          <p className="about-summary">
            I work on websites from the first conversations about what they need to do through to building the interface.
            In my studies, I focus on soft computing and AI. I’m interested in how software systems fit together and which ideas are worth prototyping.
          </p>
        </div>
        {portrait && (
          <ProfilePortrait variant={portrait} className="about-portrait"
            sizes="(min-width: 48rem) min(24rem, 33vw), min(22rem, 88vw)" />
        )}
      </section>
      <section className="home-section" aria-labelledby="working-style">
        <h2 id="working-style">What I like about the work</h2>
        <div>
          <p>I enjoy understanding how a site works before I touch the code. At Kala Chemie, that meant reading another developer’s code to see where a product catalog page would fit.</p>
          <p>I also learn from the people who will use or maintain a site. At Poushesh Caspian, conversations with the client’s team helped me understand what staff needed to manage the catalog.</p>
          {kalaChemie && (
            <a className="action" id={projectLinkId(kalaChemie.id)} data-project-link href={projectHref(kalaChemie, 'about', { portrait: portraitOption, aboutInk, contactSignature })}>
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
        <ContactPixels />
        <div className="contact-copy">
          <h2 id="contact" tabIndex={-1}>Contact</h2>
          <p>Reach me on LinkedIn to discuss a web project, a collaboration, or any of the work shown here.</p>
          <a id="contact-link" className="action" href={linkedIn}>Connect on LinkedIn</a>
        </div>
        {contactSignature ? (
          <div className="contact-signature">
            {contactMark}
            <p>Mohammad Ali Keshavarz</p>
          </div>
        ) : contactMark}
      </section>
    </main>
  )
}
