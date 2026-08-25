import type { Metadata } from 'next'
import { Mail, MapPin, MessageCircle, Phone, Globe } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Block from '@/components/Block'
import PageHero from '@/components/PageHero'
import WhatsAppLink from '@/components/WhatsAppLink'
import { CONTACT, SOCIALS, SITE_NAME } from '@/content/site'
import { toWhatsAppUrl, toTelHref } from '@/lib/phone'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact H & A Group of Companies in Central New Matadi, Sinkor, Monrovia, Liberia. Reach us on WhatsApp at +231 77 616 1950 for sourcing, procurement and partnership inquiries.',
}

/**
 * There is deliberately no form on this page. The client chose a
 * marketing-only site; WhatsApp is the conversion path.
 */
export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        code="01"
        label="Contact"
        title="Tell us what you need. We help you source the solution."
        intro="For sourcing, procurement, supply, partnerships or other business inquiries, reach us directly. WhatsApp is the fastest way to get a response."
      />

      {/* Primary contact */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <Block className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <MessageCircle className="text-stamp h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl">Message us on WhatsApp</h2>
            </div>
            <p className="text-ink-2 mt-4 leading-relaxed">
              Send us the product, quantity, specifications, budget and delivery
              timeline you have in mind, and we will research suitable suppliers and
              come back to you with options.
            </p>
            <p className="data text-ink mt-6 text-2xl sm:text-3xl">
              {CONTACT.primaryPhone.display}
            </p>
            <div className="mt-6">
              <WhatsAppLink>Open WhatsApp chat</WhatsAppLink>
            </div>
          </Block>

          <Block>
            <div className="flex items-center gap-3">
              <Mail className="text-stamp h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl">Email</h2>
            </div>
            <p className="text-ink-2 mt-4 text-sm leading-relaxed">
              For formal inquiries, quotations and documentation.
            </p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="data text-stamp mt-4 inline-flex min-h-11 items-center text-sm break-all underline underline-offset-4 hover:opacity-80"
            >
              {CONTACT.email}
            </a>
          </Block>
        </div>
      </Section>

      {/* All lines, location, socials */}
      <section className="bg-sheet border-rule border-y py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <Phone className="text-stamp h-5 w-5" aria-hidden="true" />
                <h2 className="text-xl">Other lines</h2>
              </div>
              <ul className="mt-6 space-y-4">
                {CONTACT.otherPhones.map((phone) => (
                  <li key={phone.display} className="flex flex-wrap items-center gap-3">
                    <a
                      href={toTelHref(phone.display)}
                      className="data text-ink hover:text-stamp inline-flex min-h-11 items-center text-base transition-colors"
                    >
                      {phone.display}
                    </a>
                    {phone.whatsapp && (
                      <a
                        href={toWhatsAppUrl(phone.display, CONTACT.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-stamp text-stamp data inline-flex min-h-11 items-center border px-3 text-[11px] tracking-[0.12em] uppercase transition-colors hover:opacity-80"
                      >
                        WhatsApp
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <MapPin className="text-stamp h-5 w-5" aria-hidden="true" />
                <h2 className="text-xl">Head office</h2>
              </div>
              <address className="data text-ink-2 mt-6 text-base leading-relaxed not-italic">
                {SITE_NAME}
                <br />
                {CONTACT.headOffice}
              </address>

              <div className="mt-8 flex items-center gap-3">
                <Globe className="text-stamp h-5 w-5" aria-hidden="true" />
                <h3 className="text-lg">Sourcing operations</h3>
              </div>
              <p className="data text-ink-2 mt-4 text-base">
                {CONTACT.sourcingOperations}
              </p>
            </div>

            <div>
              <h2 className="text-xl">Follow H &amp; A</h2>
              <ul className="mt-6 space-y-3">
                {SOCIALS.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="data text-ink hover:text-stamp inline-flex min-h-11 flex-col justify-center transition-colors"
                    >
                      <span className="text-base">{social.platform}</span>
                      <span className="text-ink-3 text-xs">{social.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
