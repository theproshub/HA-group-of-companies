import { cn } from '@/lib/cn'

/**
 * The site's signature element.
 *
 * Every carton in a consignment carries a stencilled mark identifying the
 * consignee, destination, carton range and country of origin. It is the one
 * artifact that belongs to a company that physically moves goods, and nothing
 * else. Used large in the hero, compact in the footer.
 */
export default function ShippingMark({
  lines,
  size = 'lg',
  className,
}: {
  lines: readonly { label?: string; value: string }[]
  size?: 'sm' | 'lg'
  className?: string
}) {
  return (
    <div
      className={cn(
        'border-ink bg-sheet border-2',
        size === 'lg' ? 'p-6 sm:p-8' : 'p-4',
        className,
      )}
    >
      <dl className="data">
        {lines.map((line, index) => (
          <div
            key={line.value}
            className={cn(
              'flex items-baseline gap-4',
              index > 0 && 'border-rule mt-3 border-t pt-3',
            )}
          >
            {line.label && (
              <dt
                className={cn(
                  'text-ink-3 shrink-0 tracking-[0.14em] uppercase',
                  size === 'lg' ? 'w-24 text-[10px] sm:w-28 sm:text-xs' : 'w-20 text-[9px]',
                )}
              >
                {line.label}
              </dt>
            )}
            <dd
              className={cn(
                'text-ink font-medium tracking-[0.06em] uppercase',
                size === 'lg' ? 'text-base sm:text-xl' : 'text-xs',
                !line.label && 'w-full',
              )}
            >
              {line.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
