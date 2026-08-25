import { cn } from '@/lib/cn'
import Container from './Container'
import DocMarker from './DocMarker'

/**
 * Vertical rhythm is deliberately uneven — `tight`, `normal` and `open` exist so
 * sections can breathe differently. A single uniform padding scale across every
 * section is one of the clearest tells of a templated page.
 */
const RHYTHM = {
  tight: 'py-12 sm:py-16',
  normal: 'py-20 sm:py-28',
  open: 'py-28 sm:py-40',
} as const

export default function Section({
  children,
  code,
  label,
  title,
  intro,
  id,
  rhythm = 'normal',
  className,
}: {
  children?: React.ReactNode
  code?: string
  label?: string
  title?: string
  intro?: string
  id?: string
  rhythm?: keyof typeof RHYTHM
  className?: string
}) {
  const hasHead = Boolean((code && label) || title || intro)
  return (
    <section
      id={id}
      className={cn(RHYTHM[rhythm], id && 'scroll-mt-24', className)}
    >
      <Container>
        {hasHead && (
          <>
            {code && label && <DocMarker code={code} label={label} className="mb-8" />}
            {/* Title anchors hard left. Asymmetry comes from the summary sitting
                off in the right-hand columns, not from indenting the heading —
                a short centred-looking title reads as an accident. */}
            <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
              {title && (
                <h2 className="text-[length:var(--display-md)] lg:col-span-7">
                  {title}
                </h2>
              )}
              {intro && (
                <p
                  className={cn(
                    'text-ink-2 max-w-[62ch] text-lg leading-relaxed',
                    title ? 'lg:col-span-5 lg:self-end' : 'max-w-[58ch] lg:col-span-8',
                  )}
                >
                  {intro}
                </p>
              )}
            </div>
          </>
        )}
        {children && <div className={cn(hasHead && 'mt-16')}>{children}</div>}
      </Container>
    </section>
  )
}
