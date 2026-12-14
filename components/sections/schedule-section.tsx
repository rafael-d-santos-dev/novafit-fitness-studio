'use client'

import { ArrowRight, Clock, User } from 'lucide-react'
import { useState } from 'react'
import { ButtonLink } from '@/components/button'
import { ClassList } from '@/components/class-list'
import { ScheduleSelector, tabId } from '@/components/schedule-selector'
import { useTrialSelection } from '@/components/trial-selection-context'
import { programsById } from '@/data/programs'
import { schedule, weekdays } from '@/data/schedule'
import { trainersById } from '@/data/trainers'
import type { ScheduledClass, Weekday } from '@/types'

const classCounts = weekdays.reduce(
  (acc, day) => ({ ...acc, [day.value]: schedule.filter((c) => c.day === day.value).length }),
  {} as Record<Weekday, number>,
)

export function ScheduleSection() {
  const { plan, setPlan, setProgram } = useTrialSelection()
  const [day, setDay] = useState<Weekday>('mon')
  const [selectedClassId, setSelectedClassId] = useState<string>('mon-1')

  const dayLabel = weekdays.find((d) => d.value === day)?.label ?? ''
  const classes = schedule
    .filter((session) => session.day === day)
    .sort((a, b) => a.startTime.localeCompare(b.startTime))

  const activeClass: ScheduledClass | undefined =
    classes.find((c) => c.id === selectedClassId) ?? classes[0]
  const lensProgram = activeClass ? programsById[activeClass.programId] : undefined
  const lensTrainer = activeClass ? trainersById[activeClass.trainerId] : undefined
  const panelId = 'schedule-panel'

  const handleDayChange = (nextDay: Weekday) => {
    setDay(nextDay)
    const firstForDay = schedule
      .filter((c) => c.day === nextDay)
      .sort((a, b) => a.startTime.localeCompare(b.startTime))[0]
    if (firstForDay) setSelectedClassId(firstForDay.id)
  }

  const handleSelectClass = (session: ScheduledClass) => {
    setSelectedClassId(session.id)
    setProgram(session.programId)
  }

  const handlePrefillFromLens = () => {
    if (!activeClass) return
    setProgram(activeClass.programId)
    if (!plan) {
      setPlan('performance')
    }
  }

  return (
    <section id="week" aria-labelledby="schedule-title" className="border-t border-border bg-surface">
      <div id="schedule" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        <div
          data-reveal=""
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border-strong pb-4 text-xs"
        >
          <p className="font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="tabular-nums text-accent">03.</span> Weekly timetable
          </p>
          <p className="font-medium text-muted-foreground">* Illustrative timetable, not real availability</p>
        </div>

        <div data-reveal="" className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
          <h2
            id="schedule-title"
            className="font-display-tight text-[clamp(2.4rem,6vw,5.25rem)] font-extrabold uppercase text-foreground md:col-span-8"
          >
            The week,
            <br />
            in <span className="text-accent">motion.</span>
          </h2>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:col-span-4 md:justify-self-end md:pb-1">
            Switch days or inspect any session row to see the coach, intensity, and sample duration.
          </p>
        </div>

        <div className="mt-10">
          <ScheduleSelector value={day} onChange={handleDayChange} counts={classCounts} panelId={panelId} />

          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId(day)}
            tabIndex={0}
            className="mt-8 rounded-sm focus-visible:outline-offset-4"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
              {/* Left: Day heading & vertical temporal matrix */}
              <div className="min-w-0 lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display-tight text-3xl font-extrabold uppercase text-foreground sm:text-4xl">
                    {dayLabel}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] tabular-nums text-accent">
                    {classes.length} {classes.length === 1 ? 'class' : 'classes'} scheduled
                  </p>
                </div>

                <ClassList
                  classes={classes}
                  dayLabel={dayLabel}
                  selectedClassId={activeClass?.id}
                  onSelectClass={handleSelectClass}
                />
              </div>

              {/* Right: Session lens detail */}
              <aside
                aria-label="Session lens"
                className="min-w-0 rounded-sm border border-border-strong bg-background p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
              >
                {activeClass && lensProgram ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] tabular-nums text-accent">
                      {dayLabel} · {activeClass.startTime}
                    </p>
                    <h3 className="font-display-tight mt-2 text-3xl font-extrabold uppercase text-foreground sm:text-4xl">
                      {activeClass.name}
                    </h3>

                    <dl className="mt-6 space-y-3 border-y border-border py-4 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted-foreground">Program</dt>
                        <dd className="font-semibold text-foreground">{lensProgram.name}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="flex items-center gap-1.5 text-muted-foreground">
                          <User aria-hidden="true" className="size-3.5 text-accent" />
                          <span>Coach</span>
                        </dt>
                        <dd className="font-semibold text-foreground">{lensTrainer?.displayName ?? 'Coach'}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted-foreground">Level</dt>
                        <dd className="font-semibold text-foreground">{lensProgram.level}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="flex items-center gap-1.5 text-muted-foreground">
                          <Clock aria-hidden="true" className="size-3.5 text-accent" />
                          <span>Duration</span>
                        </dt>
                        <dd className="font-semibold tabular-nums text-foreground">
                          {activeClass.durationMinutes} min · {activeClass.intensity}
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{lensProgram.description}</p>

                    <div className="mt-6">
                      <ButtonLink
                        href="#trial-form"
                        size="md"
                        variant="primary"
                        onClick={handlePrefillFromLens}
                        className="h-auto min-h-12 w-full whitespace-normal px-4 py-3 text-center leading-snug"
                      >
                        <span>Prefill trial with {lensProgram.name}</span>
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                      </ButtonLink>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <h3 className="font-display-tight text-2xl font-extrabold uppercase text-foreground">
                      Recovery Day
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      No group classes are listed for {dayLabel} in this illustrative week. Select Monday through
                      Saturday to inspect a class in detail.
                    </p>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
