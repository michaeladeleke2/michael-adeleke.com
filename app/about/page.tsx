import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader, SectionHeading, Shell } from '@/components/page-header'
import { PositionsTimeline } from '@/components/positions-timeline'
import {
  education,
  memberships,
  positions,
  researchInterests,
  technicalSkills,
} from '@/content/cv-data'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Michael Adeleke is a PhD student at the University of Alabama working on radar sensing and accessible machine learning education.',
  alternates: { canonical: '/about/' },
}

export default function AboutPage() {
  return (
    <Shell>
      <PageHeader title="About" />

      {/* These used to be a 16rem column of seven wrapped lines in the
          sidebar, below the fold and read by nobody. The scope of the work is
          the first thing a reader wants and the last thing four paragraphs of
          prose give them, so it comes first and takes the full width. */}
      <ul className="mx-auto mt-8 flex max-w-[54rem] flex-wrap justify-center gap-2">
        {researchInterests.map((r) => (
          <li
            key={r}
            className="rounded-full border border-hairline px-3 py-1 text-xs text-ink-muted"
          >
            {r}
          </li>
        ))}
      </ul>

      {/* Two columns, centred as a block. The grid is capped at its own
          content width so it sits in the middle of the shell rather than
          hugging the left edge with dead space on the right. */}
      <div className="mx-auto mt-11 grid max-w-[54rem] gap-12 lg:grid-cols-[minmax(0,34rem)_minmax(0,16rem)]">
        <div className="text-base text-ink [&>*+*]:mt-[1.1em]">
          <p>
            I&rsquo;m a PhD student in Computer Science at the University of
            Alabama, working with Dr. Chris Crawford in the Human-Technology
            Interaction Lab. My research explores how sensing technologies,
            machine learning, and human-computer interaction can create
            interactive experiences while making computing more accessible and
            engaging to learn.
          </p>
          <p>
            My current work focuses on radar-based sensing and micro-Doppler
            signal processing. Using a 60 GHz radar sensor, I study how
            movement can be captured, processed, and interpreted to support
            interactive human-technology experiences. I&rsquo;m also building
            SensDS, a platform that brings radar sensing and machine learning
            into hands-on educational settings. Rather than handing students
            preprocessed datasets and trained models, it lets them collect
            their own data, train models, test predictions, and investigate
            how and why those models fail.
          </p>
          <p>
            Before Alabama, I spent nearly three years in Dr. Naja
            Mack&rsquo;s Human-AI eXperience Lab at Morgan State University,
            working on virtual reality for concussion education, bias in
            conversational AI, and culturally responsive computing education.
            I also taught Introduction to Computer Science I as an adjunct
            instructor and coordinated CodeBears, a K&ndash;12 computing
            outreach program. Those years are why I care about designing
            technology and learning environments that meet people where they
            are.
          </p>
        </div>

        <aside className="space-y-8">
          <Image
            src="/headshot.jpg"
            alt="Michael Adeleke"
            width={400}
            height={400}
            priority
            className="w-full rounded-[4px] object-cover"
          />

          <section>
            <SectionHeading align="left">Education</SectionHeading>
            <ul className="mt-3 space-y-4">
              {education.map((e) => (
                <li key={e.institution}>
                  <p className="text-sm text-ink">{e.degree}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {e.institution}, {e.location}. {e.period}.
                  </p>
                  {e.advisor && (
                    <p className="text-xs text-ink-muted">
                      Advisor: {e.advisor}
                    </p>
                  )}
                  {e.notes && (
                    <p className="text-xs text-ink-muted">
                      {e.notes.join('. ')}.
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHeading align="left">Memberships</SectionHeading>
            <ul className="mt-3 space-y-1.5">
              {memberships.map((m) => (
                <li key={m} className="text-xs text-ink-muted">
                  {m}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      {/* Full width rather than in the sidebar: these are comma lists that
          wrapped badly at 16rem, and moving them out is what balances the two
          columns above, which were 586px apart in content height. */}
      <section className="mx-auto mt-12 max-w-[54rem]">
        <SectionHeading>Technical skills</SectionHeading>
        <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {technicalSkills.map((g) => (
            <div key={g.label}>
              <dt className="font-display text-sm text-ink">{g.label}</dt>
              <dd className="mt-1 text-sm text-ink-muted">
                {g.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto mt-12 max-w-[54rem]">
        <SectionHeading>Positions</SectionHeading>
        <PositionsTimeline items={positions} />
      </section>

    </Shell>
  )
}
