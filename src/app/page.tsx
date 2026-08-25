import Link from 'next/link'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Block from '@/components/Block'
import CTABand from '@/components/CTABand'
import WhatsAppLink from '@/components/WhatsAppLink'
import ShippingMark from '@/components/ShippingMark'
import StampImpression from '@/components/StampImpression'
import { TAGLINE } from '@/content/site'
import { DIVISIONS } from '@/content/divisions'
import { DIVISION_ART } from '@/content/pictograms'
import Pictogram from '@/components/Pictogram'
import { INDUSTRIES } from '@/content/industries'
import { INDUSTRY_ART } from '@/content/pictograms'
import { WHY_POINTS } from '@/content/why'
import { SOURCING_STEPS } from '@/content/sourcing'
import { PROJECTS } from '@/content/projects'

/** Four of the nine. The full list is on /what-we-do. */
const FEATURED_WHY = [1, 4, 6, 7]

export default function Home() {
  const featured = WHY_POINTS.filter((p) => FEATURED_WHY.includes(p.number))
  const project = PROJECTS[0]

  return (
    <main id="main">
      {/* Hero: the headline at full scale against the consignee mark — the one
          artifact that belongs only to a company that physically moves goods. */}
      <section className="border-rule border-b pt-16 pb-20 sm:pt-24 sm:pb-28">
        <Container>
          <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="text-[length:var(--display-xl)]">
                {TAGLINE}
              </h1>
              <p className="text-ink-2 mt-10 max-w-[52ch] text-lg leading-relaxed">
                H &amp; A Group of Companies is a growing Liberian business group
                helping organizations source reliable products from international
                manufacturers — and coordinating the process from first request to
                final delivery.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <WhatsAppLink>Start a sourcing request</WhatsAppLink>
                <Link
                  href="/sourcing"
                  className="data border-ink text-ink hover:bg-ink hover:text-copy inline-flex min-h-11 items-center border-2 px-4 py-2.5 text-xs tracking-[0.12em] uppercase transition-colors"
                >
                  The eleven stages
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5 lg:pt-4">
              <ShippingMark
                lines={[
                  { label: 'Mark', value: 'H & A' },
                  { label: 'Destination', value: 'Monrovia, Liberia' },
                  { label: 'Origin', value: 'China / International' },
                  { label: 'Handling', value: 'Sourcing & Supply' },
                ]}
              />
              <p className="data text-ink-3 mt-4 text-[11px] leading-relaxed tracking-[0.14em] uppercase">
                Consignee mark — the block stencilled on every carton we move
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Divisions */}
      <Section
        code="01"
        label="What we do"
        title="A diversified group, built around sourcing"
        intro="H & A operates with a primary focus on sourcing and supply, while developing additional divisions based on market opportunities."
      >
        <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {DIVISIONS.map((division) => (
            <Block key={division.slug}>
              <Pictogram
                name={DIVISION_ART[division.slug]}
                className="text-stamp mb-6 size-14"
              />
              <p className="data text-ink-3 text-[11px] tracking-[0.14em] uppercase">
                {division.status === 'core' ? (
                  <span className="text-stamp">Core business</span>
                ) : (
                  'Developing'
                )}
              </p>
              <h3 className="mt-4 text-2xl">{division.name}</h3>
              <p className="text-ink-2 mt-4 text-sm leading-relaxed">
                {division.description}
              </p>
            </Block>
          ))}
        </div>
        <Link
          href="/what-we-do"
          className="data text-stamp mt-8 inline-flex min-h-11 items-center text-xs tracking-[0.12em] uppercase underline-offset-4 hover:underline"
        >
          All divisions &rarr;
        </Link>
      </Section>

      {/* Sourcing — tight rhythm, deliberately shorter than its neighbours */}
      <section className="bg-sheet border-rule border-y py-16 sm:py-20">
        <Container>
          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="data text-stamp text-xs tracking-[0.14em] uppercase">
                Our core business
              </p>
              <h2 className="mt-5 text-[length:var(--display-md)]">
                Eleven stages from request to delivery
              </h2>
              <p className="text-ink-2 mt-6 leading-relaxed">
                Finding the right supplier internationally is difficult.
                Reliability, quality, pricing, minimum order quantities and
                logistics all create risk. We coordinate the whole sequence.
              </p>
              <Link
                href="/sourcing"
                className="data text-stamp mt-7 inline-flex min-h-11 items-center text-xs tracking-[0.12em] uppercase underline-offset-4 hover:underline"
              >
                Full schedule &rarr;
              </Link>
            </div>

            <ol className="data border-rule divide-rule divide-y border-t text-xs lg:col-span-7">
              {SOURCING_STEPS.map((step) => (
                <li key={step.number} className="flex items-baseline gap-5 py-2.5">
                  <span className="text-stamp w-6 shrink-0" aria-hidden="true">
                    {String(step.number).padStart(2, '0')}
                  </span>
                  <span className="text-ink-2 tracking-[0.06em] uppercase">
                    {step.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Industries — set as an index, not cards */}
      <Section code="02" label="Industries" title="Sectors we serve" rhythm="tight">
        <ul className="border-rule data grid border-t text-xs sm:grid-cols-2">
          {INDUSTRIES.map((industry, index) => (
            <li key={industry.slug} className="border-rule border-b">
              <Link
                href={`/industries#${industry.slug}`}
                className="group flex min-h-11 items-center gap-5 py-3 transition-colors"
              >
                <span className="text-rule-strong w-6 shrink-0" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <Pictogram
                  name={INDUSTRY_ART[industry.slug]}
                  className="text-ink-3 group-hover:text-stamp size-6 shrink-0 transition-colors"
                />
                <span className="text-ink-2 group-hover:text-stamp min-w-0 tracking-[0.06em] uppercase">
                  {industry.name}
                </span>
                <span className="text-rule-strong ml-auto hidden shrink-0 truncate pl-6 text-right normal-case lg:block lg:max-w-[45%]">
                  {industry.products.slice(0, 2).join(', ')}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Why — open rhythm, the page's most spacious moment */}
      <Section
        code="03"
        label="Why H & A"
        title="Local understanding, global connections"
        rhythm="normal"
      >
        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {featured.map((point) => (
            <div key={point.number} className="border-ink border-t-2 pt-5">
              <p className="data text-stamp text-xs" aria-hidden="true">
                {String(point.number).padStart(2, '0')}
              </p>
              <h3 className="mt-4 text-2xl">{point.title}</h3>
              <p className="text-ink-2 mt-3 leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
        <Link
          href="/what-we-do#why"
          className="data text-stamp mt-12 inline-flex min-h-11 items-center text-xs tracking-[0.12em] uppercase underline-offset-4 hover:underline"
        >
          All nine reasons &rarr;
        </Link>
      </Section>

      {/* Project — formatted as a consignment record */}
      <Section code="04" label="Project experience" title="On the books" rhythm="tight">
        <div className="border-ink max-w-3xl border-2">
          <div className="border-rule data text-ink-3 flex items-center justify-between border-b px-5 py-2.5 text-[11px] tracking-[0.14em] uppercase">
            <span>Project {project.id}</span>
            <StampImpression>{project.status}</StampImpression>
          </div>
          <div className="p-6 sm:p-8">
            <h3 className="text-3xl">{project.title}</h3>
            <dl className="data border-rule mt-6 grid gap-x-8 gap-y-3 border-t pt-5 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-ink-3 tracking-[0.14em] uppercase">Client</dt>
                <dd className="text-ink mt-1.5">{project.client}</dd>
              </div>
              <div>
                <dt className="text-ink-3 tracking-[0.14em] uppercase">Location</dt>
                <dd className="text-ink mt-1.5">{project.location}</dd>
              </div>
            </dl>
            <p className="text-ink-2 mt-6 leading-relaxed">{project.scope}</p>
            <Link
              href="/projects"
              className="data text-stamp mt-6 inline-flex min-h-11 items-center text-xs tracking-[0.12em] uppercase underline-offset-4 hover:underline"
            >
              Full record &rarr;
            </Link>
          </div>
        </div>
      </Section>

      <CTABand />
    </main>
  )
}
