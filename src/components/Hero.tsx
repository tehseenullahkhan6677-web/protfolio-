import { type MouseEvent, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

interface HeroProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigateContact: () => void;
  onNotify: (message: string) => void;
}

export function Hero({
  theme,
  onToggleTheme,
  onNavigateContact,
  onNotify,
}: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glowPos, setGlowPos] = useState({ x: 75, y: 20 });

  const handleSectionMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  const handleVisualMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -relY * 4.5,
      rotateY: relX * 5.5,
    });
  };

  const handleVisualLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      onNotify(`Copied ${PORTFOLIO_PROFILE.email}`);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onNotify('Copy failed — please use the contact section below');
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      onMouseMove={handleSectionMove}
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] dark:border-slate-800/70 dark:bg-[#060B16]"
    >
      {/* Subtle architectural grid atmosphere */}
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_top,black_28%,transparent_75%)]"
      />

      {/* Pointer-responsive subtle electric-blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            theme === 'dark'
              ? `radial-gradient(640px circle at ${glowPos.x}% ${glowPos.y}%, rgba(59, 130, 246, 0.13), transparent 62%)`
              : `radial-gradient(640px circle at ${glowPos.x}% ${glowPos.y}%, rgba(37, 99, 235, 0.08), transparent 62%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-12 lg:px-8 lg:pt-24 lg:pb-16">
        {/* Balanced Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Confident Editorial Typography */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="hero-enter mb-5 text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {PORTFOLIO_PROFILE.name} &middot; {PORTFOLIO_PROFILE.role}
            </p>

            <h1
              id="hero-heading"
              className="hero-enter hero-enter-delay-1 font-display text-[clamp(2.65rem,5.4vw,4.35rem)] leading-[1.04] font-bold tracking-[-0.032em] text-[#0B1221] dark:text-[#F8FAFC]"
            >
              Building Modern Digital{' '}
              <span className="relative inline-block text-[#2563EB] dark:text-[#60A5FA]">
                Experiences
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-1 left-0 h-[2px] bg-[#2563EB]/35 dark:bg-[#3B82F6]/45"
                />
              </span>
              <span className="text-[#0B1221] dark:text-[#F8FAFC]">.</span>
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-[17px] dark:text-slate-300/90">
              {PORTFOLIO_PROFILE.heroSupporting}
            </p>

            <div className="hero-enter hero-enter-delay-2 mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 dark:bg-[#3B82F6] dark:text-[#060B16] dark:font-semibold dark:hover:bg-[#60A5FA]"
              >
                <span>View My Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onNavigateContact}
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-[#0B1221] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700/90 dark:bg-[#0D1526] dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-[#131F37]"
              >
                <span>Contact Me</span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-slate-400"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Right Column: Subtle Perspective-Responsive Studio Visual */}
          <div
            onMouseMove={handleVisualMove}
            onMouseLeave={handleVisualLeave}
            className="hero-enter hero-enter-delay-1 lg:col-span-6 [perspective:1200px]"
          >
            <div
              className="relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-[#0D1526] shadow-md transition-transform duration-300 ease-out sm:min-h-[360px] lg:min-h-[430px] dark:border-slate-800 dark:shadow-2xl dark:shadow-black/40"
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
            >
              <div className="relative flex-1 overflow-hidden">
                {!imageError ? (
                  <img
                    src={PORTFOLIO_PROFILE.heroImage}
                    alt="Minimalist midnight-navy developer workspace with modern desk lighting"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0D1526] via-[#101C33] to-[#060B16] p-8 text-center">
                    <Code2 className="h-10 w-10 text-[#3B82F6]" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-slate-100">
                      Mubashir &middot; Web Development
                    </p>
                    <p className="text-sm text-slate-400">
                      Focused on clean structure and responsive design
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060B16]/90 via-[#060B16]/40 to-transparent"
                />
              </div>

              {/* Clean integrated caption rail */}
              <div className="flex items-center justify-between gap-4 border-t border-slate-800/90 bg-[#080F1E]/95 px-5 py-3.5 text-xs">
                <a
                  href="#projects"
                  className="group inline-flex min-w-0 items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-[#60A5FA]"
                >
                  <span className="truncate">
                    Featured: Mubashir Dental Clinic
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#60A5FA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <span className="font-mono tabular-nums text-slate-400 shrink-0">
                  PK
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Metadata Rail + Quick Copy + Theme Switch */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200/90 pt-6 md:flex-row md:items-center md:justify-between dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
            <span className="font-medium text-[#0B1221] dark:text-slate-200">
              {PORTFOLIO_PROFILE.location}
            </span>
            <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
              &middot;
            </span>
            <span>Open to Junior Roles &amp; Internships</span>
            <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
              &middot;
            </span>
            <span>HTML, CSS, Java &amp; Next.js</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-200 hover:border-slate-400 hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700/80 dark:bg-[#0D1526] dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.email}</span>
                </>
              )}
            </button>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>
      </div>
    </section>
  );
}
