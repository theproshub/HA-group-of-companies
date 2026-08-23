import type { Metadata } from 'next'
import ProcessTimeline from '@/components/ProcessTimeline'
import { SOURCING_STEPS } from '@/content/sourcing'
import Section from '@/components/Section'

export const metadata: Metadata = { title: 'Sourcing' }

export default function SourcingPage() {
  return (
    <main id="main">
      <Section eyebrow="How it works" title="Our sourcing process">
        <ProcessTimeline steps={SOURCING_STEPS} />
      </Section>
    </main>
  )
}
