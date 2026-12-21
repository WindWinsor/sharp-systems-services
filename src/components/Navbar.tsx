import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUSINESS_INFO } from '../data/business';
import { ScrollProgress } from './MotionPrimitives';

const NAV_LINKS = [
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#epson', id: 'epson', label: 'Epson Partner' },
  { href: '#process', id: 'process', label: 'Process' },
  { href: '#visit', id: 'visit', label: 'Visit Shop' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveId('');
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-gold-500/20 bg-maroon-700/95 text-ivory-50 backdrop-blur-md transition-shadow duration-300 dark:border-gold-500/15 dark:bg-maroon-900/95 ${
        scrolled ? 'shadow-[0_10px_28px_-14px_rgba(30,11,13,0.65)]' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap text-base font-bold tracking-tight text-ivory-50 transition-opacity hover:opacity-95 sm:text-lg"
          aria-label="Sharp Systems and Services home"
        >
          <img
            src={BUSINESS_INFO.logoSrc}
            alt="Sharp Systems & Services logo"
            width={36}
            height={36}
            referrerPolicy="no-referrer"
            className="h-9 w-9 shrink-0 rounded-full ring-2 ring-gold-500/80 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:ring-gold-400"
          />
          <span className="font-display font-bold tracking-tight">
            Sharp Systems <span className="text-gold-500">&amp;</span> Services
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-ivory-200 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gold-400 transition-transform duration-300 ease-out ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="btn-sheen hidden shrink-0 items-center gap-2 whitespace-nowrap bg-gold-500 px-4 py-2 text-sm font-semibold text-maroon-800 transition-colors hover:bg-gold-400 sm:inline-flex"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">{BUSINESS_INFO.phoneShort}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-gold-500/40 text-ivory-50 transition-colors hover:bg-maroon-600 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="animate-panel-in border-t border-gold-500/20 bg-maroon-800 px-5 py-4 md:hidden dark:bg-maroon-950"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center border-b border-white/10 text-base font-medium text-ivory-100 transition-colors hover:text-gold-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={() => setMenuOpen(false)}
              className="btn-sheen mt-3 inline-flex min-h-11 items-center justify-center gap-2 bg-gold-500 px-4 py-2.5 text-sm font-semibold text-maroon-800 transition-colors hover:bg-gold-400"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}

      <ScrollProgress />
    </header>
  );
}
