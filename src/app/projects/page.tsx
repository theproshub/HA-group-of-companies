import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import DocMarker from '@/components/DocMarker'
import PageHero from '@/components/PageHero'
import StampImpression from '@/components/StampImpression'
import CTABand from '@/components/CTABand'
import { PROJECTS, PROJECTS_INTRO } from '@/content/projects'
import {
  COMMITMENT_INTRO,
  CUSTOMER_COMMITMENTS,
  COMMITMENT_CLOSING,
} from '@/content/commitments'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'H & A Group of Companies is building a portfolio of sourcing, procurement and supply projects, including school supplies for Rivercess and Rivergee Counties in Liberia.',
}

export default function ProjectsPage() {
  return (
    <main id="main">
      <PageHero
        code="01"
        label="Project experience"
        title="Building a portfolio"
        intro={PROJECTS_INTRO}
      />

      {/* Built to read well with one entry and to scale as more are added —
          PROJECTS.map needs no change when the second project arrives. */}
      <Section>
        <div className="space-y-12">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="border-ink bg-sheet border-2"
            >
              {/* Header band, then the record body — set like a filed document */}
              <div className="border-rule flex flex-wrap items-center justify-between gap-4 border-b px-6 py-3 sm:px-10">
                <p className="data text-ink-3 text-[10px] tracking-[0.18em] uppercase">
                  Record — Project {project.id}
                </p>
                <StampImpression>{project.status}</StampImpression>
              </div>

              <div className="p-6 sm:p-10">
              <h2 className="text-3xl leading-tight sm:text-4xl">{project.title}</h2>

              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="data text-ink-3 text-xs font-semibold tracking-[0.14em] uppercase">
                    Client
                  </dt>
                  <dd className="text-ink data mt-2">{project.client}</dd>
                </div>
                <div>
                  <dt className="data text-ink-3 text-xs font-semibold tracking-[0.14em] uppercase">
                    Location
                  </dt>
                  <dd className="text-ink data mt-2">{project.location}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="data text-ink-3 text-xs font-semibold tracking-[0.14em] uppercase">
                    Scope
                  </dt>
                  <dd className="text-ink-2 mt-2 leading-relaxed">{project.scope}</dd>
                </div>
              </dl>

              <p className="data text-ink-3 mt-8 text-xs font-semibold tracking-[0.14em] uppercase">
                Materials supplied
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="border-rule bg-copy text-ink-2 data border px-3 py-1.5 text-xs"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="border-rule mt-8 border-t pt-6">
                <p className="data text-ink-3 text-xs font-semibold tracking-[0.14em] uppercase">
                  H &amp; A&rsquo;s role
                </p>
                <p className="text-ink-2 mt-3 leading-relaxed">{project.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Commitment to customers */}
      <section className="bg-sheet border-rule border-y py-16 sm:py-24">
        <Container>
          <DocMarker code="02" label="Our commitment" />
          <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Every procurement decision represents an investment
          </h2>
          <p className="text-ink-2 mt-6 max-w-3xl text-lg leading-relaxed">
            {COMMITMENT_INTRO}
          </p>
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMER_COMMITMENTS.map((commitment) => (
              <li key={commitment} className="text-ink-2 flex gap-3 leading-relaxed">
                <span className="text-stamp shrink-0" aria-hidden="true">
                  &mdash;
                </span>
                {commitment}
              </li>
            ))}
          </ul>
          <p className="text-ink mt-12 max-w-[34ch] text-3xl leading-[1.1] font-bold tracking-[-0.03em] sm:text-4xl">
            {COMMITMENT_CLOSING}
          </p>
        </Container>
      </section>

      <CTABand />
    </main>
  )
}
