import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Card from '@/components/Card'
import CTABand from '@/components/CTABand'
import WhatsAppLink from '@/components/WhatsAppLink'
import { TAGLINE, SECTORS_LINE, CONTACT } from '@/content/site'
import { DIVISIONS } from '@/content/divisions'
import { INDUSTRIES } from '@/content/industries'
import { WHY_POINTS } from '@/content/why'
import { SOURCING_STEPS } from '@/content/sourcing'
import { PROJECTS, PROJECTS_INTRO } from '@/content/projects'

/** Four of the nine reasons. The full list lives on /what-we-do. */
const FEATURED_WHY = [1, 4, 6, 7]

export default function Home() {
  const featured = WHY_POINTS.filter((point) => FEATURED_WHY.includes(point.number))
  const project = PROJECTS[0]

  return (
    <main id="main">
      {/* Hero */}
      <section className="border-line border-b pt-20 pb-20 sm:pt-28 sm:pb-28">
        <Container>
          <p className="font-body text-accent mb-5 text-xs font-semibold tracking-[0.18em] uppercase">
            {CONTACT.sourcingOperations}
          </p>
          <h1 className="max-w-4xl text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {TAGLINE}
          </h1>
          <div className="bg-accent mt-8 h-px w-20" aria-hidden="true" />
          <p className="text-body mt-8 max-w-2xl text-lg leading-relaxed sm:text-xl">
            H &amp; A Group of Companies is a growing Liberian business group helping
            organizations source reliable products from international manufacturers —
            and coordinating the process from first request to final delivery.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <WhatsAppLink>Start a sourcing conversation</WhatsAppLink>
            <Link
              href="/sourcing"
              className="font-body text-ink hover:text-accent inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              See how our process works
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="font-body text-muted mt-12 text-xs tracking-[0.12em] uppercase">
            {SECTORS_LINE}
          </p>
        </Container>
      </section>

      {/* Divisions */}
      <Section
        eyebrow="What we do"
        title="A diversified business group"
        intro="H & A operates with a primary focus on sourcing and supply, while developing additional divisions based on market opportunities."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((division) => (
            <Card key={division.slug}>
              <p className="font-body text-muted mb-3 text-[10px] font-semibold tracking-[0.16em] uppercase">
                {division.status === 'core' ? 'Core business' : 'Developing'}
              </p>
              <h3 className="text-xl leading-snug">{division.name}</h3>
              <p className="text-body mt-3 text-sm leading-relaxed">
                {division.description}
              </p>
            </Card>
          ))}
        </div>
        <Link
          href="/what-we-do"
          className="font-body text-accent mt-8 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
        >
          Explore our divisions
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Section>

      {/* Sourcing teaser */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                Our core business
              </p>
              <h2 className="text-3xl leading-tight sm:text-4xl">
                Eleven steps from your request to your delivery
              </h2>
              <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
              <p className="text-body mt-6 text-lg leading-relaxed">
                Finding the right supplier internationally is difficult. Reliability,
                quality, pricing, minimum order quantities and logistics all create
                risk. We coordinate the whole sequence so you do not have to.
              </p>
              <Link
                href="/sourcing"
                className="font-body text-accent mt-8 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
              >
                See the full process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <ol className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {SOURCING_STEPS.map((step) => (
                <li key={step.number} className="flex items-baseline gap-3">
                  <span
                    className="font-display text-accent w-6 shrink-0 text-sm font-semibold"
                    aria-hidden="true"
                  >
                    {String(step.number).padStart(2, '0')}
                  </span>
                  <span className="font-body text-body text-sm">{step.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Industries */}
      <Section
        eyebrow="Industries"
        title="Who we serve"
        intro="H & A is positioned to serve a wide range of industries and organizations."
      >
        <ul className="flex flex-wrap gap-3">
          {INDUSTRIES.map((industry) => (
            <li
              key={industry.slug}
              className="border-line bg-surface font-body text-body rounded-full border px-4 py-2 text-sm"
            >
              {industry.name}
            </li>
          ))}
        </ul>
        <Link
          href="/industries"
          className="font-body text-accent mt-8 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
        >
          See what we supply each sector
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Section>

      {/* Why H & A */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            Why H &amp; A
          </p>
          <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Local understanding, global connections
          </h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {featured.map((point) => (
              <div key={point.number}>
                <p
                  className="font-display text-accent/40 text-4xl leading-none"
                  aria-hidden="true"
                >
                  {String(point.number).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-xl leading-snug">{point.title}</h3>
                <p className="text-body mt-2 leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
          <Link
            href="/what-we-do#why"
            className="font-body text-accent mt-10 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
          >
            All nine reasons
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>

      {/* Project highlight */}
      <Section eyebrow="Project experience" title="Work in progress" intro={PROJECTS_INTRO}>
        <Card className="max-w-3xl">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="font-display text-accent text-3xl leading-none">
              {project.id}
            </p>
            <span className="border-accent text-accent font-body rounded-full border px-3 py-1 text-xs font-semibold">
              {project.status}
            </span>
          </div>
          <h3 className="mt-5 text-2xl leading-snug">{project.title}</h3>
          <p className="font-body text-muted mt-2 text-sm">
            {project.client} &middot; {project.location}
          </p>
          <p className="text-body mt-4 leading-relaxed">{project.scope}</p>
          <Link
            href="/projects"
            className="font-body text-accent mt-6 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
          >
            Read the project detail
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Card>
      </Section>

      <CTABand />
    </main>
  )
}
