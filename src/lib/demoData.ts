import { addDays, formatDateOnly, todayDateOnly } from './dates';
import type { FlowIssue } from './types';

/** Synthetic team data for onboarding, screenshots and demos (no Jira). */
export function buildDemoIssues(now: Date = new Date()): FlowIssue[] {
  const today = todayDateOnly(now);
  const d = (offset: number) => addDays(today, offset);

  return [
    // Finished — cycle time history
    {
      key: 'DEMO-101',
      summary: 'Login SSO redirect fix',
      issueType: 'Bug',
      status: 'Done',
      startDate: d(-45),
      endDate: d(-38),
    },
    {
      key: 'DEMO-102',
      summary: 'Edge image build pipeline',
      issueType: 'Story',
      status: 'Done',
      startDate: d(-40),
      endDate: d(-28),
    },
    {
      key: 'DEMO-103',
      summary: 'CVE patch in rpm layer',
      issueType: 'Vulnerability',
      status: 'Done',
      startDate: d(-35),
      endDate: d(-30),
    },
    {
      key: 'DEMO-104',
      summary: 'Device onboarding docs',
      issueType: 'Task',
      status: 'Done',
      startDate: d(-32),
      endDate: d(-25),
    },
    {
      key: 'DEMO-105',
      summary: 'Telemetry sampling flag',
      issueType: 'Story',
      status: 'Done',
      startDate: d(-28),
      endDate: d(-20),
    },
    {
      key: 'DEMO-106',
      summary: 'Retry policy for OTA',
      issueType: 'Story',
      status: 'Done',
      startDate: d(-22),
      endDate: d(-14),
    },
    {
      key: 'DEMO-107',
      summary: 'Greenboot healthcheck',
      issueType: 'Bug',
      status: 'Done',
      startDate: d(-18),
      endDate: d(-12),
    },
    {
      key: 'DEMO-108',
      summary: 'FIDO device enrollment',
      issueType: 'Story',
      status: 'Done',
      startDate: d(-16),
      endDate: d(-7),
    },
    // Active WIP for Daily Radar
    {
      key: 'DEMO-201',
      summary: 'Secure boot key rotation',
      issueType: 'Story',
      status: 'In Progress',
      startDate: d(-4),
      endDate: null,
    },
    {
      key: 'DEMO-202',
      summary: 'Container digest pinning',
      issueType: 'Story',
      status: 'In Progress',
      startDate: d(-9),
      endDate: null,
    },
    {
      key: 'DEMO-203',
      summary: 'Flake in nightlies',
      issueType: 'Bug',
      status: 'Code Review',
      startDate: d(-12),
      endDate: null,
    },
    {
      key: 'DEMO-204',
      summary: 'Installer UX polish',
      issueType: 'Task',
      status: 'Integration',
      startDate: d(-18),
      endDate: null,
    },
    {
      key: 'DEMO-205',
      summary: 'Network bond failover',
      issueType: 'Story',
      status: 'In Progress',
      startDate: d(-2),
      endDate: null,
    },
    // Backlog-like (started once, not on radar)
    {
      key: 'DEMO-301',
      summary: 'Parked spike: rustc upgrade',
      issueType: 'Task',
      status: 'To Do',
      startDate: d(-40),
      endDate: null,
    },
  ];
}

export const DEMO_TEAM_LABEL = `demo-${formatDateOnly(new Date())}`;
