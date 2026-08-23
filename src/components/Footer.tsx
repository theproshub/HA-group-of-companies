import Link from 'next/link'
import Container from './Container'
import {
  NAV_ITEMS,
  CONTACT,
  SOCIALS,
  SITE_NAME,
  SECTORS_LINE,
  VALUES_LINE,
  TAGLINE,
} from '@/content/site'
import { toTelHref } from '@/lib/phone'

export default function Footer() {
  return (
    // Fixed dark hex rather than bg-ink, for the same reason as CTABand.
    // border-t separates the footer from CTABand, which shares the same dark
    // hex — without it the two merge into one block and the CTA loses weight.
    <footer className="border-t border-white/10 bg-[#0B1F3A] text-white/70">
      <Container>
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-2xl leading-none font-semibold text-white">
              H<span className="text-accent px-0.5 italic">&amp;</span>A
            </p>
            <p className="font-body mt-4 text-sm leading-relaxed">{TAGLINE}</p>
            <p className="font-body mt-4 text-xs leading-relaxed text-white/50">
              {SECTORS_LINE}
            </p>
          </div>

          <div>
            <h2 className="font-body text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-sm transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-body text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Contact
            </h2>
            <address className="font-body mt-4 space-y-2.5 text-sm not-italic">
              <p>{CONTACT.headOffice}</p>
              <p>
                <a
                  href={toTelHref(CONTACT.primaryPhone.display)}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT.primaryPhone.display}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="font-body text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Follow
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SOCIALS.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm transition-colors hover:text-white"
                  >
                    {social.platform}
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-body mt-6 text-xs leading-relaxed text-white/50">
              Sourcing operations
              <br />
              {CONTACT.sourcingOperations}
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <p className="font-body text-accent text-xs tracking-wide">{VALUES_LINE}</p>
          <p className="font-body mt-3 text-xs text-white/50">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
