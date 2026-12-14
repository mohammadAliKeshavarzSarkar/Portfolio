import type { PortraitVariant } from './ProfilePortrait'

export const projects = [
  {
    id: 'bonyanx' as const,
    name: 'BonyanX',
    role: 'UI/UX design and front-end development',
    summary: 'I contributed to the design and front end of BonyanX’s website, helping the company explain its services to visitors.',
    caseUrl: 'case/index.html',
  },
  {
    id: 'poushesh-caspian' as const,
    caseUrl: 'work/poushesh-caspian.html',
    story: {
      question: 'How could we make a large catalog easy to browse and easy for staff to update?',
      homeCaption: 'I explored how staff could update the product catalog.',
      title: 'Make a catalog easy to browse and update',
      problem: 'Visitors needed to browse a large product range, and staff needed to keep it up to date. I worked with the client’s team to understand both sets of requirements.',
      contribution: 'I explored different ways to organize the backend and product administration. When the client’s team and I had different preferences about the interface, I explained my reasoning and worked through their requirements with them. The site used Next.js and Django and was deployed on cPanel.',
      lesson: 'The project made me consider two kinds of work together. Visitors needed to find products, and staff needed to keep the catalog up to date. It also gave me practice tying design discussions back to the client’s requirements.',
    },
    name: 'Bonyan Poushesh Caspian',
    role: 'Web design and development',
    summary: 'I worked with the client’s team on a large product catalog and explored how staff could manage it through an administration panel.',
  },
  {
    id: 'kala-chemie' as const,
    caseUrl: 'work/kala-chemie.html',
    story: {
      question: 'Where do I start when I’m adding a page to someone else’s codebase?',
      homeCaption: 'I added a catalog page to another developer’s site.',
      title: 'Add a product catalog to an inherited codebase',
      problem: 'Kala Chemie needed a product catalog page added to a site another developer had built. My role was to add the page within the existing project.',
      contribution: 'I read the code before making changes and traced how its parts worked together. Once I understood where the new page fit, I built it within the existing structure.',
      lesson: 'This was my first project in another developer’s codebase. Working out where the new page belonged made me want to learn more about how software systems are organized.',
    },
    name: 'Bonyan Kala Chemie',
    role: 'Product catalog development',
    date: 'December 2025',
    summary: 'I read and traced the existing code, then added a product catalog page that followed the site’s structure.',
  },
  {
    id: 'ghahveh-khavarmiane' as const,
    caseUrl: 'work/ghahveh-khavarmiane.html',
    story: {
      question: 'What could I build in a day for a company that makes coffee cups?',
      homeCaption: 'I designed and built a coffee cup maker’s site in a day.',
      title: 'Design and build a coffee cup maker’s site in one day',
      problem: 'A coffee-cup manufacturer needed a simple corporate website that introduced the company clearly. I had one day to design and build it.',
      contribution: 'I chose the essential pages and information, then built the site with plain HTML, CSS, and JavaScript. I kept the layout simple and used subtle motion where it supported the presentation.',
      lesson: 'The one-day deadline made the order of decisions clear. I chose the information the site had to present before deciding how much layout detail and motion to add.',
    },
    name: 'Bonyan Ghahveh Khavarmiane',
    role: 'Web design and development',
    date: 'October 2025',
    summary: 'I prioritized the essential pages and information to design and build a coffee-cup manufacturer’s website in one day.',
  },
  {
    id: 'toolgostar' as const,
    caseUrl: 'work/toolgostar.html',
    story: {
      question: 'How did I handle hosting issues on my first professional website?',
      homeCaption: 'I built the site around the client’s written content.',
      title: 'Build a text-led corporate site and handle hosting issues',
      problem: 'ToolGostar was my first professional web project. The client needed a formal corporate website with an emphasis on written information. I used the content to guide my visual approach.',
      contribution: 'I designed and built the site and worked with cPanel. When technical issues came up, I filed support tickets and followed up with the hosting team.',
      lesson: 'This project taught me how much of web development happens around the build itself. Describing an issue clearly and following up with hosting support were part of getting the work done.',
    },
    name: 'ToolGostar',
    role: 'Web design and development',
    date: 'August–October 2025',
    summary: 'I designed and built a formal, text-focused website and handled technical follow-up with hosting support.',
  },
]


export function projectLinkId(id: string) {
  return id === 'bonyanx' ? 'case-link' : `project-link-${id}`
}

export function projectHref(
  project: typeof projects[number],
  source: 'home' | 'reveal' | 'work' | 'about' | 'case' | 'index',
  options: {
    abilityLabels?: boolean
    journey?: 'story' | 'collaboration'
    storyOnly?: boolean
    staticArrival?: boolean
    splitIntro?: boolean
    portrait?: PortraitVariant | 'none'
    aboutInk?: boolean
    contactSignature?: boolean
    workGrid?: boolean
    workTitleLink?: boolean
    reflectionEntry?: boolean
  } = {},
) {
  const prefix = source === 'home' || source === 'reveal' ? './' : '../'
  const params = new URLSearchParams({ from: source })
  if (options.abilityLabels) params.set('labels', 'abilities')
  if (options.journey) params.set('journey', options.journey)
  if (options.storyOnly) params.set('story-action', 'only')
  if (options.staticArrival) params.set('arrival', 'static')
  if (options.splitIntro) params.set('intro', 'split')
  if (options.portrait) params.set('portrait', options.portrait)
  if (options.aboutInk) params.set('surface', 'ink')
  if (options.contactSignature) params.set('signature', 'name')
  if (options.workGrid) params.set('layout', 'grid')
  if (options.workTitleLink) params.set('link', 'title')
  if (options.reflectionEntry) params.set('entry', 'reflection')
  const fragment = project.id === 'bonyanx' ? '#services-detail' : '#project-story'
  return `${prefix}${project.caseUrl}?${params}${fragment}`
}
