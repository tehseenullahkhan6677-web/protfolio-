import { useState } from 'react';
import { Check, Code2, Coffee, Layers, LayoutGrid } from 'lucide-react';
import { TECHNICAL_SKILLS, type SkillItem } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';
import { SpotlightCard } from './SpotlightCard';

function SkillIcon({ id }: { id: SkillItem['id'] }) {
  const iconClass = 'h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]';
  switch (id) {
    case 'html':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'css':
      return <LayoutGrid className={iconClass} aria-hidden="true" />;
    case 'java':
      return <Coffee className={iconClass} aria-hidden="true" />;
    case 'nextjs':
      return <Layers className={iconClass} aria-hidden="true" />;
  }
}

export function Skills() {
  const [selectedId, setSelectedId] = useState<SkillItem['id']>('html');
  const activeSkill =
    TECHNICAL_SKILLS.find((skill) => skill.id === selectedId) ?? TECHNICAL_SKILLS[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-28 dark:border-slate-800/70 dark:bg-[#060B16]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                Technical Skills
              </p>
              <h2
                id="skills-heading"
                className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0B1221] dark:text-[#F8FAFC]"
              >
                Core technologies I work with today.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
                An honest overview of my foundational toolkit — zero inflated mastery
                bars. Select any card to view a practical example of how I apply it.
              </p>
            </div>
            <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              04 Foundational Technologies
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {TECHNICAL_SKILLS.map((skill, index) => {
            const isSelected = skill.id === selectedId;
            return (
              <SectionReveal key={skill.id} delayMs={index * 55}>
                <SpotlightCard
                  className={`h-full rounded-lg border transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#2563EB]/60 bg-white shadow-sm dark:border-[#3B82F6]/60 dark:bg-[#0D1526]'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800/90 dark:bg-[#0D1526]/80 dark:hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(skill.id)}
                    aria-pressed={isSelected}
                    className="flex h-full w-full flex-col p-7 text-left cursor-pointer"
                  >
                    <div className="flex w-full items-start justify-between gap-4">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-md border transition-colors ${
                          isSelected
                            ? 'border-[#2563EB]/30 bg-[#2563EB]/8 dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/15'
                            : 'border-slate-200 bg-slate-50 dark:border-slate-700/70 dark:bg-[#131F37]'
                        }`}
                      >
                        <SkillIcon id={skill.id} />
                      </div>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected
                            ? 'text-[#2563EB] dark:text-[#60A5FA]'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B1221] dark:text-[#F8FAFC]">
                      {skill.name}
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {skill.category} &middot; {skill.level}
                    </p>

                    <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/90">
                      {skill.summary}
                    </p>

                    {skill.note && (
                      <p className="mt-5 w-full border-t border-slate-200/80 pt-3.5 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        {skill.note}
                      </p>
                    )}
                  </button>
                </SpotlightCard>
              </SectionReveal>
            );
          })}
        </div>

        {/* Interactive Foundational Practice Preview Panel */}
        <SectionReveal delayMs={120}>
          <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800/90 dark:bg-[#080F1E]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-slate-200 p-7 lg:col-span-6 lg:border-r lg:border-b-0 dark:border-slate-800">
                <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                  Practical Focus &middot; {activeSkill.name}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                  How I apply {activeSkill.name} fundamentals
                </h3>
                <ul className="mt-5 space-y-3">
                  {activeSkill.practicalFocus.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between bg-[#060B16] p-6 lg:col-span-6">
                <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3">
                  <span className="text-xs font-medium text-slate-300">
                    {activeSkill.exampleLabel}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {activeSkill.level}
                  </span>
                </div>
                <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                  <code>{activeSkill.exampleCode}</code>
                </pre>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
