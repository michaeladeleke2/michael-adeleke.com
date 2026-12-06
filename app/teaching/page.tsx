import type { Metadata } from 'next'
import { EntryCard } from '@/components/entry-card'
import { Mdx } from '@/components/mdx'
import { PageHeader, SectionHeading, Shell } from '@/components/page-header'
import { teachingInterests } from '@/content/cv-data'
import { getTeachingByTheme, getTeachingPhilosophy } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Teaching',
  description:
    'Teaching philosophy and a reflective portfolio of teaching artifacts: course design, assessment, inclusive practice, and reflection.',
  alternates: { canonical: '/teaching/' },
}

/** Stable anchor from a theme name, so the jump links survive a rewording. */
function themeId(theme: string) {
  return theme.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

export default function TeachingPage() {
  const philosophy = getTeachingPhilosophy()
  const groups = getTeachingByTheme()

  return (
    <Shell>
      <PageHeader
        title="Teaching"
        lede="A philosophy statement and a portfolio of teaching artifacts, each paired with the reflection that makes it evidence rather than paperwork."
      />

      {/* The philosophy statement runs about a screen and a half, so without
          these the portfolio below it is invisible on arrival and the themes
          are unreachable without scrolling all of it. */}
      <nav
        aria-label="On this page"
        className="mx-auto mt-7 flex max-w-list flex-wrap justify-center gap-x-3 gap-y-2"
      >
        {philosophy && (
          <a
            href="#philosophy"
            className="rounded-full border border-hairline px-3 py-1 text-xs text-ink-muted transition-colors duration-120 hover:border-accent hover:text-accent"
          >
            Philosophy statement
          </a>
        )}
        {groups.map((group) => (
          <a
            key={group.theme}
            href={`#${themeId(group.theme)}`}
            className="rounded-full border border-hairline px-3 py-1 text-xs text-ink-muted transition-colors duration-120 hover:border-accent hover:text-accent"
          >
            {group.theme}
            <span className="ml-1.5 tabular-nums text-ink-muted/70">
              {group.entries.length}
            </span>
          </a>
        ))}
      </nav>

      {philosophy && (
        <section id="philosophy" className="mt-10 scroll-mt-24">
          <SectionHeading>Teaching philosophy statement</SectionHeading>
          <p className="mt-2 text-center text-xs text-ink-muted">
            Written for AHE 603, College and University Teaching
          </p>
          <p className="mx-auto mt-5 max-w-measure text-center text-sm text-ink-muted">
            <span className="text-ink">Teaching interests.</span>{' '}
            {teachingInterests}
          </p>
          <article className="mt-6 text-base text-ink">
            <Mdx source={philosophy} />
          </article>
        </section>
      )}

      <section className="mt-12">
        <SectionHeading>Portfolio</SectionHeading>
        {groups.length === 0 ? (
          <p className="mx-auto mt-6 max-w-measure text-center text-base text-ink-muted">
            Portfolio entries from AHE 603, College and University Teaching,
            are being written up and will be added through the fall.
          </p>
        ) : (
          <>
            <div className="mt-7 space-y-10">
            {groups.map((group) => (
              <div key={group.theme} id={themeId(group.theme)} className="scroll-mt-24">
                <h3 className="text-center font-display text-lg text-ink">{group.theme}</h3>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  {group.entries.map((e) => (
                    <EntryCard
                      key={e.slug}
                      href={`/teaching/${e.slug}/`}
                      title={e.frontmatter.title}
                      level={4}
                      meta={dateFormat.format(new Date(e.frontmatter.date))}
                      draft={Boolean(e.frontmatter.draft)}
                    >
                      {e.frontmatter.competencies?.join(', ')}
                    </EntryCard>
                  ))}
                </div>
              </div>
            ))}
            </div>
          </>
        )}
      </section>
    </Shell>
  )
}
