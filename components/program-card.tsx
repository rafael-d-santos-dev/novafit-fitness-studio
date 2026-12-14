'use client'

import { ArrowRight, Check, Clock } from 'lucide-react'
import { Button, ButtonLink } from '@/components/button'
import { SafeImage } from '@/components/safe-image'
import { useTrialSelection } from '@/components/trial-selection-context'
import { cn } from '@/lib/utils'
import type { Program, ProgramId } from '@/types'

const categoryLabel: Record<Program['category'], string> = {
  strength: 'Strength',
  conditioning: 'Conditioning',
  personal: 'Personal Training',
}

const imageFocusByProgram: Record<ProgramId, string> = {
  strength: 'object-[50%_22%]',
  functional: 'object-[46%_18%]',
  hiit: 'object-[52%_20%]',
  personal: 'object-[50%_20%]',
}

export function ProgramCard({
  program,
  index = 0,
}: {
  program: Program
  index?: number
}) {
  const { program: selectedProgramId, setProgram } = useTrialSelection()
  const isSelectedForTrial = selectedProgramId === program.id
  const titleId = `program-${program.id}-title`
  const indexLabel = String(index + 1).padStart(2, '0')

  return (
    <article
      aria-labelledby={titleId}
      className="flex w-full flex-col overflow-hidden rounded-sm border border-border-strong bg-surface transition-colors duration-150 lg:flex-row"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-raised lg:aspect-auto lg:min-h-[26rem] lg:w-[52%]">
        <SafeImage
          src={program.image}
          alt={program.imageAlt}
          sizes="(min-width: 1024px) 46vw, 100vw"
          className={cn('object-cover', imageFocusByProgram[program.id])}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface/80 via-surface/20 to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:w-[48%] lg:p-9">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <span>
              <span aria-hidden="true" className="tabular-nums text-accent">
                {indexLabel}.
              </span>{' '}
              {categoryLabel[program.category]}
            </span>
            {isSelectedForTrial && (
              <span className="inline-flex items-center gap-1.5 text-accent">
                <Check aria-hidden="true" className="size-3.5" />
                <span>Selected for trial</span>
              </span>
            )}
          </div>

          <h3
            id={titleId}
            className="font-display-tight mt-5 text-3xl font-extrabold uppercase text-foreground sm:text-4xl lg:text-5xl"
          >
            {program.name}
          </h3>

          <p className="mt-4 max-w-prose text-pretty text-base leading-relaxed text-muted-foreground">
            {program.description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-4 text-sm">
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">Sample length</dt>
              <dd className="mt-1 flex items-center gap-1.5 font-semibold tabular-nums text-foreground">
                <Clock aria-hidden="true" className="size-4 text-accent" />
                <span>~{program.sampleDurationMinutes} min</span>
                <span className="sr-only"> (sample duration)</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">Level</dt>
              <dd className="mt-1 font-semibold text-foreground">{program.level}</dd>
            </div>
          </dl>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Session focus</p>
            <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/90">
              {program.focus.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="text-accent">
                    ·
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:flex-wrap sm:items-center">
          <Button
            type="button"
            size="md"
            variant={isSelectedForTrial ? 'secondary' : 'primary'}
            aria-pressed={isSelectedForTrial}
            onClick={() => setProgram(program.id)}
            className={cn('w-full sm:w-auto', isSelectedForTrial && 'border-accent text-accent')}
          >
            {isSelectedForTrial ? (
              <>
                <Check aria-hidden="true" className="size-4" />
                <span>Selected for trial</span>
              </>
            ) : (
              <span>Select for trial</span>
            )}
          </Button>
          <ButtonLink
            href="#trial-form"
            size="md"
            variant="secondary"
            onClick={() => setProgram(program.id)}
            className="w-full sm:w-auto"
          >
            <span>Book intro session</span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}
