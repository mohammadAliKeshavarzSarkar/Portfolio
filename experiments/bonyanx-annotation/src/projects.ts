export const projects = [
  {
    id: 'bonyanx',
    name: 'BonyanX',
    role: 'UI/UX design and front-end development',
    summary: 'Designed and developed a technology company website that balances its brand identity with clear service information, usability, and SEO.',
    caseUrl: 'case/index.html',
  },
  {
    id: 'poushesh-caspian',
    caseUrl: 'work/poushesh-caspian.html',
    story: {
      title: 'The catalog had to work for the team maintaining it, too',
      problem: 'I worked with the client’s team on a site for a large product catalog. Their requirements shaped both the interface visitors would use and the administration panel the team would use to manage products.',
      contribution: 'When we had different ideas about the interface, I had to explain my reasoning and work within the client’s requirements. I researched and iterated on approaches to the backend and product administration. The site used Next.js and Django and was deployed on cPanel.',
      lesson: 'I learned to consider the work of maintaining a catalog alongside the experience of browsing it. Working with the client’s team also taught me to discuss design preferences in terms of what the project needed.',
    },
    name: 'Bonyan Poushesh Caspian',
    role: 'Web design and development',
    summary: 'Worked with the client’s team on a large product catalog and its administration panel. The site used Next.js and Django and was deployed on cPanel.',
  },
  {
    id: 'kala-chemie',
    caseUrl: 'work/kala-chemie.html',
    story: {
      title: 'Find where a new catalog fits in an existing site',
      problem: 'Kala Chemie needed a product catalog page. Another developer had already built the site, so my brief was to add the page within the existing codebase.',
      contribution: 'I read through the code and traced how the existing parts worked together. That helped me work out where the catalog page belonged. I then built the page within that structure.',
      lesson: 'This was my first time extending another developer’s codebase. I enjoyed working out how the site was organized, and it made me want to learn more about how software systems fit together.',
    },
    name: 'Bonyan Kala Chemie',
    role: 'Product catalog development',
    date: 'December 2025',
    summary: 'Traced how an existing codebase fit together and added a product catalog page that followed its established structure.',
  },
  {
    id: 'ghahveh-khavarmiane',
    caseUrl: 'work/ghahveh-khavarmiane.html',
    story: {
      title: 'What I prioritized in a one-day website build',
      problem: 'I had one day to design and build a corporate website for a coffee-cup manufacturer. The brief called for a simple site that presented the company clearly.',
      contribution: 'I focused on the essential information and pages first. I built the site with plain HTML, CSS, and JavaScript, kept the layout simple, and used subtle linear motion to support the presentation.',
      lesson: 'The deadline made me decide what visitors needed to learn about the company first. That gave me a way to judge how much design and motion the brief called for.',
    },
    name: 'Bonyan Ghahveh Khavarmiane',
    role: 'Web design and development',
    date: 'October 2025',
    summary: 'Designed and built a corporate website for a coffee-cup manufacturer in one day, using vanilla web technologies and subtle motion.',
  },
  {
    id: 'toolgostar',
    caseUrl: 'work/toolgostar.html',
    story: {
      title: 'A text-focused website, from design to hosting support',
      problem: 'ToolGostar was my first professional web project. The brief called for a formal corporate website with a focus on written information, so I adapted my visual approach to suit the content.',
      contribution: 'I designed and built the site. I also worked with cPanel, filed tickets with hosting support, and followed up on technical issues.',
      lesson: 'I learned how much communication goes into getting a website online. Filing a ticket was one step. Following up with support was part of the work, too.',
    },
    name: 'ToolGostar',
    role: 'Web design and development',
    date: 'August–October 2025',
    summary: 'Built a formal, text-focused corporate website and gained hands-on experience with cPanel, hosting support, and issue follow-up.',
  },
]


export function projectLinkId(id: string) {
  return id === 'bonyanx' ? 'case-link' : `project-link-${id}`
}

export function projectHref(
  project: typeof projects[number],
  source: 'home' | 'reveal' | 'work' | 'about',
  options: { abilityLabels?: boolean; journey?: 'story' | 'collaboration'; reflectionEntry?: boolean } = {},
) {
  const prefix = source === 'work' || source === 'about' ? '../' : './'
  const params = new URLSearchParams()
  if (source !== 'home') params.set('from', source)
  if (options.abilityLabels) params.set('labels', 'abilities')
  if (options.journey) params.set('journey', options.journey)
  if (options.reflectionEntry) params.set('entry', 'reflection')
  const search = params.size ? `?${params}` : ''
  const fragment = project.id === 'bonyanx' ? '#services-detail' : '#project-story'
  return `${prefix}${project.caseUrl}${search}${fragment}`
}
