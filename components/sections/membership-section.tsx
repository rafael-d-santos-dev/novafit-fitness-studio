'use client'

import { useState } from 'react'
import { MembershipCard } from '@/components/membership-card'
import { memberships } from '@/data/memberships'
import type { MembershipId } from '@/types'

export function MembershipSection() {
  const [expandedId, setExpandedId] = useState<MembershipId | null>('performance')

  return (
    <section
      id="membership"
      aria-labelledby="membership-title"
      className="surface-chalk border-t border-chalk-border bg-chalk text-chalk-ink"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        <div
          data-reveal=""
          className="flex flex-wrap items-center justify-between gap-2 border-b border-chalk-border pb-4 text-xs"
        >
          <p className="font-semibold uppercase tracking-[0.18em] text-chalk-muted">
            <span className="tabular-nums text-chalk-accent">05.</span> Commitment scale
          </p>
          <p className="font-medium text-chalk-muted">* Fictional pricing. No payments are taken.</p>
        </div>

        <div data-reveal="" className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
          <h2
            id="membership-title"
            className="font-display-tight text-[clamp(2.4rem,6vw,5.25rem)] font-extrabold uppercase text-chalk-ink md:col-span-7"
          >
            Choose your <span className="text-chalk-accent">rhythm.</span>
          </h2>
          <p className="max-w-md text-pretty text-base leading-relaxed text-chalk-muted md:col-span-5 md:justify-self-end md:pb-1">
            Each membership starts with an introductory trial. Pick a level to pre-fill the trial form below.
          </p>
        </div>

        <ul
          data-reveal-group=""
          className="mt-10 grid grid-cols-1 divide-y divide-chalk-border overflow-hidden rounded-sm border border-chalk-border bg-chalk lg:grid-cols-3 lg:divide-x lg:divide-y-0"
        >
          {memberships.map((plan, index) => (
            <li key={plan.id} data-reveal-item="" className="flex flex-col">
              <MembershipCard
                plan={plan}
                index={index}
                expanded={expandedId === plan.id}
                onToggleExpand={() => setExpandedId((current) => (current === plan.id ? null : plan.id))}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
