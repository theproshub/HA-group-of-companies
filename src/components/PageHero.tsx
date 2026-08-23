import Container from './Container'

export default function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string
  title: string
  intro?: string
}) {
  return (
    <header className="border-line border-b pt-16 pb-14 sm:pt-24 sm:pb-20">
      <Container>
        <p className="font-body text-accent mb-4 text-xs font-semibold tracking-[0.18em] uppercase">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="text-body mt-6 max-w-2xl text-lg leading-relaxed">{intro}</p>
        )}
      </Container>
    </header>
  )
}
