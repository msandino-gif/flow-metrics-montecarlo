/** Single source of truth for PSK workflow mapping (rhel-edge style boards). */

export const WORK_ITEM_TYPES = [
  'story',
  'bug',
  'vulnerability',
  'task',
  'sub-task',
  'subtask',
] as const;

export const PRIMARY_START_STATUS = 'in progress';

export const FALLBACK_START_STATUSES = [
  'in progress',
  'code review',
  'integration',
  'in review',
] as const;

export const END_STATUSES = ['release pending', 'done', 'closed'] as const;

/** Columns that count as flowing WIP for Daily Radar. */
export const ACTIVE_FLOW_STATUSES = [
  'in progress',
  'code review',
  'integration',
  'in review',
] as const;

export const WORK_ITEM_TYPE_SET = new Set<string>(WORK_ITEM_TYPES);
export const FALLBACK_START_SET = new Set<string>(FALLBACK_START_STATUSES);
export const END_STATUS_SET = new Set<string>(END_STATUSES);
export const ACTIVE_FLOW_SET = new Set<string>(ACTIVE_FLOW_STATUSES);

export function normalizeStatus(name: string | null | undefined): string {
  return (name ?? '').trim().toLowerCase();
}

export function isWorkItemType(issueType: string): boolean {
  return WORK_ITEM_TYPE_SET.has(issueType.trim().toLowerCase());
}

export function isActiveFlowStatus(status: string): boolean {
  return ACTIVE_FLOW_SET.has(normalizeStatus(status));
}

export function isEndStatus(status: string): boolean {
  return END_STATUS_SET.has(normalizeStatus(status));
}

/** Display names for JQL (preserve Jira casing). */
export const JQL_WORK_TYPES = [
  'Story',
  'Bug',
  'Task',
  'Vulnerability',
  'Sub-task',
] as const;

export const JQL_ACTIVE_STATUSES = [
  'In Progress',
  'Code Review',
  'Integration',
  'In Review',
] as const;
