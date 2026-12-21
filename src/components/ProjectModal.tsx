import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

type ModalTab = 'overview' | 'features' | 'design';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    setActiveTab('overview');
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button for keyboard accessibility
    window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B16]/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0D1526]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {project.classification} &middot; {project.hosting}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B1221] dark:text-[#F8FAFC]"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-300 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 cursor-pointer dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#131F37] dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Case Study Tabs */}
        <div className="flex items-center gap-1 border-b border-slate-200 bg-slate-50 px-6 py-2.5 dark:border-slate-800 dark:bg-[#080F1E]">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'features', label: 'Verified Features' },
              { id: 'design', label: 'Live Palette & Structure' },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#0B1221] shadow-sm dark:bg-[#131F37] dark:text-white'
                    : 'text-slate-600 hover:text-[#0B1221] dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="overflow-hidden rounded-md border border-slate-200 bg-[#142B45] dark:border-slate-800">
                <img
                  src={project.previewImage}
                  alt={project.previewAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover object-center"
                />
              </div>

              <div className="space-y-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/90">
                <p className="font-medium text-[#0B1221] dark:text-slate-100">
                  Live site title: {project.liveTitle}
                </p>
                <p>{project.extendedSummary}</p>
              </div>

              <div className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-[#080F1E] dark:text-slate-300">
                <span className="font-semibold text-[#0B1221] dark:text-slate-100">
                  Project note:{' '}
                </span>
                {project.conceptNotice}
              </div>

              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Note on preview visual: The image above illustrates the clinic&apos;s
                calm architectural mood and color palette. Use &ldquo;View Live
                Website&rdquo; below to explore the deployed Netlify site directly.
              </p>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-5">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                Each feature below was confirmed directly by inspecting the deployed
                website at{' '}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#2563EB] underline underline-offset-4 dark:text-[#60A5FA]"
                >
                  mubashir-dental-clinic.netlify.app
                </a>
                .
              </p>

              <ul className="divide-y divide-slate-200 rounded-md border border-slate-200 bg-slate-50/70 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#080F1E]">
                {project.verifiedFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'design' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-[#0B1221] dark:text-slate-100">
                  Verified Site Palette
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Observed directly on the live clinic website stylesheet.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {project.designPalette.map((token) => (
                    <div
                      key={token.hex}
                      className="overflow-hidden rounded-md border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#080F1E]"
                    >
                      <div
                        className="h-14 w-full border-b border-slate-200/70 dark:border-slate-800"
                        style={{ backgroundColor: token.hex }}
                      />
                      <div className="p-2.5">
                        <p className="text-xs font-medium text-[#0B1221] dark:text-slate-100">
                          {token.label}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                          {token.hex}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-[#0B1221] dark:text-slate-100">
                  Primary Navigation Sections
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.sectionsIncluded.join(' · ')}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-[#0B1221] dark:text-slate-100">
                  Typography Observed
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.typographyUsed.join(' · ')}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-[#080F1E]">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-[#0D1526] dark:text-slate-200 dark:hover:bg-[#131F37]"
          >
            Close
          </button>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 dark:bg-[#3B82F6] dark:text-[#060B16] dark:font-semibold dark:hover:bg-[#60A5FA]"
          >
            <span>View Live Website</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
