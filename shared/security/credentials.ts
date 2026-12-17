export interface JiraCredentials {
  baseUrl: string;
  email: string;
  apiToken: string;
}

export class CredentialsError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CredentialsError';
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate and normalize Jira Cloud credentials.
 * Rejects non-HTTPS URLs and obviously malformed input.
 */
export function parseCredentials(input: {
  baseUrl?: unknown;
  email?: unknown;
  apiToken?: unknown;
}): JiraCredentials {
  if (
    typeof input.baseUrl !== 'string' ||
    typeof input.email !== 'string' ||
    typeof input.apiToken !== 'string'
  ) {
    throw new CredentialsError('Missing baseUrl, email or apiToken');
  }

  const email = input.email.trim();
  const apiToken = input.apiToken.trim();
  let baseUrl = input.baseUrl.trim().replace(/\/+$/, '');

  if (!baseUrl || !email || !apiToken) {
    throw new CredentialsError('Missing baseUrl, email or apiToken');
  }

  if (!EMAIL_RE.test(email)) {
    throw new CredentialsError('Invalid email format');
  }

  if (apiToken.length < 16) {
    throw new CredentialsError('API token looks too short');
  }

  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    throw new CredentialsError('Invalid Jira URL');
  }

  if (url.protocol !== 'https:') {
    throw new CredentialsError('Jira URL must use HTTPS');
  }

  // Only allow host; strip path/query/hash noise
  baseUrl = `${url.protocol}//${url.host}`;

  return { baseUrl, email, apiToken };
}

export function parseTeamName(team: unknown): string {
  if (typeof team !== 'string' || !team.trim()) {
    throw new CredentialsError('Missing AssignedTeam');
  }
  const value = team.trim();
  if (value.length > 120) {
    throw new CredentialsError('AssignedTeam is too long');
  }
  return value;
}
