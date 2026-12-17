import { describe, expect, it } from 'vitest';
import { computeFlowMetrics } from '../shared/domain/metrics';
import type { FlowIssue } from '../shared/domain/types';

const today = '2025-12-17';

function issue(partial: Partial<FlowIssue> & Pick<FlowIssue, 'key'>): FlowIssue {
  return {
    summary: partial.summary ?? partial.key,
    issueType: partial.issueType ?? 'Story',
    status: partial.status ?? 'In Progress',
    startDate: partial.startDate ?? null,
    endDate: partial.endDate ?? null,
    ...partial,
  };
}

describe('computeFlowMetrics', () => {
  it('counts only active-flow unfinished work items for WIP/Age', () => {
    const metrics = computeFlowMetrics(
      [
        issue({
          key: 'A-1',
          status: 'In Progress',
          startDate: '2025-12-10',
        }),
        issue({
          key: 'A-2',
          status: 'Code Review',
          startDate: '2025-12-01',
        }),
        issue({
          key: 'A-3',
          status: 'To Do',
          startDate: '2025-11-01',
        }),
        issue({
          key: 'A-4',
          issueType: 'Epic',
          status: 'In Progress',
          startDate: '2025-12-01',
        }),
        issue({
          key: 'A-5',
          startDate: '2025-11-01',
          endDate: '2025-11-10',
          status: 'Done',
        }),
      ],
      { today },
    );

    expect(metrics.wip).toBe(2);
    expect(metrics.agePoints.map((p) => p.key).sort()).toEqual(['A-1', 'A-2']);
    expect(metrics.skippedAge.some((s) => s.key === 'A-3')).toBe(true);
    expect(metrics.skippedAge.some((s) => s.key === 'A-4')).toBe(true);
    expect(metrics.cycleTimePoints).toHaveLength(1);
    expect(metrics.cycleTimePoints[0]?.cycleTimeDays).toBe(10);
  });

  it('marks age over 75% of SLE', () => {
    const metrics = computeFlowMetrics(
      [
        issue({
          key: 'C-1',
          startDate: '2025-01-01',
          endDate: '2025-01-10',
          status: 'Done',
        }),
        issue({
          key: 'C-2',
          startDate: '2025-01-01',
          endDate: '2025-01-20',
          status: 'Done',
        }),
        issue({
          key: 'W-1',
          status: 'In Progress',
          startDate: '2025-12-01',
        }),
      ],
      { today },
    );

    expect(metrics.sleDays).toBeGreaterThan(0);
    const wip = metrics.agePoints.find((p) => p.key === 'W-1');
    expect(wip).toBeTruthy();
    expect(wip!.ageDays).toBe(17);
    expect(wip!.overThreshold).toBe(wip!.ageDays > metrics.sleDays * 0.75);
  });
});
