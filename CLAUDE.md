# michael-adeleke.com

Personal academic site for Michael Adeleke. Read `PROJECT_BRIEF.md` first — it is
the design and content brief this site is built to, and it takes precedence over
inference from the code.

## Stack

Next.js 15 App Router with `output: 'export'` (fully static, no server),
TypeScript, Tailwind CSS 3, Framer Motion, MDX via `next-mdx-remote/rsc`.

```bash
npm run dev        # localhost:3000
npm run build      # static export to ./out
npm run typecheck
```

Do not run `next build` while `next dev` is running — they share `.next` and the
dev server ends up serving stale chunks. Stop dev first.

## Where things live

| What | Where |
| --- | --- |
| Design tokens | `app/globals.css` (`:root` / `.dark`), surfaced in `tailwind.config.ts` |
| Site config, nav, social links | `lib/site.ts` |
| Structured CV data | `content/publications.ts`, `presentations.ts`, `awards.ts`, `cv-data.ts` |
| Project write-ups | `content/projects/*.mdx` |
| Teaching portfolio | `content/teaching/*.mdx`, `content/teaching-philosophy.mdx` |
| Gallery photos | `public/gallery/` + `content/gallery.ts` |
| CV PDF | `public/cv/michael-adeleke-cv.pdf` — keep this path stable, it is linked from application materials |
| Home hero capture | `public/hero/capture.mp4` + `capture-still.webp` |
| Master screen recordings | `media/sensds-*.gif`, `media/sensds-hero-capture.mov` (tracked) |
| SensDS walkthrough tour | `public/research/sensds/tour.mp4`, built by `scripts/build-research-figures.py` |
| Headshot | `public/headshot.jpg` (400x400; display at 12rem or under to stay above 2x) |
| OG card | `public/og.png` |
| Favicon | `app/icon.svg` + `app/apple-icon.png` (same geometry; keep them in step) |
| Hero + OG build script | `scripts/build-hero-capture.py` (see below) |

## Rules that are load-bearing

**Colour tokens are stored as `R G B` channels, not hex.** `--bg: 255 255 255`,
consumed as `rgb(var(--bg) / <alpha-value>)`. This is what lets `bg-bg/85` and
`bg-ink/25` work; with a plain `var(--bg)` Tailwind silently drops the alpha
modifier and the colour computes to transparent. Keep the hex in the trailing
comment. Never hardcode a hex in a component.

**`--accent` differs from the brief in dark mode.** The brief specifies
`#D42C3A`, which measures 3.81:1 on `--bg` and 3.47:1 on `--surface`, below the
4.5:1 floor the brief also sets. It is `#E64C57` here (5.00 / 4.55). Text sitting
*on* accent uses `text-on-accent`, which flips white/near-black by theme for the
same reason.

**The mobile sheet is rendered outside `<header>`.** The header has
`backdrop-blur`, and an element with `backdrop-filter` becomes the containing
block for its `position: fixed` descendants — inside the header, the sheet gets
pinned to the 64px header box instead of the viewport.

**Layout is centred; body text is not.** Page titles, ledes and section
headings are centred (`PageHeader`, `SectionHeading`). The columns beneath them
are centred too, but the text inside stays left-aligned: centred ragged-left
prose is hard to read past a couple of lines. Two measures are in play —
`max-w-measure` (34rem) for prose, and `max-w-list` (42rem) for citations,
talks and awards, where 34rem shreds a reference line. A page picks one and
sticks to it so the left edges line up.

**The site is indexed, as of 1 December 2026.** `INDEXABLE` in `lib/site.ts`
is `true`: no `noindex` tag, and the sitemap is served. It is paired with a
`robots.txt` that allows crawling either way, because a disallowed crawler
never reads the noindex tag and Google will list the bare URL anyway. Setting
it back to `false` hides pages Google has not yet indexed; pulling one that is
already listed takes a removal request in Search Console, not a flag.

