import { cn } from '@/lib/cn'

/**
 * A status stamp, drawn as an impression rather than a UI badge — double rule,
 * slight rotation, stamp ink. Used for project status, where the status is a
 * fact about a record rather than a piece of interface state.
 */
export default function StampImpression({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'border-stamp text-stamp data inline-flex -rotate-3 items-center border-2 px-3 py-1.5 text-[11px] tracking-[0.2em] uppercase',
        'shadow-[inset_0_0_0_1px_var(--copy),0_0_0_1px_var(--stamp)]',
        className,
      )}
    >
      {children}
    </span>
  )
}
