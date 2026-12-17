import type { JiraCredentials } from '../../shared/index.js';
import { serverConfig } from '../config.js';
import type { JiraIssue } from './types.js';

function authHeader(creds: JiraCredentials): string {
  const token = Buffer.from(`${creds.email}:${creds.apiToken}`).toString(
    'base64',
  );
  return `Basic ${token}`;
}

export async function jiraFetch<T>(
  creds: JiraCredentials,
  path: string,
  init?: RequestInit,
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(),
    serverConfig.jira.requestTimeoutMs,
  );

  try {
    const res = await fetch(`${creds.baseUrl}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: authHeader(creds),
        ...(init?.headers ?? {}),
      },
    });

    if (!res.ok) {
      const body = await res.text();
      // Never include Authorization from response; body may still leak — truncate.
      throw new Error(`Jira ${res.status}: ${body.slice(0, 280)}`);
    }

    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function searchIssues(
  creds: JiraCredentials,
  opts: {
    jql: string;
    fields: string[];
    expand?: string;
    maxPages?: number;
    pageSize?: number;
  },
): Promise<JiraIssue[]> {
  const pageSize = opts.pageSize ?? serverConfig.jira.pageSize;
  const maxPages = opts.maxPages ?? serverConfig.jira.maxSearchPages;
  const all: JiraIssue[] = [];

  try {
    let nextPageToken: string | undefined;
    let pages = 0;
    do {
      const body: Record<string, unknown> = {
        jql: opts.jql,
        maxResults: pageSize,
        fields: opts.fields,
      };
      if (opts.expand) body.expand = opts.expand;
      if (nextPageToken) body.nextPageToken = nextPageToken;

      const page = await jiraFetch<{
        issues: JiraIssue[];
        nextPageToken?: string;
        isLast?: boolean;
      }>(creds, '/rest/api/3/search/jql', {
        method: 'POST',
        body: JSON.stringify(body),
      });

      all.push(...(page.issues ?? []));
      nextPageToken = page.nextPageToken;
      pages += 1;
      if (page.isLast || !nextPageToken || pages >= maxPages) break;
    } while (true);
    return all;
  } catch (err) {
    // Fall back to classic search only on transport/API shape issues from enhanced search
    if (all.length > 0) throw err;

    let startAt = 0;
    let pages = 0;
    while (pages < maxPages) {
      const qs = new URLSearchParams({
        jql: opts.jql,
        startAt: String(startAt),
        maxResults: String(pageSize),
        fields: opts.fields.join(','),
      });
      if (opts.expand) qs.set('expand', opts.expand);

      const page = await jiraFetch<{
        issues: JiraIssue[];
        startAt: number;
        maxResults: number;
        total: number;
      }>(creds, `/rest/api/3/search?${qs.toString()}`);

      all.push(...(page.issues ?? []));
      startAt += page.maxResults;
      pages += 1;
      if (startAt >= page.total || (page.issues?.length ?? 0) === 0) break;
    }
    return all;
  }
}
