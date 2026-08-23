import Container from './Container'
import DocMarker from './DocMarker'

/**
 * Set like the head of a document: reference marker, then the title at full
 * scale, with the summary held to a narrow measure alongside rather than
 * centred beneath.
 */
export default function PageHero({
  code,
  label,
  title,
  intro,
}: {
  code: string
  label: string
  title: string
  intro?: string
}) {
  return (
    <header className="border-rule border-b pt-14 pb-16 sm:pt-20 sm:pb-24">
      <Container>
        <DocMarker code={code} label={label} />
        <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <h1 className="text-5xl sm:text-7xl lg:col-span-8 lg:text-[5.5rem]">
            {title}
          </h1>
          {intro && (
            <p className="text-ink-2 self-end text-base leading-relaxed lg:col-span-4">
              {intro}
            </p>
          )}
        </div>
      </Container>
    </header>
  )
}
