import { describe, expect, it } from 'vitest';
import { computeFlowMetrics } from '../shared/domain/metrics';
import type { FlowIssue } from '../shared/domain/types';
import { detectFlowSignals, fillTemplate } from '../src/lib/signals';

function issue(partial: Partial<FlowIssue> & Pick<FlowIssue, 'key'>): FlowIssue {
  return {
    summary: partial.key,
    issueType: 'Story',
    status: 'In Progress',
    startDate: null,
    endDate: null,
    ...partial,
  };
}

describe('detectFlowSignals', () => {
  it('alerts when aging items exceed 75% SLE', () => {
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
          endDate: '2025-01-12',
          status: 'Done',
        }),
        issue({
          key: 'W-1',
          status: 'In Progress',
          startDate: '2025-11-01',
        }),
      ],
      { today: '2025-12-17' },
    );

    const signals = detectFlowSignals(metrics);
    expect(signals.some((s) => s.id === 'aging')).toBe(true);
  });

  it('fills templates', () => {
    expect(fillTemplate('{red} of {wip}', { red: 2, wip: 5 })).toBe('2 of 5');
  });
});
