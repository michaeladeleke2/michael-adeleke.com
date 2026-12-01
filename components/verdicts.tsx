/**
 * A set of judgement calls, each with whether it survived checking.
 *
 * The point of the figure is the ratio: how many of my own answers hold up.
 * That has to be visible before any of the rows are read, so the count leads
 * and the rows explain it. The marker never carries the verdict alone; the
 * word next to it says the same thing.
 */
export function Verdicts({
  rows,
  caption,
}: {
  rows: { label: string; call: string; holds: boolean; note?: string }[]
  caption: string
}) {
  const held = rows.filter((r) => r.holds).length

  return (
    <figure className="my-8">
      <p className="text-sm text-ink">
        <strong className="font-display font-semibold">
          {held} of {rows.length}
        </strong>{' '}
        hold up against the course&rsquo;s own definitions.
      </p>

      <ul className="mt-4 space-y-3 border-t border-hairline pt-4">
        {rows.map((row) => (
          <li key={row.label} className="flex gap-3">
            <span
              aria-hidden="true"
              className={[
                'mt-[0.45rem] h-2.5 w-2.5 shrink-0 rounded-full border border-accent',
                row.holds ? 'bg-bg' : 'bg-accent',
              ].join(' ')}
            />
            <span className="min-w-0">
              <span className="text-sm text-ink">{row.label}. </span>
              <span className="text-sm text-ink-muted">{row.call}</span>
              <span className="mt-0.5 block text-xs text-ink-muted">
                <span className="text-ink">
                  {row.holds ? 'Holds up' : 'Does not hold'}
                </span>
                {row.note ? `. ${row.note}` : ''}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <figcaption className="mt-4 text-xs text-ink-muted">{caption}</figcaption>
    </figure>
  )
}
