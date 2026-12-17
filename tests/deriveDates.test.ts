import { describe, expect, it } from 'vitest';
import { deriveDates } from '../shared/domain/deriveDates';
import type { IssueForDates } from '../shared/domain/types';

function issue(partial: IssueForDates): IssueForDates {
  return partial;
}

describe('deriveDates', () => {
  it('starts at first IN PROGRESS and ends at Release Pending before Done', () => {
    const result = deriveDates(
      issue({
        fields: { status: { name: 'Done' } },
        changelog: {
          histories: [
            {
              created: '2025-01-10T10:00:00.000Z',
              items: [
                {
                  field: 'status',
                  fromString: 'To Do',
                  toString: 'IN PROGRESS',
                },
              ],
            },
            {
              created: '2025-01-15T10:00:00.000Z',
              items: [
                {
                  field: 'status',
                  fromString: 'IN PROGRESS',
                  toString: 'Release Pending',
                },
              ],
            },
            {
              created: '2025-01-20T10:00:00.000Z',
              items: [
                {
                  field: 'status',
                  fromString: 'Release Pending',
                  toString: 'Done',
                },
              ],
            },
          ],
        },
      }),
    );
    expect(result).toEqual({
      startDate: '2025-01-10',
      endDate: '2025-01-15',
    });
  });

  it('falls back to Code Review as start when IN PROGRESS is missing', () => {
    const result = deriveDates(
      issue({
        fields: {
          status: { name: 'Code Review' },
          created: '2025-02-01T08:00:00.000Z',
        },
        changelog: {
          histories: [
            {
              created: '2025-02-03T09:00:00.000Z',
              items: [
                {
                  field: 'status',
                  fromString: 'To Do',
                  toString: 'Code Review',
                },
              ],
            },
          ],
        },
      }),
    );
    expect(result.startDate).toBe('2025-02-03');
    expect(result.endDate).toBeNull();
  });
});
