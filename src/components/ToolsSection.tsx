import { Code2, Film, Wrench } from 'lucide-react';
import type { SectionHeaderConfig, ToolItem } from '../types/config';

interface ToolsSectionProps {
  tools: ToolItem[];
  section?: SectionHeaderConfig;
}

export function ToolsSection({ tools, section }: ToolsSectionProps) {
  const devTools = tools.filter((tool) => tool.area === 'dev');
  const videoTools = tools.filter((tool) => tool.area === 'video');

  const badge = section?.badge ?? '04 // Stack & Herramientas';
  const title = section?.title ?? 'Ecosistema Técnico y Creativo';
  const subtitle =
    section?.subtitle ??
    'Tecnologías que utilizo en el día a día, separadas claramente por área de especialidad.';

  return (
    <section
      id="herramientas"
      className="border-b border-slate-800/80 bg-[#05070B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            {badge}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Stack Desarrollo (DAM) */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0A0F1A] p-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/40 bg-blue-500/10 text-sky-400">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Stack Desarrollo (DAM)
                  </h3>
                  <p className="font-mono text-[11px] text-sky-400">
                    MOBILE · WEB · BACKEND · DATA
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {devTools.length} items
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {devTools.map((tool) => (
                <div
                  key={tool.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-[#05070B] p-3.5 transition hover:border-blue-500/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-white">
                      {tool.name}
                    </span>
                    <span className="rounded bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                      {tool.level}
                    </span>
                  </div>
                  <span className="mt-2 font-mono text-[11px] text-slate-400">
                    {tool.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Suite Audiovisual (Vídeo) */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0A0F1A] p-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                  <Film className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Suite Audiovisual (Vídeo)
                  </h3>
                  <p className="font-mono text-[11px] text-emerald-400">
                    MONTAJE · MOTION · COLOR · AUDIO
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {videoTools.length} items
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {videoTools.map((tool) => (
                <div
                  key={tool.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-[#05070B] p-3.5 transition hover:border-emerald-500/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-white">
                      {tool.name}
                    </span>
                    <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                      {tool.level}
                    </span>
                  </div>
                  <span className="mt-2 font-mono text-[11px] text-slate-400">
                    {tool.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
