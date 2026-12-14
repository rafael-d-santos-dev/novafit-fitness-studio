'use client'

import { useState } from 'react'
import { MembershipCard } from '@/components/membership-card'
import { memberships } from '@/data/memberships'
import type { MembershipId } from '@/types'

export function MembershipSection() {
  const [expandedId, setExpandedId] = useState<MembershipId>('performance')

  return (
    <section id="membership" aria-labelledby="membership-title" className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="tabular-nums text-accent">04.</span> Commitment scale
          </p>
          <p className="text-xs font-medium text-muted-foreground">* Fictional pricing. No payments are taken.</p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
          <h2
            id="membership-title"
            className="font-display-tight text-[clamp(2.4rem,6vw,5.25rem)] font-extrabold uppercase text-foreground md:col-span-7"
          >
            Choose your <span className="text-accent">rhythm.</span>
          </h2>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:col-span-5 md:justify-self-end md:pb-1">
            Each membership starts with an introductory trial. Pick a level to pre-fill the trial form below.
          </p>
        </div>

        {/* Joined comparison rail: single-open list on mobile (<lg), 3-column commitment scale on desktop */}
        <ul className="mt-10 grid grid-cols-1 divide-y divide-border-strong overflow-hidden rounded-sm border border-border-strong bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {memberships.map((plan, index) => (
            <li key={plan.id} className="flex flex-col">
              <MembershipCard
                plan={plan}
                index={index}
                expanded={expandedId === plan.id}
                onToggleExpand={() => setExpandedId(plan.id)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
