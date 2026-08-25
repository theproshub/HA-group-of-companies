import Link from 'next/link'
import Container from './Container'
import Wordmark from './Wordmark'
import WhatsAppLink from './WhatsAppLink'
import MobileNav from './MobileNav'
import { NAV_ITEMS, SITE_NAME, CONTACT } from '@/content/site'

export default function Header() {
  return (
    <header className="border-ink bg-copy sticky top-0 z-50 border-b-2">
      {/* Operations strip — the routing line, the way a document header states
          its origin and destination. Text comes verbatim from the profile. */}
      <div data-ops-strip className="border-rule border-b">
        <Container>
          <p className="data text-ink-3 py-1.5 text-[11px] tracking-[0.18em] uppercase">
            {CONTACT.sourcingOperations}
          </p>
        </Container>
      </div>

      <Container>
        <div className="flex h-16 items-center justify-between gap-6 sm:h-[68px]">
          <Link
            href="/"
            aria-label={`${SITE_NAME} — home`}
            className="flex min-h-11 shrink-0 items-center"
          >
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="data flex items-center gap-6 text-[11px] tracking-[0.12em] uppercase">
              {NAV_ITEMS.filter((item) => item.href !== '/').map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-2 hover:text-stamp inline-flex min-h-11 items-center transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Visible at every width: WhatsApp is the site's only conversion
                path, and most of the audience is on small phones. */}
            <WhatsAppLink className="px-3 py-2 text-[11px] sm:px-4 sm:py-2.5 sm:text-xs">
              WhatsApp
            </WhatsAppLink>
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  )
}
