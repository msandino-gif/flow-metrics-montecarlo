import type { FlowMetrics } from './types';

export type SignalLevel = 'ok' | 'watch' | 'alert';

export interface FlowSignal {
  id: string;
  level: SignalLevel;
  /** i18n key suffix under playbookSignal* */
  titleKey: string;
  detailKey: string;
  /** Optional dynamic values for interpolation */
  values?: Record<string, string | number>;
}

/**
 * Turn current metrics into actionable team signals (PSK coaching lens).
 * Pure + testable — no UI dependencies.
 */
export function detectFlowSignals(metrics: FlowMetrics): FlowSignal[] {
  const signals: FlowSignal[] = [];
  const red = metrics.agePoints.filter((p) => p.overThreshold).length;
  const wip = metrics.wip;
  const thr = metrics.lastWeekThroughput;
  const series = metrics.last8WeeksThroughput;
  const { p50, p85, p95 } = metrics.percentiles;

  if (wip === 0) {
    signals.push({
      id: 'no-wip',
      level: 'watch',
      titleKey: 'playbookSignalNoWipTitle',
      detailKey: 'playbookSignalNoWipDetail',
    });
  }

  if (red > 0) {
    signals.push({
      id: 'aging',
      level: red >= Math.max(2, Math.ceil(wip * 0.4)) ? 'alert' : 'watch',
      titleKey: 'playbookSignalAgingTitle',
      detailKey: 'playbookSignalAgingDetail',
      values: { red, wip, threshold: Number((metrics.sleDays * 0.75).toFixed(1)) },
    });
  } else if (wip > 0) {
    signals.push({
      id: 'aging-ok',
      level: 'ok',
      titleKey: 'playbookSignalAgingOkTitle',
      detailKey: 'playbookSignalAgingOkDetail',
    });
  }

  if (wip > 0 && thr === 0) {
    signals.push({
      id: 'stall',
      level: 'alert',
      titleKey: 'playbookSignalStallTitle',
      detailKey: 'playbookSignalStallDetail',
      values: { wip },
    });
  } else if (wip >= 8 && thr > 0 && wip / thr >= 4) {
    signals.push({
      id: 'wip-high',
      level: 'watch',
      titleKey: 'playbookSignalWipHighTitle',
      detailKey: 'playbookSignalWipHighDetail',
      values: { wip, thr, weeks: Number((wip / thr).toFixed(1)) },
    });
  }

  const zeroWeeks = series.filter((v) => v === 0).length;
  if (series.length === 8 && zeroWeeks >= 3) {
    signals.push({
      id: 'sparse-throughput',
      level: 'watch',
      titleKey: 'playbookSignalSparseTitle',
      detailKey: 'playbookSignalSparseDetail',
      values: { zeroWeeks },
    });
  }

  if (p50 > 0 && p95 >= p50 * 3) {
    signals.push({
      id: 'fat-tail',
      level: 'watch',
      titleKey: 'playbookSignalFatTailTitle',
      detailKey: 'playbookSignalFatTailDetail',
      values: { p50, p85, p95 },
    });
  }

  if (signals.every((s) => s.level === 'ok') && signals.length === 0 && wip > 0) {
    signals.push({
      id: 'healthy',
      level: 'ok',
      titleKey: 'playbookSignalHealthyTitle',
      detailKey: 'playbookSignalHealthyDetail',
    });
  }

  return signals;
}

export function fillTemplate(
  template: string,
  values?: Record<string, string | number>,
): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(values[key] ?? `{${key}}`),
  );
}
