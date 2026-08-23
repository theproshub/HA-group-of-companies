import type { SourcingStep } from '@/content/sourcing'

/**
 * Three decisions worth preserving through review:
 *  1. It is an <ol>. The visual numerals are aria-hidden; screen readers get
 *     real list semantics plus the sr-only "Step N:" prefix. The numbering must
 *     never exist only as decoration.
 *  2. The connecting rule stops at the last item — a line trailing past step 11
 *     into whitespace reads as a rendering bug.
 *  3. It never goes horizontal. Eleven steps cannot read side-by-side on a
 *     360px phone, so there is no horizontal variant at any breakpoint.
 */
export default function ProcessTimeline({
  steps,
}: {
  steps: readonly SourcingStep[]
}) {
  return (
    <ol className="relative">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        return (
          <li key={step.number} className="relative pb-12 pl-14 last:pb-0 sm:pl-20">
            {!isLast && (
              <span
                className="bg-line absolute top-11 bottom-0 left-[19px] w-px sm:left-[27px]"
                aria-hidden="true"
              />
            )}

            <span
              className="border-accent bg-surface text-accent font-display absolute top-0 left-0 flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold sm:h-14 sm:w-14 sm:text-lg"
              aria-hidden="true"
            >
              {step.number}
            </span>

            <div className="pt-1 sm:pt-3">
              <h3 className="text-xl sm:text-2xl">
                <span className="sr-only">Step {step.number}: </span>
                {step.title}
              </h3>
              <p className="text-body mt-3 leading-relaxed">{step.description}</p>

              {step.details && step.details.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {step.details.map((detail) => (
                    <li
                      key={detail}
                      className="border-line bg-surface text-muted font-body rounded-full border px-3 py-1.5 text-xs"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
