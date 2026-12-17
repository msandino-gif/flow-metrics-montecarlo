import {
  buildTeamIssuesJql,
  deriveDates,
  type JiraCredentials,
} from '../../shared/index.js';
import { serverConfig } from '../config.js';
import { TtlCache } from './cache.js';
import { jiraFetch, searchIssues } from './client.js';
import type { JiraIssue, NormalizedIssue } from './types.js';

const fieldIdCache = new TtlCache<string | null>(
  serverConfig.jira.fieldCacheTtlMs,
);

function extractTeamValue(raw: unknown): string | null {
  if (raw == null) return null;
  if (typeof raw === 'string') return raw.trim() || null;
  if (typeof raw === 'object') {
    const obj = raw as { value?: string; name?: string };
    const v = obj.value ?? obj.name;
    if (typeof v === 'string' && v.trim()) return v.trim();
  }
  if (Array.isArray(raw)) {
    const parts = raw
      .map((x) => extractTeamValue(x))
      .filter((x): x is string => Boolean(x));
    return parts.length ? parts.join(', ') : null;
  }
  return null;
}

async function findAssignedTeamFieldId(
  creds: JiraCredentials,
): Promise<string | null> {
  const cacheKey = creds.baseUrl;
  const cached = fieldIdCache.get(cacheKey);
  if (cached !== undefined) return cached;

  const fields = await jiraFetch<Array<{ id: string; name: string }>>(
    creds,
    '/rest/api/3/field',
  );
  const match = fields.find((f) => f.name.toLowerCase() === 'assignedteam');
  const id = match?.id ?? null;
  fieldIdCache.set(cacheKey, id);
  return id;
}

export async function testConnection(creds: JiraCredentials): Promise<{
  ok: boolean;
  displayName: string;
  accountId: string;
}> {
  const me = await jiraFetch<{ displayName: string; accountId: string }>(
    creds,
    '/rest/api/3/myself',
  );
  return { ok: true, displayName: me.displayName, accountId: me.accountId };
}

export async function fetchAssignedTeams(
  creds: JiraCredentials,
): Promise<string[]> {
  const fieldId = await findAssignedTeamFieldId(creds);
  const teams = new Set<string>();

  if (fieldId) {
    try {
      const contexts = await jiraFetch<{ values: Array<{ id: string }> }>(
        creds,
        `/rest/api/3/field/${fieldId}/context`,
      );

      for (const ctx of contexts.values ?? []) {
        try {
          const options = await jiraFetch<{
            values: Array<{ value: string }>;
          }>(
            creds,
            `/rest/api/3/field/${fieldId}/context/${ctx.id}/option`,
          );
          for (const opt of options.values ?? []) {
            if (opt.value?.trim()) teams.add(opt.value.trim());
          }
        } catch {
          // option API not available for this field type
        }
      }
    } catch {
      // fall through to issue scan
    }
  }

  if (teams.size === 0 && fieldId) {
    const issues = await searchIssues(creds, {
      jql: `"AssignedTeam" is not EMPTY ORDER BY updated DESC`,
      fields: [fieldId],
      maxPages: 10,
      pageSize: 100,
    });
    for (const issue of issues) {
      const value = extractTeamValue(issue.fields[fieldId]);
      if (value) teams.add(value);
    }
  }

  return [...teams].sort((a, b) => a.localeCompare(b));
}

function normalizeIssue(issue: JiraIssue): NormalizedIssue {
  const { startDate, endDate } = deriveDates(issue);
  return {
    key: issue.key,
    summary: issue.fields.summary ?? '',
    issueType: issue.fields.issuetype?.name ?? 'Unknown',
    status: issue.fields.status?.name ?? '',
    startDate,
    endDate,
  };
}

export async function fetchTeamIssues(
  creds: JiraCredentials,
  team: string,
): Promise<NormalizedIssue[]> {
  const fieldId = await findAssignedTeamFieldId(creds);
  const jql = buildTeamIssuesJql(team);

  const fields = [
    'summary',
    'status',
    'issuetype',
    'resolutiondate',
    'created',
    ...(fieldId ? [fieldId] : []),
  ];

  const raw = await searchIssues(creds, {
    jql,
    fields,
    expand: 'changelog',
  });

  return raw.map(normalizeIssue);
}
