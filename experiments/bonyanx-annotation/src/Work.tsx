const projects = [
  {
    id: 'bonyanx',
    name: 'BonyanX',
    role: 'UI/UX design and front-end development',
    summary: 'Designed and developed a technology company website that balances its brand identity with clear service information, usability, and SEO.',
    caseUrl: '../case/index.html?from=work#services-detail',
  },
  {
    id: 'poushesh-caspian',
    name: 'Bonyan Poushesh Caspian',
    role: 'Web design and development',
    summary: 'Worked with the client’s team on a large product catalog and its administration panel. The site used Next.js and Django and was deployed on cPanel.',
  },
  {
    id: 'kala-chemie',
    name: 'Bonyan Kala Chemie',
    role: 'Product catalog development',
    date: 'December 2025',
    summary: 'Traced how an existing codebase fit together and added a product catalog page that followed its established structure.',
  },
  {
    id: 'ghahveh-khavarmiane',
    name: 'Bonyan Ghahveh Khavarmiane',
    role: 'Web design and development',
    date: 'October 2025',
    summary: 'Designed and built a corporate website for a coffee-cup manufacturer in one day, using vanilla web technologies and subtle motion.',
  },
  {
    id: 'toolgostar',
    name: 'ToolGostar',
    role: 'Web design and development',
    date: 'August–October 2025',
    summary: 'Built a formal, text-focused corporate website and gained hands-on experience with cPanel, hosting support, and issue follow-up.',
  },
]

export function Work() {
  return (
    <main id="main" className="frame" tabIndex={-1}>
      <div className="intro work-intro">
        <h1>Selected work<span className="dot">.</span></h1>
      </div>
      <ul className="work-list" role="list">
        {projects.map(({ id, name, role, date, summary, caseUrl }) => (
          <li className={caseUrl ? 'work-item work-item--featured' : 'work-item'} key={id}>
            <article aria-labelledby={id}>
              <div className="work-item-heading">
                <h2 id={id}>{name}</h2>
                <p className="work-role">{role}</p>
              </div>
              <div className="work-item-detail">
                {date && <p className="label">{date}</p>}
                <p>{summary}</p>
                {caseUrl && <a id="case-link" className="action" href={caseUrl}>Read the BonyanX case study</a>}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </main>
  )
}
