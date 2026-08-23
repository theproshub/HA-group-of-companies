import { cn } from '@/lib/cn'
import Container from './Container'

export default function Section({
  children,
  eyebrow,
  title,
  intro,
  id,
  rule = true,
  className,
}: {
  children?: React.ReactNode
  eyebrow?: string
  title?: string
  intro?: string
  id?: string
  rule?: boolean
  className?: string
}) {
  return (
    <section id={id} className={cn('py-16 sm:py-24', id && 'scroll-mt-20', className)}>
      <Container>
        {(eyebrow || title || intro) && (
          <div className="max-w-3xl">
            {eyebrow && (
              <p className="font-body text-accent mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-3xl leading-tight sm:text-4xl">{title}</h2>
            )}
            {rule && <div className="bg-accent mt-6 h-px w-16" aria-hidden="true" />}
            {intro && <p className="text-body mt-6 text-lg leading-relaxed">{intro}</p>}
          </div>
        )}
        {children && <div className={cn(title && 'mt-12')}>{children}</div>}
      </Container>
    </section>
  )
}
