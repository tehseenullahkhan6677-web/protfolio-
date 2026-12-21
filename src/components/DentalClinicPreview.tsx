import { useState } from 'react';
import { Globe, Layers, Search, Calendar } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

type PreviewView = 'interface' | 'mood' | 'sitemap';

interface DentalClinicPreviewProps {
  project: ProjectItem;
  onInspect: () => void;
}

export function DentalClinicPreview({
  project,
  onInspect,
}: DentalClinicPreviewProps) {
  const [view, setView] = useState<PreviewView>('interface');
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex h-full flex-col border-b border-slate-200 bg-[#0B1324] lg:col-span-7 lg:border-r lg:border-b-0 dark:border-slate-800">
      {/* Crisp browser-style preview switcher bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#080F1E] px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Globe className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate font-mono text-[11px] text-slate-300">
            mubashir-dental-clinic.netlify.app
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Project preview views"
          className="flex items-center gap-1 rounded-md bg-[#0D1526] p-0.5"
        >
          {(
            [
              { id: 'interface', label: 'Interface' },
              { id: 'mood', label: 'Atmosphere' },
              { id: 'sitemap', label: 'Sitemap' },
            ] as const
          ).map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setView(tab.id)}
                className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#3B82F6] text-[#060B16]'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Preview Stage */}
      <div className="relative flex-1 min-h-[320px] sm:min-h-[360px]">
        {view === 'interface' && (
          <div className="flex h-full flex-col justify-between bg-[#F7FAFC] p-5 text-[#263445] sm:p-7">
            {/* Authentic miniature navigation reflecting verified live site */}
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#142B45]/10 pb-3.5">
                <div className="min-w-0">
                  <p
                    className="truncate text-sm font-semibold tracking-[-0.01em] text-[#142B45] sm:text-base"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Mubashir Dental &amp; Aesthetic Clinic
                  </p>
                  <p className="text-[11px] text-[#263445]/70">
                    Islamabad, Pakistan &middot; Concept Layout Preview
                  </p>
                </div>

                <span className="hidden rounded bg-[#142B45] px-2.5 py-1 text-[10px] font-medium text-white sm:inline-block whitespace-nowrap shrink-0">
                  Book Appointment
                </span>
              </div>

              {/* Miniature nav row matching verified labels */}
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-medium text-[#263445]/80">
                {project.sectionsIncluded.map((label, idx) => (
                  <span
                    key={label}
                    className={
                      idx === 0
                        ? 'text-[#142B45] underline decoration-[#19A995] underline-offset-4'
                        : ''
                    }
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Authentic miniature hero block */}
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-7">
                  <p
                    className="text-xl leading-tight font-semibold text-[#142B45] sm:text-[24px]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Personalized dental &amp; aesthetic care.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#263445]/80">
                    Explore dental implants, teeth whitening, root canal care, and
                    submit an appointment request online.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:col-span-5">
                  <div className="rounded border border-[#142B45]/10 bg-white p-2.5">
                    <Search className="h-3.5 w-3.5 text-[#19A995]" aria-hidden="true" />
                    <p className="mt-1.5 text-[11px] font-semibold text-[#142B45]">
                      Searchable
                    </p>
                    <p className="text-[10px] text-[#263445]/70">
                      Services &amp; FAQs
                    </p>
                  </div>
                  <div className="rounded border border-[#142B45]/10 bg-white p-2.5">
                    <Calendar className="h-3.5 w-3.5 text-[#19A995]" aria-hidden="true" />
                    <p className="mt-1.5 text-[11px] font-semibold text-[#142B45]">
                      Appointments
                    </p>
                    <p className="text-[10px] text-[#263445]/70">
                      Request form
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified treatment strip */}
              <div className="mt-5 border-t border-[#142B45]/10 pt-4">
                <p className="text-[10px] font-semibold text-[#142B45]/70">
                  Featured treatments on live site
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {project.verifiedTreatments.slice(0, 4).map((treatment) => (
                    <div
                      key={treatment}
                      className="rounded border border-[#142B45]/10 bg-white px-2.5 py-2"
                    >
                      <div className="mb-1.5 h-0.5 w-5 bg-[#19A995]" />
                      <p className="text-[11px] leading-snug font-medium text-[#142B45]">
                        {treatment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quiet bottom bar matching real palette */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#142B45]/10 pt-3 text-[11px] text-[#263445]/70">
              <div className="flex items-center gap-2">
                {project.designPalette.map((swatch) => (
                  <span
                    key={swatch.hex}
                    title={`${swatch.label} (${swatch.hex})`}
                    className="h-3 w-3 rounded-sm border border-black/10"
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
                <span className="font-mono text-[10px]">#142B45 / #19A995</span>
              </div>
              <button
                type="button"
                onClick={onInspect}
                className="font-medium text-[#142B45] underline decoration-[#19A995] underline-offset-4 hover:text-[#19A995] cursor-pointer"
              >
                Full breakdown
              </button>
            </div>
          </div>
        )}

        {view === 'mood' && (
          <div className="relative h-full w-full min-h-[320px] overflow-hidden bg-[#142B45]">
            {!imageError ? (
              <img
                src={project.previewImage}
                alt={project.previewAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center text-white">
                <Globe className="h-8 w-8 text-[#19A995]" aria-hidden="true" />
                <p className="font-display text-lg font-semibold">
                  {project.liveTitle}
                </p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060B16]/85 via-[#060B16]/40 to-transparent"
            />
            <p className="absolute right-5 bottom-4 left-5 text-xs text-slate-200">
              Visual mood illustration inspired by the live clinic palette. Open the
              live URL to browse the actual deployed site.
            </p>
          </div>
        )}

        {view === 'sitemap' && (
          <div className="flex h-full flex-col justify-between bg-[#0B1324] p-5 text-slate-200 sm:p-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#60A5FA]">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verified Content Architecture</span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] text-slate-400">
                    08 Treatment Guides
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-200">
                    {project.verifiedTreatments.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 border-b border-slate-800/80 pb-1.5 last:border-b-0"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#19A995]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-[11px] text-slate-400">
                    06 Educational Articles
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                    {project.verifiedArticles.map((article) => (
                      <li
                        key={article}
                        className="border-b border-slate-800/80 pb-1.5 leading-snug last:border-b-0"
                      >
                        {article}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-3 text-[11px] text-slate-400">
              <span>{project.sectionsIncluded.join(' · ')}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
