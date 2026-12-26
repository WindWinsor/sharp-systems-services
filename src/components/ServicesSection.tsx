import {
  ArrowUpRight,
  Cctv,
  Check,
  CodeXml,
  HardDrive,
  type LucideIcon,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { SERVICE_CATEGORIES, type ServiceCategoryId, buildWhatsAppUrl } from '../data/business';
import { Reveal } from './MotionPrimitives';

const CATEGORY_ICONS: Record<ServiceCategoryId, LucideIcon> = {
  networking: Network,
  hardware: Server,
  storage: HardDrive,
  'it-security': ShieldCheck,
  surveillance: Cctv,
  'web-development': CodeXml,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="border-b border-ivory-300 pb-8 dark:border-[#3a2a2c]">
          <h2 className="font-display max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl dark:text-ivory-100">
            IT infrastructure services for business and industry
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
            Supply, installation and configuration of networks, computers, storage and security, all from one team in Nashik.
          </p>

          <nav className="mt-7 flex flex-wrap items-center gap-2" aria-label="Service categories">
            {SERVICE_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="inline-flex min-h-10 items-center whitespace-nowrap border border-ivory-300 bg-white px-3.5 py-2 text-sm font-semibold text-ink-700 transition-colors hover:border-maroon-700 hover:text-maroon-700 dark:border-[#3a2a2c] dark:bg-[#1e1213] dark:text-[#d9c3c5] dark:hover:border-gold-400 dark:hover:text-gold-400"
              >
                {category.label}
              </a>
            ))}
          </nav>
        </Reveal>

        <div className="divide-y divide-ivory-300 dark:divide-[#3a2a2c]">
          {SERVICE_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-title`}
                className="grid gap-8 py-12 sm:py-14 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-24">
                    <Icon className="h-8 w-8 text-maroon-700 dark:text-gold-400" strokeWidth={1.6} aria-hidden="true" />
                    <h3
                      id={`${category.id}-title`}
                      className="font-display mt-4 text-balance text-2xl font-extrabold tracking-tight text-ink-900 dark:text-ivory-100"
                    >
                      {category.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
                      {category.intro}
                    </p>
                    <a
                      href={buildWhatsAppUrl(category.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Request a quote for ${category.title} on WhatsApp`}
                      className="group mt-5 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-maroon-700 underline decoration-gold-500 decoration-2 underline-offset-6 transition-colors hover:text-maroon-600 dark:text-gold-400 dark:hover:text-gold-500"
                    >
                      <span>Request a quote</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                <div className="divide-y divide-ivory-200 border border-ivory-300 bg-white lg:col-span-8 dark:divide-[#322224] dark:border-[#3a2a2c] dark:bg-[#1e1213]">
                  {category.services.map((service) => (
                    <article
                      key={service.id}
                      id={service.id}
                      className="grid gap-x-8 gap-y-4 p-6 sm:p-7 md:grid-cols-5"
                    >
                      <div className="md:col-span-3">
                        <h4 className="font-display text-lg font-bold tracking-tight text-ink-900 sm:text-xl dark:text-ivory-100">
                          {service.title}
                        </h4>
                        <p className="mt-2 text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
                          {service.description}
                        </p>
                      </div>
                      <ul className="space-y-2 md:col-span-2 md:pt-1">
                        {service.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-snug text-ink-700 dark:text-[#d9c3c5]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700 dark:text-gold-400"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
