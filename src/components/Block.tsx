import { cn } from '@/lib/cn'

/**
 * Square-cornered ruled block, replacing the rounded card. Reads as a field on
 * a form rather than a UI card.
 */
export default function Block({
  children,
  className,
  id,
  tone = 'sheet',
}: {
  children: React.ReactNode
  className?: string
  id?: string
  tone?: 'sheet' | 'plain'
}) {
  return (
    <div
      id={id}
      className={cn(
        'border-rule h-full border p-6 sm:p-8',
        tone === 'sheet' ? 'bg-sheet' : 'bg-transparent',
        className,
      )}
    >
      {children}
    </div>
  )
}
