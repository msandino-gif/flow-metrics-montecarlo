import { addWeeks, formatDateOnly, weeksBetween } from './dates.js';
import { percentile } from './percentiles.js';
import type { HowManyForecast, WhenForecast } from './types.js';

export const MONTE_CARLO_ITERATIONS = 10_000;

export type Rng = () => number;

export interface MonteCarloOptions {
  iterations?: number;
  /** Injectable RNG in [0, 1) for deterministic tests. */
  random?: Rng;
}

function sampleWithReplacement(
  series: number[],
  random: Rng,
): number {
  const idx = Math.floor(random() * series.length);
  return series[idx] ?? 0;
}

function sortInPlace(values: Float64Array): Float64Array {
  values.sort((a, b) => a - b);
  return values;
}

/**
 * Bootstrap Monte Carlo: sample weekly throughput with replacement.
 * "When?" — weeks until remaining scope is completed.
 */
export function forecastWhen(
  remainingItems: number,
  startDate: string,
  weeklyThroughput: number[],
  options: MonteCarloOptions = {},
): WhenForecast | null {
  if (remainingItems <= 0 || weeklyThroughput.length === 0) return null;
  if (weeklyThroughput.every((v) => v <= 0)) return null;

  const iterations = options.iterations ?? MONTE_CARLO_ITERATIONS;
  const random = options.random ?? Math.random;
  const weeksNeeded = new Float64Array(iterations);

  for (let i = 0; i < iterations; i++) {
    let done = 0;
    let weeks = 0;
    while (done < remainingItems) {
      done += sampleWithReplacement(weeklyThroughput, random);
      weeks += 1;
      if (weeks > 10_000) break;
    }
    weeksNeeded[i] = weeks;
  }

  sortInPlace(weeksNeeded);

  const toDate = (p: number) => addWeeks(startDate, percentile(weeksNeeded, p));

  return {
    p50: toDate(50),
    p70: toDate(70),
    p85: toDate(85),
    p95: toDate(95),
  };
}

/**
 * Bootstrap Monte Carlo: "How many?" by target date.
 * Confidence levels = at-least counts (conservative lower percentiles).
 */
export function forecastHowMany(
  targetDate: string,
  startDate: string,
  weeklyThroughput: number[],
  options: MonteCarloOptions = {},
): HowManyForecast | null {
  if (weeklyThroughput.length === 0) return null;

  const weeks = Math.max(1, weeksBetween(startDate, targetDate));
  const iterations = options.iterations ?? MONTE_CARLO_ITERATIONS;
  const random = options.random ?? Math.random;
  const completed = new Float64Array(iterations);

  for (let i = 0; i < iterations; i++) {
    let total = 0;
    for (let w = 0; w < weeks; w++) {
      total += sampleWithReplacement(weeklyThroughput, random);
    }
    completed[i] = total;
  }

  sortInPlace(completed);

  return {
    p50: Math.round(percentile(completed, 50)),
    p70: Math.round(percentile(completed, 30)),
    p85: Math.round(percentile(completed, 15)),
    p95: Math.round(percentile(completed, 5)),
  };
}

export function defaultForecastStart(now: Date = new Date()): string {
  return formatDateOnly(now);
}
