import { SafeImage } from '@/components/safe-image'
import { weekdays } from '@/data/schedule'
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
  const titleId = `trainer-${trainer.id}`
  const indexLabel = String(index + 1).padStart(2, '0')

  return (
    <article
      aria-labelledby={titleId}
      className="flex flex-col overflow-hidden rounded-sm border border-border-strong bg-surface md:flex-row"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-raised md:w-[46%] md:shrink-0">
        <SafeImage
          src={trainer.image}
          alt={trainer.imageAlt}
          sizes="(min-width: 1024px) 28vw, (min-width: 768px) 42vw, 100vw"
          className="object-cover object-[50%_18%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface/75 to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <p className="border-b border-border pb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <span aria-hidden="true" className="tabular-nums text-accent">
              {indexLabel}.
            </span>{' '}
            Lead coach spotlight
          </p>

          <h3
            id={titleId}
            className="font-display-tight mt-5 text-4xl font-extrabold uppercase text-foreground sm:text-5xl"
          >
            {trainer.displayName}
          </h3>
          <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent">{trainer.role}</p>

          <p className="mt-4 max-w-prose text-pretty text-base leading-relaxed text-muted-foreground">{trainer.intro}</p>

          <div className="mt-6 border-t border-border pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Coaching focus</p>
            <p className="mt-2 text-sm text-foreground">{trainer.specialties.join(' · ')}</p>
          </div>
        </div>

        {classes.length > 0 && (
          <div className="mt-6 border-t border-border pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Sample sessions in timetable
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs text-muted-foreground tabular-nums">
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
