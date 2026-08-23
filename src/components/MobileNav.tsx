'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { NAV_ITEMS } from '@/content/site'

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="border-ink text-ink inline-flex h-9 w-9 items-center justify-center border-2"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className="border-ink bg-sheet absolute inset-x-0 top-full border-b-2"
        >
          <nav aria-label="Mobile" className="data flex flex-col px-5 py-2 sm:px-8">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'border-rule flex gap-3 border-b py-3 text-xs tracking-[0.12em] uppercase last:border-b-0',
                    active ? 'text-stamp' : 'text-ink-2',
                  )}
                >
                  <span className="text-rule-strong" aria-hidden="true">
                    {String(NAV_ITEMS.indexOf(item)).padStart(2, '0')}
                  </span>
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </div>
  )
}
