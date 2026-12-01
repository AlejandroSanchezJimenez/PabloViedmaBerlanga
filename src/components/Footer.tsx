import type { ProfileConfig } from '../types/config';

interface FooterProps {
  profile: ProfileConfig;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="bg-[#05070B] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 font-mono text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {CURRENT_YEAR}{' '}
          <span className="font-semibold text-slate-200">{profile.name}</span>{' '}
          <span className="text-slate-600">//</span> DAM &amp; Vídeo
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#dev" className="transition hover:text-sky-400">
            01.Dev
          </a>
          <a href="#video" className="transition hover:text-emerald-400">
            02.Vídeo
          </a>
          <a href="#formacion" className="transition hover:text-sky-400">
            03.Formación
          </a>
          <a href="#herramientas" className="transition hover:text-emerald-400">
            04.Herramientas
          </a>
          <a href="#contacto" className="transition hover:text-sky-400">
            05.Contacto
          </a>
          <a
            href="#/admin"
            className="text-slate-500 transition hover:text-emerald-400"
          >
            Configurar JSON (#/admin)
          </a>
        </div>
      </div>
    </footer>
  );
}
