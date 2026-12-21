import { ArrowLeft } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface NotFoundProps {
  onReturnHome: () => void;
}

export function NotFound({ onReturnHome }: NotFoundProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-6 py-20 text-center dark:bg-[#060B16]">
      <p className="font-mono text-sm tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
        404
      </p>
      <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.03em] text-[#0B1221] dark:text-[#F8FAFC]">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
        The address you visited does not exist on {PORTFOLIO_PROFILE.name}&apos;s
        portfolio. Head back home to explore skills, projects, and contact details.
      </p>
      <button
        type="button"
        onClick={onReturnHome}
        className="mt-8 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer dark:bg-[#3B82F6] dark:text-[#060B16] dark:font-semibold dark:hover:bg-[#60A5FA]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </button>
    </main>
  );
}
