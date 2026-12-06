import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const CONTENT_DIR = path.join(process.cwd(), 'content')

export const SHOW_DRAFTS = process.env.NODE_ENV === 'development'

/**
 * An ordered processing chain rendered after the section named by `after`.
 * Data, not markup, for the same reason TeachingFigure is: next-mdx-remote
 * strips expression attributes from MDX, so a steps={[...]} written inline in
 * the body never reaches the component.
 */
export type Pipeline = {
  caption: string
  after?: string
  steps: { label: string; detail: string }[]
}

export type ProjectFrontmatter = {
  title: string
  summary: string
  period: string
  area: string
  role?: string
  stack?: string[]
  links?: { label: string; href: string }[]
  featured?: boolean
  order?: number
  draft?: boolean
  /** An ordered processing chain, rendered inside the write-up. */
  pipeline?: Pipeline
  /** Walkthrough demos rendered under the write-up. */
  figures?: {
    src: string
    width: number
    height: number
    label: string
    caption: string
    alt: string
  }[]
}

/**
 * A figure rendered from frontmatter, placed after the section named by
 * `after`. Entries carry data, not markup: see components/teaching-figure.tsx
 * for why this does not live as JSX in the body.
 */
export type TeachingFigure = { caption: string; after?: string } & (
  | {
      kind: 'scores'
      /** Points available, not the largest value scored. */
      max: number
      unit?: string
      rows: { label: string; value: number; of?: number }[]
    }
  | {
      kind: 'verdicts'
      rows: { label: string; call: string; holds: boolean; note?: string }[]
    }
  | {
      kind: 'image'
      src: string
      width: number
      height: number
      alt: string
      /** Natural width below which the figure scrolls rather than shrinks. */
      minWidth?: string
    }
  | {
      kind: 'timeline'
      minutes: number
      blocks: { start: number; end: number }[]
      checkpoints: { at: number; kind: 'class' | 'individual'; label: string }[]
    }
)

export type TeachingFrontmatter = {
  title: string
  theme: string
  date: string
  artifacts?: { label: string; file: string }[]
  competencies?: string[]
  /** YouTube id, embedded behind a click-to-load poster. */
  video?: { id: string; poster: string; title: string }
  draft?: boolean
  /** Marks a structural exemplar, rendered with a visible notice. */
  example?: boolean
  /** A chart or timeline rendered inside the write-up. */
  figure?: TeachingFigure
}

export type Entry<T> = {
  slug: string
  frontmatter: T
  body: string
}

function readCollection<T>(dir: string): Entry<T>[] {
  const full = path.join(CONTENT_DIR, dir)
  if (!fs.existsSync(full)) return []
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), 'utf8')
      const { data, content } = matter(raw)
      return {
        slug: file.replace(/\.mdx$/, ''),
        frontmatter: data as T,
        body: content,
      }
    })
    .filter(
      (e) =>
        // Drafts are visible on the dev server so work in progress can be
        // seen in place, and filtered out of the production export so it can
        // never ship. `next dev` sets development; `next build` sets
        // production.
        SHOW_DRAFTS || !(e.frontmatter as { draft?: boolean }).draft,
    )
}

export function getProjects(): Entry<ProjectFrontmatter>[] {
  return readCollection<ProjectFrontmatter>('projects').sort(
    (a, b) => (a.frontmatter.order ?? 99) - (b.frontmatter.order ?? 99),
  )
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug)
}

/** The four sections every portfolio entry must carry. */
export const REQUIRED_TEACHING_SECTIONS = [
  'What the activity asked',
  'What I made',
  'What I learned',
  'How this shapes my teaching',
] as const

/**
 * An entry without the reflection is evidence of attendance, not of teaching
 * skill. Missing sections fail the build rather than shipping quietly.
 */
