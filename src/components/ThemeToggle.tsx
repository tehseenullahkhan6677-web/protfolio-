import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
  className?: string;
}

export function ThemeToggle({ theme, onToggle, className = '' }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-200 hover:border-slate-400 hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700/80 dark:bg-[#0D1526] dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white ${className}`}
    >
      {isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
          <span>Light theme</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
          <span>Dark theme</span>
        </>
      )}
    </button>
  );
}
