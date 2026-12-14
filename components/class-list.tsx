'use client'

import { CalendarX2, Check } from 'lucide-react'
import { trainersById } from '@/data/trainers'
import { cn } from '@/lib/utils'
import type { ScheduledClass } from '@/types'

export function ClassList({
  classes,
  dayLabel,
  selectedClassId,
  onSelectClass,
}: {
  classes: ScheduledClass[]
  dayLabel: string
  selectedClassId?: string
  onSelectClass: (session: ScheduledClass) => void
}) {
  if (classes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-sm border border-dashed border-border-strong bg-surface/60 px-6 py-16 text-center">
        <div className="flex size-12 items-center justify-center rounded-sm border border-border-strong bg-background">
          <CalendarX2 aria-hidden="true" className="size-6 text-accent" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Rest &amp; Recovery Day</p>
          <p className="font-display-tight text-2xl font-extrabold uppercase text-foreground sm:text-3xl">
            No sample classes on {dayLabel}
          </p>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
            In this concept, {dayLabel} is a rest and recovery day. Pick another day to see sessions.
          </p>
        </div>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-border border-y border-border-strong" aria-label={`${dayLabel} timetable`}>
      {classes.map((session) => {
        const trainer = trainersById[session.trainerId]
        const isSelected = session.id === selectedClassId

        return (
          <li key={session.id}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectClass(session)}
              className={cn(
                'grid min-h-16 w-full grid-cols-[4.5rem_1fr_auto] items-center gap-x-4 gap-y-2 px-3 py-4 text-left transition-colors duration-150 sm:px-4',
                isSelected ? 'bg-surface-raised' : 'bg-transparent hover:bg-surface/60',
              )}
            >
              <span className="font-display-tight text-2xl font-extrabold tabular-nums text-foreground sm:text-3xl">
                <time>{session.startTime}</time>
              </span>

              <span className="min-w-0">
                <span className="block text-base font-semibold text-foreground">{session.name}</span>
                <span className="mt-1 block text-xs text-muted-foreground tabular-nums">
                  {trainer?.displayName ?? 'Coach'} · {session.durationMinutes} min · {session.intensity} intensity
                </span>
              </span>

              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded-sm border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em]',
                  isSelected
                    ? 'border-accent bg-accent text-accent-foreground'
                    : 'border-border-strong text-muted-foreground',
                )}
              >
                {isSelected && <Check aria-hidden="true" className="size-3.5" />}
                <span>{isSelected ? 'Active' : 'Inspect'}</span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
