import { TrainerCard } from '@/components/trainer-card'
import { schedule } from '@/data/schedule'
import { trainers } from '@/data/trainers'

export function TrainersSection() {
  return (
    <section id="coaches" aria-labelledby="trainers-title" className="border-t border-border bg-background">
      <div id="trainers" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        <div
          data-reveal=""
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 text-xs"
        >
          <p className="font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="tabular-nums text-accent">04.</span> Coaches
          </p>
          <p className="font-medium text-muted-foreground">Fictional coach profiles — portfolio demonstration.</p>
        </div>

        <div data-reveal="" className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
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

        {/* Staggered asymmetric editorial portrait gallery */}
        <ul
          data-reveal-group=""
          className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:items-start lg:gap-7"
        >
          {trainers.map((trainer, index) => {
            const coachClasses = schedule.filter((c) => c.trainerId === trainer.id)
            return (
              <li key={trainer.id} data-reveal-item="">
                <TrainerCard trainer={trainer} index={index} classes={coachClasses} />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
