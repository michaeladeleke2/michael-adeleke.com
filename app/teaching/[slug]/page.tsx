import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Mdx } from '@/components/mdx'
import { VideoEmbed } from '@/components/video-embed'
import { PageHeader, Shell } from '@/components/page-header'
import { PrevNext } from '@/components/prev-next'
import { TeachingFigure } from '@/components/teaching-figure'
import {
  getTeachingEntry,
  getTeachingSlugs,
  splitAfterSection,
  getTeachingInIndexOrder,
  neighbours,
} from '@/lib/content'

// With output: 'export', a dynamic route whose generateStaticParams returns an
// empty array is rejected unless this is set. It legitimately returns empty
// when every entry is a draft.
export const dynamicParams = false

export function generateStaticParams() {
  return getTeachingSlugs().map((slug) => ({ slug }))
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const entry = getTeachingEntry(slug)
  if (!entry) return {}
  return {
    title: entry.frontmatter.title,
    description: `${entry.frontmatter.theme}. A teaching portfolio entry by Michael Adeleke.`,
    alternates: { canonical: `/teaching/${slug}/` },
  }
}

export default async function TeachingEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const entry = getTeachingEntry(slug)
  if (!entry) notFound()
  const fm = entry.frontmatter
  const [beforeFigure, afterFigure] = fm.figure
    ? splitAfterSection(entry.body, fm.figure.after ?? 'What I made')
    : [entry.body, '']

  return (
    <Shell>
      <p className="mb-6 text-center">
        <Link
          href="/teaching/"
          className="text-xs text-ink-muted transition-colors duration-120 hover:text-accent"
        >
          Teaching
        </Link>
      </p>

      {fm.example && (
        <p className="mx-auto mb-8 max-w-measure rounded-[4px] border border-accent-soft bg-surface px-5 py-4 text-sm text-ink-muted">
          Example entry, included to show the structure. Replace it with a real
          portfolio entry before this page is sent to anyone.
        </p>
      )}

      <PageHeader
        title={fm.title}
        meta={
          <dl className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            <div>
              <dt className="text-xs text-ink-muted">Theme</dt>
              <dd className="text-xs text-ink">{fm.theme}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-muted">Date</dt>
              <dd className="text-xs text-ink">
                <time dateTime={fm.date}>
                  {dateFormat.format(new Date(fm.date))}
                </time>
              </dd>
            </div>
            {fm.competencies && fm.competencies.length > 0 && (
              <div>
                <dt className="text-xs text-ink-muted">Competencies</dt>
                <dd className="text-xs text-ink">
                  {fm.competencies.join(', ')}
                </dd>
              </div>
            )}
          </dl>
        }
      />

      {fm.video && (
        <div className="mx-auto mt-10 max-w-[54rem]">
          <VideoEmbed
            id={fm.video.id}
            poster={fm.video.poster}
            title={fm.video.title}
          />
        </div>
      )}

      <article className="mt-8 text-base text-ink">
        <Mdx source={beforeFigure} />
        {fm.figure && <TeachingFigure figure={fm.figure} />}
        {/* The figure's own margin replaces the heading margin that
            prose-body zeroes on a first child, so the section after it sits
            at the same rhythm as every other section. */}
        {afterFigure && (
          <div className="mt-9">
            <Mdx source={afterFigure} />
          </div>
        )}
      </article>

      {fm.artifacts && fm.artifacts.length > 0 && (
        <section className="mx-auto mt-10 max-w-measure border-t border-hairline pt-6">
          <h2 className="font-display text-base text-ink">Artifacts</h2>
          <ul className="mt-3 space-y-2">
            {fm.artifacts.map((a) => (
              <li key={a.file}>
                <a
                  href={a.file}
                  className="text-sm text-accent underline underline-offset-[0.18em]"
                >
                  {a.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <PrevNext
        {...neighbours(getTeachingInIndexOrder(), slug, '/teaching/')}
        label="entry"
      />
    </Shell>
  )
}
