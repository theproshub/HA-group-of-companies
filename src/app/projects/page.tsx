import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import PageHero from '@/components/PageHero'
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
        eyebrow="Project experience"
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
              className="border-line bg-surface rounded-lg border p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <p className="font-body text-accent text-xs font-semibold tracking-[0.18em] uppercase">
                  Project {project.id}
                </p>
                <span className="border-accent text-accent font-body rounded-full border px-3 py-1 text-xs font-semibold">
                  {project.status}
                </span>
              </div>

              <h2 className="mt-5 text-2xl leading-snug sm:text-3xl">{project.title}</h2>
              <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />

              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="font-body text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                    Client
                  </dt>
                  <dd className="text-ink font-body mt-2">{project.client}</dd>
                </div>
                <div>
                  <dt className="font-body text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                    Location
                  </dt>
                  <dd className="text-ink font-body mt-2">{project.location}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-body text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                    Scope
                  </dt>
                  <dd className="text-body mt-2 leading-relaxed">{project.scope}</dd>
                </div>
              </dl>

              <p className="font-body text-muted mt-8 text-xs font-semibold tracking-[0.14em] uppercase">
                Materials supplied
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="border-line bg-ground text-body font-body rounded-full border px-3 py-1.5 text-xs"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="border-line mt-8 border-t pt-6">
                <p className="font-body text-muted text-xs font-semibold tracking-[0.14em] uppercase">
                  H &amp; A&rsquo;s role
                </p>
                <p className="text-body mt-3 leading-relaxed">{project.role}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Commitment to customers */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            Our commitment
          </p>
          <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Every procurement decision represents an investment
          </h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <p className="text-body mt-6 max-w-3xl text-lg leading-relaxed">
            {COMMITMENT_INTRO}
          </p>
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMER_COMMITMENTS.map((commitment) => (
              <li key={commitment} className="text-body flex gap-3 leading-relaxed">
                <span className="text-accent shrink-0" aria-hidden="true">
                  &mdash;
                </span>
                {commitment}
              </li>
            ))}
          </ul>
          <p className="font-display text-ink mt-12 max-w-3xl text-xl leading-snug sm:text-2xl">
            {COMMITMENT_CLOSING}
          </p>
        </Container>
      </section>

      <CTABand />
    </main>
  )
}
