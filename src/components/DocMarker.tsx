import { cn } from '@/lib/cn'

/**
 * Replaces the letterspaced-eyebrow-plus-decorative-rule pattern. This carries
 * information rather than ornament: a continuous section reference, the way a
 * clause is numbered in a contract or a schedule in a bill of lading.
 */
export default function DocMarker({
  code,
  label,
  className,
}: {
  code: string
  label: string
  className?: string
}) {
  return (
    <p className={cn('data flex items-baseline gap-3 text-xs', className)}>
      <span className="bg-stamp text-stamp-ink px-1.5 py-0.5 tracking-[0.12em]">
        {code}
      </span>
      <span className="text-ink-3 tracking-[0.16em] uppercase">{label}</span>
    </p>
  )
}
