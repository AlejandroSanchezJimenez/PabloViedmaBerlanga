import type { ConfigFileName } from './configLoader';

export interface GitHubPublishTarget {
  owner: string;
  repo: string;
  branch: string;
  token: string;
}

export interface PublishResult {
  file: ConfigFileName;
  ok: boolean;
  commitUrl?: string;
  error?: string;
}

function toBase64Utf8(content: string): string {
  const bytes = new TextEncoder().encode(content);
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

export async function publishConfigFileToGitHub(
  target: GitHubPublishTarget,
  fileName: ConfigFileName,
  data: unknown,
): Promise<PublishResult> {
  const path = `public/config/${fileName}`;
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(target.owner)}/${encodeURIComponent(target.repo)}/contents/${path}`;

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${target.token.trim()}`,
    'Content-Type': 'application/json',
  };

  try {
    let currentSha: string | undefined;
    const getRes = await fetch(
      `${apiUrl}?ref=${encodeURIComponent(target.branch)}`,
      { headers },
    );

    if (getRes.ok) {
      const json = (await getRes.json()) as { sha?: string };
      currentSha = json.sha;
    } else if (getRes.status !== 404) {
      const errBody = await getRes.text();
      return {
        file: fileName,
        ok: false,
        error: `Error leyendo ${path} (${getRes.status}): ${errBody}`,
      };
    }

    const formatted = `${JSON.stringify(data, null, 2)}\n`;
    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: `chore(config): update ${fileName} from #/admin`,
        content: toBase64Utf8(formatted),
        branch: target.branch,
        ...(currentSha ? { sha: currentSha } : {}),
      }),
    });

    if (!putRes.ok) {
      const errBody = await putRes.text();
      return {
        file: fileName,
        ok: false,
        error: `Error guardando ${path} (${putRes.status}): ${errBody}`,
      };
    }

    const result = (await putRes.json()) as { commit?: { html_url?: string } };
    return {
      file: fileName,
      ok: true,
      commitUrl: result.commit?.html_url,
    };
  } catch (err) {
    return {
      file: fileName,
      ok: false,
      error: err instanceof Error ? err.message : 'Error de red con GitHub API',
    };
  }
}
