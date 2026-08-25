import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import DocMarker from '@/components/DocMarker'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import ConsignmentSchedule from '@/components/ConsignmentSchedule'
import TradeLane from '@/components/TradeLane'
import WhatsAppLink from '@/components/WhatsAppLink'
import {
  SOURCING_INTRO,
  SOURCING_CHALLENGES,
  SOURCING_SERVICES,
  SOURCING_STEPS,
  SOURCING_GOAL,
} from '@/content/sourcing'

export const metadata: Metadata = {
  title: 'Sourcing & Supply',
  description:
    'H & A coordinates international sourcing for organizations in Liberia — supplier research, price negotiation, quality control, shipping and delivery, in eleven transparent steps.',
}

export default function SourcingPage() {
  return (
    <main id="main">
      <PageHero
        code="01"
        label="Our core business"
        title="International sourcing & supply"
        intro={SOURCING_INTRO}
      />

      {/* The problem */}
      <Section
        code="02"
        label="The challenge"
        title="Finding the right supplier abroad is difficult"
        intro="Issues such as these can create significant difficulties for businesses and organizations sourcing internationally. H & A helps simplify the process."
      >
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SOURCING_CHALLENGES.map((challenge) => (
            <li
              key={challenge}
              className="border-rule bg-sheet data text-ink-2 border p-4 text-sm"
            >
              {challenge}
            </li>
          ))}
        </ul>
      </Section>

      {/* Services */}
      <section className="bg-sheet border-rule border-y py-16 sm:py-24">
        <Container>
          <DocMarker code="03" label="What we coordinate" />
          <h2 className="max-w-[20ch] text-[length:var(--display-sm)]">
            Thirteen parts of the sourcing job, handled
          </h2>
          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOURCING_SERVICES.map((service) => (
              <li
                key={service}
                className="border-rule text-ink-2 data border-b pb-3 text-sm"
              >
                {service}
              </li>
            ))}
          </ul>
          <p className="text-ink-2 mt-10 max-w-[62ch] leading-relaxed">
            Our objective is to provide customers with a professional and reliable
            sourcing experience from initial request to final delivery.
          </p>
        </Container>
      </section>

      {/* The eleven steps */}
      <Section
        id="process"
        code="04"
        label="How it works"
        title="Our sourcing process, step by step"
        intro="Our sourcing process is designed to provide customers with transparency and confidence."
      >
        <TradeLane className="mb-20" />

        <ConsignmentSchedule steps={SOURCING_STEPS} />

        <div className="border-rule mt-16 border-t pt-10">
          <p className="text-ink max-w-[24ch] text-4xl leading-[1.05] font-bold tracking-[-0.03em] sm:text-5xl">
            {SOURCING_GOAL}
          </p>
          <div className="mt-8">
            <WhatsAppLink>Tell us what you need</WhatsAppLink>
          </div>
        </div>
      </Section>

      <CTABand />
    </main>
  )
}
