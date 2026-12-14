'use client'

import { ArrowRight, Check } from 'lucide-react'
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
  const indexLabel = String(index + 1).padStart(2, '0')

  return (
    <div className="flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border-strong bg-surface lg:aspect-[4/5]">
        <SafeImage
          key={program.id}
          src={program.image}
          alt={program.imageAlt}
          sizes="(min-width: 1024px) 46vw, 100vw"
          className={cn('object-cover', imageFocusByProgram[program.id])}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-transparent"
        />
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 text-xs text-foreground">
          <span className="font-semibold uppercase tracking-[0.14em]">
            <span className="tabular-nums text-accent">{indexLabel}.</span> {categoryLabel[program.category]}
          </span>
          <span className="tabular-nums text-foreground/85">
            ~{program.sampleDurationMinutes} min · {program.level}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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
              <Check aria-hidden="true" className="size-4 shrink-0" />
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
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </ButtonLink>
      </div>
    </div>
  )
}
