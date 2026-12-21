import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CAREER_GOALS,
  DEVELOPMENT_APPROACH,
  WHY_WORK_WITH_ME,
} from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';
import { SpotlightCard } from './SpotlightCard';

interface ProcessAndStrengthsProps {
  onNavigateContact: () => void;
}

export function ProcessAndStrengths({ onNavigateContact }: ProcessAndStrengthsProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = DEVELOPMENT_APPROACH[activeStepIndex];

  return (
    <>
      {/* Interactive Development Approach */}
      <section
        id="approach"
        aria-labelledby="approach-heading"
        className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-28 dark:border-slate-800/70 dark:bg-[#060B16]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                Development Approach
              </p>
              <h2
                id="approach-heading"
                className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0B1221] dark:text-[#F8FAFC]"
              >
                How I approach building a website.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
                A practical six-step working process I follow to keep pages organized,
                readable, and easy to use. Click any stage to inspect its checklist.
              </p>
            </div>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Step List Column */}
            <div
              role="tablist"
              aria-label="Development approach steps"
              className="divide-y divide-slate-200 border-t border-b border-slate-200 lg:col-span-6 dark:divide-slate-800 dark:border-slate-800"
            >
              {DEVELOPMENT_APPROACH.map((step, index) => {
                const isSelected = index === activeStepIndex;
                return (
                  <button
                    key={step.index}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStepIndex(index)}
                    className={`flex w-full items-baseline justify-between gap-4 px-3 py-5 text-left transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#0B1221] dark:bg-[#0D1526] dark:text-white'
                        : 'text-slate-600 hover:bg-white/60 hover:text-[#0B1221] dark:text-slate-400 dark:hover:bg-[#0D1526]/50 dark:hover:text-slate-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected
                            ? 'text-[#2563EB] dark:text-[#60A5FA]'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {step.index}.
                      </span>
                      <span className="font-display text-lg font-semibold tracking-[-0.01em]">
                        {step.title}
                      </span>
                    </div>
                    <span
                      className={`text-xs transition-opacity ${
                        isSelected ? 'opacity-100 text-[#2563EB] dark:text-[#60A5FA]' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    >
                      Viewing
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail Card */}
            <div className="lg:sticky lg:top-24 lg:col-span-6">
              <SpotlightCard className="rounded-lg border border-slate-200 bg-white p-8 dark:border-slate-800/90 dark:bg-[#0D1526]">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                    Stage {currentStep.index} of 06
                  </span>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {DEVELOPMENT_APPROACH.map((s, idx) => (
                      <span
                        key={s.index}
                        className={`h-1 w-4 rounded-full transition-colors duration-200 ${
                          idx <= activeStepIndex
                            ? 'bg-[#2563EB] dark:bg-[#3B82F6]'
                            : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B1221] dark:text-[#F8FAFC]">
                  {currentStep.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/90">
                  {currentStep.description}
                </p>

                <div className="mt-6 border-t border-slate-200/90 pt-5 dark:border-slate-800">
                  <p className="text-xs font-medium text-[#0B1221] dark:text-slate-200">
                    What I check at this stage
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {currentStep.checkpoints.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-200/90 pt-5 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((prev) => Math.max(prev - 1, 0))}
                    className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1221] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer dark:border-slate-700 dark:bg-[#080F1E] dark:text-slate-200 dark:hover:bg-[#131F37]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={activeStepIndex === DEVELOPMENT_APPROACH.length - 1}
                    onClick={() =>
                      setActiveStepIndex((prev) =>
                        Math.min(prev + 1, DEVELOPMENT_APPROACH.length - 1)
                      )
                    }
                    className="rounded-md bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer dark:bg-[#3B82F6] dark:text-[#060B16] dark:font-semibold dark:hover:bg-[#60A5FA]"
                  >
                    Next stage
                  </button>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section
        id="why-me"
        aria-labelledby="why-heading"
        className="border-b border-slate-200/80 bg-white py-20 lg:py-28 dark:border-slate-800/70 dark:bg-[#080F1E]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                Why Work With Me
              </p>
              <h2
                id="why-heading"
                className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0B1221] dark:text-[#F8FAFC]"
              >
                Reliable habits, honest expectations.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
                As a junior developer, I focus on the qualities I can deliver every
                single day rather than making promises I cannot back up yet.
              </p>
            </div>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_WORK_WITH_ME.map((item, index) => (
              <SectionReveal key={item.title} delayMs={index * 45}>
                <SpotlightCard className="h-full rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 transition-colors duration-200 hover:border-slate-300 dark:border-slate-800/90 dark:bg-[#0D1526] dark:hover:border-slate-700">
                  <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/85">
                    {item.description}
                  </p>
                </SpotlightCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Career Goals */}
      <section
        id="goals"
        aria-labelledby="goals-heading"
        className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24 dark:border-slate-800/70 dark:bg-[#060B16]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionReveal>
            <SpotlightCard className="rounded-lg border border-slate-200 bg-white p-8 sm:p-12 dark:border-slate-800/90 dark:bg-[#0D1526]">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                    Career Goals
                  </p>
                  <h2
                    id="goals-heading"
                    className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.15] font-bold tracking-[-0.02em] text-[#0B1221] dark:text-[#F8FAFC]"
                  >
                    Open to opportunities where I can contribute and grow.
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/90">
                    I&apos;m looking to collaborate with teams, mentors, and business
                    owners who value clear communication and steady progress.
                  </p>

                  <button
                    type="button"
                    onClick={onNavigateContact}
                    className="group mt-7 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#3B82F6] dark:text-[#060B16] dark:font-semibold dark:hover:bg-[#60A5FA]"
                  >
                    <span>Discuss an Opportunity</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="lg:col-span-7">
                  <ul className="divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                    {CAREER_GOALS.map((goal, idx) => (
                      <li
                        key={goal}
                        className="flex items-baseline gap-4 py-4 text-[15px] text-[#0B1221] dark:text-slate-100"
                      >
                        <span className="font-mono text-xs tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SpotlightCard>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
