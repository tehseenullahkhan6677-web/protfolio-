import { ArrowUpRight, FileText } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { DentalClinicPreview } from './DentalClinicPreview';
import { SectionReveal } from './SectionReveal';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200/80 bg-white py-20 lg:py-28 dark:border-slate-800/70 dark:bg-[#080F1E]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                Featured Projects
              </p>
              <h2
                id="projects-heading"
                className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0B1221] dark:text-[#F8FAFC]"
              >
                Selected website work.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
                Real, deployed project presentation documented transparently —
                distinguishing personal concept builds from paid client work. Switch
                between the Interface, Atmosphere, and Sitemap views below.
              </p>
            </div>
            <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {FEATURED_PROJECTS.length}{' '}
              {FEATURED_PROJECTS.length === 1 ? 'Live Project' : 'Live Projects'}
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 space-y-12">
          {FEATURED_PROJECTS.map((project) => (
            <SectionReveal key={project.id}>
              <article className="overflow-hidden rounded-lg border border-slate-200 bg-[#F8FAFC] shadow-sm transition-colors duration-200 hover:border-slate-300 dark:border-slate-800/90 dark:bg-[#0D1526] dark:shadow-none dark:hover:border-slate-700">
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  {/* Interactive Multi-View Browser Showcase */}
                  <DentalClinicPreview
                    project={project}
                    onInspect={() => onSelectProject(project)}
                  />

                  {/* Case Study Details Column */}
                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {project.classification} &middot; {project.hosting}
                      </p>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B1221] sm:text-3xl dark:text-[#F8FAFC]">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300/90">
                        {project.description}
                      </p>

                      <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                        <p className="text-xs font-medium text-[#0B1221] dark:text-slate-200">
                          Verified live highlights
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300/85">
                          <li className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]"
                            />
                            <span>
                              8 dental service guides with step-by-step procedures and
                              FAQs
                            </span>
                          </li>
                          <li className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]"
                            />
                            <span>
                              Searchable treatments, 6 oral-health articles, gallery
                              previews, and FAQs
                            </span>
                          </li>
                          <li className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]"
                            />
                            <span>
                              Appointment request form and clinic inquiry contact flow
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 dark:bg-[#3B82F6] dark:text-[#060B16] dark:font-semibold dark:hover:bg-[#60A5FA]"
                      >
                        <span>View Live Website</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1221] transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700/90 dark:bg-[#131F37] dark:text-slate-100 dark:hover:border-slate-500"
                      >
                        <FileText className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                        <span>Project Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>

        <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">
          Additional projects will be added here as I complete and publish new builds.
        </p>
      </div>
    </section>
  );
}
