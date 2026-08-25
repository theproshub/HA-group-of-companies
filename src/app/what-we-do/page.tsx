import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import DocMarker from '@/components/DocMarker'
import Block from '@/components/Block'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import { DIVISIONS, DIVISIONS_NOTE } from '@/content/divisions'
import { DIVISION_ART } from '@/content/pictograms'
import Pictogram from '@/components/Pictogram'
import { WHY_POINTS } from '@/content/why'

export const metadata: Metadata = {
  title: 'What We Do',
  description:
    'H & A Group of Companies operates across international sourcing and supply, agricultural value addition, clothing and sportswear, event rentals, and trade ventures.',
}

export default function WhatWeDoPage() {
  return (
    <main id="main">
      <PageHero
        code="01"
        label="What we do"
        title="A diversified group, built around sourcing"
        intro="H & A operates as a diversified business group with a primary focus on sourcing and supply, while developing additional divisions based on market opportunities."
      />

      <Section>
        <div className="space-y-6">
          {DIVISIONS.map((division, index) => (
            <Block key={division.slug}>
              <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
                <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-3">
                  <Pictogram
                    name={DIVISION_ART[division.slug]}
                    className="text-stamp size-14 shrink-0"
                  />
                  <p className="data text-rule-strong text-sm" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl leading-snug">{division.name}</h2>
                    <span
                      className={
                        division.status === 'core'
                          ? 'border-stamp text-stamp data border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase'
                          : 'border-rule text-ink-3 data border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase'
                      }
                    >
                      {division.status === 'core' ? 'Core business' : 'Developing'}
                    </span>
                  </div>
                  <p className="text-ink-2 mt-4 leading-relaxed">{division.description}</p>
                  {division.status === 'core' && (
                    <Link
                      href="/sourcing"
                      className="data text-stamp mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                    >
                      See our sourcing process
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </Block>
          ))}
        </div>

        <p className="text-ink-3 mt-10 max-w-[62ch] text-sm leading-relaxed italic">
          {DIVISIONS_NOTE}
        </p>
      </Section>

      {/* All nine reasons */}
      <section id="why" className="bg-sheet border-rule scroll-mt-24 border-y py-16 sm:py-24">
        <Container>
          <DocMarker code="02" label="Why H &amp; A" />
          <h2 className="max-w-[20ch] text-[length:var(--display-sm)]">
            Nine reasons organizations work with us
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_POINTS.map((point) => (
              <div key={point.number}>
                <p
                  className="data text-rule-strong text-3xl leading-none"
                  aria-hidden="true"
                >
                  {String(point.number).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-lg leading-snug">{point.title}</h3>
                <p className="text-ink-2 mt-2 text-sm leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTABand />
    </main>
  )
}
