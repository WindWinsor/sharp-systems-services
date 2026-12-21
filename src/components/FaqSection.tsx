import { Plus } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/business';
import { Reveal } from './MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-ivory-300 bg-white py-16 sm:py-20 dark:border-[#3a2a2c] dark:bg-[#1a1011]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="text-sm font-semibold text-maroon-700 dark:text-gold-400">
              Before you visit
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl dark:text-ivory-100">
              Common questions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
              Quick answers about calling ahead, laptop upgrades, Epson printers, and bringing devices in for repair.
            </p>
          </Reveal>

          <Reveal delay={80} className="divide-y divide-ivory-300 border-t border-b border-ivory-300 lg:col-span-8 dark:divide-[#3a2a2c] dark:border-[#3a2a2c]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="group flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-maroon-700 dark:hover:text-gold-400"
                  >
                    <span className="font-display text-lg font-semibold leading-snug text-ink-900 transition-colors group-hover:text-maroon-700 dark:text-ivory-100 dark:group-hover:text-gold-400">
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 text-maroon-700 transition-transform duration-300 ease-out dark:text-gold-400 ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    className="accordion-panel"
                    data-open={isOpen ? 'true' : 'false'}
                    aria-hidden={!isOpen}
                  >
                    <div className="accordion-inner">
                      <p className="pb-6 pr-8 text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
