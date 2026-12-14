'use client'

import { Info } from 'lucide-react'
import { OpenAssistantButton } from '@/components/assistant-widget'
import { TrialRequestForm } from '@/components/trial-request-form'
import { useTrialSelection } from '@/components/trial-selection-context'
import { memberships } from '@/data/memberships'
import { programsById } from '@/data/programs'

const steps = [
  'Pick a program and send the request.',
  'A coach would reach out to agree a time.',
  'Your first session would start with a short movement check.',
]

export function TrialSection() {
  const { program, plan, contactMethod } = useTrialSelection()
  const selectedProgram = program ? programsById[program] : undefined
  const selectedPlan = plan ? memberships.find((m) => m.id === plan) : undefined

  return (
    <section id="trial" aria-labelledby="trial-title" className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        <div
          data-reveal=""
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 text-xs"
        >
          <p className="font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="tabular-nums text-accent">06.</span> First step
          </p>
          <p className="font-medium text-muted-foreground">* Portfolio demo · No real booking or storage</p>
        </div>

        <div data-reveal="" className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
          <h2
            id="trial-title"
            className="font-display-tight text-[clamp(2.4rem,6vw,5.25rem)] font-extrabold uppercase text-foreground md:col-span-7"
          >
            Request your <span className="text-accent">trial.</span>
          </h2>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:col-span-5 md:justify-self-end md:pb-1">
            Review your current session selection on the left and complete the demo request form on the right.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left column: unboxed live trial summary + 3 numbered steps + demo notice */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div className="border-y border-border-strong py-6">
              <div className="flex items-center justify-between gap-2 pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                <span className="text-foreground">Your selection</span>
                <span>{selectedProgram || selectedPlan ? 'Active context' : 'Empty state'}</span>
              </div>

              <dl className="divide-y divide-border text-sm">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">Program</dt>
                  <dd className="text-right font-semibold text-foreground">
                    {selectedProgram ? (
                      <span>
                        {selectedProgram.name}{' '}
                        <span className="font-normal tabular-nums text-muted-foreground">
                          (~{selectedProgram.sampleDurationMinutes} min)
                        </span>
                      </span>
                    ) : (
                      <span className="font-normal text-muted-foreground">None selected yet</span>
                    )}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">Membership</dt>
                  <dd className="text-right font-semibold text-foreground">
                    {selectedPlan ? (
                      <span>
                        {selectedPlan.name}{' '}
                        <span className="font-normal tabular-nums text-muted-foreground">
                          (${selectedPlan.priceUsd}/mo *)
                        </span>
                      </span>
                    ) : (
                      <span className="font-normal text-muted-foreground">Not chosen yet</span>
                    )}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">Contact method</dt>
                  <dd className="font-semibold capitalize text-foreground">{contactMethod}</dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                <p className="text-xs text-muted-foreground">Need help picking a focus?</p>
                <OpenAssistantButton className="w-full sm:w-auto">Open Studio Guide</OpenAssistantButton>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                How an intro trial works
              </p>
              <ol className="mt-4 flex flex-col gap-3.5">
                {steps.map((step, index) => (
                  <li key={step} className="flex gap-3.5">
                    <span
                      aria-hidden="true"
                      className="font-display-tight text-xl font-extrabold tabular-nums text-accent"
                    >
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span className="pt-0.5 text-sm leading-relaxed text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <aside
              aria-label="Demo form notice"
              className="flex gap-3 rounded-sm border border-border-strong bg-surface p-5 text-sm leading-relaxed"
            >
              <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
              <p className="text-muted-foreground">
                <strong className="font-semibold text-foreground">This form is a demo.</strong> Submissions are
                validated in your browser only. Nothing is sent to a server, saved, or delivered to a real business.
              </p>
            </aside>
          </div>

          <div id="trial-form" tabIndex={-1} className="focus:outline-none lg:col-span-7">
            <TrialRequestForm />
          </div>
        </div>
      </div>
    </section>
  )
}
