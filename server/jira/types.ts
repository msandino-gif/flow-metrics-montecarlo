import type { FlowIssue, IssueForDates } from '../../shared/index.js';

export type { FlowIssue };

export interface JiraIssue extends IssueForDates {
  key: string;
  fields: IssueForDates['fields'] & {
    summary?: string;
    issuetype?: { name: string };
    [key: string]: unknown;
  };
}

export type NormalizedIssue = FlowIssue;
