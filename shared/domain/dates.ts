/** Parse YYYY-MM-DD as local calendar date (no UTC shift). */
export function parseDateOnly(value: string): Date {
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatDateOnly(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayDateOnly(now: Date = new Date()): string {
  return formatDateOnly(now);
}

/** Inclusive natural-day span: (end - start + 1). */
export function inclusiveDayDiff(start: string, end: string): number {
  const a = parseDateOnly(start);
  const b = parseDateOnly(end);
  const ms = b.getTime() - a.getTime();
  return Math.floor(ms / 86_400_000) + 1;
}

/** Monday of the ISO week containing the date. */
export function isoWeekStart(dateStr: string): string {
  const d = parseDateOnly(dateStr);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return formatDateOnly(d);
}

export function addDays(dateStr: string, days: number): string {
  const d = parseDateOnly(dateStr);
  d.setDate(d.getDate() + days);
  return formatDateOnly(d);
}

export function addWeeks(dateStr: string, weeks: number): string {
  return addDays(dateStr, weeks * 7);
}

export function weeksBetween(start: string, end: string): number {
  const a = parseDateOnly(start);
  const b = parseDateOnly(end);
  const ms = b.getTime() - a.getTime();
  return Math.max(0, Math.ceil(ms / (7 * 86_400_000)));
}

export function toDateOnly(iso: string): string {
  return iso.slice(0, 10);
}
