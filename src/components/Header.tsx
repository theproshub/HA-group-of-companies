import Link from 'next/link'
import Container from './Container'
import Wordmark from './Wordmark'
import WhatsAppLink from './WhatsAppLink'
import MobileNav from './MobileNav'
import { NAV_ITEMS, SITE_NAME } from '@/content/site'

export default function Header() {
  return (
    <header className="border-line bg-ground/95 sticky top-0 z-50 border-b backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <Link href="/" aria-label={`${SITE_NAME} — home`} className="shrink-0">
            <Wordmark />
          </Link>

          {/* Home is dropped on desktop because the wordmark already links home;
              the mobile panel keeps it, where the wordmark reads less as a button. */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV_ITEMS.filter((item) => item.href !== '/').map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-body hover:text-accent text-sm font-medium transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Visible at every width: WhatsApp is the site's only conversion
                path, and hiding it on small phones would remove the primary CTA
                for most of the audience. */}
            <WhatsAppLink className="px-3.5 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm">
              WhatsApp
            </WhatsAppLink>
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  )
}
