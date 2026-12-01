import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Film,
  MapPin,
  Play,
} from 'lucide-react';
import type { ProfileConfig, ToolItem } from '../types/config';

type StudioTab = 'code' | 'timeline';

interface HeroProps {
  profile: ProfileConfig;
  tools: ToolItem[];
  onOpenShowreel?: () => void;
}

export function Hero({ profile, tools, onOpenShowreel }: HeroProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('code');

  const devHighlights = tools
    .filter((t) => t.area === 'dev')
    .slice(0, 6)
    .map((t) => t.name);

  return (
    <section
      id="inicio"
      className="bg-tech-grid relative overflow-hidden border-b border-slate-800/80 bg-[#05070B] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle electric blue & emerald ambient lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-10 h-80 w-80 rounded-full bg-blue-600/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: High-impact copy & dual profile CTAs */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-2xl border border-emerald-500/30 bg-[#0A0F1A] px-3.5 py-1.5 font-mono text-xs leading-snug text-emerald-300 sm:rounded-full">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{profile.availability}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {profile.name}
            <span className="mt-2 block text-2xl font-semibold tracking-tight text-sky-400 sm:text-3xl lg:text-4xl">
              {profile.subtitle}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.description}
          </p>

          {/* Dual profile CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#dev"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Explorar Perfil DAM
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#video"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/45 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Film className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Ver Showreel &amp; Vídeo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5 font-mono text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="text-slate-700">|</span>
            <a
              href="#contacto"
              className="text-slate-300 underline decoration-slate-700 underline-offset-4 transition hover:text-sky-400 hover:decoration-sky-400"
            >
              {profile.email}
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Dual Studio Panel */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0A0F1A] shadow-2xl shadow-blue-950/30">
            {/* Window header + tabs */}
            <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#05070B]/90 px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              </div>

              <div
                role="tablist"
                aria-label="Dual Studio"
                className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0A0F1A] p-0.5 font-mono text-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'code'}
                  onClick={() => setActiveTab('code')}
                  className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                    activeTab === 'code'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  &lt;/&gt; Code.tsx
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'timeline'}
                  onClick={() => setActiveTab('timeline')}
                  className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                    activeTab === 'timeline'
                      ? 'bg-emerald-500 font-semibold text-slate-950'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  ▶ Timeline.nle
                </button>
              </div>
            </div>

            {/* Tab content */}
            {activeTab === 'code' ? (
              <div className="p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div className="space-y-1.5 text-slate-300">
                  <p>
                    <span className="mr-3 select-none text-slate-600">01</span>
                    <span className="text-sky-400">const</span>{' '}
                    <span className="text-white">developer</span>{' '}
                    <span className="text-slate-400">=</span> {'{'}
                  </p>
                  <p>
                    <span className="mr-3 select-none text-slate-600">02</span>
                    <span className="pl-4 text-slate-400">name:</span>{' '}
                    <span className="text-emerald-400">
                      &apos;{profile.name}&apos;
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="mr-3 select-none text-slate-600">03</span>
                    <span className="pl-4 text-slate-400">role:</span>{' '}
                    <span className="text-emerald-400">
                      &apos;Multiplataforma DAM&apos;
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="mr-3 select-none text-slate-600">04</span>
                    <span className="pl-4 text-slate-400">stack:</span> [
                  </p>
                  <p className="pl-12 text-sky-300">
                    {devHighlights.map((item, idx) => (
                      <span key={item}>
                        &apos;{item}&apos;
                        {idx < devHighlights.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                  <p>
                    <span className="mr-3 select-none text-slate-600">05</span>
                    <span className="pl-4">]</span>
                  </p>
                  <p>
                    <span className="mr-3 select-none text-slate-600">06</span>
                    {'}'};
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800/90 pt-3.5 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    BUILD: PASSING
                  </span>
                  <span className="text-slate-500">
                    {devHighlights.length} core tools loaded
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-5 font-mono text-xs">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>SEQ // SHOWREEL_2026.prproj</span>
                  <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-400">
                    00:01:24:12
                  </span>
                </div>

                {/* NLE Tracks */}
                <div className="relative mt-4 space-y-2 rounded-xl border border-slate-800 bg-[#05070B] p-3">
                  {/* Playhead */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2 left-[58%] top-2 w-px bg-emerald-400/80"
                  >
                    <span className="absolute -left-1 -top-1 h-2 w-2 rotate-45 bg-emerald-400" />
                  </div>

                  {/* V2 */}
                  <div className="flex items-center gap-2">
                    <span className="w-6 text-[10px] text-slate-500">V2</span>
                    <div className="flex flex-1 gap-1.5">
                      <div className="h-6 w-1/4 truncate rounded border border-sky-400/40 bg-sky-500/20 px-2 text-[10px] leading-6 text-sky-300">
                        FX_Title
                      </div>
                      <div className="ml-8 h-6 w-2/5 truncate rounded border border-blue-400/40 bg-blue-600/25 px-2 text-[10px] leading-6 text-blue-200">
                        Color_LUT
                      </div>
                    </div>
                  </div>

                  {/* V1 */}
                  <div className="flex items-center gap-2">
                    <span className="w-6 text-[10px] text-slate-500">V1</span>
                    <div className="flex flex-1 gap-1">
                      <div className="h-7 w-2/5 truncate rounded border border-blue-500/50 bg-blue-600/35 px-2 text-[10px] leading-7 text-white">
                        A_Cam_4K.mov
                      </div>
                      <div className="h-7 w-3/5 truncate rounded border border-sky-400/50 bg-sky-500/25 px-2 text-[10px] leading-7 text-sky-100">
                        B_Roll_SpeedRamp
                      </div>
                    </div>
                  </div>

                  {/* A1 */}
                  <div className="flex items-center gap-2">
                    <span className="w-6 text-[10px] text-slate-500">A1</span>
                    <div className="h-6 flex-1 truncate rounded border border-emerald-500/40 bg-emerald-500/20 px-2 text-[10px] leading-6 text-emerald-300">
                      Master_SFX_Mix_48kHz.wav
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400">
                    60fps · Rec.709
                  </span>
                  <button
                    type="button"
                    onClick={onOpenShowreel}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-slate-950 transition hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                  >
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    Abrir Showreel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
