import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Card from '@/components/Card'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import { DIVISIONS, DIVISIONS_NOTE } from '@/content/divisions'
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
        eyebrow="What we do"
        title="A diversified group, built around sourcing"
        intro="H & A operates as a diversified business group with a primary focus on sourcing and supply, while developing additional divisions based on market opportunities."
      />

      <Section>
        <div className="space-y-6">
          {DIVISIONS.map((division, index) => (
            <Card key={division.slug}>
              <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
                <p
                  className="font-display text-accent/40 text-4xl leading-none sm:text-5xl"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </p>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl leading-snug">{division.name}</h2>
                    <span
                      className={
                        division.status === 'core'
                          ? 'border-accent text-accent font-body rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase'
                          : 'border-line text-muted font-body rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase'
                      }
                    >
                      {division.status === 'core' ? 'Core business' : 'Developing'}
                    </span>
                  </div>
                  <p className="text-body mt-4 leading-relaxed">{division.description}</p>
                  {division.status === 'core' && (
                    <Link
                      href="/sourcing"
                      className="font-body text-accent mt-5 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                    >
                      See our sourcing process
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <p className="text-muted mt-10 max-w-3xl text-sm leading-relaxed italic">
          {DIVISIONS_NOTE}
        </p>
      </Section>

      {/* All nine reasons */}
      <section id="why" className="bg-surface border-line scroll-mt-24 border-y py-16 sm:py-24">
        <Container>
          <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            Why H &amp; A
          </p>
          <h2 className="max-w-3xl text-3xl leading-tight sm:text-4xl">
            Nine reasons organizations work with us
          </h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_POINTS.map((point) => (
              <div key={point.number}>
                <p
                  className="font-display text-accent/40 text-3xl leading-none"
                  aria-hidden="true"
                >
                  {String(point.number).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-lg leading-snug">{point.title}</h3>
                <p className="text-body mt-2 text-sm leading-relaxed">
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
