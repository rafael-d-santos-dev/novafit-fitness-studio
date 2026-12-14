'use client'

import { ArrowRight, Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ProgramCard } from '@/components/program-card'
import { useTrialSelection } from '@/components/trial-selection-context'
import { programs } from '@/data/programs'
import { cn } from '@/lib/utils'
import type { Program, ProgramId } from '@/types'

const categoryLabel: Record<Program['category'], string> = {
  strength: 'Strength',
  conditioning: 'Conditioning',
  personal: '1:1 Coaching',
}

export function ProgramsSection() {
  const { program: trialProgramId, setProgram } = useTrialSelection()
  const [activeId, setActiveId] = useState<ProgramId>('strength')

  useEffect(() => {
    if (trialProgramId) {
      setActiveId(trialProgramId)
    }
  }, [trialProgramId])

  const activeIndex = Math.max(
    0,
    programs.findIndex((p) => p.id === activeId),
  )
  const activeProgram = programs[activeIndex] ?? programs[0]

  const handleSelect = (id: ProgramId) => {
    setActiveId(id)
    setProgram(id)
  }

  return (
    <section id="train" aria-labelledby="programs-title" className="border-t border-border bg-background">
      <div id="programs" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        <div
          data-reveal=""
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 text-xs"
        >
          <p className="font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="tabular-nums text-accent">02.</span> Training disciplines
          </p>
          <p className="font-medium text-muted-foreground">* Sample session details</p>
        </div>

        <div data-reveal="" className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
          <h2
            id="programs-title"
            className="font-display-tight text-[clamp(2.4rem,6vw,5.25rem)] font-extrabold uppercase text-foreground md:col-span-8"
          >
            Find the work
            <br />
            that fits <span className="text-accent">today.</span>
          </h2>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:col-span-4 md:justify-self-end md:pb-1">
            Select any discipline to inspect its rhythm, focus, and sample length before carrying it into the trial
            form.
          </p>
        </div>

        {/* Sticky split-screen showcase */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-6">
            <ProgramCard program={activeProgram} index={activeIndex} />
          </div>

          <div className="min-w-0 lg:col-span-6">
            <ul
              className="divide-y divide-border-strong border-y border-border-strong"
              aria-label="Training programs"
            >
              {programs.map((item, index) => {
                const isActive = item.id === activeProgram.id
                const isSelectedForTrial = trialProgramId === item.id
                const indexLabel = String(index + 1).padStart(2, '0')
                const panelId = `program-detail-${item.id}`

                return (
                  <li key={item.id}>
                    <div className={cn('transition-colors duration-150', isActive && 'bg-surface/40')}>
                      <button
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={panelId}
                        onClick={() => handleSelect(item.id)}
                        className="flex min-h-16 w-full items-baseline justify-between gap-4 py-6 text-left transition-colors hover:text-accent sm:px-3"
                      >
                        <div className="flex min-w-0 items-baseline gap-4">
                          <span
                            aria-hidden="true"
                            className="font-display-tight shrink-0 text-xl font-extrabold tabular-nums text-accent sm:text-2xl"
                          >
                            {indexLabel}
                          </span>
                          <span className="font-display-tight text-3xl font-extrabold uppercase text-foreground sm:text-4xl">
                            {item.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] tabular-nums text-muted-foreground">
                          {categoryLabel[item.category]}
                        </span>
                      </button>

                      <div id={panelId} hidden={!isActive} className="pb-7 pl-9 pr-2 sm:pl-12 sm:pr-4">
                        <p className="max-w-prose text-pretty text-base leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>

                        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/90">
                          {item.focus.map((point) => (
                            <li key={point} className="inline-flex items-center gap-2">
                              <span aria-hidden="true" className="text-accent">
                                ·
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em]">
                          <a
                            href="#week"
                            className="inline-flex min-h-11 items-center gap-1.5 text-foreground underline underline-offset-4 transition-colors hover:text-accent"
                          >
                            <span>See in weekly timetable</span>
                            <ArrowRight aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                          </a>
                          {isSelectedForTrial && (
                            <span className="inline-flex items-center gap-1.5 text-accent">
                              <Check aria-hidden="true" className="size-3.5 shrink-0" />
                              <span>Pre-filled in trial</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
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
