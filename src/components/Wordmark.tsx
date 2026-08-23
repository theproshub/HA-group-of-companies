import { cn } from '@/lib/cn'
import { SITE_NAME } from '@/content/site'

export default function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-baseline gap-2', className)} aria-label={SITE_NAME}>
      <span className="font-display text-ink text-2xl leading-none font-semibold tracking-tight">
        H<span className="text-accent px-0.5 italic">&amp;</span>A
      </span>
      <span className="font-body text-muted hidden text-[10px] leading-tight tracking-[0.16em] uppercase sm:inline-block">
        Group of
        <br />
        Companies
      </span>
    </span>
  )
}
