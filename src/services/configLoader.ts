import type {
  DevProject,
  EducationItem,
  PortfolioConfig,
  ProfileConfig,
  ToolItem,
  VideoProject,
} from '../types/config';

const DRAFT_STORAGE_KEY = 'pv_portfolio_config_draft_v1';

export const CONFIG_FILES = [
  'profile.json',
  'projects.json',
  'education.json',
  'videos.json',
  'tools.json',
] as const;

export type ConfigFileName = (typeof CONFIG_FILES)[number];

async function fetchJson<T>(fileName: ConfigFileName): Promise<T> {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const response = await fetch(`${normalizedBase}config/${fileName}`, {
    cache: 'no-cache',
  });

  if (!response.ok) {
    throw new Error(`No se pudo cargar config/${fileName} (${response.status})`);
  }

  return (await response.json()) as T;
}

export async function loadRemoteConfig(): Promise<PortfolioConfig> {
  const [profile, projects, education, videos, tools] = await Promise.all([
    fetchJson<ProfileConfig>('profile.json'),
    fetchJson<DevProject[]>('projects.json'),
    fetchJson<EducationItem[]>('education.json'),
    fetchJson<VideoProject[]>('videos.json'),
    fetchJson<ToolItem[]>('tools.json'),
  ]);

  return { profile, projects, education, videos, tools };
}

export function getLocalDraft(): PortfolioConfig | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PortfolioConfig;
  } catch {
    return null;
  }
}

export function saveLocalDraft(config: PortfolioConfig): void {
  window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(config, null, 2));
}

export function clearLocalDraft(): void {
  window.localStorage.removeItem(DRAFT_STORAGE_KEY);
}

export async function loadPortfolioConfig(): Promise<{
  config: PortfolioConfig;
  isDraft: boolean;
}> {
  const draft = getLocalDraft();
  if (draft) {
    return { config: draft, isDraft: true };
  }
  const remote = await loadRemoteConfig();
  return { config: remote, isDraft: false };
}
