import { education } from '@/content/cv-data'

/**
 * The facts a program chair scans for, above the fold and in one block.
 *
 * Everything here is read from the CV data rather than written out again, so
 * the home page cannot drift from the CV page. The one thing stated in prose
 * is the research focus, because no structured field holds it.
 */
export function AtAGlance() {
  const [phd, prior] = education

  const rows: { label: string; value: React.ReactNode }[] = [
    {
      label: 'Research',
      value: 'Radar sensing, human-computer interaction, computing education',
    },
    {
      label: 'Position',
      // Lowercase the first letter only: "Expected May 2030" reads as a
      // clause here, not a column heading, but "may" is a different word.
      value: `${phd.degree}, ${phd.institution}, ${
        phd.period.charAt(0).toLowerCase() + phd.period.slice(1)
      }`,
    },
    ...(phd.advisor ? [{ label: 'Advised by', value: phd.advisor }] : []),
    ...(phd.notes && phd.notes.length > 0
      ? [
          {
            label: 'Fellowships',
            value: phd.notes.filter((n) => !n.startsWith('GPA')).join(', '),
          },
        ]
      : []),
    ...(prior
      ? [
          {
            label: 'Previously',
            value: `${prior.degree}, ${prior.institution}, ${prior.period}${
              prior.notes?.includes('Summa Cum Laude') ? ', Summa Cum Laude' : ''
            }`,
          },
        ]
      : []),
  ]

  return (
    <section className="border-b border-hairline py-9">
      <h2 className="text-center font-display text-sm uppercase tracking-[0.08em] text-ink-muted">
        At a glance
      </h2>
      <dl className="mx-auto mt-6 max-w-[48rem] space-y-0">
        {rows.map((r) => (
          <div
            key={r.label}
            className="flex flex-col gap-0.5 border-t border-hairline py-3 first:border-t-0 sm:flex-row sm:gap-6"
          >
            <dt className="shrink-0 text-xs text-ink-muted sm:w-[7.5rem] sm:pt-[0.2rem]">
              {r.label}
            </dt>
            <dd className="text-sm text-ink">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
