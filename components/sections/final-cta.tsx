import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/button'

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="border-t border-border bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 pb-24 pt-16 sm:px-8 sm:pb-28 md:flex-row md:items-end md:justify-between md:py-24">
        <h2
          id="final-cta-title"
          className="font-display-tight max-w-3xl text-[clamp(2.5rem,7vw,5.75rem)] font-extrabold uppercase text-foreground"
        >
          Your first session <span className="text-accent">starts here.</span>
        </h2>

        <ButtonLink href="#trial" size="lg" variant="primary" className="w-full shrink-0 sm:w-auto">
          <span>Request a Trial</span>
          <ArrowRight aria-hidden="true" className="size-4" />
        </ButtonLink>
      </div>
    </section>
  )
}
