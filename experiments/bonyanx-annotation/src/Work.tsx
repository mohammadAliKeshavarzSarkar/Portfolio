import { projects, projectHref, projectLinkId } from './projects'

export function Work() {
  const workGrid = new URLSearchParams(location.search).get('layout') === 'grid'

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <div className="intro work-intro">
        <h1>All projects<span className="dot">.</span></h1>
      </div>
      <ul className={workGrid ? 'work-list work-list--grid' : 'work-list'} role="list">
        {projects.map(project => {
          const { id, name, role, date, summary } = project
          return (
            <li className={id === 'bonyanx' ? 'work-item work-item--featured' : 'work-item'} key={id}>
              <article aria-labelledby={id}>
                <div className="work-item-heading">
                  <h2 id={id}>{name}</h2>
                  <p className="work-role">{role}</p>
                </div>
                <div className="work-item-detail">
                  {date && <p className="label">{date}</p>}
                  <p>{summary}</p>
                  <a id={projectLinkId(id)} data-project-link className="action" href={projectHref(project, 'work', { workGrid })}>
                    {`Read the ${name} case study`}
                  </a>
                </div>
              </article>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
