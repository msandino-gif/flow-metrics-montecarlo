import { describe, expect, it } from 'vitest';
import {
  CredentialsError,
  parseCredentials,
  parseTeamName,
} from '../shared/security/credentials';
import { sanitizeErrorMessage } from '../shared/security/sanitizeError';
import { escapeJqlString } from '../shared/security/jqlEscape';
import { buildTeamIssuesJql } from '../shared/domain/jql';

describe('parseCredentials', () => {
  it('requires https and normalizes host', () => {
    const creds = parseCredentials({
      baseUrl: 'https://acme.atlassian.net/jira/software',
      email: 'a@b.co',
      apiToken: '1234567890abcdef',
    });
    expect(creds.baseUrl).toBe('https://acme.atlassian.net');
  });

  it('rejects http', () => {
    expect(() =>
      parseCredentials({
        baseUrl: 'http://acme.atlassian.net',
        email: 'a@b.co',
        apiToken: '1234567890abcdef',
      }),
    ).toThrow(CredentialsError);
  });
});

describe('jql safety', () => {
  it('escapes quotes in team names', () => {
    expect(escapeJqlString('rhel"edge')).toBe('rhel\\"edge');
    expect(buildTeamIssuesJql('rhel-edge')).toContain('"rhel-edge"');
  });

  it('requires team name', () => {
    expect(() => parseTeamName('')).toThrow(CredentialsError);
  });
});

describe('sanitizeErrorMessage', () => {
  it('redacts basic auth material', () => {
    const msg = sanitizeErrorMessage(
      new Error('Jira 401 Basic abcdefg======= failed'),
    );
    expect(msg).toContain('[REDACTED]');
    expect(msg).not.toContain('abcdefg');
  });
});