**Figure data lives in an entry's frontmatter, never as JSX in the body.**
`next-mdx-remote` 6 strips expression attributes from MDX, so a
`rows={[...]}` written inline never reaches the component and the figure
renders empty with no error at all. That stripping is the hardening the 6.0.0
upgrade was for, so the data goes around it rather than through the flag that
turns it off. `TeachingFigure` dispatches on `figure.kind` (`scores`,
`timeline`, `verdicts`, `image`) and the figure is placed after the section named by
`figure.after`, defaulting to "What I made".

Every entry carries one. The instructor's standing note on this portfolio is
that it reads as text heavy, so a section that recites numbers a figure
already shows should lose the recitation, not gain a paragraph explaining it.

A `scores` row may carry its own `of`. A rubric whose categories are worth 10
to 25 points does not compare on one axis otherwise: a 20/20 would draw
shorter than a 24/25.

**Every teaching entry needs all four sections.** `lib/content.ts` throws at
build time if an entry is missing "What the activity asked", "What I made",
"What I learned", or "How this shapes my teaching". An entry without the
reflection is evidence of attendance, not of teaching skill. Do not weaken this
check to get a build through.

**Carousels auto-advance, and that is the one exception to the rule below.**
`components/carousel.tsx` rotates the SensDS walkthrough, and the gallery when
the reader switches to Slideshow. The gallery defaults to the grid: a grid is
better for scanning fourteen photos, the carousel is better for dwelling on
one, so both are offered rather than one being imposed. It
never starts under `prefers-reduced-motion`, pauses on hover and on keyboard
focus, stops permanently the moment the reader navigates or clicks into a
slide, and always shows a pause control. WCAG 2.2.2 requires that last one for
anything moving longer than five seconds. Do not remove it.

**One non-user-triggered animation, on the home hero.** It is a real
micro-Doppler capture from SensDS, looping on a 5s cycle behind the type.
Everything else
on the site responds to a click, hover, or route change. No scroll-triggered
fade-ups, no typewriter, no count-ups, no parallax. Every animation is wrapped
in a `prefers-reduced-motion` check — the hero never requests the animated file
at all under reduced motion.

**The hero is a `<video>`, and it loops.** It was an animated WebP that played
once and held. Two problems: an animated WebP is decoded frame by frame on the
CPU, which visibly stuttered, and holding on a final frame reads as broken
rather than deliberate once you are looking at it. H.264 is hardware decoded,
loops natively, and is 66 KB against 393. Under reduced motion the video is
never mounted and the 20 KB still poster renders instead, so the file is not
fetched at all.

**`--capture-field` does not change between themes.** It matches the jet
colormap's own background so the capture's letterbox is invisible. It belongs
to the data, not to the site palette — that is why it is the one token with the
same value in `:root` and `.dark`.

## Rebuilding the hero capture

```bash
python3 -m pip install imageio imageio-ffmpeg   # once
python3 scripts/build-hero-capture.py
```

The master recording is tracked at `media/sensds-hero-capture.mov`, so the hero
and the OG card can always be rebuilt from source. There is no system ffmpeg on
this machine; `imageio-ffmpeg` bundles its own static binary, so nothing is
installed system-wide.

**The recording is variable frame rate, and that matters.** The container
reports ~14fps but the SensDS plot only redraws about 4.6 times a second, so
most decoded frames are exact duplicates. The script dedupes before doing
anything else. Skipping that step produces an animation that looks frozen:
PIL merges the duplicate frames and sums their durations, so a 112-frame clip
came out as 11 frames held for over a second each.

Two thresholds here are not arbitrary, and both were got wrong first time
because the distributions are bimodal.

`DEDUPE_FRAC` is a share of the **mean** inter-frame change, not the median.
Of the frames that differ at all, the median difference is 0.10 and the mean
is 4.3: about half only twitch while the rest carry the motion. Thresholding
on the median lands inside the wrong population, keeps visually static
frames, and the opening looks like it is stuttering.

