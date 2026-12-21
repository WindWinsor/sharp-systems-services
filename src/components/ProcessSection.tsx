import { PROCESS_STEPS } from '../data/business';
import { Reveal } from './MotionPrimitives';

export function ProcessSection() {
  return (
    <section id="process" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-maroon-700 dark:text-gold-400">
            Straightforward local service
          </p>
          <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl dark:text-ivory-100">
            How repairs and orders work
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
            No call-center queues or guesswork — deal directly with the shop opposite Bal Bharti on Mumbai-Agra Highway.
          </p>
        </Reveal>

        <Reveal variant="curtain" delay={90} className="mt-10">
          <div className="editorial-frame group overflow-hidden border border-ivory-300 bg-maroon-950 dark:border-[#3a2a2c]">
            <div className="relative aspect-[16/9] w-full overflow-hidden md:aspect-[2/1]">
              <img
                src="/assets/generated/repair-bench.jpg"
                alt="Precision laptop repair and NVMe SSD upgrade on an anti-static service bench"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-950/70 via-maroon-950/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-5 bottom-4 left-5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-ivory-100/95">
                <span>Hands-on diagnostics, SSD upgrades &amp; careful hardware assembly</span>
                <span className="tabular-nums text-gold-400">Since 2017 · Nashik</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 100}>
              <div className="step-rule border-t-2 border-ink-900/20 pt-6 dark:border-gold-500/25">
                <p className="font-display text-sm font-bold tabular-nums text-maroon-700 dark:text-gold-400">
                  Step {step.number}
                </p>
                <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-ink-900 dark:text-ivory-100">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
