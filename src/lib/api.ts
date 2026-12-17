import type { FlowIssue, JiraSettings } from './types';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function postJson<T>(
  path: string,
  body: unknown,
  signal?: AbortSignal,
): Promise<T> {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });

  let data: T & { error?: string };
  try {
    data = (await res.json()) as T & { error?: string };
  } catch {
    throw new ApiError(`HTTP ${res.status}`, res.status);
  }

  if (!res.ok) {
    throw new ApiError(data.error ?? `HTTP ${res.status}`, res.status);
  }
  return data;
}

function credsPayload(settings: JiraSettings) {
  return {
    baseUrl: settings.baseUrl,
    email: settings.email,
    apiToken: settings.apiToken,
  };
}

export async function testJiraConnection(
  settings: JiraSettings,
  signal?: AbortSignal,
) {
  return postJson<{ ok: boolean; displayName: string }>(
    '/api/jira/test',
    credsPayload(settings),
    signal,
  );
}

export async function fetchTeams(
  settings: JiraSettings,
  signal?: AbortSignal,
) {
  const data = await postJson<{ teams: string[] }>(
    '/api/jira/teams',
    credsPayload(settings),
    signal,
  );
  return data.teams;
}

export async function fetchIssues(
  settings: JiraSettings,
  signal?: AbortSignal,
) {
  const data = await postJson<{ issues: FlowIssue[] }>(
    '/api/jira/issues',
    { ...credsPayload(settings), team: settings.team },
    signal,
  );
  return data.issues;
}
