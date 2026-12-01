export const site = {
  name: 'Michael Adeleke',
  url: 'https://michael-adeleke.com',
  role: 'PhD student in Computer Science',
  affiliation: 'The University of Alabama',
  // The headline claim, set large on the home hero.
  tagline: 'I build interactive technologies that make AI tangible.',
  // The sentence under it, and the first half of the meta description.
  summary:
    'My research explores how people interact with intelligent systems and how emerging technologies can make computing more accessible, engaging, and understandable.',
  description:
    'Michael Adeleke is a PhD student in Computer Science at the University of Alabama. He builds interactive technologies that make AI tangible, working on radar-based sensing, micro-Doppler signal processing, and accessible machine learning education.',
  /**
   * The institutional address, everywhere. It signals the affiliation a
   * program chair is checking for. Note that crimson.ua.edu is usually
   * deprovisioned some months after leaving, so this needs revisiting at the
   * end of the PhD rather than being left to rot.
   */
  email: 'madeleke@crimson.ua.edu',
  lab: {
    name: 'Human-Technology Interaction Lab',
    short: 'HTIL',
    url: 'https://htilua.org/',
  },
} as const

/**
 * Profiles are rendered only when the URL is filled in, so an unset profile
 * never ships as a dead link. Fill these in and they appear on /contact and in
 * the home page's Person schema `sameAs`.
 */
export const profiles: { label: string; url: string }[] = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/michael-adeleke-4a1228217',
  },
  { label: 'GitHub', url: 'https://github.com/michaeladeleke2' },
  {
    label: 'Google Scholar',
    url: 'https://scholar.google.com/citations?user=xVwEuz4AAAAJ&hl=en',
  },
  { label: 'ORCID', url: 'https://orcid.org/0009-0008-9557-6198' },
].filter((p) => p.url !== '')

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/research/', label: 'Research' },
  { href: '/publications/', label: 'Publications' },
  { href: '/teaching/', label: 'Teaching' },
  { href: '/cv/', label: 'CV' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/contact/', label: 'Contact' },
] as const

export const CV_PATH = '/cv/michael-adeleke-cv.pdf'

/**
 * Launched on 1 December 2026.
 *
 * While this is false every page carries <meta name="robots" content="noindex,
 * nofollow"> and the sitemap is withheld, so the site can sit on the real
 * domain without search engines indexing it. It is deliberately paired with a
 * robots.txt that ALLOWS crawling either way: a disallowed crawler never reads
 * the noindex tag, and Google will then list the bare URL anyway.
 *
 * Setting it back to false hides the site from search again, but only for
 * pages Google has not already indexed. Removing one that is already listed
 * takes a removal request in Search Console, not a flag.
 */
export const INDEXABLE = true
