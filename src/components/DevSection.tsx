import { Code2, ExternalLink, GitBranch, Layers } from 'lucide-react';
import type { DevProject, DevSectionConfig } from '../types/config';

interface DevSectionProps {
  projects: DevProject[];
  section?: DevSectionConfig;
}

export function DevSection({ projects, section }: DevSectionProps) {
  const badge = section?.badge ?? '01 // Desarrollo Multiplataforma (DAM)';
  const title = section?.title ?? 'Ingeniería & Proyectos de Código';
  const subtitle =
    section?.subtitle ??
    'Aplicaciones Android nativas, backends REST en Java/Spring y productos web en React + TypeScript con arquitectura limpia.';
  const relatedTools = section?.relatedTools ?? [];

  return (
    <section
      id="dev"
      className="border-b border-slate-800/80 bg-[#05070B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            <Code2 className="h-4 w-4" aria-hidden="true" />
            {badge}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {subtitle}
          </p>

          {relatedTools.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {relatedTools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-blue-500/25 bg-[#0A0F1A] px-2.5 py-1 font-mono text-[11px] text-sky-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => {
            const isWide =
              (index === 0 && project.featured) ||
              index === projects.length - 1;

            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0A0F1A] p-6 transition hover:border-blue-500/50 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-sky-400">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        FEATURED
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white transition group-hover:text-sky-300">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  <div className="mt-4 rounded-xl border border-slate-800/90 bg-[#05070B]/80 p-3.5">
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Impacto técnico
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {project.problemSolved}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-slate-800 bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-4">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-200 transition hover:text-sky-400"
                    >
                      <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub Repo
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-400 transition hover:text-emerald-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
