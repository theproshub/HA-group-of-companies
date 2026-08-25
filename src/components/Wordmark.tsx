import Image from 'next/image'
import { cn } from '@/lib/cn'
import { SITE_NAME } from '@/content/site'
import logo from '../../public/halogo.png'

/**
 * The official H & A mark, held at the same footprint the previous typographic
 * lockup occupied (~30px tall) so the header geometry is unchanged.
 *
 * Imported statically rather than referenced by path so Next can read the
 * intrinsic dimensions at build time, reserve the box, and avoid layout shift.
 * The source PNG is 1637x961 and 1.28 MB; next/image serves a resized WebP or
 * AVIF at the density actually needed, so the original never reaches a phone.
 *
 * `alt` is empty because the wrapping link in Header carries an aria-label —
 * a filled alt here would announce the company name twice.
 */
export default function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <Image
        src={logo}
        alt=""
        priority
        sizes="(max-width: 640px) 52px, 62px"
        className="h-[30px] w-auto sm:h-9"
      />
      <span className="data text-ink-3 hidden text-[11px] leading-[1.35] tracking-[0.18em] uppercase sm:block">
        Group of
        <br />
        Companies
      </span>
      <span className="sr-only">{SITE_NAME}</span>
    </span>
  )
}
