import { toDateOnly } from './dates.js';
import type { ChangelogHistory, IssueForDates } from './types.js';
import {
  ACTIVE_FLOW_SET,
  FALLBACK_START_SET,
  PRIMARY_START_STATUS,
  isEndStatus,
  normalizeStatus,
} from './workflow.js';

function firstTransitionDate(
  histories: ChangelogHistory[],
  predicate: (toStatus: string) => boolean,
): string | null {
  const sorted = [...histories].sort(
    (a, b) => new Date(a.created).getTime() - new Date(b.created).getTime(),
  );

  for (const history of sorted) {
    for (const item of history.items) {
      if (item.field !== 'status') continue;
      const to = normalizeStatus(item.toString);
      if (predicate(to)) return toDateOnly(history.created);
    }
  }
  return null;
}

/**
 * PSK start/end dates from changelog.
 * Start: first IN PROGRESS, else first active-flow status, else created if already active.
 * End: first Done/Closed/Release Pending (or resolutiondate fallback).
 */
export function deriveDates(issue: IssueForDates): {
  startDate: string | null;
  endDate: string | null;
} {
  const histories = issue.changelog?.histories ?? [];
  const currentStatus = normalizeStatus(issue.fields.status?.name);

  let startDate =
    firstTransitionDate(histories, (to) => to === PRIMARY_START_STATUS) ??
    firstTransitionDate(histories, (to) => FALLBACK_START_SET.has(to));

  if (!startDate && ACTIVE_FLOW_SET.has(currentStatus)) {
    const created = issue.fields.created;
    if (typeof created === 'string' && created) {
      startDate = toDateOnly(created);
    }
  }

  let endDate = firstTransitionDate(histories, (to) => isEndStatus(to));

  if (!endDate && issue.fields.resolutiondate) {
    endDate = toDateOnly(issue.fields.resolutiondate);
  }

  return { startDate, endDate };
}
