'use client'

import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { buttonStyles } from '@/components/button'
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
  const isLime = Boolean(plan.recommended)
  const titleId = `plan-${plan.id}-title`
  const detailsId = `plan-${plan.id}-details`
  const indexLabel = String(index + 1).padStart(2, '0')

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        'flex h-full flex-col transition-colors duration-150',
        isLime ? 'surface-lime bg-accent text-[#0A0A0A]' : 'bg-chalk text-chalk-ink',
      )}
    >
      {/* Mobile accordion header (hidden on lg+) */}
      {onToggleExpand && (
        <div className="lg:hidden">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={onToggleExpand}
            className={cn(
              'flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors',
              isLime ? 'hover:bg-[#cdfa7a]' : 'hover:bg-chalk-surface',
            )}
          >
            <div className="min-w-0">
              <div
                className={cn(
                  'flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]',
                  isLime ? 'text-[#2B3318]' : 'text-chalk-muted',
                )}
              >
                <span aria-hidden="true" className={cn('tabular-nums', isLime ? 'text-[#0A0A0A]' : 'text-chalk-accent')}>
                  {indexLabel}.
                </span>
                <span>{commitmentLabel[plan.id]}</span>
                {isLime && <span className="text-[#0A0A0A]">· Recommended</span>}
                {isSelected && (
                  <span className={isLime ? 'text-[#0A0A0A]' : 'text-chalk-ink'}>· Selected</span>
                )}
              </div>
              <p className="font-display-tight mt-1.5 text-3xl font-extrabold uppercase">{plan.name}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-right text-sm font-semibold tabular-nums">
                ${plan.priceUsd}
                <span className="sr-only"> USD {plan.billingPeriod} (fictional example price)</span>
                <span
                  aria-hidden="true"
                  className={cn('block text-[11px] font-normal', isLime ? 'text-[#2B3318]' : 'text-chalk-muted')}
                >
                  / mo *
                </span>
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  'size-5 transition-transform duration-150',
                  isLime ? 'text-[#0A0A0A]' : 'text-chalk-accent',
                  expanded && 'rotate-180',
                )}
              />
            </div>
          </button>
        </div>
      )}

      {/* Full comparison column content */}
      <div
        id={detailsId}
        className={cn(
          'flex flex-1 flex-col p-6 sm:p-8',
          onToggleExpand && !expanded && 'hidden lg:flex',
          onToggleExpand && expanded && (isLime ? 'border-t border-[#0A0A0A]/15 lg:border-t-0' : 'border-t border-chalk-border lg:border-t-0'),
        )}
      >
        <div
          className={cn(
            'hidden border-b pb-4 lg:block',
            isLime ? 'border-[#0A0A0A]/20' : 'border-chalk-border',
          )}
        >
          <div
            className={cn(
              'flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em]',
              isLime ? 'text-[#2B3318]' : 'text-chalk-muted',
            )}
          >
            <span>
              <span
                aria-hidden="true"
                className={cn('tabular-nums', isLime ? 'text-[#0A0A0A]' : 'text-chalk-accent')}
              >
                {indexLabel}.
              </span>{' '}
              {commitmentLabel[plan.id]}
            </span>
            {isLime && <span className="text-[#0A0A0A]">Recommended</span>}
          </div>
        </div>

        <div className="hidden lg:block">
          <h3 id={titleId} className="font-display-tight mt-5 text-4xl font-extrabold uppercase">
            {plan.name}
          </h3>
        </div>
        {onToggleExpand && (
          <h3 id={`${titleId}-mobile`} className="sr-only lg:hidden">
            {plan.name}
          </h3>
        )}

        <p
          className={cn(
            'text-pretty text-sm leading-relaxed lg:mt-3 lg:min-h-11',
            isLime ? 'text-[#2B3318]' : 'text-chalk-muted',
          )}
        >
          {plan.summary}
        </p>

        <p
          className={cn(
            'mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-b pb-6',
            isLime ? 'border-[#0A0A0A]/20' : 'border-chalk-border',
          )}
        >
          <span className="font-display-tight text-5xl font-extrabold tabular-nums sm:text-6xl">${plan.priceUsd}</span>
          <span className={cn('text-sm', isLime ? 'text-[#2B3318]' : 'text-chalk-muted')}>
            USD {plan.billingPeriod}
            <span className="sr-only"> (fictional example price)</span>
            <span aria-hidden="true" className={isLime ? 'text-[#0A0A0A]' : 'text-chalk-accent'}>
              {' *'}
            </span>
          </span>
        </p>

        <ul className="mt-6 flex flex-col gap-3.5" aria-label={`${plan.name} includes`}>
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed">
              <Check
                aria-hidden="true"
                className={cn('mt-0.5 size-4 shrink-0', isLime ? 'text-[#0A0A0A]' : 'text-chalk-accent')}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          <a
            href="#trial-form"
            onClick={() => setPlan(plan.id)}
            className={cn(
              buttonStyles({ size: 'md' }),
              'w-full justify-between',
              isLime
                ? 'bg-[#0A0A0A] text-[#F2F4EF] hover:bg-[#1E1E1E]'
                : 'border border-chalk-ink bg-transparent text-chalk-ink hover:bg-chalk-ink hover:text-chalk',
            )}
          >
            <span>{isSelected ? `Selected: ${plan.name}` : `Choose ${plan.name}`}</span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </a>
        </div>
      </div>
    </article>
  )
}
