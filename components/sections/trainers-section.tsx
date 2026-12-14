'use client'

import { Check } from 'lucide-react'
import { useState } from 'react'
import { TrainerCard } from '@/components/trainer-card'
import { schedule } from '@/data/schedule'
import { trainers } from '@/data/trainers'
import { cn } from '@/lib/utils'

export function TrainersSection() {
  const [activeTrainerId, setActiveTrainerId] = useState<string>(trainers[0]?.id ?? 'maya')
  const leadIndex = Math.max(
    0,
    trainers.findIndex((t) => t.id === activeTrainerId),
  )
  const leadTrainer = trainers[leadIndex] ?? trainers[0]
  const leadClasses = schedule.filter((c) => c.trainerId === leadTrainer.id)

  return (
    <section id="coaches" aria-labelledby="trainers-title" className="border-t border-border bg-background">
      <div id="trainers" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="tabular-nums text-accent">03.</span> Coaches
          </p>
          <p className="text-xs font-medium text-muted-foreground">
            Fictional coach profiles — portfolio demonstration.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
          <h2
            id="trainers-title"
            className="font-display-tight text-[clamp(2.4rem,6vw,5.25rem)] font-extrabold uppercase text-foreground md:col-span-7"
          >
            Built by <span className="text-accent">people.</span>
          </h2>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:col-span-5 md:justify-self-end md:pb-1">
            Coaches who explain the why behind each movement and adjust the plan to the person in front of them.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Lead coach profile spotlight */}
          <div className="min-w-0 lg:col-span-7">
            <TrainerCard trainer={leadTrainer} index={leadIndex} classes={leadClasses} />
          </div>

          {/* Narrow interactive roster list */}
          <div className="min-w-0 lg:col-span-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Studio roster · Select to inspect
            </p>
            <ul className="divide-y divide-border rounded-sm border border-border-strong bg-surface">
              {trainers.map((trainer, index) => {
                const isSelected = trainer.id === leadTrainer.id
                return (
                  <li key={trainer.id}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveTrainerId(trainer.id)}
                      className={cn(
                        'flex min-h-16 w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors duration-150',
                        isSelected ? 'bg-surface-raised' : 'bg-transparent hover:bg-surface-raised/60',
                      )}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span aria-hidden="true" className="text-xs font-semibold tabular-nums text-accent">
                            {String(index + 1).padStart(2, '0')}.
                          </span>
                          <span className="text-base font-semibold text-foreground">{trainer.displayName}</span>
                          <span className="text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                            {trainer.role}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-muted-foreground">{trainer.specialties.join(' · ')}</p>
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{trainer.intro}</p>
                      </div>

                      <span
                        className={cn(
                          'mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-sm border px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em]',
                          isSelected
                            ? 'border-accent bg-accent text-accent-foreground'
                            : 'border-border-strong text-muted-foreground',
                        )}
                      >
                        {isSelected && <Check aria-hidden="true" className="size-3" />}
                        <span>{isSelected ? 'Viewing' : 'View'}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
