import { useEffect, useState } from 'react';
import { AdminPage } from './components/AdminPage';
import { Contact } from './components/Contact';
import { DevSection } from './components/DevSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { ToolsSection } from './components/ToolsSection';
import { VideoModal } from './components/VideoModal';
import { VideoSection } from './components/VideoSection';
import {
  clearLocalDraft,
  loadPortfolioConfig,
  loadRemoteConfig,
} from './services/configLoader';
import type { PortfolioConfig, VideoProject } from './types/config';

function isAdminHash(): boolean {
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/' || hash === '#inicio') return false;
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  return (
    hash.startsWith('#/admin') ||
    hash.startsWith('#admin') ||
    path.endsWith('/admin')
  );
}

export function App() {
  const [config, setConfig] = useState<PortfolioConfig | null>(null);
  const [isDraft, setIsDraft] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(isAdminHash);
  const [selectedVideo, setSelectedVideo] = useState<VideoProject | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminRoute(isAdminHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    let active = true;
    loadPortfolioConfig()
      .then((result) => {
        if (!active) return;
        setConfig(result.config);
        setIsDraft(result.isDraft);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setLoadError(
          err instanceof Error
            ? err.message
            : 'No se pudo cargar la configuración del portfolio.',
        );
      });

    return () => {
      active = false;
    };
  }, []);

  const handleDiscardDraft = async () => {
    clearLocalDraft();
    try {
      const remote = await loadRemoteConfig();
      setConfig(remote);
      setIsDraft(false);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Error al recargar la configuración remota.',
      );
    }
  };

  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#05070B] p-6 text-slate-100">
        <div className="max-w-md rounded-2xl border border-red-500/40 bg-[#0A0F1A] p-6 font-mono text-xs text-red-300">
          <p className="font-semibold text-white">Error cargando configuración</p>
          <p className="mt-2">{loadError}</p>
        </div>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#05070B] font-mono text-xs text-sky-400">
        Cargando configuración...
      </div>
    );
  }

  if (isAdminRoute) {
    return (
      <AdminPage
        config={config}
        isDraft={isDraft}
        onConfigChange={(nextConfig, nextIsDraft) => {
          setConfig(nextConfig);
          setIsDraft(nextIsDraft);
        }}
      />
    );
  }

  const handleOpenShowreel = () => {
    const showreel =
      config.videos.find((item) => item.category === 'Showreel') ??
      config.videos[0] ??
      null;
    setSelectedVideo(showreel);
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100">
      <IntroOverlay name={config.profile.name} />
      {isDraft && (
        <div className="border-b border-emerald-500/30 bg-emerald-500/10 px-4 py-2 font-mono text-xs text-emerald-300">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
            <span>
              Vista previa con borrador local activo (no publicado en GitHub).
            </span>
            <div className="flex items-center gap-3">
              <a
                href="#/admin"
                className="font-semibold underline hover:text-white"
              >
                Ir a #/admin
              </a>
              <button
                type="button"
                onClick={handleDiscardDraft}
                className="rounded border border-emerald-500/40 px-2 py-0.5 text-[11px] hover:bg-emerald-500/20"
              >
                Descartar borrador
              </button>
            </div>
          </div>
        </div>
      )}

      <Navbar profile={config.profile} />
      <main>
        <Hero
          profile={config.profile}
          tools={config.tools}
          onOpenShowreel={handleOpenShowreel}
        />
        <DevSection
          projects={config.projects}
          section={config.profile.sections?.dev}
        />
        <VideoSection
          videos={config.videos}
          section={config.profile.sections?.video}
          onSelectVideo={setSelectedVideo}
        />
        <EducationSection
          education={config.education}
          section={config.profile.sections?.education}
        />
        <ToolsSection
          tools={config.tools}
          section={config.profile.sections?.tools}
        />
        <ServicesSection
          services={config.profile.services}
          section={config.profile.sections?.services}
        />
        <Contact
          profile={config.profile}
          section={config.profile.sections?.contact}
        />
      </main>
      <Footer profile={config.profile} />
      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
}

export default App;
