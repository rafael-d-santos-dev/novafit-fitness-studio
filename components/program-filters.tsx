import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export type IntentionFilter = 'all' | 'strength' | 'conditioning' | 'movement' | 'personal'

export const intentionOptions: { value: IntentionFilter; label: string; hint: string }[] = [
  { value: 'all', label: 'All sessions', hint: 'All 4 programs' },
  { value: 'strength', label: 'Strength', hint: 'Main lifts & load' },
  { value: 'conditioning', label: 'Conditioning', hint: 'Intervals & engine' },
  { value: 'movement', label: 'Movement quality', hint: 'Kettlebells & mobility' },
  { value: 'personal', label: 'One-to-one coaching', hint: 'Tailored 1:1 sessions' },
]

interface ProgramFiltersProps {
  value: IntentionFilter
  onChange: (value: IntentionFilter) => void
  controlsId: string
}

export function ProgramFilters({ value, onChange, controlsId }: ProgramFiltersProps) {
  return (
    <div role="group" aria-label="Stage A: Choose training intention" className="flex flex-wrap gap-2">
      {intentionOptions.map((option) => {
        const isActive = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            aria-controls={controlsId}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-sm border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-150',
              isActive
                ? 'border-accent bg-accent text-accent-foreground'
                : 'border-border-strong bg-surface text-muted-foreground hover:border-foreground hover:text-foreground',
            )}
          >
            {isActive && <Check aria-hidden="true" className="size-3.5 shrink-0" />}
            <span>{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
