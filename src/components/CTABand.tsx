import Link from 'next/link'
import Container from './Container'
import WhatsAppLink from './WhatsAppLink'
import { CONTACT } from '@/content/site'

/**
 * Inverted to ink rather than a decorative dark band: this is the endorsement
 * block at the foot of a document, where the instruction to act is stamped.
 */
export default function CTABand({
  heading = 'Tell us what you need. We help you source the solution.',
  body = 'For sourcing, procurement, supply, partnerships or other business inquiries, reach us directly on WhatsApp or by email.',
}: {
  heading?: string
  body?: string
}) {
  return (
    <section className="bg-ink text-copy py-20 sm:py-28">
      <Container>
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-copy text-[length:var(--display-md)]">{heading}</h2>
          </div>
          <div className="lg:col-span-5 lg:pt-2">
            <p className="text-copy/70 leading-relaxed">{body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppLink />
              <Link
                href="/contact"
                className="data border-copy/40 hover:bg-copy/10 inline-flex min-h-11 items-center border-2 px-4 py-2.5 text-xs tracking-[0.12em] uppercase transition-colors"
              >
                All contact details
              </Link>
            </div>
            <a
              href={`mailto:${CONTACT.email}`}
              className="data text-copy/60 hover:text-copy mt-3 inline-flex min-h-11 items-center text-xs underline underline-offset-4 transition-colors"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