function assertTeachingSections(entry: Entry<TeachingFrontmatter>) {
  const headings = [...entry.body.matchAll(/^##\s+(.+)$/gm)].map((m) =>
    m[1].trim().toLowerCase(),
  )
  const missing = REQUIRED_TEACHING_SECTIONS.filter(
    (s) => !headings.includes(s.toLowerCase()),
  )
  if (missing.length > 0) {
    throw new Error(
      `content/teaching/${entry.slug}.mdx is missing required section(s): ` +
        missing.join(', ') +
        `. Every portfolio entry needs all four.`,
    )
  }
}

/**
 * Every slug on disk, drafts included. Only `generateStaticParams` uses this:
 * `output: 'export'` rejects a dynamic route whose params come back empty, and
 * they legitimately do when every entry is still a draft. The page itself
 * looks the slug up through getTeachingEntry, which excludes drafts, so a
 * draft slug resolves to notFound rather than rendering.
 */
export function getTeachingSlugs(): string[] {
  const dir = path.join(CONTENT_DIR, 'teaching')
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
}

export function getTeachingEntries(): Entry<TeachingFrontmatter>[] {
  const entries = readCollection<TeachingFrontmatter>('teaching')
  entries.forEach(assertTeachingSections)
  return entries.sort((a, b) =>
    b.frontmatter.date.localeCompare(a.frontmatter.date),
  )
}

export function getTeachingEntry(slug: string) {
  return getTeachingEntries().find((e) => e.slug === slug)
}

/** Portfolio index order. Themes with no entries are not rendered. */
export const TEACHING_THEMES = [
  'Course and lesson design',
  'Assessment and feedback',
  'Inclusive and equitable teaching practice',
  'Reflection on practice',
] as const

export function getTeachingByTheme() {
  const entries = getTeachingEntries()
  const known = TEACHING_THEMES.map((theme) => ({
    theme,
    entries: entries.filter((e) => e.frontmatter.theme === theme),
  })).filter((g) => g.entries.length > 0)

  const other = entries.filter(
    (e) => !TEACHING_THEMES.includes(e.frontmatter.theme as never),
  )
  return other.length > 0
    ? [...known, { theme: 'Other', entries: other }]
    : known
}

export function getTeachingPhilosophy(): string {
  const file = path.join(CONTENT_DIR, 'teaching-philosophy.mdx')
  if (!fs.existsSync(file)) return ''
  return matter(fs.readFileSync(file, 'utf8')).content
}

/**
 * Splits a body just before the heading that follows `after`, so a figure can
 * be placed inside the write-up rather than above or below all of it. An
 * unmatched section name leaves the body whole and the figure renders at the
 * end, which is visible in review rather than silent.
 */
export function splitAfterSection(
  body: string,
  after: string,
): [string, string] {
  const headings = [...body.matchAll(/^##\s+(.+)$/gm)]
  const index = headings.findIndex(
    (h) => h[1].trim().toLowerCase() === after.trim().toLowerCase(),
  )
  if (index === -1 || index === headings.length - 1) return [body, '']
  const next = headings[index + 1].index ?? body.length
  return [body.slice(0, next).trimEnd(), body.slice(next)]
}

/**
 * Teaching entries in the order the index lays them out: grouped by theme,
 * newest first within a theme. Prev/next on an entry page walks this, so
 * "next" is the next one down the page the reader came from, not the next by
 * date.
 */
export function getTeachingInIndexOrder(): Entry<TeachingFrontmatter>[] {
  return getTeachingByTheme().flatMap((g) => g.entries)
}

/** The entry either side of `slug` in `items`, or null at either end. */
export function neighbours<T>(
  items: { slug: string; frontmatter: { title: string } & T }[],
  slug: string,
  hrefBase: string,
) {
  const i = items.findIndex((e) => e.slug === slug)
  const at = (n: number) =>
    n >= 0 && n < items.length
      ? { href: `${hrefBase}${items[n].slug}/`, title: items[n].frontmatter.title }
      : null
  return i === -1
    ? { prev: null, next: null }
    : { prev: at(i - 1), next: at(i + 1) }
}
