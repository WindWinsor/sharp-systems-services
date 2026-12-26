/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IndustriesSection } from './components/IndustriesSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { StructuredData } from './components/StructuredData';
import { VisitSection } from './components/VisitSection';

const THEME_STORAGE_KEY = 'sharp-systems-theme';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'dark') {
    return true;
  }
  if (saved === 'light') {
    return false;
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-ivory-100 text-ink-900 transition-colors dark:bg-[#140d0e] dark:text-[#f0e8e8]">
      <StructuredData />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <IndustriesSection />
        <ProcessSection />
        <FaqSection />
        <VisitSection />
      </main>
      <Footer isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
    </div>
  );
}