`CROSSFADE_RANGE` is swept, not fixed. Blending the tail over the head makes
the first frame continue from the last as consecutive source frames, so what
decides whether the seam shows is *where* the join lands. On a quiet
transition it vanishes; on a fast one it reads as a jump. Sweeping took the
wrap from 44.7 to 0.3 against a mean step of 17.

The result is a 3.2s loop whose wrap is 0.14x an ordinary frame step.

If you swap in a different recording, check `CENTRE` against the new framing;
everything else adapts.

## Walkthrough figures on a project page

Add a `figures:` list to a project's MDX frontmatter and it renders under the
write-up: one entry renders on its own, several render as a carousel. Each
needs `src` (path with no extension), `width`, `height`, `label`, `caption`
and `alt`; the build script writes `<src>.mp4` and `<src>-still.webp`.

```bash
python3 -m pip install imageio imageio-ffmpeg   # once
python3 scripts/build-research-figures.py
```

Only the still loads with the page; the video is fetched on the first click,
so the page costs one small image until a reader asks for more.

**The crop in that script is load-bearing.** The master recording is a browser
window, so everything above `CROP`'s top edge is tab bar, address bar, the
"Not Secure" badge and extension buttons. None of that belongs on the page,
and it is the kind of thing that ships unnoticed.

SensDS carries one tour rather than a demo per tab: it moves through the
interface a few seconds at a stage, which shows the range without turning the
page into documentation, and it sidesteps the previous per-tab captures being
400px wide and upscaled past legibility.

## A pipeline diagram on a project page

Add a `pipeline:` block to a project's MDX frontmatter and the steps render
as a left-to-right chain, stacking to a column on a phone. It needs
`caption` and a `steps` list of `{ label, detail }`; `after` names the
section it is placed below, defaulting to "The signal pipeline". The last
step takes the accent border, because it is the output the chain exists to
produce.

Same rule as the teaching figures: the data goes in frontmatter, never as
JSX in the body, because `next-mdx-remote` 6 strips expression attributes
and a `steps={[...]}` written inline renders empty with no error.

The boxes hold real text rather than a drawn or exported image, so the
diagram stays selectable, searchable, legible at any zoom, and reads as an
ordered list to a screen reader. The arrows are decoration and are hidden
from one.

## Adding content

A teaching portfolio entry — `content/teaching/<slug>.mdx`:

```mdx
---
title: "…"
theme: "Course and lesson design"   # one of TEACHING_THEMES in lib/content.ts
date: "2026-02-14"
artifacts:
  - { label: "Unit plan", file: "/teaching/files/unit-plan.pdf" }
competencies: ["Learning objectives", "Alignment"]
---

## What the activity asked
## What I made
## What I learned
## How this shapes my teaching
```

Put artifact files in `public/teaching/files/`. Before publishing, check each
one for anything identifying classmates or students, and redact it.

Prose style: no em dashes. Use a comma, a colon, or a second sentence. They had
built up across the content and read as a tell.

Set `draft: true` on any entry or project to keep it out of the build.

**Drafts render on the dev server and never in the export.** `SHOW_DRAFTS` in
`lib/content.ts` is tied to `NODE_ENV`, so `npm run dev` shows work in
progress in place, marked "Draft, not published", and `npm run build` strips
it. That is how to preview an entry before its reflections are written.

A teaching entry can carry a `video:` block (`id`, `poster`, `title`). It
renders through `components/video-embed.tsx`, which shows a self-hosted poster
and only mounts the YouTube iframe on click, via youtube-nocookie.com. Loading
the iframe up front would pull about a megabyte of player code and set
Google's cookies for every visitor, including everyone who never presses
play.

## Deployment

Vercel, static export. Domain stays registered at GoDaddy; only DNS points to
Vercel. See `README.md` for the DNS records.
