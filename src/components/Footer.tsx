import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

function getPakistanTime(): string {
  try {
    return new Intl.DateTimeFormat('en-PK', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [pktTime, setPktTime] = useState<string>(() => getPakistanTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPktTime(getPakistanTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] dark:border-slate-800/80 dark:bg-[#060B16]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-display text-xl font-bold tracking-[0.04em] text-[#0B1221] dark:text-[#F1F5F9]"
            >
              {PORTFOLIO_PROFILE.wordmark}
              <span className="text-[#2563EB] dark:text-[#3B82F6]">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {PORTFOLIO_PROFILE.footerDescription}
            </p>
            <p className="mt-4">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="text-sm font-medium text-[#0B1221] transition-colors hover:text-[#2563EB] dark:text-slate-200 dark:hover:text-[#60A5FA]"
              >
                {PORTFOLIO_PROFILE.email}
              </a>
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#0B1221] dark:text-slate-200">
              Navigation
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-sm"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-slate-600 transition-colors hover:text-[#0B1221] dark:text-slate-400 dark:hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Theme & Top Control Column */}
          <div className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1221] transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700/80 dark:bg-[#0D1526] dark:text-slate-200 dark:hover:border-slate-500"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800/80 dark:text-slate-400">
          <p>
            &copy; {currentYear} {PORTFOLIO_PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono tabular-nums">
            {PORTFOLIO_PROFILE.location}
            {pktTime ? ` · ${pktTime} PKT` : ''}
          </p>
        </div>
      </div>
    </footer>
  );
}
