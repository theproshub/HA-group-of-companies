import type { SourcingStep } from '@/content/sourcing'

/**
 * The eleven sourcing stages, set as a schedule rather than a timeline.
 *
 * A bill of lading carries its cargo as a numbered schedule: reference, stage,
 * particulars. The numbering is not decoration here — the order is the product,
 * and a customer reading it needs to know what follows what.
 *
 * Semantics stay a real <ol>; the visible codes are aria-hidden and each row
 * carries an sr-only "Stage N of 11".
 */
export default function ConsignmentSchedule({
  steps,
}: {
  steps: readonly SourcingStep[]
}) {
  return (
    <ol className="border-ink border-t-2">
      {steps.map((step) => (
        <li
          key={step.number}
          className="border-rule grid gap-x-8 gap-y-3 border-b py-7 sm:py-9 lg:grid-cols-12"
        >
          <div className="data text-stamp flex items-baseline gap-3 text-sm lg:col-span-2">
            <span aria-hidden="true">
              {String(step.number).padStart(2, '0')}
            </span>
            <span className="text-ink-3 hidden text-[11px] tracking-[0.14em] uppercase sm:inline">
              Stage
            </span>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-2xl sm:text-3xl">
              <span className="sr-only">Stage {step.number} of {steps.length}: </span>
              {step.title}
            </h3>
          </div>

          <div className="lg:col-span-6">
            <p className="text-ink-2 leading-relaxed">{step.description}</p>

            {step.details && step.details.length > 0 && (
              <dl className="border-rule data mt-5 border-t pt-4 text-xs">
                <dt className="text-ink-3 mb-3 tracking-[0.14em] uppercase">
                  Particulars
                </dt>
                <dd>
                  <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                    {step.details.map((detail) => (
                      <li key={detail} className="text-ink-2 flex gap-2">
                        <span className="text-rule-strong" aria-hidden="true">
                          &middot;
                        </span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </dd>
              </dl>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
