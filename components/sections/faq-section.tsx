import { FAQAccordion } from '@/components/faq-accordion'
import { faqItems } from '@/data/faq'

const decisionFaqItems = faqItems.filter((item) => item.id !== 'choose-plan')

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div data-reveal="">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="tabular-nums text-accent">07.</span> Before your trial
          </p>
          <h2 id="faq-title" className="font-display-tight text-5xl font-extrabold uppercase text-balance sm:text-6xl">
            Questions, answered.
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">
            Practical answers about level, what to bring, how the demo trial works, and site limitations.
          </p>
        </div>
        <FAQAccordion items={decisionFaqItems} />
      </div>
    </section>
  )
}
