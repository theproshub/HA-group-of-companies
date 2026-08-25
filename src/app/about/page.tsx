import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import DocMarker from '@/components/DocMarker'
import Block from '@/components/Block'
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
        code="01"
        label="About us"
        title="A growing Liberian business group"
        intro="Founded on the belief that businesses and organizations in Liberia should have access to reliable products, competitive sourcing opportunities, quality services, and dependable business partners."
      />

      <Section>
        <div className="max-w-[64ch] space-y-6">
          {ABOUT_PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-ink-2 text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      {/* Vision and mission */}
      <section id="vision" className="bg-sheet border-rule scroll-mt-24 border-y py-16 sm:py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <div>
              <DocMarker code="02" label="Our vision" />
              <blockquote className="text-ink text-3xl leading-[1.05] font-bold tracking-[-0.03em] sm:text-4xl">
                {VISION_STATEMENT}
              </blockquote>
              <div className="mt-6 space-y-4">
                {VISION_DETAIL.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-ink-2 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div id="mission" className="scroll-mt-24">
              <DocMarker code="03" label="Our mission" />
              <blockquote className="text-ink text-3xl leading-[1.05] font-bold tracking-[-0.03em] sm:text-4xl">
                {MISSION_STATEMENT}
              </blockquote>
              <p className="data text-ink-3 mt-6 text-sm font-semibold">
                We are committed to:
              </p>
              <ul className="mt-4 space-y-2.5">
                {MISSION_COMMITMENTS.map((commitment) => (
                  <li key={commitment} className="text-ink-2 flex gap-3 leading-relaxed">
                    <span className="text-stamp shrink-0" aria-hidden="true">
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
      <Section id="values" code="04" label="Core values" title="What we hold ourselves to">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <Block key={value.name}>
              <h3 className="text-lg">{value.name}</h3>
              <p className="text-ink-2 mt-3 text-sm leading-relaxed">
                {value.description}
              </p>
            </Block>
          ))}
        </div>
      </Section>

      {/* Leadership */}
      <section id="leadership" className="bg-sheet border-rule scroll-mt-24 border-y py-16 sm:py-24">
        <Container>
          <DocMarker code="05" label="Leadership" />
          <h2 className="text-[length:var(--display-sm)]">Jointly led by its founders</h2>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <Block key={founder.name}>
                <div className="flex items-center gap-4">
                  <span
                    className="border-stamp text-stamp data flex h-14 w-14 shrink-0 items-center justify-center border text-lg font-semibold"
                    aria-hidden="true"
                  >
                    {founder.initials}
                  </span>
                  <div>
                    <h3 className="text-xl leading-snug">{founder.name}</h3>
                    <p className="data text-ink-3 text-xs">{founder.credentials}</p>
                  </div>
                </div>
                <p className="data text-stamp mt-5 text-sm font-semibold">
                  {founder.role}
                </p>
                <p className="text-ink-2 mt-4 text-sm leading-relaxed">{founder.bio}</p>
                <p className="data text-ink-3 mt-6 text-xs font-semibold tracking-[0.14em] uppercase">
                  Leadership areas
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {founder.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="border-rule text-ink-3 data border px-3 py-1 text-xs"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Block>
            ))}
          </div>

          <div className="border-rule mt-12 max-w-3xl border-t pt-10">
            <p className="text-ink-2 leading-relaxed">{JOINT_LEADERSHIP.intro}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {JOINT_LEADERSHIP.areas.map((area) => (
                <li
                  key={area}
                  className="border-rule bg-copy text-ink-2 data border px-3 py-1.5 text-xs"
                >
                  {area}
                </li>
              ))}
            </ul>
            <p className="text-ink mt-8 text-2xl leading-[1.1] font-bold tracking-[-0.03em] sm:text-3xl">
              {JOINT_LEADERSHIP.philosophy}
            </p>
          </div>
        </Container>
      </section>

      {/* Partnerships */}
      <Section
        id="partnerships"
        code="06"
        label="Partnerships"
        title="Strategic partnerships"
        intro={PARTNERSHIP_INTRO}
      >
        <p className="data text-ink-3 text-sm font-semibold">
          We seek to build relationships with:
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {PARTNER_CATEGORIES.map((category) => (
            <li
              key={category}
              className="border-rule bg-sheet text-ink-2 data border px-3 py-1.5 text-sm"
            >
              {category}
            </li>
          ))}
        </ul>

        <p className="data text-stamp mt-10 text-lg tracking-wide">
          {PARTNERSHIP_BASIS}
        </p>

        {/* Heading is verbatim from the company profile. It is what stops four
            named organisations from reading as four delivered contracts. */}
        <div className="border-rule mt-10 border-t pt-10">
          <h3 className="text-xl">Current and Future Partnerships</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {NAMED_PARTNERS.map((partner) => (
              <li
                key={partner}
                className="border-rule bg-sheet data text-ink border p-4 text-sm font-medium"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-ink-2 mt-10 max-w-[62ch] leading-relaxed">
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
