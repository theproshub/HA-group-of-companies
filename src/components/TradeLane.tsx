import { cn } from '@/lib/cn'

/**
 * The physical journey of a consignment, mapped onto the eleven sourcing
 * stages. Built from real elements rather than an image: it stays legible at
 * any width, scales without blurring, weighs nothing on a slow connection, and
 * every label is readable text rather than pixels.
 *
 * Node labels are deliberately generic freight terms. The company profile says
 * only "China" — naming a specific city or port would be invented detail.
 *
 * Stage ranges are derived from the step names in @/content/sourcing: nothing
 * physically moves until procurement at stage 07.
 */
type Leg = {
  label: string
  detail: string
  stages: string
  kind: 'land' | 'sea'
}

const LEGS: readonly Leg[] = [
  { label: 'Origin', detail: 'Supplier — China / International', stages: '07–08', kind: 'land' },
  { label: 'Port of loading', detail: 'Cargo booked and loaded', stages: '09', kind: 'land' },
  { label: 'Ocean freight', detail: 'In transit', stages: '09', kind: 'sea' },
  { label: 'Port of discharge', detail: 'Liberia', stages: '09', kind: 'land' },
  { label: 'Delivery', detail: 'Agreed destination', stages: '10–11', kind: 'land' },
] as const

/**
 * Stretching a single long wave across the leg flattened it into one wobble.
 * Eight tight cycles keep a wave reading as water once the SVG is scaled to
 * whatever width the column happens to be.
 */
const WAVE_CYCLES = 8
const WAVE_PATH =
  'M0 8' +
  Array.from({ length: WAVE_CYCLES }, () => 'c1.3-4 2.7-4 4 0s2.7 4 4 0').join('')

function Wave() {
  return (
    <svg
      viewBox={`0 0 ${WAVE_CYCLES * 8} 16`}
      className="text-stamp h-4 w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d={WAVE_PATH} />
    </svg>
  )
}

export default function TradeLane({ className }: { className?: string }) {
  return (
    <figure className={cn('border-ink border-t-2 pt-8', className)}>
      <figcaption className="data text-ink-3 mb-8 text-[11px] tracking-[0.16em] uppercase">
        Stages 01–06 complete before any cargo moves — request, research,
        supplier comparison, quotation and confirmation
      </figcaption>

      <ol className="grid gap-x-4 gap-y-0 lg:grid-cols-5">
        {LEGS.map((leg, index) => (
          <li key={leg.label} className="relative flex gap-4 lg:block">
            {/* Connector: runs vertically between stacked legs, horizontally
                once the legs sit in a row. items-stretch is what gives the
                1px rule its height on mobile — items-center collapses it. */}
            <div className="flex shrink-0 flex-col items-center lg:h-4 lg:w-full lg:flex-row lg:items-center">
              <span
                className={cn(
                  'border-ink bg-sheet block size-3 shrink-0 border-2',
                  leg.kind === 'sea' && 'bg-stamp border-stamp',
                )}
                aria-hidden="true"
              />
              {index < LEGS.length - 1 && (
                <span
                  className="flex flex-1 items-stretch justify-center self-stretch lg:h-4 lg:w-full lg:flex-none lg:items-center lg:self-auto"
                  aria-hidden="true"
                >
                  {leg.kind === 'sea' ? (
                    <>
                      <span className="bg-stamp w-px lg:hidden" />
                      <span className="hidden w-full lg:block">
                        <Wave />
                      </span>
                    </>
                  ) : (
                    <span className="bg-rule w-px lg:h-px lg:w-full" />
                  )}
                </span>
              )}
            </div>

            <div className="pb-10 lg:pt-5 lg:pb-0">
              <p className="data text-stamp text-xs">{leg.stages}</p>
              <h3 className="mt-2 text-lg leading-tight">{leg.label}</h3>
              <p className="text-ink-2 mt-1.5 text-sm leading-snug">{leg.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}
