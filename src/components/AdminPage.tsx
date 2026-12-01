import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  GitBranch,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import {
  CONFIG_FILES,
  clearLocalDraft,
  loadRemoteConfig,
  saveLocalDraft,
  type ConfigFileName,
} from '../services/configLoader';
import {
  publishConfigFileToGitHub,
  type PublishResult,
} from '../services/githubPublisher';
import {
  VIDEO_CATEGORIES,
  type DevProject,
  type EducationItem,
  type PortfolioConfig,
  type PortfolioSectionsConfig,
  type SectionHeaderConfig,
  type ToolItem,
  type VideoCategory,
  type VideoProject,
  type VideoService,
} from '../types/config';

type AdminTab = 'profile' | 'projects' | 'education' | 'videos' | 'tools';

interface AdminPageProps {
  config: PortfolioConfig;
  isDraft: boolean;
  onConfigChange: (nextConfig: PortfolioConfig, nextIsDraft: boolean) => void;
}

const GITHUB_SETTINGS_KEY = 'pv_github_publish_settings_v1';

interface StoredGitHubSettings {
  owner: string;
  repo: string;
  branch: string;
  token?: string;
  rememberToken: boolean;
}

function loadGitHubSettings(): StoredGitHubSettings {
  try {
    const raw = window.localStorage.getItem(GITHUB_SETTINGS_KEY);
    if (!raw) {
      return {
        owner: 'AlejandroSanchezJimenez',
        repo: 'PabloViedmaBerlanga',
        branch: 'main',
        token: '',
        rememberToken: false,
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredGitHubSettings>;
    return {
      owner: parsed.owner || 'AlejandroSanchezJimenez',
      repo: parsed.repo || 'PabloViedmaBerlanga',
      branch: parsed.branch ?? 'main',
      token: parsed.rememberToken ? (parsed.token ?? '') : '',
      rememberToken: Boolean(parsed.rememberToken),
    };
  } catch {
    return {
      owner: 'AlejandroSanchezJimenez',
      repo: 'PabloViedmaBerlanga',
      branch: 'main',
      token: '',
      rememberToken: false,
    };
  }
}

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-800 bg-[#05070B] px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500';

const LABEL_CLASS =
  'mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400';

const TAB_TO_FILE: Record<AdminTab, ConfigFileName> = {
  profile: 'profile.json',
  projects: 'projects.json',
  education: 'education.json',
  videos: 'videos.json',
  tools: 'tools.json',
};

const DEFAULT_SECTIONS: PortfolioSectionsConfig = {
  dev: {
    badge: '01 // Desarrollo Multiplataforma (DAM)',
    title: 'Ingeniería & Proyectos de Código',
    subtitle: '',
    relatedTools: [],
  },
  video: {
    badge: '02 // Sala de Montaje & Postproducción',
    title: 'Portfolio Audiovisual',
    subtitle: '',
  },
  education: {
    badge: '03 // Formación & Trayectoria',
    title: 'Formación',
    subtitle: '',
  },
  tools: {
    badge: '04 // Stack & Herramientas',
    title: 'Herramientas',
    subtitle: '',
  },
  services: {
    badge: '02.5 // Encargos Freelance',
    title: 'Servicios de Edición de Vídeo',
    subtitle: '',
  },
  contact: {
    badge: '05 // Contacto Directo',
    title: '¿Trabajamos juntos?',
    subtitle: '',
  },
};

function parseCsv(value: string): string[] {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export function AdminPage({
  config,
  isDraft,
  onConfigChange,
}: AdminPageProps) {
  const [draft, setDraft] = useState<PortfolioConfig>(config);
  const [activeTab, setActiveTab] = useState<AdminTab>('profile');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [restoring, setRestoring] = useState(false);

  // GitHub publish state
  const [ghOpen, setGhOpen] = useState(false);
  const [ghSettings, setGhSettings] = useState<StoredGitHubSettings>(() =>
    loadGitHubSettings(),
  );
  const [publishing, setPublishing] = useState(false);
  const [publishResults, setPublishResults] = useState<PublishResult[]>([]);

  const updateDraft = (updater: (prev: PortfolioConfig) => PortfolioConfig) => {
    setDraft((prev) => updater(prev));
    setStatusMessage(null);
  };

  const handleSaveLocal = () => {
    saveLocalDraft(draft);
    onConfigChange(draft, true);
    setStatusMessage('Borrador guardado en localStorage.');
  };

  const handleRestoreRemote = async () => {
    setRestoring(true);
    setStatusMessage(null);
    try {
      clearLocalDraft();
      const remote = await loadRemoteConfig();
      setDraft(remote);
      onConfigChange(remote, false);
      setStatusMessage('Configuración restaurada desde public/config/.');
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : 'Error al restaurar desde servidor.',
      );
    } finally {
      setRestoring(false);
    }
  };

  const handleDownloadJson = () => {
    const fileName = TAB_TO_FILE[activeTab];
    const dataMap: Record<AdminTab, unknown> = {
      profile: draft.profile,
      projects: draft.projects,
      education: draft.education,
      videos: draft.videos,
      tools: draft.tools,
    };

    const blob = new Blob(
      [`${JSON.stringify(dataMap[activeTab], null, 2)}\n`],
      { type: 'application/json' },
    );
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName;
    anchor.click();
    URL.revokeObjectURL(url);
    setStatusMessage(`Descargado ${fileName}.`);
  };

  const handlePublishToGitHub = async () => {
    if (!ghSettings.owner.trim() || !ghSettings.repo.trim() || !ghSettings.token?.trim()) {
      setStatusMessage('Completa owner, repo y token para publicar en GitHub.');
      return;
    }

    window.localStorage.setItem(
      GITHUB_SETTINGS_KEY,
      JSON.stringify({
        owner: ghSettings.owner.trim(),
        repo: ghSettings.repo.trim(),
        branch: ghSettings.branch.trim() || 'main',
        rememberToken: ghSettings.rememberToken,
        ...(ghSettings.rememberToken ? { token: ghSettings.token.trim() } : {}),
      }),
    );

    setPublishing(true);
    setPublishResults([]);

    const payloadByFile: Record<ConfigFileName, unknown> = {
      'profile.json': draft.profile,
      'projects.json': draft.projects,
      'education.json': draft.education,
      'videos.json': draft.videos,
      'tools.json': draft.tools,
    };

    const results: PublishResult[] = [];
    for (const fileName of CONFIG_FILES) {
      const res = await publishConfigFileToGitHub(
        {
          owner: ghSettings.owner.trim(),
          repo: ghSettings.repo.trim(),
          branch: ghSettings.branch.trim() || 'main',
          token: ghSettings.token.trim(),
        },
        fileName,
        payloadByFile[fileName],
      );
      results.push(res);
    }

    setPublishResults(results);
    setPublishing(false);

    if (results.every((r) => r.ok)) {
      clearLocalDraft();
      onConfigChange(draft, false);
      setStatusMessage('Los 5 JSONs se han publicado en GitHub correctamente.');
    }
  };

  // Helpers para Perfil -> Services
  const updateService = (index: number, patch: Partial<VideoService>) => {
    updateDraft((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        services: prev.profile.services.map((srv, idx) =>
          idx === index ? { ...srv, ...patch } : srv,
        ),
      },
    }));
  };

  const addService = () => {
    const newService: VideoService = {
      id: `service-${Date.now()}`,
      title: 'Nuevo servicio',
      description: 'Descripción del servicio audiovisual.',
      deliverables: ['Entregable 1', 'Entregable 2'],
      priceHint: 'Bajo presupuesto',
    };
    updateDraft((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        services: [...prev.profile.services, newService],
      },
    }));
  };

  const removeService = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        services: prev.profile.services.filter((_, idx) => idx !== index),
      },
    }));
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#05070B]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <a
              href="#/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0A0F1A] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-blue-500/50 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              Volver al portfolio
            </a>

            <span className="hidden font-display text-sm font-semibold text-white sm:inline">
              Editor JSON <span className="font-mono text-xs text-sky-400">#/admin</span>
            </span>

            {isDraft && (
              <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
                Borrador local activo
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSaveLocal}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Guardar borrador local
            </button>

            <button
              type="button"
              onClick={handleRestoreRemote}
              disabled={restoring}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0A0F1A] px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-blue-500/50 hover:text-white disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              {restoring ? 'Restaurando...' : 'Restaurar desde servidor'}
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/15 px-3 py-1.5 font-mono text-xs font-medium text-sky-300 transition hover:bg-blue-600 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Descargar {TAB_TO_FILE[activeTab]}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {statusMessage && (
          <div
            role="status"
            className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-300"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* GitHub Publisher Collapsible Panel */}
        <section className="mb-8 rounded-2xl border border-slate-800 bg-[#0A0F1A]">
          <button
            type="button"
            onClick={() => setGhOpen((prev) => !prev)}
            aria-expanded={ghOpen}
            className="flex w-full items-center justify-between px-5 py-4 text-left"
          >
            <div className="flex items-center gap-2.5">
              <GitBranch className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <div>
                <h2 className="font-display text-sm font-semibold text-white">
                  Publicar directamente en GitHub (public/config/*.json)
                </h2>
                <p className="font-mono text-[11px] text-slate-400">
                  Commit directo vía GitHub Contents API usando tu Personal Access Token
                </p>
              </div>
            </div>
            {ghOpen ? (
              <ChevronUp className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {ghOpen && (
            <div className="border-t border-slate-800 px-5 py-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label htmlFor="gh-owner" className={LABEL_CLASS}>
                    Owner (usuario/org)
                  </label>
                  <input
                    id="gh-owner"
                    type="text"
                    value={ghSettings.owner}
                    onChange={(e) =>
                      setGhSettings((s) => ({ ...s, owner: e.target.value }))
                    }
                    placeholder="tu-usuario"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="gh-repo" className={LABEL_CLASS}>
                    Repositorio
                  </label>
                  <input
                    id="gh-repo"
                    type="text"
                    value={ghSettings.repo}
                    onChange={(e) =>
                      setGhSettings((s) => ({ ...s, repo: e.target.value }))
                    }
                    placeholder="PabloViedmaBerlanga"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="gh-branch" className={LABEL_CLASS}>
                    Rama
                  </label>
                  <input
                    id="gh-branch"
                    type="text"
                    value={ghSettings.branch}
                    onChange={(e) =>
                      setGhSettings((s) => ({ ...s, branch: e.target.value }))
                    }
                    placeholder="main"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="gh-token" className={LABEL_CLASS}>
                    GitHub Token (Contents RW)
                  </label>
                  <input
                    id="gh-token"
                    type="password"
                    value={ghSettings.token ?? ''}
                    onChange={(e) =>
                      setGhSettings((s) => ({ ...s, token: e.target.value }))
                    }
                    placeholder="github_pat_..."
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <label className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={ghSettings.rememberToken}
                    onChange={(e) =>
                      setGhSettings((s) => ({
                        ...s,
                        rememberToken: e.target.checked,
                      }))
                    }
                    className="rounded border-slate-700 bg-[#05070B] text-blue-600"
                  />
                  Recordar token en este navegador (localStorage)
                </label>

                <button
                  type="button"
                  onClick={handlePublishToGitHub}
                  disabled={publishing}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-mono text-xs font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
                >
                  <UploadCloud className="h-4 w-4" aria-hidden="true" />
                  {publishing ? 'Publicando 5 JSONs...' : 'Publicar en GitHub'}
                </button>
              </div>

              {publishResults.length > 0 && (
                <div className="mt-4 space-y-2 border-t border-slate-800 pt-4 font-mono text-xs">
                  {publishResults.map((res) => (
                    <div
                      key={res.file}
                      className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 ${
                        res.ok
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : 'border-red-500/30 bg-red-500/10 text-red-300'
                      }`}
                    >
                      <span>
                        {res.file}: {res.ok ? 'Publicado' : res.error}
                      </span>
                      {res.commitUrl && (
                        <a
                          href={res.commitUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline hover:text-white"
                        >
                          Ver commit
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* 5 Tabs */}
        <div
          role="tablist"
          aria-label="Secciones de configuración"
          className="mb-6 flex flex-wrap gap-2 border-b border-slate-800 pb-4"
        >
          {(
            [
              { id: 'profile', label: '01. Perfil' },
              { id: 'projects', label: '02. Proyectos DAM' },
              { id: 'education', label: '03. Formación' },
              { id: 'videos', label: '04. Vídeos' },
              { id: 'tools', label: '05. Herramientas' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-800 bg-[#0A0F1A] text-slate-300 hover:border-blue-500/50 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: PROFILE */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0A0F1A] p-6">
              <h2 className="font-display text-lg font-semibold text-white">
                Datos Principales
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={LABEL_CLASS}>Nombre</label>
                  <input
                    type="text"
                    value={draft.profile.name}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        profile: { ...p.profile, name: e.target.value },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Subtítulo doble perfil</label>
                  <input
                    type="text"
                    value={draft.profile.subtitle}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        profile: { ...p.profile, subtitle: e.target.value },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>Descripción</label>
                  <textarea
                    rows={3}
                    value={draft.profile.description}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        profile: { ...p.profile, description: e.target.value },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Disponibilidad</label>
                  <input
                    type="text"
                    value={draft.profile.availability}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        profile: { ...p.profile, availability: e.target.value },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Ubicación</label>
                  <input
                    type="text"
                    value={draft.profile.location}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        profile: { ...p.profile, location: e.target.value },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Email</label>
                  <input
                    type="email"
                    value={draft.profile.email}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        profile: { ...p.profile, email: e.target.value },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>URL CV</label>
                  <input
                    type="text"
                    value={draft.profile.cvUrl}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        profile: { ...p.profile, cvUrl: e.target.value },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS}>
                    Contact Endpoint (Web3Forms / Formspree, opcional)
                  </label>
                  <input
                    type="url"
                    value={draft.profile.contactEndpoint ?? ''}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        profile: {
                          ...p.profile,
                          contactEndpoint: e.target.value,
                        },
                      }))
                    }
                    placeholder="Vacío = abre el cliente de correo (mailto:)"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <h3 className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                Redes Sociales
              </h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {(['github', 'linkedin', 'youtube', 'instagram'] as const).map(
                  (key) => (
                    <div key={key}>
                      <label className={LABEL_CLASS}>{key}</label>
                      <input
                        type="url"
                        value={draft.profile.social[key]}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            profile: {
                              ...p.profile,
                              social: {
                                ...p.profile.social,
                                [key]: e.target.value,
                              },
                            },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Sections Header Config */}
            <div className="rounded-2xl border border-slate-800 bg-[#0A0F1A] p-6">
              <h2 className="font-display text-lg font-semibold text-white">
                Textos y Badges de Secciones
              </h2>
              <p className="mt-1 font-mono text-xs text-slate-400">
                Personaliza el badge, título y subtítulo de cada sección del portfolio.
              </p>

              <div className="mt-5 space-y-4">
                {(
                  [
                    { key: 'dev', label: '01. Dev (con herramientas relacionadas)' },
                    { key: 'video', label: '02. Vídeo' },
                    { key: 'services', label: '02.5. Servicios' },
                    { key: 'education', label: '03. Formación' },
                    { key: 'tools', label: '04. Herramientas' },
                    { key: 'contact', label: '05. Contacto' },
                  ] as const
                ).map(({ key, label }) => {
                  const sections = draft.profile.sections ?? DEFAULT_SECTIONS;
                  const current: SectionHeaderConfig = sections[key];

                  const updateSection = (
                    patch: Partial<SectionHeaderConfig> & {
                      relatedTools?: string[];
                    },
                  ) => {
                    updateDraft((p) => {
                      const base = p.profile.sections ?? DEFAULT_SECTIONS;
                      return {
                        ...p,
                        profile: {
                          ...p.profile,
                          sections: {
                            ...base,
                            [key]: {
                              ...base[key],
                              ...patch,
                            },
                          },
                        },
                      };
                    });
                  };

                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-slate-800 bg-[#05070B] p-4"
                    >
                      <p className="mb-3 font-mono text-xs font-semibold text-sky-400">
                        {label}
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className={LABEL_CLASS}>Badge</label>
                          <input
                            type="text"
                            value={current.badge}
                            onChange={(e) =>
                              updateSection({ badge: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLASS}>Título</label>
                          <input
                            type="text"
                            value={current.title}
                            onChange={(e) =>
                              updateSection({ title: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className={LABEL_CLASS}>Subtítulo</label>
                          <textarea
                            rows={2}
                            value={current.subtitle}
                            onChange={(e) =>
                              updateSection({ subtitle: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </div>
                        {key === 'dev' && (
                          <div className="sm:col-span-2">
                            <label className={LABEL_CLASS}>
                              Herramientas relacionadas (separadas por comas)
                            </label>
                            <input
                              type="text"
                              value={sections.dev.relatedTools.join(', ')}
                              onChange={(e) =>
                                updateSection({
                                  relatedTools: parseCsv(e.target.value),
                                })
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Services */}
            <div className="rounded-2xl border border-slate-800 bg-[#0A0F1A] p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-white">
                  Servicios de Edición
                </h2>
                <button
                  type="button"
                  onClick={addService}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Añadir servicio
                </button>
              </div>

              <div className="mt-4 space-y-4">
                {draft.profile.services.map((srv, idx) => (
                  <div
                    key={srv.id}
                    className="rounded-xl border border-slate-800 bg-[#05070B] p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-xs text-sky-400">
                        Servicio #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeService(idx)}
                        className="inline-flex items-center gap-1 font-mono text-xs text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Eliminar
                      </button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className={LABEL_CLASS}>Título</label>
                        <input
                          type="text"
                          value={srv.title}
                          onChange={(e) =>
                            updateService(idx, { title: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLASS}>Tarifa orientativa</label>
                        <input
                          type="text"
                          value={srv.priceHint}
                          onChange={(e) =>
                            updateService(idx, { priceHint: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={LABEL_CLASS}>Descripción</label>
                        <textarea
                          rows={2}
                          value={srv.description}
                          onChange={(e) =>
                            updateService(idx, { description: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={LABEL_CLASS}>
                          Entregables (separados por comas)
                        </label>
                        <input
                          type="text"
                          value={srv.deliverables.join(', ')}
                          onChange={(e) =>
                            updateService(idx, {
                              deliverables: parseCsv(e.target.value),
                            })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const item: DevProject = {
                    id: `proj-${Date.now()}`,
                    title: 'Nuevo proyecto DAM',
                    category: 'Web / React',
                    summary: 'Resumen del proyecto.',
                    problemSolved: 'Problema técnico resuelto.',
                    stack: ['React', 'TypeScript'],
                    repoUrl: 'https://github.com/pabloviedma',
                    featured: false,
                  };
                  updateDraft((p) => ({
                    ...p,
                    projects: [...p.projects, item],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 font-mono text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                <Plus className="h-3.5 w-3.5" />
                Añadir proyecto
              </button>
            </div>

            {draft.projects.map((proj, idx) => (
              <div
                key={proj.id}
                className="rounded-2xl border border-slate-800 bg-[#0A0F1A] p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-sky-400">
                    Proyecto #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((p) => ({
                        ...p,
                        projects: p.projects.filter((_, i) => i !== idx),
                      }))
                    }
                    className="inline-flex items-center gap-1 font-mono text-xs text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Eliminar
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={LABEL_CLASS}>Título</label>
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          projects: p.projects.map((it, i) =>
                            i === idx ? { ...it, title: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Categoría</label>
                    <input
                      type="text"
                      value={proj.category}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          projects: p.projects.map((it, i) =>
                            i === idx ? { ...it, category: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Resumen</label>
                    <textarea
                      rows={2}
                      value={proj.summary}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          projects: p.projects.map((it, i) =>
                            i === idx ? { ...it, summary: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Problema resuelto</label>
                    <textarea
                      rows={2}
                      value={proj.problemSolved}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          projects: p.projects.map((it, i) =>
                            i === idx
                              ? { ...it, problemSolved: e.target.value }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Stack (separado por comas)
                    </label>
                    <input
                      type="text"
                      value={proj.stack.join(', ')}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          projects: p.projects.map((it, i) =>
                            i === idx
                              ? { ...it, stack: parseCsv(e.target.value) }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Repo URL</label>
                    <input
                      type="url"
                      value={proj.repoUrl}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          projects: p.projects.map((it, i) =>
                            i === idx ? { ...it, repoUrl: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Demo URL (opcional)</label>
                    <input
                      type="url"
                      value={proj.demoUrl ?? ''}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          projects: p.projects.map((it, i) =>
                            i === idx
                              ? {
                                  ...it,
                                  demoUrl: e.target.value || undefined,
                                }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                      <input
                        type="checkbox"
                        checked={proj.featured}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            projects: p.projects.map((it, i) =>
                              i === idx
                                ? { ...it, featured: e.target.checked }
                                : it,
                            ),
                          }))
                        }
                        className="rounded border-slate-700 bg-[#05070B]"
                      />
                      Proyecto destacado (Featured)
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: EDUCATION */}
        {activeTab === 'education' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const item: EducationItem = {
                    id: `edu-${Date.now()}`,
                    title: 'Nueva formación',
                    institution: 'Centro / Academia',
                    period: '2025 - 2026',
                    type: 'Formación Reglada',
                    description: 'Descripción de la formación.',
                    highlights: ['Hito 1'],
                  };
                  updateDraft((p) => ({
                    ...p,
                    education: [...p.education, item],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 font-mono text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                <Plus className="h-3.5 w-3.5" />
                Añadir formación
              </button>
            </div>

            {draft.education.map((edu, idx) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-slate-800 bg-[#0A0F1A] p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-sky-400">
                    Formación #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((p) => ({
                        ...p,
                        education: p.education.filter((_, i) => i !== idx),
                      }))
                    }
                    className="inline-flex items-center gap-1 font-mono text-xs text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Eliminar
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={LABEL_CLASS}>Título</label>
                    <input
                      type="text"
                      value={edu.title}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          education: p.education.map((it, i) =>
                            i === idx ? { ...it, title: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Institución</label>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          education: p.education.map((it, i) =>
                            i === idx
                              ? { ...it, institution: e.target.value }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Periodo</label>
                    <input
                      type="text"
                      value={edu.period}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          education: p.education.map((it, i) =>
                            i === idx ? { ...it, period: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Tipo</label>
                    <input
                      type="text"
                      value={edu.type}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          education: p.education.map((it, i) =>
                            i === idx ? { ...it, type: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Descripción</label>
                    <textarea
                      rows={2}
                      value={edu.description}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          education: p.education.map((it, i) =>
                            i === idx
                              ? { ...it, description: e.target.value }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>
                      Highlights (separados por comas)
                    </label>
                    <input
                      type="text"
                      value={edu.highlights.join(', ')}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          education: p.education.map((it, i) =>
                            i === idx
                              ? { ...it, highlights: parseCsv(e.target.value) }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: VIDEOS */}
        {activeTab === 'videos' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const item: VideoProject = {
                    id: `video-${Date.now()}`,
                    title: 'Nuevo vídeo editado',
                    category: 'Reels / Shorts',
                    duration: '01:00',
                    tools: ['Premiere Pro', 'After Effects'],
                    embedUrl: 'https://www.youtube.com/embed/aqz-KE-bpKQ',
                    thumbnailUrl: '',
                    description: 'Descripción de la pieza audiovisual.',
                  };
                  updateDraft((p) => ({
                    ...p,
                    videos: [...p.videos, item],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 font-mono text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                <Plus className="h-3.5 w-3.5" />
                Añadir vídeo
              </button>
            </div>

            {draft.videos.map((vid, idx) => (
              <div
                key={vid.id}
                className="rounded-2xl border border-slate-800 bg-[#0A0F1A] p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-emerald-400">
                    Vídeo #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((p) => ({
                        ...p,
                        videos: p.videos.filter((_, i) => i !== idx),
                      }))
                    }
                    className="inline-flex items-center gap-1 font-mono text-xs text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Eliminar
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={LABEL_CLASS}>Título</label>
                    <input
                      type="text"
                      value={vid.title}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videos: p.videos.map((it, i) =>
                            i === idx ? { ...it, title: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Categoría</label>
                    <select
                      value={vid.category}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videos: p.videos.map((it, i) =>
                            i === idx
                              ? {
                                  ...it,
                                  category: e.target.value as VideoCategory,
                                }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    >
                      {VIDEO_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Duración (ej. 01:45)</label>
                    <input
                      type="text"
                      value={vid.duration}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videos: p.videos.map((it, i) =>
                            i === idx ? { ...it, duration: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Herramientas (separadas por comas)
                    </label>
                    <input
                      type="text"
                      value={vid.tools.join(', ')}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videos: p.videos.map((it, i) =>
                            i === idx
                              ? { ...it, tools: parseCsv(e.target.value) }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Embed URL (YouTube/Vimeo)
                    </label>
                    <input
                      type="url"
                      value={vid.embedUrl}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videos: p.videos.map((it, i) =>
                            i === idx ? { ...it, embedUrl: e.target.value } : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>
                      Thumbnail URL (vacío = SVG dinámico)
                    </label>
                    <input
                      type="text"
                      value={vid.thumbnailUrl}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videos: p.videos.map((it, i) =>
                            i === idx
                              ? { ...it, thumbnailUrl: e.target.value }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={LABEL_CLASS}>Descripción</label>
                    <textarea
                      rows={2}
                      value={vid.description}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          videos: p.videos.map((it, i) =>
                            i === idx
                              ? { ...it, description: e.target.value }
                              : it,
                          ),
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: TOOLS */}
        {activeTab === 'tools' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  const item: ToolItem = {
                    id: `tool-${Date.now()}`,
                    name: 'Nueva herramienta',
                    area: 'dev',
                    category: 'Frontend',
                    level: 'Intermedio',
                  };
                  updateDraft((p) => ({
                    ...p,
                    tools: [...p.tools, item],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 font-mono text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                <Plus className="h-3.5 w-3.5" />
                Añadir herramienta
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {draft.tools.map((tool, idx) => (
                <div
                  key={tool.id}
                  className="rounded-2xl border border-slate-800 bg-[#0A0F1A] p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs text-sky-400">
                      Tool #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((p) => ({
                          ...p,
                          tools: p.tools.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center gap-1 font-mono text-xs text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Eliminar
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={LABEL_CLASS}>Nombre</label>
                      <input
                        type="text"
                        value={tool.name}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            tools: p.tools.map((it, i) =>
                              i === idx ? { ...it, name: e.target.value } : it,
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Área</label>
                      <select
                        value={tool.area}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            tools: p.tools.map((it, i) =>
                              i === idx
                                ? {
                                    ...it,
                                    area: e.target.value as 'dev' | 'video',
                                  }
                                : it,
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="dev">Desarrollo (DAM)</option>
                        <option value="video">Audiovisual (Vídeo)</option>
                      </select>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Categoría</label>
                      <input
                        type="text"
                        value={tool.category}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            tools: p.tools.map((it, i) =>
                              i === idx
                                ? { ...it, category: e.target.value }
                                : it,
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Nivel</label>
                      <input
                        type="text"
                        value={tool.level}
                        onChange={(e) =>
                          updateDraft((p) => ({
                            ...p,
                            tools: p.tools.map((it, i) =>
                              i === idx ? { ...it, level: e.target.value } : it,
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
