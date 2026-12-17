export interface JiraSettings {
  baseUrl: string;
  email: string;
  apiToken: string;
  team: string;
}

export interface FlowIssue {
  key: string;
  summary: string;
  issueType: string;
  status: string;
  startDate: string | null;
  endDate: string | null;
}

export interface CycleTimePoint {
  key: string;
  summary: string;
  endDate: string;
  cycleTimeDays: number;
  issueType: string;
}

export interface AgePoint {
  key: string;
  summary: string;
  ageDays: number;
  issueType: string;
  status: string;
  startDate: string;
  overThreshold: boolean;
}

export interface WeeklyThroughput {
  weekStart: string;
  count: number;
}

export interface StatusCount {
  status: string;
  count: number;
}

export type SkipAgeReason = 'no-start' | 'type' | 'not-active';

export interface SkippedAgeItem {
  key: string;
  summary: string;
  status: string;
  issueType: string;
  reason: SkipAgeReason;
}

export interface FlowMetrics {
  wip: number;
  lastWeekThroughput: number;
  sleDays: number;
  percentiles: { p50: number; p85: number; p95: number };
  cycleTimePoints: CycleTimePoint[];
  agePoints: AgePoint[];
  wipByStatus: StatusCount[];
  skippedAge: SkippedAgeItem[];
  weeklyThroughput: WeeklyThroughput[];
  last8WeeksThroughput: number[];
}

export interface WhenForecast {
  p50: string;
  p70: string;
  p85: string;
  p95: string;
}

export interface HowManyForecast {
  p50: number;
  p70: number;
  p85: number;
  p95: number;
}

/** Minimal changelog shape for date derivation (testable without Jira SDK). */
export interface ChangelogItem {
  field: string;
  fromString: string | null;
  toString: string | null;
}

export interface ChangelogHistory {
  created: string;
  items: ChangelogItem[];
}

export interface IssueForDates {
  fields: {
    status?: { name: string };
    resolutiondate?: string | null;
    created?: string;
  };
  changelog?: {
    histories: ChangelogHistory[];
  };
}
