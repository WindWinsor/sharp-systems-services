import { Moon, Sun } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Footer({ isDark, onToggleTheme }: FooterProps) {
  return (
    <footer className="border-t border-ivory-300 bg-white py-10 text-ink-700 dark:border-[#3a2a2c] dark:bg-[#1a1011] dark:text-[#b5a2a4]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src={BUSINESS_INFO.logoSrc}
              alt="Sharp Systems & Services logo"
              width={36}
              height={36}
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 rounded-full ring-1 ring-gold-500/70"
            />
            <div>
              <p className="font-display text-base font-bold text-ink-900 dark:text-ivory-100">
                {BUSINESS_INFO.name}
              </p>
              <p className="text-sm text-ink-500 dark:text-[#b5a2a4]">
                Ganesh Nagar, opposite Bal Bharti, Nashik 422009
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium" aria-label="Footer navigation">
            <a href="#services" className="hover:text-maroon-700 dark:hover:text-gold-400">
              Services
            </a>
            <a href="#epson" className="hover:text-maroon-700 dark:hover:text-gold-400">
              Epson Partner
            </a>
            <a href="#process" className="hover:text-maroon-700 dark:hover:text-gold-400">
              Process
            </a>
            <a href="#faq" className="hover:text-maroon-700 dark:hover:text-gold-400">
              FAQ
            </a>
            <a href="#visit" className="hover:text-maroon-700 dark:hover:text-gold-400">
              Visit
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-ivory-200 pt-6 text-sm sm:flex-row sm:items-center dark:border-[#322224]">
          <p className="text-ink-500 dark:text-[#b5a2a4]">
            © 2026 {BUSINESS_INFO.name}, Nashik · {BUSINESS_INFO.partnerTitle} ·{' '}
            <a
              href={BUSINESS_INFO.phoneHref}
              className="font-semibold tabular-nums text-ink-900 hover:text-maroon-700 dark:text-ivory-100 dark:hover:text-gold-400"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </p>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex min-h-9 shrink-0 items-center gap-2 border border-ivory-300 bg-ivory-50 px-3 py-1.5 text-xs font-semibold text-ink-700 transition-colors hover:border-maroon-700 hover:text-maroon-700 dark:border-[#3a2a2c] dark:bg-[#140d0e] dark:text-[#d9c3c5] dark:hover:border-gold-400 dark:hover:text-gold-400"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Light theme</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Dark theme</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
