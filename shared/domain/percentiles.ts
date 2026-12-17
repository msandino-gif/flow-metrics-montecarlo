/** Nearest-rank percentile. `values` must already be sorted ascending. */
export function percentile(sortedAsc: number[] | Float64Array, p: number): number {
  const n = sortedAsc.length;
  if (n === 0) return 0;
  if (n === 1) return sortedAsc[0]!;
  const rank = Math.ceil((p / 100) * n) - 1;
  const idx = Math.min(n - 1, Math.max(0, rank));
  return sortedAsc[idx]!;
}

export function percentiles(
  values: number[],
  ps: number[],
): Record<string, number> {
  const sorted = Float64Array.from(values);
  sorted.sort((a, b) => a - b);
  const out: Record<string, number> = {};
  for (const p of ps) {
    out[`p${p}`] = percentile(sorted, p);
  }
  return out;
}
