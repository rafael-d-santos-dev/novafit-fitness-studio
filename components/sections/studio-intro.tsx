import Image from 'next/image'

const principles = [
  {
    index: '01',
    title: 'Structure',
    body: 'Every class follows a plan. You know what the session is for and how it connects to the week before.',
  },
  {
    index: '02',
    title: 'Progress',
    body: 'Small, steady increases in load, skill, and effort. We track what matters and skip the guesswork.',
  },
  {
    index: '03',
    title: 'Welcome',
    body: 'Coaches learn your name and your starting point. No one is expected to know the lifts on day one.',
  },
]

export function StudioIntro() {
  return (
    <section
      id="space"
      aria-labelledby="studio-title"
      className="surface-chalk border-t border-chalk-border bg-chalk text-chalk-ink"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:py-28">
        <div data-reveal="" className="flex flex-wrap items-center justify-between gap-2 border-b border-chalk-border pb-4 text-xs">
          <p className="font-semibold uppercase tracking-[0.18em] text-chalk-muted">
            <span className="tabular-nums text-chalk-accent">01.</span> The floor &amp; method
          </p>
          <p className="font-medium text-chalk-muted">Coach-led concept</p>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Architectural studio photography */}
          <figure data-reveal="" className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-chalk-border bg-chalk-surface lg:aspect-[5/6]">
              <Image
                src="/images/studio.webp"
                alt="The NovaFit training floor: a row of squat racks and neatly stacked barbells under warm lighting."
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-[35%_48%] lg:object-center"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-chalk-muted">
              <span className="font-semibold uppercase tracking-[0.14em] text-chalk-ink">Training floor</span>
              <span>Squat racks · Free weights · Open lane</span>
            </figcaption>
          </figure>

          {/* Daylight editorial statement + unboxed principles */}
          <div className="min-w-0 lg:col-span-6">
            <div data-reveal="">
              <h2
                id="studio-title"
                className="font-display-tight text-[clamp(2.5rem,6vw,5rem)] font-extrabold uppercase text-chalk-ink"
              >
                Performance
                <br />
                is <span className="text-chalk-accent">built.</span>
              </h2>

              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-chalk-muted sm:text-lg">
                NovaFit is a concept for a small, coach-led studio. Performance is built through consistency,
                structured training, and intentional movement—around clear goals and a floor where every level belongs.
              </p>
            </div>

            <ol
              data-reveal-group=""
              className="mt-10 divide-y divide-chalk-border border-y border-chalk-border"
            >
              {principles.map((principle) => (
                <li
                  key={principle.title}
                  data-reveal-item=""
                  className="grid grid-cols-[2.5rem_1fr] gap-4 py-6"
                >
                  <span
                    aria-hidden="true"
                    className="font-display-tight pt-0.5 text-2xl font-extrabold tabular-nums text-chalk-accent"
                  >
                    {principle.index}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-chalk-ink sm:text-base">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-chalk-muted sm:text-base">
                      {principle.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
