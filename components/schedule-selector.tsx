'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, type KeyboardEvent } from 'react'
import { weekdays } from '@/data/schedule'
import { cn } from '@/lib/utils'
import type { Weekday } from '@/types'

interface ScheduleSelectorProps {
  value: Weekday
  onChange: (day: Weekday) => void
  counts: Record<Weekday, number>
  panelId: string
}

export const tabId = (day: Weekday) => `schedule-tab-${day}`

export function ScheduleSelector({ value, onChange, counts, panelId }: ScheduleSelectorProps) {
  const tabRefs = useRef<Partial<Record<Weekday, HTMLButtonElement | null>>>({})
  const currentIndex = Math.max(
    0,
    weekdays.findIndex((d) => d.value === value),
  )

  const selectDay = (day: Weekday, moveFocus = false) => {
    onChange(day)
    const btn = tabRefs.current[day]
    if (btn) {
      btn.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' })
      if (moveFocus) btn.focus()
    }
  }

  const focusDay = (index: number, moveFocus = true) => {
    const day = weekdays[(index + weekdays.length) % weekdays.length].value
    selectDay(day, moveFocus)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keyActions: Record<string, () => void> = {
      ArrowRight: () => focusDay(index + 1),
      ArrowDown: () => focusDay(index + 1),
      ArrowLeft: () => focusDay(index - 1),
      ArrowUp: () => focusDay(index - 1),
      Home: () => focusDay(0),
      End: () => focusDay(weekdays.length - 1),
    }
    const action = keyActions[event.key]
    if (action) {
      event.preventDefault()
      action()
    }
  }

  return (
    <div className="flex items-stretch gap-2">
      <button
        type="button"
        onClick={() => focusDay(currentIndex - 1, false)}
        aria-label="Previous day"
        className="inline-flex size-12 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface text-foreground transition-colors hover:border-accent hover:text-accent sm:hidden"
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
      </button>

      <div
        role="tablist"
        aria-label="Day of the week"
        className="flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto rounded-sm border border-border-strong bg-background sm:grid sm:grid-cols-7 sm:overflow-visible"
      >
        {weekdays.map((day, index) => {
          const isActive = day.value === value
          const count = counts[day.value]

          return (
            <button
              key={day.value}
              ref={(el) => {
                tabRefs.current[day.value] = el
              }}
              id={tabId(day.value)}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectDay(day.value)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                'relative flex min-h-14 min-w-[4.75rem] shrink-0 snap-start flex-col items-center justify-between gap-1 border-r border-border px-3 py-2.5 text-center transition-colors duration-150 last:border-r-0 focus-visible:-outline-offset-2 sm:min-w-0 sm:py-3',
                isActive
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-surface text-muted-foreground hover:bg-surface-raised hover:text-foreground',
              )}
            >
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-current sm:text-sm">
                <span aria-hidden="true">{day.short}</span>
                <span className="sr-only">{day.label}</span>
              </span>
              <span
                className={cn(
                  'text-xs font-medium tabular-nums',
                  isActive ? 'font-semibold text-accent-foreground' : 'text-muted-foreground',
                )}
              >
                <span aria-hidden="true">{count} cls</span>
                <span className="sr-only">
                  {count} {count === 1 ? 'class' : 'classes'}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-x-0 bottom-0 h-0.5',
                  isActive ? 'bg-accent-foreground' : 'bg-transparent',
                )}
              />
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={() => focusDay(currentIndex + 1, false)}
        aria-label="Next day"
        className="inline-flex size-12 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface text-foreground transition-colors hover:border-accent hover:text-accent sm:hidden"
      >
        <ChevronRight aria-hidden="true" className="size-4" />
      </button>
    </div>
  )
}
