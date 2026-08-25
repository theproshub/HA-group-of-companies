import Link from 'next/link'
import Container from './Container'
import ShippingMark from './ShippingMark'
import {
  NAV_ITEMS,
  CONTACT,
  SOCIALS,
  SITE_NAME,
  SECTORS_LINE,
  VALUES_LINE,
} from '@/content/site'
import { toTelHref } from '@/lib/phone'

/** Set as a document colophon: the mark, then the particulars, then the seal. */
export default function Footer() {
  return (
    <footer className="border-ink bg-copy border-t-2">
      <Container>
        <div className="grid gap-x-12 gap-y-12 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ShippingMark
              size="sm"
              lines={[
                { label: 'Mark', value: 'H & A' },
                { label: 'Office', value: CONTACT.headOffice },
                { label: 'Operations', value: CONTACT.sourcingOperations },
              ]}
            />
            <p className="data text-ink-3 mt-5 text-[11px] leading-relaxed tracking-[0.12em] uppercase">
              {SECTORS_LINE}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="data text-ink-3 text-[11px] tracking-[0.18em] uppercase">
              Contents
            </h2>
            <ul className="data mt-3 text-xs">
              {NAV_ITEMS.map((item, index) => (
                <li key={item.href} className="flex gap-3">
                  <span className="text-rule-strong" aria-hidden="true">
                    {String(index).padStart(2, '0')}
                  </span>
                  <Link
                    href={item.href}
                    className="text-ink-2 hover:text-stamp inline-flex min-h-11 items-center tracking-[0.08em] uppercase transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="data text-ink-3 text-[11px] tracking-[0.18em] uppercase">
              Contact
            </h2>
            <address className="data mt-3 text-xs not-italic">
              <p>
                <a
                  href={toTelHref(CONTACT.primaryPhone.display)}
                  className="text-ink-2 hover:text-stamp inline-flex min-h-11 items-center transition-colors"
                >
                  {CONTACT.primaryPhone.display}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-ink-2 hover:text-stamp inline-flex min-h-11 items-center break-all transition-colors"
                >
                  {CONTACT.email}
                </a>
              </p>
            </address>
          </div>

          <div className="lg:col-span-2">
            <h2 className="data text-ink-3 text-[11px] tracking-[0.18em] uppercase">
              Follow
            </h2>
            <ul className="data mt-3 text-xs">
              {SOCIALS.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-2 hover:text-stamp inline-flex min-h-11 items-center tracking-[0.08em] uppercase transition-colors"
                  >
                    {social.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-rule data flex flex-wrap items-baseline justify-between gap-4 border-t py-6 text-[11px] tracking-[0.14em] uppercase">
          <p className="text-stamp">{VALUES_LINE}</p>
          <p className="text-ink-3">
            &copy; {new Date().getFullYear()} {SITE_NAME}
          </p>
        </div>
      </Container>
    </footer>
  )
}
