import { useState } from 'react';
import { Menu, Settings, Terminal, X } from 'lucide-react';
import type { ProfileConfig } from '../types/config';

interface NavbarProps {
  profile: ProfileConfig;
}

interface NavLink {
  num: string;
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { num: '01.', label: 'Dev', href: '#dev' },
  { num: '02.', label: 'Vídeo', href: '#video' },
  { num: '03.', label: 'Formación', href: '#formacion' },
  { num: '04.', label: 'Herramientas', href: '#herramientas' },
  { num: '05.', label: 'Contacto', href: '#contacto' },
];

export function Navbar({ profile }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#05070B]/85 backdrop-blur-md">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand + live availability */}
        <div className="flex items-center gap-3.5">
          <a
            href="#inicio"
            className="group flex items-center gap-2.5 rounded-md text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/40 bg-[#0A0F1A] font-mono text-xs font-semibold text-sky-400 transition group-hover:border-emerald-400/60 group-hover:text-emerald-400">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
              {profile.name}
            </span>
          </a>

          <span className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-400 xl:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Disponible · DAM &amp; Vídeo
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-center gap-1.5 rounded-sm text-sm font-medium text-slate-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span className="font-mono text-xs text-sky-400/80 transition group-hover:text-emerald-400">
                {link.num}
              </span>
              <span>{link.label}</span>
            </a>
          ))}

          <a
            href="#/admin"
            title="Panel de configuración (#/admin)"
            aria-label="Abrir panel de configuración"
            className="rounded-lg border border-slate-800 bg-[#0A0F1A] p-1.5 text-slate-400 transition hover:border-blue-500/50 hover:text-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Settings className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#contacto"
            className="rounded-lg border border-blue-500/50 bg-blue-600 px-3.5 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Hablemos_
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#/admin"
            title="Panel de configuración (#/admin)"
            aria-label="Abrir panel de configuración"
            className="rounded-lg border border-slate-800 bg-[#0A0F1A] p-2 text-slate-400 transition hover:border-blue-500/50 hover:text-sky-400"
          >
            <Settings className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-800 bg-[#0A0F1A] p-2 text-slate-300 transition hover:border-blue-500/50 hover:text-white"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-slate-800/80 bg-[#05070B] px-4 py-4 lg:hidden"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Disponible · DAM &amp; Vídeo
          </div>
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-[#0A0F1A] hover:text-white"
              >
                <span className="font-mono text-xs text-sky-400">
                  {link.num}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
