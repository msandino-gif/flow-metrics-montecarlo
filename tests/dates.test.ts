import { describe, expect, it } from 'vitest';
import {
  addWeeks,
  inclusiveDayDiff,
  isoWeekStart,
  weeksBetween,
} from '../shared/domain/dates';

describe('inclusiveDayDiff (PSK)', () => {
  it('counts natural days inclusive', () => {
    expect(inclusiveDayDiff('2025-01-01', '2025-01-01')).toBe(1);
    expect(inclusiveDayDiff('2025-01-01', '2025-01-05')).toBe(5);
  });
});

describe('isoWeekStart', () => {
  it('returns Monday of the week', () => {
    expect(isoWeekStart('2025-01-01')).toBe('2024-12-30'); // Wed
    expect(isoWeekStart('2025-01-06')).toBe('2025-01-06'); // Mon
  });
});

describe('weeks helpers', () => {
  it('adds weeks and measures span', () => {
    expect(addWeeks('2025-01-01', 2)).toBe('2025-01-15');
    expect(weeksBetween('2025-01-01', '2025-01-15')).toBe(2);
  });
});
