import { describe, expect, it } from 'vitest';
import {
  forecastHowMany,
  forecastWhen,
} from '../shared/domain/montecarlo';

/** Deterministic RNG cycling through fixed values in [0,1). */
function cycleRng(values: number[]) {
  let i = 0;
  return () => {
    const v = values[i % values.length]!;
    i += 1;
    return v;
  };
}

describe('montecarlo', () => {
  it('forecastWhen returns null without positive throughput', () => {
    expect(forecastWhen(5, '2025-01-01', [0, 0], { iterations: 100 })).toBeNull();
  });

  it('forecastWhen is deterministic with injected RNG', () => {
    const result = forecastWhen(4, '2025-01-01', [2, 2], {
      iterations: 200,
      random: cycleRng([0, 0.9]),
    });
    expect(result).not.toBeNull();
    expect(result!.p50).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(result!.p95 >= result!.p50).toBe(true);
  });

  it('forecastHowMany returns conservative lower counts at higher confidence', () => {
    const result = forecastHowMany('2025-03-01', '2025-01-01', [2, 4, 3], {
      iterations: 500,
      random: cycleRng([0.1, 0.5, 0.9]),
    });
    expect(result).not.toBeNull();
    expect(result!.p95).toBeLessThanOrEqual(result!.p85);
    expect(result!.p85).toBeLessThanOrEqual(result!.p70);
    expect(result!.p70).toBeLessThanOrEqual(result!.p50);
  });
});
