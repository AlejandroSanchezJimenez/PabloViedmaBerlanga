import { GraduationCap, Sparkles } from 'lucide-react';
import type { EducationItem, SectionHeaderConfig } from '../types/config';

interface EducationSectionProps {
  education: EducationItem[];
  section?: SectionHeaderConfig;
}

export function EducationSection({ education, section }: EducationSectionProps) {
  const badge = section?.badge ?? '03 // Formación & Trayectoria';
  const title = section?.title ?? 'Formación Técnica y Audiovisual';
  const subtitle =
    section?.subtitle ??
    'Base académica en Desarrollo de Aplicaciones Multiplataforma (DAM) complementada con especialización práctica en montaje y postproducción.';

  return (
    <section
      id="formacion"
      className="border-b border-slate-800/80 bg-[#05070B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            {badge}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="relative mt-10 space-y-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-slate-800 sm:before:left-6">
          {education.map((item) => {
            const isAudiovisual = item.type
              .toLowerCase()
              .includes('audiovisual');

            return (
              <article
                key={item.id}
                className="relative pl-11 sm:pl-16"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-2.5 top-6 h-3 w-3 rounded-full border-2 border-[#05070B] sm:left-4.5 ${
                    isAudiovisual ? 'bg-emerald-400' : 'bg-sky-400'
                  }`}
                />

                <div className="rounded-2xl border border-slate-800/90 bg-[#0A0F1A] p-6 transition hover:border-blue-500/40">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`rounded border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        isAudiovisual
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                          : 'border-blue-500/30 bg-blue-500/10 text-sky-300'
                      }`}
                    >
                      {item.type}
                    </span>

                    <span className="font-mono text-xs text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-sky-400/90">
                    {item.institution}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  {item.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                      {item.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-[#05070B] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          <Sparkles
                            className={`h-3 w-3 ${
                              isAudiovisual
                                ? 'text-emerald-400'
                                : 'text-sky-400'
                            }`}
                            aria-hidden="true"
                          />
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
