import { cn } from '@/lib/cn'

/**
 * Wider than the usual centred marketing column, and paired with the 12-column
 * grid so content can sit off-centre rather than always being poured into the
 * middle of the page.
 *
 * The cap steps up on large displays. Holding 1440px on a 2560px monitor left
 * 560px of dead gutter each side; on an ultrawide it was 1000px.
 */
export default function Container({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12',
        'min-[1800px]:max-w-[1680px] min-[2400px]:max-w-[1880px] min-[1800px]:px-16',
        className,
      )}
    >
      {children}
    </div>
  )
}
