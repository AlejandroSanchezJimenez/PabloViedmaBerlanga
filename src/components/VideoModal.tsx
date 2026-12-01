import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { VideoProject } from '../types/config';

interface VideoModalProps {
  video: VideoProject | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/90 p-4 backdrop-blur-md"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0A0F1A] shadow-2xl shadow-blue-950/40"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800/90 px-5 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="rounded border border-blue-500/40 bg-blue-500/10 px-2.5 py-0.5 font-medium text-sky-300">
                {video.category}
              </span>
              <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-400">
                TC {video.duration}
              </span>
            </div>
            <h3
              id="video-modal-title"
              className="mt-2 font-display text-lg font-semibold text-white sm:text-xl"
            >
              {video.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar reproductor de vídeo"
            className="cursor-pointer rounded-lg border border-slate-800 bg-[#05070B] p-2 text-slate-300 transition hover:border-emerald-500/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Responsive 16:9 embed */}
        <div className="aspect-video w-full bg-black">
          <iframe
            src={video.embedUrl}
            title={video.title}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Footer details */}
        <div className="flex flex-col gap-3 border-t border-slate-800/90 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-300">{video.description}</p>
          <div className="flex shrink-0 flex-wrap gap-1.5">
            {video.tools.map((tool) => (
              <span
                key={tool}
                className="rounded border border-slate-800 bg-[#05070B] px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
