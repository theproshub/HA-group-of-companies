import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Card from '@/components/Card'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import { ABOUT_PARAGRAPHS, VISION_STATEMENT, VISION_DETAIL } from '@/content/about'
import { MISSION_STATEMENT, MISSION_COMMITMENTS } from '@/content/commitments'
import { VALUES } from '@/content/values'
import { FOUNDERS, JOINT_LEADERSHIP } from '@/content/leadership'
import {
  PARTNERSHIP_INTRO,
  PARTNER_CATEGORIES,
  PARTNERSHIP_BASIS,
  NAMED_PARTNERS,
  PARTNERSHIP_INVITATION,
} from '@/content/partnerships'

export const metadata: Metadata = {
  title: 'About',
  description:
    'H & A Group of Companies is a growing Liberian business group built on integrity, reliability and long-term partnership. Meet our founders and read our vision and mission.',
}

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="About us"
        title="A growing Liberian business group"
        intro="Founded on the belief that businesses and organizations in Liberia should have access to reliable products, competitive sourcing opportunities, quality services, and dependable business partners."
      />

      <Section>
        <div className="max-w-3xl space-y-6">
          {ABOUT_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-body text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      {/* Vision and mission */}
      <section id="vision" className="bg-surface border-line scroll-mt-24 border-y py-16 sm:py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                Our vision
              </p>
              <blockquote className="font-display text-ink text-2xl leading-snug sm:text-3xl">
                {VISION_STATEMENT}
              </blockquote>
              <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
              <div className="mt-6 space-y-4">
                {VISION_DETAIL.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-body leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div id="mission" className="scroll-mt-24">
              <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                Our mission
              </p>
              <blockquote className="font-display text-ink text-2xl leading-snug sm:text-3xl">
                {MISSION_STATEMENT}
              </blockquote>
              <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
              <p className="font-body text-muted mt-6 text-sm font-semibold">
                We are committed to:
              </p>
              <ul className="mt-4 space-y-2.5">
                {MISSION_COMMITMENTS.map((commitment) => (
                  <li key={commitment} className="text-body flex gap-3 leading-relaxed">
                    <span className="text-accent shrink-0" aria-hidden="true">
                      &mdash;
                    </span>
                    {commitment}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Core values */}
      <Section id="values" eyebrow="Core values" title="What we hold ourselves to">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <Card key={value.name}>
              <h3 className="text-lg">{value.name}</h3>
              <p className="text-body mt-3 text-sm leading-relaxed">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Leadership */}
      <section id="leadership" className="bg-surface border-line scroll-mt-24 border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            Leadership
          </p>
          <h2 className="text-3xl leading-tight sm:text-4xl">Jointly led by its founders</h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <Card key={founder.name}>
                <div className="flex items-center gap-4">
                  <span
                    className="border-accent text-accent font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-full border text-lg font-semibold"
                    aria-hidden="true"
                  >
                    {founder.initials}
                  </span>
                  <div>
                    <h3 className="text-xl leading-snug">{founder.name}</h3>
                    <p className="font-body text-muted text-xs">{founder.credentials}</p>
                  </div>
                </div>
                <p className="font-body text-accent mt-5 text-sm font-semibold">
                  {founder.role}
                </p>
                <p className="text-body mt-4 text-sm leading-relaxed">{founder.bio}</p>
                <p className="font-body text-muted mt-6 text-xs font-semibold tracking-[0.14em] uppercase">
                  Leadership areas
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {founder.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="border-line text-muted font-body rounded-full border px-3 py-1 text-xs"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="border-line mt-12 max-w-3xl border-t pt-10">
            <p className="text-body leading-relaxed">{JOINT_LEADERSHIP.intro}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {JOINT_LEADERSHIP.areas.map((area) => (
                <li
                  key={area}
                  className="border-line bg-ground text-body font-body rounded-full border px-3 py-1.5 text-xs"
                >
                  {area}
                </li>
              ))}
            </ul>
            <p className="font-display text-ink mt-8 text-xl italic sm:text-2xl">
              {JOINT_LEADERSHIP.philosophy}
            </p>
          </div>
        </Container>
      </section>

      {/* Partnerships */}
      <Section
        id="partnerships"
        eyebrow="Partnerships"
        title="Strategic partnerships"
        intro={PARTNERSHIP_INTRO}
      >
        <p className="font-body text-muted text-sm font-semibold">
          We seek to build relationships with:
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {PARTNER_CATEGORIES.map((category) => (
            <li
              key={category}
              className="border-line bg-surface text-body font-body rounded-full border px-3 py-1.5 text-sm"
            >
              {category}
            </li>
          ))}
        </ul>

        <p className="font-display text-accent mt-10 text-lg tracking-wide">
          {PARTNERSHIP_BASIS}
        </p>

        {/* Heading is verbatim from the company profile. It is what stops four
            named organisations from reading as four delivered contracts. */}
        <div className="border-line mt-10 border-t pt-10">
          <h3 className="text-xl">Current and Future Partnerships</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {NAMED_PARTNERS.map((partner) => (
              <li
                key={partner}
                className="border-line bg-surface font-body text-ink rounded-lg border p-4 text-sm font-medium"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-body mt-10 max-w-3xl leading-relaxed">
          {PARTNERSHIP_INVITATION}
        </p>
      </Section>

      <CTABand
        heading="Interested in partnering with H & A?"
        body="We welcome conversations with manufacturers, suppliers, logistics companies, institutions and organizations who share our commitment to quality and reliability."
      />
    </main>
  )
}
