export type Publication = {
  id: string
  type: 'conference' | 'poster' | 'extended-abstract' | 'under-review'
  authors: string[] // "Michael B. Adeleke" gets bolded at render time
  year: number
  title: string
  venue: string
  venueShort?: string
  location?: string
  pages?: string
  doi?: string
  abstract?: string
  pdfUrl?: string
}

export const AUTHOR_SELF = 'Michael B. Adeleke'

const allPublications: Publication[] = [
  {
    id: 'sigcse-2027-year-round-outreach',
    type: 'poster',
    authors: [
      'Naja A. Mack',
      'Elijah Ballou',
      'Michael B. Adeleke',
      'Jayden K. Briggs-Belt',
      'Destiny Bertier',
    ],
    year: 2027,
    title: 'From Summer Camp to Year-Round Computing Outreach',
    venue:
      'Proceedings of the 58th ACM Technical Symposium on Computer Science Education, Poster Track',
    venueShort: 'SIGCSE TS 2027',
  },
  {
    id: 'sigcse-2024-breaking-stereotypes',
    type: 'conference',
    authors: [
      'Naja A. Mack',
      'Michael B. Adeleke',
      'Elijah Ballou',
      'Destiny Davis',
      'Vincent Ingram',
      'Katlyn Cox',
    ],
    year: 2024,
    title: 'Breaking Stereotypes and Feeding the STEM Pipeline',
    venue:
      'Proceedings of the 55th ACM Technical Symposium on Computer Science Education V. 1',
    venueShort: 'SIGCSE 2024',
    location: 'Portland, OR, USA',
    pages: '7 pages',
    doi: '10.1145/3626252.3630793',
  },
  {
    id: 'bice-2024-codebears',
    type: 'conference',
    authors: [
      'Naja A. Mack',
      'Michael B. Adeleke',
      'Vincent Ingram',
      'Elijah Ballou',
      'Jayden K. Briggs-Belt',
      'Antwain Jordan',
    ],
    year: 2024,
    title:
      'CodeBears: Key Insights Gained from a Summer Coding Camp Empowering Underrepresented Youth',
    venue: '2024 Black Issues in Computing Education',
    venueShort: 'BICE 2024',
    pages: '80–86',
    doi: '10.1109/BICE60192.2024.00021',
  },
  {
    id: 'chi-ea-2025-culturally-relevant-math',
    type: 'extended-abstract',
    authors: [
      'Naja A. Mack',
      'Clyde W. Tandjong',
      'Michael B. Adeleke',
      'Elijah Ballou',
      'Amyra Harry',
      'Jaunel Panton',
    ],
    year: 2025,
    title:
      'Revolutionizing Culturally Relevant Math Education Through AI and Co-Designing Strategies',
    venue:
      'Extended Abstracts of the CHI Conference on Human Factors in Computing Systems',
    venueShort: 'CHI EA ’25',
    location: 'Yokohama, Japan',
    pages: '6 pages',
    doi: '10.1145/3706599.3719835',
  },
]

/**
 * Newest first, the way a CV reads. The sort is stable, so entries from the
 * same year keep their authored order: SIGCSE (March) before BICE (February)
 * in 2024, matching the CV.
 */
export const publications: Publication[] = [...allPublications].sort(
  (a, b) => b.year - a.year,
)

/**
 * A group can cover more than one type, because posters and extended
 * abstracts are the same thing for a CV's purposes: both go through peer
 * review, neither is a full paper. Splitting them into separate sections
 * implied the poster was the lesser of the two, and listing the extended
 * abstract among the full papers overstated it. One heading, named for what
 * they have in common, is both accurate and the way a CV reads.
 */
export const publicationGroups: {
  types: Publication['type'][]
  heading: string
}[] = [
  { types: ['conference'], heading: 'Peer-reviewed conference papers' },
  {
    types: ['poster', 'extended-abstract'],
    heading: 'Peer-reviewed posters and extended abstracts',
  },
]
