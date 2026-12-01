import { ArrowRight, Check, Sliders } from 'lucide-react';
import type { SectionHeaderConfig, VideoService } from '../types/config';

interface ServicesSectionProps {
  services: VideoService[];
  section?: SectionHeaderConfig;
}

export function ServicesSection({ services, section }: ServicesSectionProps) {
  const badge = section?.badge ?? 'Servicios de Postproducción';
  const title = section?.title ?? 'Edición de Vídeo a Medida';
  const subtitle =
    section?.subtitle ??
    'Flujo de trabajo profesional para creadores, marcas y eventos. Entregables claros, comunicación directa y plazos cumplidos.';

  return (
    <section
      id="servicios"
      className="border-b border-slate-800/80 bg-[#05070B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            <Sliders className="h-4 w-4" aria-hidden="true" />
            {badge}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0A0F1A] p-6 transition hover:border-blue-500/50"
            >
              <div>
                <div className="font-mono text-xs text-sky-400">
                  0{index + 1} // SERVICIO
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4 font-mono text-xs">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-4">
                <p className="font-mono text-xs font-semibold text-emerald-400">
                  {service.priceHint}
                </p>

                <a
                  href="#contacto"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-500/40 bg-blue-600/15 px-4 py-2.5 text-sm font-semibold text-sky-300 transition hover:border-blue-400 hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  Solicitar presupuesto
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
