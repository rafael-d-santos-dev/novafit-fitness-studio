'use client'

import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { SafeImage } from '@/components/safe-image'
import { weekdays } from '@/data/schedule'
import { cn } from '@/lib/utils'
import type { ScheduledClass, Trainer } from '@/types'

const dayShortByValue = Object.fromEntries(weekdays.map((d) => [d.value, d.short]))

export function TrainerCard({
  trainer,
  index = 0,
  classes = [],
}: {
  trainer: Trainer
  index?: number
  classes?: ScheduledClass[]
}) {
  const [expanded, setExpanded] = useState(index === 0)
  const titleId = `trainer-${trainer.id}`
  const detailsId = `trainer-${trainer.id}-details`
  const indexLabel = String(index + 1).padStart(2, '0')

  return (
    <article
      aria-labelledby={titleId}
      className={cn('flex flex-col', index % 2 === 1 && 'lg:mt-10')}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-border-strong bg-surface">
        <SafeImage
          src={trainer.image}
          alt={trainer.imageAlt}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 100vw"
          className="object-cover object-[50%_16%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/25 to-transparent"
        />
        <span
          aria-hidden="true"
          className="font-display-tight absolute bottom-3 left-3 text-xl font-extrabold tabular-nums text-accent"
        >
          {indexLabel}
        </span>
      </div>

      <div className="mt-4 border-b border-border pb-4">
        <h3 id={titleId} className="font-display-tight text-3xl font-extrabold uppercase text-foreground">
          {trainer.displayName}
        </h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent">{trainer.role}</p>
        <p className="mt-2 text-xs text-muted-foreground">{trainer.specialties.join(' · ')}</p>
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => setExpanded((v) => !v)}
        className="flex min-h-11 w-full items-center justify-between gap-2 py-2 text-left text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:text-accent"
      >
        <span>{expanded ? 'Hide bio & sessions' : 'Bio & sessions'}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn('size-4 shrink-0 text-accent transition-transform duration-200', expanded && 'rotate-180')}
        />
      </button>

      <div id={detailsId} hidden={!expanded} className="space-y-4 pt-1">
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{trainer.intro}</p>
        {classes.length > 0 && (
          <div className="border-t border-border pt-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Sample sessions
            </p>
            <ul className="mt-2 space-y-1.5 text-xs tabular-nums text-muted-foreground">
              {classes.slice(0, 3).map((cls) => (
                <li key={cls.id} className="flex items-center justify-between gap-3">
                  <span className="text-foreground">{cls.name}</span>
                  <span>
                    {dayShortByValue[cls.day]} {cls.startTime}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  )
}
