import { ArrowUpRight, Printer } from 'lucide-react';
import { BUSINESS_INFO, EPSON_HIGHLIGHTS, buildWhatsAppUrl } from '../data/business';
import { Reveal } from './MotionPrimitives';

export function EpsonSection() {
  const epsonWhatsApp = buildWhatsAppUrl(
    'Hello Sharp Systems & Services, I am interested in Epson EcoTank printers or original Epson ink bottles. Could you share availability?'
  );

  return (
    <section id="epson" className="py-10 sm:py-14">
      <div className="blade-top-section bg-maroon-700 pt-18 pb-16 text-ivory-50 sm:pt-22 sm:pb-20 dark:bg-maroon-900">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-gold-400">
                <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.partnerTitle}</span>
              </div>

              <h2 className="font-display mt-3 text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                Reliable Epson printers and genuine ink in Nashik
              </h2>

              <p className="mt-4 text-base leading-relaxed text-ivory-200/90">
                Whether you need a compact EcoTank printer for school assignments at home or a workhorse multifunction unit for a clinic, office, or shop counter, buy through an authorized local partner who helps with setup too.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={epsonWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-gold-500 px-5 py-3 text-sm font-semibold text-maroon-800 transition-colors hover:bg-gold-400"
                >
                  <span>Enquire about Epson models</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-12 shrink-0 items-center border-b-2 border-gold-500/70 px-1 py-2 text-sm font-semibold text-ivory-50 transition-colors hover:border-gold-400 hover:text-gold-400"
                >
                  Check ink stock by phone
                </a>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal variant="curtain" delay={100} className="mb-8">
                <div className="editorial-frame group overflow-hidden border border-gold-500/30 bg-maroon-800/50">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src="/assets/generated/epson-printer.jpg"
                      alt="Compact ink-tank all-in-one printer alongside cyan, magenta, yellow, and black refill ink bottles"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-950/65 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-xs font-medium text-ivory-100/95">
                      <span>EcoTank ink-tank printing &amp; refills</span>
                      <span className="text-gold-400">CMYK genuine supplies</span>
                    </div>
                  </div>
                </div>
              </Reveal>

              <div className="divide-y divide-gold-500/20 border-t border-b border-gold-500/20">
                {EPSON_HIGHLIGHTS.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 90} variant="fade">
                    <div className="group grid gap-2 py-6 transition-colors hover:bg-white/[0.025] sm:grid-cols-12 sm:gap-6 sm:px-2">
                      <span className="font-display text-sm font-bold tabular-nums text-gold-400 transition-transform duration-300 group-hover:translate-x-0.5 sm:col-span-2">
                        0{idx + 1}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="font-display text-lg font-bold tracking-tight text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-base leading-relaxed text-ivory-200/85">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
