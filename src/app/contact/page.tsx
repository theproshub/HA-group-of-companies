import type { Metadata } from 'next'
import { Mail, MapPin, MessageCircle, Phone, Globe } from 'lucide-react'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Card from '@/components/Card'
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
        eyebrow="Contact"
        title="Tell us what you need. We help you source the solution."
        intro="For sourcing, procurement, supply, partnerships or other business inquiries, reach us directly. WhatsApp is the fastest way to get a response."
      />

      {/* Primary contact */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <MessageCircle className="text-accent h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl">Message us on WhatsApp</h2>
            </div>
            <p className="text-body mt-4 leading-relaxed">
              Send us the product, quantity, specifications, budget and delivery
              timeline you have in mind, and we will research suitable suppliers and
              come back to you with options.
            </p>
            <p className="font-display text-ink mt-6 text-2xl sm:text-3xl">
              {CONTACT.primaryPhone.display}
            </p>
            <div className="mt-6">
              <WhatsAppLink>Open WhatsApp chat</WhatsAppLink>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <Mail className="text-accent h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl">Email</h2>
            </div>
            <p className="text-body mt-4 text-sm leading-relaxed">
              For formal inquiries, quotations and documentation.
            </p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-body text-accent mt-6 inline-block text-sm break-all underline underline-offset-4 hover:opacity-80"
            >
              {CONTACT.email}
            </a>
          </Card>
        </div>
      </Section>

      {/* All lines, location, socials */}
      <section className="bg-surface border-line border-y py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <Phone className="text-accent h-5 w-5" aria-hidden="true" />
                <h2 className="text-xl">Other lines</h2>
              </div>
              <ul className="mt-6 space-y-4">
                {CONTACT.otherPhones.map((phone) => (
                  <li key={phone.display} className="flex flex-wrap items-center gap-3">
                    <a
                      href={toTelHref(phone.display)}
                      className="font-body text-ink hover:text-accent text-base transition-colors"
                    >
                      {phone.display}
                    </a>
                    {phone.whatsapp && (
                      <a
                        href={toWhatsAppUrl(phone.display, CONTACT.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-accent text-accent font-body rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors hover:opacity-80"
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
                <MapPin className="text-accent h-5 w-5" aria-hidden="true" />
                <h2 className="text-xl">Head office</h2>
              </div>
              <address className="font-body text-body mt-6 text-base leading-relaxed not-italic">
                {SITE_NAME}
                <br />
                {CONTACT.headOffice}
              </address>

              <div className="mt-8 flex items-center gap-3">
                <Globe className="text-accent h-5 w-5" aria-hidden="true" />
                <h3 className="text-lg">Sourcing operations</h3>
              </div>
              <p className="font-body text-body mt-4 text-base">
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
                      className="font-body text-ink hover:text-accent inline-flex flex-col transition-colors"
                    >
                      <span className="text-base">{social.platform}</span>
                      <span className="text-muted text-xs">{social.handle}</span>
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
