import { ArrowRight } from 'lucide-react'
import { buttonStyles } from '@/components/button'
import { cn } from '@/lib/utils'

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-title"
      className="surface-lime border-t border-[#0A0A0A]/15 bg-accent text-[#0A0A0A]"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pb-24 pt-16 sm:px-8 sm:pb-28 md:flex-row md:items-end md:justify-between md:py-24 lg:py-28">
        <div data-reveal="" className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#2B3318]">
            Portfolio Demo · No Booking Processed
          </p>
          <h2
            id="final-cta-title"
            className="font-display-tight text-[clamp(2.75rem,7.5vw,6.25rem)] font-extrabold uppercase text-[#0A0A0A]"
          >
            Your first session starts here.
          </h2>
        </div>

        <a
          href="#trial"
          className={cn(
            buttonStyles({ size: 'lg' }),
            'w-full shrink-0 bg-[#0A0A0A] text-[#F2F4EF] hover:bg-[#1E1E1E] sm:w-auto',
          )}
        >
          <span>Request a Trial</span>
          <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-accent" />
        </a>
      </div>
    </section>
  )
}
