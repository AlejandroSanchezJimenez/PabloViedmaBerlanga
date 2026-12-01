import { useState } from 'react';
import { Film, Play } from 'lucide-react';
import {
  VIDEO_CATEGORIES,
  type SectionHeaderConfig,
  type VideoCategory,
  type VideoProject,
} from '../types/config';
import { getVideoThumbnail } from '../utils/videoThumb';

interface VideoSectionProps {
  videos: VideoProject[];
  section?: SectionHeaderConfig;
  onSelectVideo: (video: VideoProject) => void;
}

const FILTER_OPTIONS: Array<'Todos' | VideoCategory> = [
  'Todos',
  ...VIDEO_CATEGORIES,
];

export function VideoSection({
  videos,
  section,
  onSelectVideo,
}: VideoSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'Todos' | VideoCategory
  >('Todos');

  const badge = section?.badge ?? '02 // Sala de Montaje & Postproducción';
  const title = section?.title ?? 'Portfolio Audiovisual';
  const subtitle =
    section?.subtitle ??
    'Montaje rítmico, colorimetría y motion graphics. Selecciona cualquier pieza para abrir el visor de reproducción.';

  const filteredVideos =
    selectedCategory === 'Todos'
      ? videos
      : videos.filter((video) => video.category === selectedCategory);

  return (
    <section
      id="video"
      className="border-b border-slate-800/80 bg-[#05070B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
            <Film className="h-4 w-4" aria-hidden="true" />
            {badge}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* Category filter */}
        <div
          role="group"
          aria-label="Filtrar vídeos por categoría"
          className="mt-8 flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  isActive
                    ? 'bg-emerald-500 font-semibold text-slate-950 shadow-sm shadow-emerald-500/20'
                    : 'border border-slate-800 bg-[#0A0F1A] text-slate-300 hover:border-blue-500/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Video grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredVideos.map((video) => {
            const thumbSrc = getVideoThumbnail(
              video.thumbnailUrl,
              video.title,
              video.category,
              video.duration,
            );

            return (
              <article
                key={video.id}
                className="group overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A0F1A] transition hover:border-emerald-500/50"
              >
                <button
                  type="button"
                  onClick={() => onSelectVideo(video)}
                  aria-label={`Reproducir ${video.title}`}
                  className="relative block aspect-video w-full cursor-pointer overflow-hidden bg-[#05070B] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <img
                    src={thumbSrc}
                    alt={`Miniatura de ${video.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/90 via-transparent to-transparent" />

                  {/* Camera viewfinder corners on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-sky-400/0 transition duration-200 group-hover:border-sky-400/90"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-sky-400/0 transition duration-200 group-hover:border-sky-400/90"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-emerald-400/0 transition duration-200 group-hover:border-emerald-400/90"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-emerald-400/0 transition duration-200 group-hover:border-emerald-400/90"
                  />

                  {/* Top badges */}
                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                    <span className="rounded border border-blue-500/40 bg-[#05070B]/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300 backdrop-blur-sm">
                      {video.category}
                    </span>
                    <span className="rounded border border-emerald-500/30 bg-[#05070B]/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-400 backdrop-blur-sm">
                      TC {video.duration}
                    </span>
                  </div>

                  {/* Play overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/60 bg-[#05070B]/85 text-emerald-400 shadow-lg transition duration-200 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-slate-950">
                      <Play
                        className="ml-0.5 h-6 w-6 fill-current"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>

                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-white transition group-hover:text-emerald-300">
                    {video.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {video.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {video.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-slate-800 bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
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
