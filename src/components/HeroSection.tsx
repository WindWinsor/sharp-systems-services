import { ArrowDownRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { Reveal } from './MotionPrimitives';

const QUICK_FACTS = [
  {
    label: 'Serving Nashik since',
    value: '2017',
    detail: 'Local computer sales & service',
  },
  {
    label: 'Official partner',
    value: 'Epson Certified',
    detail: 'Channel partner for printers & ink',
  },
  {
    label: 'Daily opening time',
    value: 'Opens 9:00 AM',
    detail: 'Opposite Bal Bharti, Ganesh Nagar',
  },
  {
    label: 'Customer rating',
    value: '5.0 / 5',
    detail: 'Rated on Justdial directory',
  },
] as const;

export function HeroSection() {
  const generalWhatsApp = buildWhatsAppUrl(
    'Hello Sharp Systems & Services, I have an enquiry about a computer, laptop, repair, Epson printer, or web designing.'
  );

  return (
    <section id="top" className="relative">
      <div className="blade-edge-gold bg-gold-500 pb-2">
        <div className="blade-edge-maroon relative overflow-hidden bg-maroon-700 text-ivory-50 dark:bg-maroon-900">
          {/* Ambient Nano Banana studio photography backdrop */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src="/assets/generated/hero-workshop.jpg"
              alt=""
              className="animate-ken-burns h-full w-full object-cover object-right opacity-38 sm:opacity-44"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-maroon-800 via-maroon-700/82 to-maroon-800/38 dark:from-maroon-950 dark:via-maroon-900/85 dark:to-maroon-950/42" />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/70 via-transparent to-maroon-900/25 dark:from-maroon-950/85" />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-5 pt-14 pb-24 sm:px-6 sm:pt-18 sm:pb-28 lg:px-8 lg:pt-20 lg:pb-32">
            <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="flex flex-col justify-center lg:col-span-7">
                <p
                  className="hero-rise mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium tracking-wide text-gold-400"
                  style={{ animationDelay: '60ms' }}
                >
                  <span>Ganesh Nagar, Nashik</span>
                  <span aria-hidden="true">·</span>
                  <span>Est. 2017</span>
                  <span aria-hidden="true">·</span>
                  <span>Epson Certified Channel Partner</span>
                </p>

                <h1
                  className="hero-rise font-display max-w-xl text-balance text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
                  style={{ animationDelay: '140ms' }}
                >
                  Computers, repairs, and web design right here in Nashik
                </h1>

                <p
                  className="hero-rise mt-6 max-w-xl text-lg leading-relaxed text-ivory-200/95"
                  style={{ animationDelay: '220ms' }}
                >
                  Laptops, desktops, spare parts, Epson EcoTank printers, dependable repairs, and web designing from our shop opposite Bal Bharti on the Mumbai-Agra Highway.
                </p>

                <div
                  className="hero-rise mt-9 flex flex-wrap items-center gap-4"
                  style={{ animationDelay: '300ms' }}
                >
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="btn-sheen inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-gold-500 px-6 py-3 text-base font-semibold text-maroon-800 transition-colors hover:bg-gold-400"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call the shop</span>
                  </a>

                  <a
                    href={generalWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap border-2 border-gold-500/80 bg-maroon-800/35 px-6 py-3 text-base font-semibold text-ivory-50 backdrop-blur-xs transition-colors hover:bg-gold-500 hover:text-maroon-800"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>

                <a
                  href={BUSINESS_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-rise group mt-7 inline-flex w-fit items-center gap-2 border-b border-gold-500/40 pb-1 text-sm font-medium text-ivory-200 transition-colors hover:border-gold-400 hover:text-white"
                  style={{ animationDelay: '370ms' }}
                >
                  <MapPin className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                  <span>Plot No. 4, Indrayani, opposite Bal Bharti, Nashik 422009</span>
                  <ArrowDownRight
                    className="h-4 w-4 shrink-0 text-gold-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
                <div
                  className="hero-card-in editorial-frame relative flex w-full max-w-sm flex-col justify-between border border-gold-500/35 bg-maroon-800/72 p-8 shadow-[0_24px_50px_-20px_rgba(18,6,8,0.75)] backdrop-blur-md dark:bg-maroon-950/78"
                  style={{ animationDelay: '220ms' }}
                >
                  <div className="flex items-center justify-between border-b border-gold-500/20 pb-4 text-xs font-medium text-ivory-200/80">
                    <span>Authorized &amp; local</span>
                    <span className="tabular-nums text-gold-400">PIN 422009</span>
                  </div>

                  <div className="relative my-8 flex flex-col items-center justify-center">
                    <div
                      className="animate-subtle-glow pointer-events-none absolute h-44 w-44 rounded-full bg-gold-500/12 blur-2xl"
                      aria-hidden="true"
                    />
                    <div
                      className="animate-orbit-slow pointer-events-none absolute h-48 w-48 rounded-full border border-dashed border-gold-500/22"
                      aria-hidden="true"
                    />
                    <div
                      className="animate-orbit-reverse pointer-events-none absolute h-38 w-38 rounded-full border border-gold-500/30"
                      aria-hidden="true"
                    >
                      <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold-400 shadow-[0_0_8px_rgba(236,195,101,0.7)]" />
                    </div>
                    <img
                      src={BUSINESS_INFO.logoSrc}
                      alt="Sharp Systems & Services triple wave emblem"
                      width={128}
                      height={128}
                      referrerPolicy="no-referrer"
                      className="relative h-32 w-32 rounded-full ring-2 ring-gold-500 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out hover:scale-[1.03]"
                    />
                    <p className="font-display mt-5 text-center text-lg font-bold tracking-tight text-white">
                      Sharp Systems <span className="text-gold-400">&amp;</span> Services
                    </p>
                    <p className="mt-1 text-center text-sm text-ivory-200/80">
                      Rajiv Nagar · Mumbai-Agra Highway
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-gold-500/20 pt-5 text-sm">
                    <div>
                      <p className="text-xs text-ivory-200/70">Proprietor</p>
                      <p className="mt-0.5 font-semibold text-white">{BUSINESS_INFO.proprietor}</p>
                    </div>
                    <div>
                      <p className="text-xs text-ivory-200/70">Opening time</p>
                      <p className="mt-0.5 font-semibold tabular-nums text-gold-400">9:00 AM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-8 pb-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-ivory-300 pb-8 md:grid-cols-4 dark:border-[#3a2a2c]">
          {QUICK_FACTS.map((fact, idx) => (
            <Reveal key={fact.label} delay={idx * 70} variant="fade">
              <p className="text-xs font-medium text-ink-500 dark:text-[#b5a2a4]">{fact.label}</p>
              <p className="font-display mt-1 text-xl font-extrabold tabular-nums tracking-tight text-maroon-700 sm:text-2xl dark:text-gold-400">
                {fact.value}
              </p>
              <p className="mt-0.5 text-sm text-ink-700 dark:text-[#d9c3c5]">{fact.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
