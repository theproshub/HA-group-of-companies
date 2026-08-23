import { cn } from '@/lib/cn'

/**
 * Wider than the usual centred marketing column, and paired with the 12-column
 * grid below so content can sit off-centre rather than always being poured
 * into the middle of the page.
 */
export default function Container({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12', className)}>
      {children}
    </div>
  )
}
