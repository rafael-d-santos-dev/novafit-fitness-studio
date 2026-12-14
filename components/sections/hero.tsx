import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { ButtonLink } from '@/components/button'

const floorStatus = [
  { index: '01', label: 'Programs', value: 'Strength · Functional · HIIT · 1:1' },
  { index: '02', label: 'Format', value: 'Coach-led small groups' },
  { index: '03', label: 'First step', value: 'Introductory trial session' },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-5 sm:px-8 md:pb-14 md:pt-8">
        {/* Top editorial rail */}
        <div className="hero-enter flex flex-wrap items-center justify-between gap-3 border-b border-border-strong/70 pb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            NovaFit <span aria-hidden="true" className="mx-1.5 text-border-strong">·</span> Performance Studio
          </p>
          <p className="text-xs font-medium text-muted-foreground">Portfolio demo · Fictional studio</p>
        </div>

        {/* Asymmetric training-floor composition: mobile image first, desktop split */}
        <div className="mt-8 grid items-center gap-8 md:mt-10 md:grid-cols-12 md:gap-10">
          {/* Athlete photography: top on mobile, right column on desktop, single caption marker */}
          <figure className="relative md:order-2 md:col-span-6 lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-border-strong bg-surface md:aspect-[5/4] lg:aspect-[16/11]">
              <Image
                src="/images/hero.webp"
                alt="An athlete driving through a barbell movement inside the dimly lit NovaFit training floor."
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="hero-reveal-photo object-cover object-[64%_22%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/85 via-background/30 to-transparent"
              />
              <figcaption className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 border-t border-border-strong/80 pt-2.5 text-xs text-foreground/90 sm:bottom-4 sm:left-4 sm:right-4">
                <span className="font-medium uppercase tracking-[0.14em]">Studio floor · Session 01</span>
                <span className="hidden text-muted-foreground sm:inline">Strength &amp; conditioning</span>
              </figcaption>
            </div>
          </figure>

          {/* Primary editorial lockup */}
          <div className="min-w-0 md:order-1 md:col-span-6 lg:col-span-5">
            <h1
              id="hero-title"
              className="hero-enter hero-delay-1 font-display-tight max-w-xl text-[clamp(3.15rem,11vw,6.75rem)] font-extrabold uppercase text-foreground"
            >
              Train
              <br />
              Beyond
              <br />
              <span className="text-accent">Limits.</span>
            </h1>

            <p className="hero-enter hero-delay-2 mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Train with purpose. Build strength, confidence, and habits that last.
            </p>

            <div className="hero-enter hero-delay-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="#train" size="lg">
                Find your session
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <a
                href="#week"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-foreground underline underline-offset-4 transition-colors hover:text-accent"
              >
                <span>See the week</span>
                <ArrowRight aria-hidden="true" className="size-4 text-accent" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom floor status rail */}
        <dl className="hero-enter hero-delay-3 mt-10 grid gap-5 border-t border-border-strong pt-6 sm:mt-12 sm:grid-cols-3 sm:gap-6">
          {floorStatus.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                <span aria-hidden="true" className="tabular-nums text-accent">
                  {item.index}.
                </span>
                <span className="text-foreground">{item.label}</span>
              </dt>
              <dd className="mt-1.5 text-sm text-muted-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
