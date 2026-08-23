import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import ProcessTimeline from '@/components/ProcessTimeline'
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
        eyebrow="Our core business"
        title="International sourcing & supply"
        intro={SOURCING_INTRO}
      />

      {/* The problem */}
      <Section
        eyebrow="The challenge"
        title="Finding the right supplier abroad is difficult"
        intro="Issues such as these can create significant difficulties for businesses and organizations sourcing internationally. H & A helps simplify the process."
      >
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SOURCING_CHALLENGES.map((challenge) => (
            <li
              key={challenge}
              className="border-line bg-surface font-body text-body rounded-lg border p-4 text-sm"
            >
              {challenge}
            </li>
          ))}
        </ul>
      </Section>

      {/* Services */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            What we coordinate
          </p>
          <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Thirteen parts of the sourcing job, handled
          </h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOURCING_SERVICES.map((service) => (
              <li
                key={service}
                className="border-line text-body font-body border-b pb-3 text-sm"
              >
                {service}
              </li>
            ))}
          </ul>
          <p className="text-body mt-10 max-w-3xl leading-relaxed">
            Our objective is to provide customers with a professional and reliable
            sourcing experience from initial request to final delivery.
          </p>
        </Container>
      </section>

      {/* The eleven steps */}
      <Section
        id="process"
        eyebrow="How it works"
        title="Our sourcing process, step by step"
        intro="Our sourcing process is designed to provide customers with transparency and confidence."
      >
        <ProcessTimeline steps={SOURCING_STEPS} />

        <div className="border-line mt-16 border-t pt-10">
          <p className="font-display text-ink text-2xl leading-snug sm:text-3xl">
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
