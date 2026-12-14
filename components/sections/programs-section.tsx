'use client'

import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { ProgramCard } from '@/components/program-card'
import { ProgramFilters, type IntentionFilter } from '@/components/program-filters'
import { useTrialSelection } from '@/components/trial-selection-context'
import { programs } from '@/data/programs'
import { cn } from '@/lib/utils'
import type { Program, ProgramId } from '@/types'

function filterProgramsByIntention(intention: IntentionFilter): Program[] {
  switch (intention) {
    case 'strength':
      return programs.filter((p) => p.id === 'strength')
    case 'conditioning':
      return programs.filter((p) => p.id === 'hiit' || p.id === 'functional')
    case 'movement':
      return programs.filter((p) => p.id === 'functional')
    case 'personal':
      return programs.filter((p) => p.id === 'personal')
    default:
      return programs
  }
}

export function ProgramsSection() {
  const { program: trialProgramId, setProgram } = useTrialSelection()
  const [intention, setIntention] = useState<IntentionFilter>('all')
  const [focusedProgramId, setFocusedProgramId] = useState<ProgramId>('strength')

  const matchingPrograms = filterProgramsByIntention(intention)
  const activeProgram =
    matchingPrograms.find((p) => p.id === focusedProgramId) ??
    matchingPrograms.find((p) => p.id === trialProgramId) ??
    matchingPrograms[0] ??
    programs[0]

  const remainingPrograms = [
    ...matchingPrograms.filter((p) => p.id !== activeProgram.id),
    ...programs.filter((p) => p.id !== activeProgram.id && !matchingPrograms.some((m) => m.id === p.id)),
  ]
  const listId = 'session-finder-results'

  const handleIntentionChange = (nextIntention: IntentionFilter) => {
    setIntention(nextIntention)
    const nextMatches = filterProgramsByIntention(nextIntention)
    if (nextMatches.length > 0 && nextIntention !== 'all') {
      setFocusedProgramId(nextMatches[0].id)
      setProgram(nextMatches[0].id)
    }
  }

  const handleSelectProgram = (id: ProgramId) => {
    setFocusedProgramId(id)
    setProgram(id)
  }

  return (
    <section id="train" aria-labelledby="programs-title" className="border-t border-border bg-background">
      <div id="programs" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        {/* Section header rail */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="tabular-nums text-accent">01.</span> Session finder
          </p>
          <p className="text-xs font-medium text-muted-foreground">* Sample session details</p>
        </div>

        {/* Heading & framing */}
        <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
          <h2
            id="programs-title"
            className="font-display-tight text-[clamp(2.4rem,6vw,5.25rem)] font-extrabold uppercase text-foreground md:col-span-8"
          >
            Find the work
            <br />
            that fits <span className="text-accent">today.</span>
          </h2>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:col-span-4 md:justify-self-end md:pb-1">
            Pick a training intention, review the matching session, and carry your choice straight into the weekly
            schedule and trial form.
          </p>
        </div>

        {/* Stage A — Intention */}
        <div className="mt-10 border-y border-border py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
                Stage A · Intention
              </span>
              <ProgramFilters value={intention} onChange={handleIntentionChange} controlsId={listId} />
            </div>
            <p aria-live="polite" className="text-xs font-medium uppercase tracking-[0.14em] tabular-nums text-muted-foreground">
              {matchingPrograms.length} matching {matchingPrograms.length === 1 ? 'session' : 'sessions'}
            </p>
          </div>
        </div>

        {/* Stage B — Session spotlight + compact option list */}
        <div id={listId} className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Primary weighted spotlight (always pinned first on mobile) */}
          <div className="min-w-0 lg:col-span-8">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span>Stage B · Primary match</span>
              <a href="#week" className="inline-flex min-h-11 items-center gap-1.5 text-foreground hover:text-accent">
                <span>See in weekly timetable</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
              </a>
            </div>
            <ProgramCard
              program={activeProgram}
              index={programs.findIndex((p) => p.id === activeProgram.id)}
            />
          </div>

          {/* Remaining sessions as compact interactive list */}
          <div className="min-w-0 lg:col-span-4">
            <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span>Other floor options</span>
              <span className="tabular-nums">{remainingPrograms.length} options</span>
            </div>
            <ul className="divide-y divide-border rounded-sm border border-border-strong bg-surface">
              {remainingPrograms.map((item) => {
                const isInFilter = matchingPrograms.some((m) => m.id === item.id)
                const isSelected = trialProgramId === item.id
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={activeProgram.id === item.id}
                      onClick={() => handleSelectProgram(item.id)}
                      className={cn(
                        'flex min-h-14 w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-surface-raised',
                        !isInFilter && 'opacity-70 hover:opacity-100',
                      )}
                    >
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 text-base font-semibold text-foreground">
                          <span>{item.name}</span>
                          {isSelected && <Check aria-hidden="true" className="size-4 shrink-0 text-accent" />}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                          ~{item.sampleDurationMinutes} min · {item.level}
                          {!isInFilter && ' · Outside current filter'}
                        </p>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {item.focus.join(' · ')}
                        </p>
                      </div>
                      <span className="shrink-0 pt-1 text-xs font-semibold uppercase tracking-[0.1em] text-accent">
                        Inspect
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
