'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import type { Position } from '@/content/cv-data'

/**
 * The roles as a spine, read newest first, with each summary folded away
 * behind its title.
 *
 * The summaries ran to about 290 words and made the About page the longest on
 * the site by half again. They are not cut, because this is the only place
 * the roles exist as HTML: the CV page is a PDF embed, so deleting them would
 * take them off the readable site entirely. Folding them keeps the arc of
 * seven roles scannable and puts the detail one click away, which is the same
 * bargain the publication list already strikes.
 */
function Role({ p }: { p: Position }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const current = !p.end
  const panelId = `role-${p.start}-${p.title.replace(/\W+/g, '-')}`

  return (
    <li className="relative pb-7 last:pb-0">
      {/* The ring punches a hole in the spine so the marker sits on it rather
          than over it. Accent marks a role with no end date, so what is
          current is visible without reading a date. */}
      <span
        aria-hidden="true"
        className={`absolute -left-[28.5px] top-[0.4rem] h-[9px] w-[9px] rounded-full ring-4 ring-bg sm:-left-[40.5px] ${
          current ? 'bg-accent' : 'bg-ink-muted'
        }`}
      />
      <p className="text-xs text-ink-muted">
        {p.period}
        {/* A real space, not just the margin: without it this reads as
            "presentNow" to a screen reader. */}
        {current && (
          <>
            {' '}
            <span className="ml-1 font-display text-accent">Now</span>
          </>
        )}
      </p>
      <h3 className="mt-1 font-display text-base text-ink">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="text-left transition-colors duration-120 hover:text-accent"
        >
          {p.title}
        </button>
      </h3>
      <p className="mt-0.5 text-xs text-ink-muted">
        {[p.org, p.location].filter(Boolean).join(', ')}
      </p>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    height: { duration: 0.26, ease: [0.2, 0, 0, 1] },
                    opacity: { duration: 0.18 },
                  }
            }
            className="overflow-hidden"
          >
            <p className="max-w-measure pt-2 text-sm text-ink-muted">
              {p.summary}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function PositionsTimeline({ items }: { items: Position[] }) {
  return (
    <>
      <p className="mt-2 text-center text-xs text-ink-muted">
        Select a role to read what it involved.
      </p>
      <ol className="relative mt-7 border-l border-hairline pl-6 sm:pl-9">
        {items.map((p) => (
          <Role key={p.title + p.period} p={p} />
        ))}
      </ol>
    </>
  )
}
