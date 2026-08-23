import { cn } from '@/lib/cn'

/**
 * Line illustrations of the goods H & A actually deals in, so a reader can see
 * what a sector means rather than only read its name.
 *
 * Drawn as technical line work on a 48-unit grid — the register of a spec
 * sheet or a customs schedule, not a UI icon set. Everything is `currentColor`
 * and unfilled, so a single drawing works in both themes and at any size.
 *
 * These depict categories of goods. They are illustrations, never photographs,
 * and so cannot be mistaken for a record of work H & A has done.
 */
const ART = {
  // Shipping container — corrugated body with top and bottom rails.
  container: (
    <>
      <rect x="5" y="15" width="38" height="19" />
      <path d="M5 19h38M5 30h38M12 15v19M19 15v19M26 15v19M33 15v19" />
    </>
  ),
  // Produce crate with fruit above the slats.
  produce: (
    <>
      <rect x="8" y="26" width="32" height="14" />
      <path d="M8 33h32M20 26v14M28 26v14" />
      <circle cx="18" cy="18" r="7" />
      <circle cx="31" cy="20" r="5.5" />
      <path d="M18 11V7" />
    </>
  ),
  // Garment — shoulders, sleeves, body.
  garment: (
    <path d="M17 11l4-3h6l4 3 6 5-4 5-3-2v20H18V19l-3 2-4-5z" />
  ),
  // Stacking chair, seen from the side.
  chair: (
    <>
      <path d="M15 8h18v16H15z" />
      <path d="M11 24h26v6H11z" />
      <path d="M14 30v10M34 30v10" />
      <path d="M19 13h10" />
    </>
  ),
  // Two-way exchange — goods out, value back.
  exchange: (
    <>
      <path d="M10 19h24M29 14l5 5-5 5" />
      <path d="M38 29H14M19 24l-5 5 5 5" />
    </>
  ),
  // Open book.
  book: (
    <>
      <path d="M24 14v22" />
      <path d="M24 14c-4-3-10-3.5-14-2.5v20c4-1 10-.5 14 2.5" />
      <path d="M24 14c4-3 10-3.5 14-2.5v20c-4-1-10-.5-14 2.5" />
    </>
  ),
  // Storefront with awning.
  storefront: (
    <>
      <path d="M6 20l4-8h28l4 8z" />
      <path d="M9 20v20h30V20" />
      <path d="M20 40V29h8v11" />
    </>
  ),
  // Desk with monitor.
  desk: (
    <>
      <rect x="10" y="12" width="28" height="18" />
      <path d="M24 30v5M17 35h14" />
      <path d="M15 17h10" />
    </>
  ),
  // Coursed blockwork — reads as construction at any size, which a hard hat
  // did not: at 56px its dome and brim resolved into an unrelated shape.
  blockwork: (
    <>
      <path d="M8 14h32v8H8zM8 22h32v8H8zM8 30h32v8H8z" />
      <path d="M19 14v8M30 14v8" />
      <path d="M13 22v8M24 22v8M35 22v8" />
      <path d="M19 30v8M30 30v8" />
    </>
  ),
  // Palletised supplies.
  pallet: (
    <>
      <rect x="12" y="14" width="10" height="10" />
      <rect x="24" y="14" width="12" height="10" />
      <rect x="15" y="24" width="18" height="10" />
      <path d="M8 36h32M13 36v4M35 36v4" />
    </>
  ),
} as const

export type PictogramName = keyof typeof ART

export default function Pictogram({
  name,
  className,
  title,
}: {
  name: PictogramName
  className?: string
  /** Supply only when the drawing carries meaning no adjacent text already gives. */
  title?: string
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn('size-12', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {ART[name]}
    </svg>
  )
}
