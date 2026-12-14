'use client'

import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { ButtonLink } from '@/components/button'
import { useTrialSelection } from '@/components/trial-selection-context'
import { cn } from '@/lib/utils'
import type { Membership, MembershipId } from '@/types'

const commitmentLabel: Record<MembershipId, string> = {
  starter: 'First consistent step',
  performance: 'Structured weekly rhythm',
  unlimited: 'Highest access level',
}

export function MembershipCard({
  plan,
  index = 0,
  expanded = true,
  onToggleExpand,
}: {
  plan: Membership
  index?: number
  expanded?: boolean
  onToggleExpand?: () => void
}) {
  const { plan: selectedPlanId, setPlan } = useTrialSelection()
  const isSelected = selectedPlanId === plan.id
  const titleId = `plan-${plan.id}-title`
  const detailsId = `plan-${plan.id}-details`
  const indexLabel = String(index + 1).padStart(2, '0')

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        'flex h-full flex-col transition-colors duration-150',
        plan.recommended ? 'bg-surface-raised' : 'bg-surface',
      )}
    >
      {/* Mobile accordion header (hidden on lg+ where all 3 columns show side-by-side) */}
      {onToggleExpand && (
        <div className="lg:hidden">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={onToggleExpand}
            className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-raised/80"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <span aria-hidden="true" className="tabular-nums text-accent">
                  {indexLabel}.
                </span>
                <span>{commitmentLabel[plan.id]}</span>
                {plan.recommended && <span className="text-accent">· Recommended</span>}
                {isSelected && <span className="text-foreground">· Selected</span>}
              </div>
              <p className="font-display-tight mt-1.5 text-3xl font-extrabold uppercase text-foreground">
                {plan.name}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-right text-sm font-semibold tabular-nums text-foreground">
                ${plan.priceUsd}
                <span className="sr-only"> USD {plan.billingPeriod} (fictional example price)</span>
                <span aria-hidden="true" className="block text-[11px] font-normal text-muted-foreground">
                  / mo *
                </span>
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn('size-5 text-accent transition-transform duration-150', expanded && 'rotate-180')}
              />
            </div>
          </button>
        </div>
      )}

      {/* Full rail column content (always shown on lg+, toggled on mobile) */}
      <div
        id={detailsId}
        className={cn(
          'flex flex-1 flex-col p-6 sm:p-8',
          onToggleExpand && !expanded && 'hidden lg:flex',
          onToggleExpand && expanded && 'border-t border-border lg:border-t-0',
        )}
      >
        <div className="hidden border-b border-border pb-4 lg:block">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <span>
              <span aria-hidden="true" className="tabular-nums text-accent">
                {indexLabel}.
              </span>{' '}
              {commitmentLabel[plan.id]}
            </span>
            {plan.recommended && <span className="text-accent">Recommended</span>}
          </div>
        </div>

        <div className="hidden lg:block">
          <h3 id={titleId} className="font-display-tight mt-5 text-4xl font-extrabold uppercase text-foreground">
            {plan.name}
          </h3>
        </div>
        {onToggleExpand && (
          <h3 id={`${titleId}-mobile`} className="sr-only lg:hidden">
            {plan.name}
          </h3>
        )}

        <p className="text-pretty text-sm leading-relaxed text-muted-foreground lg:mt-3 lg:min-h-11">{plan.summary}</p>

        <p className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-b border-border pb-6">
          <span className="font-display-tight text-5xl font-extrabold tabular-nums text-foreground sm:text-6xl">
            ${plan.priceUsd}
          </span>
          <span className="text-sm text-muted-foreground">
            USD {plan.billingPeriod}
            <span className="sr-only"> (fictional example price)</span>
            <span aria-hidden="true" className="text-accent">
              {' *'}
            </span>
          </span>
        </p>

        <ul className="mt-6 flex flex-col gap-3.5" aria-label={`${plan.name} includes`}>
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          <ButtonLink
            href="#trial-form"
            onClick={() => setPlan(plan.id)}
            variant={plan.recommended ? 'primary' : 'secondary'}
            className="w-full justify-between"
          >
            <span>{isSelected ? `Selected: ${plan.name}` : `Choose ${plan.name}`}</span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}
