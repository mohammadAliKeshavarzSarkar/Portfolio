import { projects, projectHref, projectLinkId } from './projects'

export function Work() {
  const query = new URLSearchParams(location.search)
  const workGrid = query.get('layout') === 'grid'
  const titleLink = query.get('link') === 'title'

  return (
    <main id="main" className="frame" tabIndex={-1}>
      <div className="intro work-intro">
        <h1>All projects<span className="dot">.</span></h1>
      </div>
      <ul className={workGrid ? 'work-list work-list--grid' : 'work-list'} role="list">
        {projects.map(project => {
          const { id, name, role, date, summary } = project
          const linkId = projectLinkId(id)
          const caseUrl = projectHref(project, 'work', { workGrid, workTitleLink: titleLink })
          return (
            <li className={id === 'bonyanx' ? 'work-item work-item--featured' : 'work-item'} key={id}>
              <article aria-labelledby={id}>
                <div className="work-item-heading">
                  <h2 id={id}>
                    {titleLink ? (
                      <a id={linkId} data-project-link className="action work-title-link" href={caseUrl}>{name}</a>
                    ) : name}
                  </h2>
                  <p className="work-role">{role}</p>
                </div>
                <div className="work-item-detail">
                  {date && <p className="label">{date}</p>}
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
