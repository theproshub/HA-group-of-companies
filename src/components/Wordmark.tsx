import { cn } from '@/lib/cn'
import { SITE_NAME } from '@/content/site'

/** Set as a stencilled consignee mark rather than a logotype. */
export default function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)} aria-label={SITE_NAME}>
      <span className="border-ink text-ink data border-2 px-2 py-1 text-lg leading-none font-medium tracking-[0.08em]">
        H&amp;A
      </span>
      <span className="data text-ink-3 hidden text-[11px] leading-[1.35] tracking-[0.18em] uppercase sm:block">
        Group of
        <br />
        Companies
      </span>
    </span>
  )
}
