import { cn } from '@/lib/cn'

/**
 * Section marker. Previously carried a sequential reference code; the numbers
 * were removed at the client's request, so the device is now a solid stamp-red
 * block. That keeps it from collapsing back into a plain letterspaced eyebrow.
 */
export default function DocMarker({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <p className={cn('data flex items-center gap-3 text-xs', className)}>
      <span className="bg-stamp block size-2.5 shrink-0" aria-hidden="true" />
      <span className="text-ink-3 tracking-[0.16em] uppercase">{label}</span>
    </p>
  )
}
