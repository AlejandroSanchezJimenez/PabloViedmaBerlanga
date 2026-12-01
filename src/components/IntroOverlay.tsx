import { useEffect, useState } from 'react';
import { Code2, Film } from 'lucide-react';

interface IntroOverlayProps {
  name: string;
}

const INTRO_SESSION_KEY = 'pv_intro_seen_v1';

export function IntroOverlay({ name }: IntroOverlayProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (reducedMotion) return false;
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!visible) return;

    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in private mode
    }

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 2600);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3150);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => {
        setFadingOut(true);
        window.setTimeout(() => setVisible(false), 300);
      }}
      className={`fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[#05070B] px-6 transition-opacity duration-500 ease-out ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-sm">
        {/* Dual world emblem */}
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/40 bg-[#0A0F1A] text-sky-400">
            <Code2 className="h-4 w-4" />
          </span>
          <span className="h-px w-8 bg-gradient-to-r from-blue-500/70 to-emerald-400/70" />
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/40 bg-[#0A0F1A] text-emerald-400">
            <Film className="h-4 w-4" />
          </span>
        </div>

        {/* Name */}
        <p className="text-center font-display text-2xl font-bold tracking-tight text-white">
          {name}
        </p>

        {/* Dual status line: DAM build + NLE timecode */}
        <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span className="text-sky-400">&gt; dam.build()</span>
          <span className="text-emerald-400">TC 00:00:01:24</span>
        </div>

        {/* Minimal dual-gradient timeline/build bar */}
        <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-slate-800">
          <div className="animate-intro-bar h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400" />
        </div>
      </div>
    </div>
  );
}
