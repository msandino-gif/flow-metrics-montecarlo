import { JQL_ACTIVE_STATUSES, JQL_WORK_TYPES } from './workflow.js';
import { escapeJqlString } from '../security/jqlEscape.js';

/** Build the team sync JQL from workflow config (single place to evolve). */
export function buildTeamIssuesJql(team: string): string {
  const escaped = escapeJqlString(team);
  const types = JQL_WORK_TYPES.map((t) => t).join(', ');
  const activeIn = JQL_ACTIVE_STATUSES.map((s) => `"${s}"`).join(',');
  const wasClauses = JQL_ACTIVE_STATUSES.map(
    (s) => `status was "${s}"`,
  ).join(' OR ');

  return (
    `"AssignedTeam" = "${escaped}"` +
    ` AND type in (${types})` +
    ` AND (${wasClauses} OR status in (${activeIn}))` +
    ` ORDER BY updated DESC`
  );
}
