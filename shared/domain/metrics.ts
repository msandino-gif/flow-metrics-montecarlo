import {
  addWeeks,
  inclusiveDayDiff,
  isoWeekStart,
  todayDateOnly,
} from './dates.js';
import { percentile } from './percentiles.js';
import type {
  AgePoint,
  CycleTimePoint,
  FlowIssue,
  FlowMetrics,
  WeeklyThroughput,
} from './types.js';
import { isActiveFlowStatus, isWorkItemType } from './workflow.js';

export interface MetricsOptions {
  /** Inject clock for tests. */
  today?: string;
}

export function computeFlowMetrics(
  issues: FlowIssue[],
  options: MetricsOptions = {},
): FlowMetrics {
  const today = options.today ?? todayDateOnly();
  const skippedAge: FlowMetrics['skippedAge'] = [];
  const cycleTimePoints: CycleTimePoint[] = [];
  const agePoints: AgePoint[] = [];

  for (const issue of issues) {
    if (!isWorkItemType(issue.issueType)) {
      if (!issue.endDate && isActiveFlowStatus(issue.status)) {
        skippedAge.push({
          key: issue.key,
          summary: issue.summary,
          status: issue.status,
          issueType: issue.issueType,
          reason: 'type',
        });
      }
      continue;
    }

    if (issue.startDate && issue.endDate) {
      cycleTimePoints.push({
        key: issue.key,
        summary: issue.summary,
        endDate: issue.endDate,
        cycleTimeDays: inclusiveDayDiff(issue.startDate, issue.endDate),
        issueType: issue.issueType,
      });
      continue;
    }

    if (!issue.endDate && !isActiveFlowStatus(issue.status)) {
      if (issue.startDate) {
        skippedAge.push({
          key: issue.key,
          summary: issue.summary,
          status: issue.status,
          issueType: issue.issueType,
          reason: 'not-active',
        });
      }
      continue;
    }

    if (!issue.startDate) {
      skippedAge.push({
        key: issue.key,
        summary: issue.summary,
        status: issue.status,
        issueType: issue.issueType,
        reason: 'no-start',
      });
      continue;
    }

    agePoints.push({
      key: issue.key,
      summary: issue.summary,
      ageDays: inclusiveDayDiff(issue.startDate, today),
      issueType: issue.issueType,
      status: issue.status,
      startDate: issue.startDate,
      overThreshold: false,
    });
  }

  const cycleTimes = cycleTimePoints
    .map((p) => p.cycleTimeDays)
    .sort((a, b) => a - b);

  const p50 = percentile(cycleTimes, 50);
  const p85 = percentile(cycleTimes, 85);
  const p95 = percentile(cycleTimes, 95);
  const sleDays = p85;
  const ageAlertThreshold = sleDays * 0.75;

  for (const point of agePoints) {
    point.overThreshold = point.ageDays > ageAlertThreshold;
  }

  const statusMap = new Map<string, number>();
  for (const point of agePoints) {
    const status = point.status || 'Unknown';
    statusMap.set(status, (statusMap.get(status) ?? 0) + 1);
  }
  const wipByStatus = [...statusMap.entries()]
    .map(([status, count]) => ({ status, count }))
    .sort((a, b) => b.count - a.count || a.status.localeCompare(b.status));

  const weeklyMap = new Map<string, number>();
  for (const point of cycleTimePoints) {
    const week = isoWeekStart(point.endDate);
    weeklyMap.set(week, (weeklyMap.get(week) ?? 0) + 1);
  }

  const weeklyThroughput: WeeklyThroughput[] = [...weeklyMap.entries()]
    .map(([weekStart, count]) => ({ weekStart, count }))
    .sort((a, b) => a.weekStart.localeCompare(b.weekStart));

  const last8WeeksThroughput = buildLastNWeeksSeries(weeklyMap, 8, today);
  const lastWeekThroughput =
    last8WeeksThroughput[last8WeeksThroughput.length - 1] ?? 0;

  return {
    wip: agePoints.length,
    lastWeekThroughput,
    sleDays,
    percentiles: { p50, p85, p95 },
    cycleTimePoints: [...cycleTimePoints].sort((a, b) =>
      a.endDate.localeCompare(b.endDate),
    ),
    agePoints: [...agePoints].sort((a, b) => b.ageDays - a.ageDays),
    wipByStatus,
    skippedAge,
    weeklyThroughput,
    last8WeeksThroughput,
  };
}

function buildLastNWeeksSeries(
  weeklyMap: Map<string, number>,
  n: number,
  today: string,
): number[] {
  const currentWeek = isoWeekStart(today);
  let cursor = addWeeks(currentWeek, -1);
  const series: number[] = [];

  for (let i = 0; i < n; i++) {
    series.unshift(weeklyMap.get(cursor) ?? 0);
    cursor = addWeeks(cursor, -1);
  }

  return series;
}
