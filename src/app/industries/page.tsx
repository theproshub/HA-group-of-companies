import type { Metadata } from 'next'
import Section from '@/components/Section'
import Block from '@/components/Block'
import PageHero from '@/components/PageHero'
import CTABand from '@/components/CTABand'
import { INDUSTRIES } from '@/content/industries'
import { INDUSTRY_ART } from '@/content/pictograms'
import Pictogram from '@/components/Pictogram'

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'H & A serves education, agriculture, retail and wholesale, corporate and office, construction, events and hospitality, clothing and sports, and development organizations in Liberia.',
}

export default function IndustriesPage() {
  return (
    <main id="main">
      <PageHero
        code="01"
        label="Industries"
        title="Sectors we serve"
        intro="H & A is positioned to serve a wide range of industries and organizations. The products listed below indicate the kinds of solutions we can source for each sector."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {INDUSTRIES.map((industry) => (
            <Block key={industry.slug} id={industry.slug} className="scroll-mt-28">
              <div>
                <Pictogram
                  name={INDUSTRY_ART[industry.slug]}
                  className="text-stamp mb-6 size-14"
                />
                <h2 className="text-2xl leading-snug">{industry.name}</h2>
                <p className="text-ink-2 mt-3 leading-relaxed">{industry.blurb}</p>
                {/* "Potential solutions" repeats the profile's own hedge. Do not
                    change to "Products we supply" — the company has one delivered
                    project and cannot yet claim a catalogue. */}
                <p className="data text-ink-3 mt-6 text-xs font-semibold tracking-[0.14em] uppercase">
                  Potential solutions
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {industry.products.map((product) => (
                    <li
                      key={product}
                      className="border-rule bg-copy text-ink-2 data border px-3 py-1.5 text-xs"
                    >
                      {product}
                    </li>
                  ))}
                </ul>
              </div>
            </Block>
          ))}
        </div>
      </Section>

      <CTABand
        heading="Sourcing something for your sector?"
        body="Tell us the product, quantity and specifications you need, and we will research suitable suppliers and come back to you with options."
      />
    </main>
  )
}
