import { Fragment } from 'react'
import type { Pipeline } from '@/lib/content'

/**
 * A left-to-right processing chain, stacking to a column on a phone.
 *
 * It replaces a 65-word paragraph that described the same four transforms in
 * sequence. Prose is a poor way to carry an ordered chain: the reader has to
 * rebuild the order from commas, and the thing that matters, that each stage
 * feeds the next, is the thing a sentence shows least.
 *
 * Real text in boxes rather than a drawn or exported image, so it is
 * selectable, searchable, legible at any zoom, and reads as an ordered list
 * to a screen reader. The arrows are decoration and hidden from one.
 *
 * The last stage takes the accent border because it is the output the rest of
 * the chain exists to produce. The border is not carrying the meaning on its
 * own: the step is also last, and labelled.
 */
export function PipelineDiagram({ pipeline }: { pipeline: Pipeline }) {
  return (
    <figure className="mx-auto my-10 max-w-[54rem]">
      <ol className="flex flex-col sm:flex-row sm:items-stretch">
        {pipeline.steps.map((step, i) => {
          const last = i === pipeline.steps.length - 1
          return (
            <Fragment key={step.label}>
              {i > 0 && (
                <li
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center py-1.5 sm:py-0 sm:px-1.5"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 rotate-90 text-ink-muted sm:rotate-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </li>
              )}
              <li
                className={`flex-1 rounded-[4px] border p-3 ${
                  last ? 'border-accent' : 'border-hairline'
                }`}
              >
                <p className="font-display text-sm leading-snug text-ink">
                  {step.label}
                </p>
                <p className="mt-1 text-xs leading-snug text-ink-muted">
                  {step.detail}
                </p>
              </li>
            </Fragment>
          )
        })}
      </ol>
      <figcaption className="mx-auto mt-4 max-w-measure text-center text-xs text-ink-muted">
        {pipeline.caption}
      </figcaption>
    </figure>
  )
}
