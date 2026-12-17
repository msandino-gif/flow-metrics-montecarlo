import { memo, useMemo } from 'react';
import {
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { parseDateOnly } from '../lib/dates';
import type { Locale, MessageKey } from '../lib/i18n';
import type { FlowMetrics } from '../lib/types';
import { IssueKeyLink } from './IssueKeyLink';
import { TabIntro } from './TabIntro';

interface Props {
  metrics: FlowMetrics;
  t: (key: MessageKey) => string;
  locale: Locale;
  jiraBaseUrl: string;
}

type CycleRow = FlowMetrics['cycleTimePoints'][number] & { x: number };

function CycleTooltip({
  active,
  payload,
  t,
  jiraBaseUrl,
}: {
  active?: boolean;
  payload?: Array<{ payload: CycleRow }>;
  t: (key: MessageKey) => string;
  jiraBaseUrl: string;
}) {
  if (!active || !payload?.[0]) return null;
  const row = payload[0].payload;

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-header">
        <IssueKeyLink
          issueKey={row.key}
          baseUrl={jiraBaseUrl}
          className="mono tooltip-key"
          title={t('openInJira')}
        />
        <span className="tooltip-badge">{row.issueType}</span>
      </div>
      <p className="tooltip-summary">{row.summary}</p>
      <dl className="tooltip-meta">
        <div>
          <dt>Cycle Time</dt>
          <dd className="mono">
            {row.cycleTimeDays} {t('days')}
          </dd>
        </div>
        <div>
          <dt>{t('colEnd')}</dt>
          <dd className="mono">{row.endDate}</dd>
        </div>
      </dl>
      {jiraBaseUrl.trim() ? (
        <a
          className="tooltip-open"
          href={`${jiraBaseUrl.replace(/\/+$/, '')}/browse/${row.key}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          {t('openInJira')} →
        </a>
      ) : null}
    </div>
  );
}

function CycleTimeScatterComponent({
  metrics,
  t,
  locale,
  jiraBaseUrl,
}: Props) {
  const data = useMemo(
    () =>
      metrics.cycleTimePoints.map((p) => ({
        ...p,
        x: parseDateOnly(p.endDate).getTime(),
      })),
    [metrics.cycleTimePoints],
  );

  if (data.length === 0) {
    return (
      <section className="panel">
        <h2>{t('cycleTitle')}</h2>
        <TabIntro purpose={t('cyclePurpose')} how={t('cycleHow')} />
        <p className="empty">{t('cycleEmpty')}</p>
      </section>
    );
  }

  const { p50, p85, p95 } = metrics.percentiles;
  const dateLocale = locale === 'es' ? 'es-ES' : 'en-GB';

  return (
    <section className="panel">
      <h2>{t('cycleTitle')}</h2>
      <TabIntro purpose={t('cyclePurpose')} how={t('cycleHow')} />

      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 12, right: 24, bottom: 12, left: 8 }}>
            <CartesianGrid stroke="#2a3544" strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="x"
              domain={['dataMin', 'dataMax']}
              stroke="#8b9bb0"
              tick={{ fill: '#8b9bb0', fontSize: 11 }}
              tickFormatter={(v: number) =>
                new Date(v).toLocaleDateString(dateLocale, {
                  month: 'short',
                  day: 'numeric',
                })
              }
              name="Fin"
            />
            <YAxis
              type="number"
              dataKey="cycleTimeDays"
              stroke="#8b9bb0"
              tick={{ fill: '#8b9bb0', fontSize: 12 }}
              unit={` ${t('dayUnit')}`}
              name="CT"
              label={{
                value: t('cycleY'),
                angle: -90,
                position: 'insideLeft',
                fill: '#8b9bb0',
              }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              content={<CycleTooltip t={t} jiraBaseUrl={jiraBaseUrl} />}
              wrapperStyle={{ outline: 'none', zIndex: 20 }}
            />
            <ReferenceLine
              y={p50}
              stroke="#7fd992"
              strokeDasharray="4 4"
              label={{ value: `p50 ${p50}d`, fill: '#7fd992', fontSize: 11 }}
            />
            <ReferenceLine
              y={p85}
              stroke="#3d9cfd"
              strokeDasharray="4 4"
              label={{ value: `p85 ${p85}d`, fill: '#3d9cfd', fontSize: 11 }}
            />
            <ReferenceLine
              y={p95}
              stroke="#c792ea"
              strokeDasharray="4 4"
              label={{ value: `p95 ${p95}d`, fill: '#c792ea', fontSize: 11 }}
            />
            <Scatter data={data} fill="#3d9cfd" name="Cycle Time" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="legend-row">
        <span className="dot-p50">
          p50 = {p50} {t('dayUnit')}
        </span>
        <span className="dot-p85">
          p85 / SLE = {p85} {t('dayUnit')}
        </span>
        <span className="dot-p95">
          p95 = {p95} {t('dayUnit')}
        </span>
      </div>
    </section>
  );
}

export const CycleTimeScatter = memo(CycleTimeScatterComponent);
