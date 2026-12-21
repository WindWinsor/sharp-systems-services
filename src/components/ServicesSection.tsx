import { ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import {
  SERVICE_FILTERS,
  SERVICES,
  type ServiceCategory,
  buildWhatsAppUrl,
} from '../data/business';
import { Reveal } from './MotionPrimitives';

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="services" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-ivory-300 pb-8 lg:flex-row lg:items-end dark:border-[#3a2a2c]">
          <div>
            <p className="text-sm font-semibold text-maroon-700 dark:text-gold-400">
              Hardware sales, repairs, business IT &amp; web design
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl dark:text-ivory-100">
              What we do at the shop
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter services by category"
          >
            {SERVICE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-10 shrink-0 whitespace-nowrap border px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'border-maroon-700 bg-maroon-700 text-ivory-50 shadow-[0_6px_16px_-10px_rgba(74,24,28,0.65)] dark:border-gold-500 dark:bg-gold-500 dark:text-maroon-800'
                      : 'border-ivory-300 bg-white text-ink-700 hover:border-maroon-700 hover:text-maroon-700 dark:border-[#3a2a2c] dark:bg-[#1e1213] dark:text-[#d9c3c5] dark:hover:border-gold-400 dark:hover:text-gold-400'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {visibleServices.map((service, idx) => {
            const spanClass =
              visibleServices.length === 1
                ? 'md:col-span-2 lg:col-span-6'
                : 'lg:col-span-3';

            return (
              <article
                key={`${activeFilter}-${service.id}`}
                style={{ animationDelay: `${idx * 65}ms` }}
                className={`card-accent animate-card-in group flex flex-col justify-between border border-ivory-300 bg-white p-6 hover:border-maroon-700/50 sm:p-7 dark:border-[#3a2a2c] dark:bg-[#1e1213] dark:hover:border-gold-500/50 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-ivory-200 pb-4 text-xs font-semibold text-ink-500 dark:border-[#322224] dark:text-[#b5a2a4]">
                    <span className="tabular-nums text-maroon-700 dark:text-gold-400">
                      {service.number}. {service.categoryLabel}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-ivory-200 transition-colors duration-300 group-hover:bg-gold-500/40 dark:bg-[#322224]" />
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-ink-900 sm:text-2xl dark:text-ivory-100">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm leading-snug text-ink-700 dark:text-[#d9c3c5]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700 dark:text-gold-400"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-ivory-200 pt-5 dark:border-[#322224]">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-maroon-700 transition-colors hover:text-gold-600 dark:text-gold-400 dark:hover:text-gold-300"
                  >
                    <span>Ask on WhatsApp</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
