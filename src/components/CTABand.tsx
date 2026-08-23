import Link from 'next/link'
import Container from './Container'
import WhatsAppLink from './WhatsAppLink'
import { CONTACT } from '@/content/site'

export default function CTABand({
  heading = 'Tell us what you need. We help you source the solution.',
  body = 'For sourcing, procurement, supply, partnerships or other business inquiries, reach us directly on WhatsApp or by email.',
}: {
  heading?: string
  body?: string
}) {
  return (
    // Fixed dark hex rather than bg-ink: `ink` inverts to near-white in dark
    // mode, which would leave white text on a white band. A permanently dark
    // CTA band is a design choice, so it opts out of theming.
    <section className="bg-[#0B1F3A] py-16 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <h2 className="text-3xl leading-tight text-white sm:text-4xl">{heading}</h2>
          <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />
          <p className="mt-6 text-lg leading-relaxed text-white/75">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppLink />
            <Link
              href="/contact"
              className="font-body rounded-md border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              All contact details
            </Link>
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-body text-sm text-white/75 underline underline-offset-4 transition-colors hover:text-white"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
