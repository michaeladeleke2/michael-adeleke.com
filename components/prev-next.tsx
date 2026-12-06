import Link from 'next/link'

export type PrevNextItem = { href: string; title: string } | null

/**
 * Walking links at the foot of an entry.
 *
 * The site's detail pages were cul-de-sacs: the only way from one teaching
 * entry to the next was back out to the index and in again, which is three
 * clicks to read nine entries in order. The order here is the order the index
 * presents, not date order, so "next" means the next one down the page the
 * reader just came from.
 */
export function PrevNext({
  prev,
  next,
  label,
}: {
  prev: PrevNextItem
  next: PrevNextItem
  /** What the pair are, e.g. "entry" or "project". Used by screen readers. */
  label: string
}) {
  if (!prev && !next) return null

  return (
    <nav
      aria-label={`Previous and next ${label}`}
      className="mx-auto mt-12 grid max-w-list gap-4 border-t border-hairline pt-6 sm:grid-cols-2"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group block rounded-sm border border-hairline p-4 transition-colors duration-120 hover:border-accent"
        >
          <span className="text-xs text-ink-muted">Previous {label}</span>
          <span className="mt-1 block font-display text-base leading-snug text-ink transition-colors duration-120 group-hover:text-accent">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden className="hidden sm:block" />
      )}
      {next && (
        <Link
          href={next.href}
          className="group block rounded-sm border border-hairline p-4 text-right transition-colors duration-120 hover:border-accent sm:col-start-2"
        >
          <span className="text-xs text-ink-muted">Next {label}</span>
          <span className="mt-1 block font-display text-base leading-snug text-ink transition-colors duration-120 group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  )
}
