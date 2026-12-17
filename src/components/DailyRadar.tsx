import { memo, useMemo } from 'react';
import {
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { MessageKey } from '../lib/i18n';
import type { FlowMetrics } from '../lib/types';
import { IssueKeyLink } from './IssueKeyLink';
import { TabIntro } from './TabIntro';

interface Props {
  metrics: FlowMetrics;
  t: (key: MessageKey) => string;
  jiraBaseUrl: string;
}

type AgeRow = FlowMetrics['agePoints'][number] & { index: number };

function AgeTooltip({
  active,
  payload,
  t,
  jiraBaseUrl,
}: {
  active?: boolean;
  payload?: Array<{ payload: AgeRow }>;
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
          <dt>{t('tooltipStatus')}</dt>
          <dd>{row.status}</dd>
        </div>
        <div>
          <dt>{t('tooltipAge')}</dt>
          <dd className="mono">
            {row.ageDays} {t('days')}
          </dd>
        </div>
        <div>
          <dt>{t('colStart')}</dt>
          <dd className="mono">{row.startDate}</dd>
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

function DailyRadarComponent({ metrics, t, jiraBaseUrl }: Props) {
  const data = useMemo(
    () =>
      metrics.agePoints.map((p, i) => ({
        ...p,
        index: i + 1,
      })),
    [metrics.agePoints],
  );
  const threshold = metrics.sleDays * 0.75;

  if (data.length === 0) {
    return (
      <section className="panel">
        <h2>{t('radarTitle')}</h2>
        <TabIntro purpose={t('radarPurpose')} how={t('radarHow')} />
        <p className="empty">{t('radarEmpty')}</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <h2>{t('radarTitle')}</h2>
      <TabIntro purpose={t('radarPurpose')} how={t('radarHow')} />
      <p className="sle-explain">
        {t('radarSleExplain')}{' '}
        <span className="mono">
          SLE={metrics.sleDays}
          {t('dayUnit')} · 75%=
          {(metrics.sleDays * 0.75).toFixed(1)}
          {t('dayUnit')}
        </span>
      </p>

      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 12, right: 20, bottom: 12, left: 8 }}>
            <CartesianGrid stroke="#2a3544" strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="ageDays"
              name="Age"
              unit={` ${t('dayUnit')}`}
              stroke="#8b9bb0"
              tick={{ fill: '#8b9bb0', fontSize: 12 }}
              label={{
                value: t('radarX'),
                position: 'insideBottom',
                offset: -4,
                fill: '#8b9bb0',
              }}
            />
            <YAxis
              type="number"
              dataKey="index"
              name="#"
              stroke="#8b9bb0"
              tick={{ fill: '#8b9bb0', fontSize: 12 }}
              allowDecimals={false}
              label={{
                value: t('radarY'),
                angle: -90,
                position: 'insideLeft',
                fill: '#8b9bb0',
              }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              content={<AgeTooltip t={t} jiraBaseUrl={jiraBaseUrl} />}
              wrapperStyle={{ outline: 'none', zIndex: 20 }}
            />
            <ReferenceLine
              x={metrics.sleDays}
              stroke="#3d9cfd"
              strokeDasharray="4 4"
              label={{ value: 'SLE p85', fill: '#3d9cfd', fontSize: 12 }}
            />
            <ReferenceLine
              x={threshold}
              stroke="#e6c07b"
              strokeDasharray="2 4"
              label={{ value: '75% SLE', fill: '#e6c07b', fontSize: 11 }}
            />
            <Scatter data={data} name="WIA">
              {data.map((entry) => (
                <Cell
                  key={entry.key}
                  fill={entry.overThreshold ? '#f07178' : '#3d9cfd'}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="legend-row">
        <span className="dot-ok">{t('radarLegendOk')}</span>
        <span className="dot-danger">{t('radarLegendAlert')}</span>
        <span className="dot-p85">{t('radarLegendSle')}</span>
      </div>

      <div className="status-breakdown">
        <p className="status-breakdown-title">{t('radarStatusBreakdown')}</p>
        <div className="status-chips">
          {metrics.wipByStatus.map((row) => (
            <span key={row.status} className="status-chip">
              <strong>{row.count}</strong> {row.status}
            </span>
          ))}
        </div>
        <p className="meta">{t('radarNotOnBoard')}</p>
      </div>

      <div className="status-breakdown">
        <p className="status-breakdown-title">{t('radarSkippedTitle')}</p>
        {metrics.skippedAge.length === 0 ? (
          <p className="meta">{t('radarSkippedNone')}</p>
        ) : (
          <ul className="skipped-list">
            {metrics.skippedAge.map((row) => (
              <li key={row.key}>
                <IssueKeyLink
                  issueKey={row.key}
                  baseUrl={jiraBaseUrl}
                  className="mono"
                  title={t('openInJira')}
                />{' '}
                · {row.issueType} · {row.status} —{' '}
                {row.reason === 'no-start'
                  ? t('radarSkippedNoStart')
                  : row.reason === 'not-active'
                    ? t('radarSkippedNotActive')
                    : t('radarSkippedType')}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{t('colKey')}</th>
              <th>{t('colType')}</th>
              <th>{t('colStatus')}</th>
              <th>{t('colStart')}</th>
              <th>{t('colAge')}</th>
            </tr>
          </thead>
          <tbody>
            {metrics.agePoints.map((p) => (
              <tr key={p.key} className={p.overThreshold ? 'alert' : undefined}>
                <td className="mono">
                  <IssueKeyLink
                    issueKey={p.key}
                    baseUrl={jiraBaseUrl}
                    title={t('openInJira')}
                  />
                </td>
                <td>{p.issueType}</td>
                <td>{p.status}</td>
                <td className="mono">{p.startDate}</td>
                <td className="mono">
                  {p.ageDays} {t('dayUnit')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export const DailyRadar = memo(DailyRadarComponent);
