import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

const ABOUT_PRINCIPLES = [
  {
    title: 'Foundation First',
    detail: 'Focused on understanding structure, styling, and core logic properly.',
  },
  {
    title: 'Practical Builds',
    detail: 'Learning through complete website concepts instead of isolated demos.',
  },
  {
    title: 'Honest Growth',
    detail: 'Clear about current knowledge and eager to improve with real feedback.',
  },
];

export function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-200/80 bg-white py-20 lg:py-28 dark:border-slate-800/70 dark:bg-[#080F1E]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial visual column */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="group aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-[#0D1526] dark:border-slate-800/90">
                {!imageError ? (
                  <img
                    src={PORTFOLIO_PROFILE.aboutImage}
                    alt="Minimalist desk setup with wireframe notebook and laptop representing web development practice"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0D1526] p-8 text-center">
                    <BookOpen className="h-8 w-8 text-[#3B82F6]" aria-hidden="true" />
                    <p className="text-sm text-slate-300">
                      Steady learning through real website builds
                    </p>
                  </div>
                )}
              </div>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Planning layout structure before writing code keeps websites clear and
                maintainable.
              </p>
            </div>

            {/* Natural, human biography column */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                About Me
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0B1221] dark:text-[#F8FAFC]"
              >
                Learning thoughtfully, building carefully.
              </h2>

              <div className="mt-6 space-y-5 text-[15px] leading-[1.7] text-slate-600 md:text-base dark:text-slate-300/90">
                <p>
                  I&apos;m Mubashir, a Junior Web Developer from Pakistan with a genuine
                  interest in how clean, well-organized websites help people find
                  information and trust the brands behind them. What drew me to web
                  development is the balance between logical structure and visual
                  presentation — turning a blank page into something clear and useful
                  on any screen size.
                </p>
                <p>
                  Right now, my focus is on building strong fundamentals rather than
                  rushing past them. I spend my time practicing core page structure
                  with HTML, styling responsive layouts with CSS, strengthening my
                  programming thinking with Java, and learning how modern web projects
                  come together in Next.js.
                </p>
                <p>
                  I prefer working on practical projects where I can solve real
                  layout and usability problems, like my dental clinic website concept.
                  My goal is to keep growing into a dependable professional developer
                  by joining a supportive team, contributing honestly where my skills
                  fit, and improving with every project I ship.
                </p>
              </div>

              {/* Clean editorial anchor row (no fake numbers) */}
              <div className="mt-9 grid grid-cols-1 gap-5 border-t border-slate-200 pt-7 sm:grid-cols-3 dark:border-slate-800">
                {ABOUT_PRINCIPLES.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-display text-sm font-semibold text-[#0B1221] dark:text-slate-100">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
