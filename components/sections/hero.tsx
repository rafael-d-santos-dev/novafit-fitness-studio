import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { ButtonLink } from '@/components/button'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[34rem] flex-col justify-between overflow-hidden bg-background sm:min-h-[calc(100svh-4rem)]"
    >
      {/* Full-bleed atmospheric training floor photograph */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          data-hero-parallax=""
          className="hero-reveal-photo object-cover object-[68%_22%] lg:object-[72%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]/40" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#0A0A0A]/92 via-[#0A0A0A]/55 to-transparent lg:block" />
      </div>

      {/* Top editorial line */}
      <div className="mx-auto w-full max-w-7xl px-5 pt-6 sm:px-8 sm:pt-8">
        <div className="hero-enter flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4 text-xs">
          <p className="font-semibold uppercase tracking-[0.18em] text-foreground/90">
            NovaFit <span aria-hidden="true" className="mx-1.5 text-white/35">·</span> Performance Studio
          </p>
          <p className="font-medium text-muted-foreground">Portfolio demo · Fictional studio</p>
        </div>
      </div>

      {/* Bottom-anchored poster lockup */}
      <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-28 lg:pb-20">
        <div className="max-w-2xl">
          <h1
            id="hero-title"
            className="hero-enter hero-delay-1 font-display-tight text-[clamp(3.25rem,12vw,7.25rem)] font-extrabold uppercase text-foreground"
          >
            Train
            <br />
            Beyond
            <br />
            <span className="text-accent">Limits.</span>
          </h1>

          <p className="hero-enter hero-delay-2 mt-5 max-w-md text-pretty text-base leading-relaxed text-foreground/85 sm:text-lg">
            Train with purpose. Build strength, confidence, and habits that last.
          </p>

          <div className="hero-enter hero-delay-3 mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <ButtonLink href="#train" size="lg">
              <span>Explore training</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </ButtonLink>
            <a
              href="#week"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-foreground underline underline-offset-4 transition-colors hover:text-accent"
            >
              <span>See the week</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-accent" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
