import { useMemo, useState } from 'react';
import { addWeeks, formatDateOnly } from '../lib/dates';
import type { MessageKey } from '../lib/i18n';
import { defaultForecastStart, forecastHowMany } from '../lib/montecarlo';
import type { FlowMetrics } from '../lib/types';
import { TabIntro } from './TabIntro';

interface Props {
  metrics: FlowMetrics;
  t: (key: MessageKey) => string;
}

function defaultTarget(): string {
  return addWeeks(formatDateOnly(new Date()), 8);
}

export function MonteCarloHowMany({ metrics, t }: Props) {
  const [targetDate, setTargetDate] = useState(defaultTarget);
  const [startDate, setStartDate] = useState(defaultForecastStart);
  const [runKey, setRunKey] = useState(0);

  const result = useMemo(() => {
    if (runKey === 0) return null;
    return forecastHowMany(targetDate, startDate, metrics.last8WeeksThroughput);
  }, [runKey, targetDate, startDate, metrics.last8WeeksThroughput]);

  const series = metrics.last8WeeksThroughput;

  return (
    <section className="panel">
      <h2>{t('howTitle')}</h2>
      <TabIntro purpose={t('howPurpose')} how={t('howHow')} />

      <div className="form-grid">
        <div className="field">
          <label htmlFor="startHow">{t('howStart')}</label>
          <input
            id="startHow"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="target">{t('howTarget')}</label>
          <input
            id="target"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
          />
        </div>
      </div>

      <p className="meta" style={{ marginTop: '0.75rem' }}>
        {t('whenThroughput')}: [{series.join(', ')}]
      </p>

      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setRunKey((k) => k + 1)}
          disabled={series.length === 0}
        >
          {t('whenRun')}
        </button>
      </div>

      {result ? (
        <div className="results">
          {([50, 70, 85, 95] as const).map((p) => (
            <div className="result-card" key={p}>
              <div className="pct">
                {p} % {t('confidence')}
              </div>
              <div className="val">
                {result[`p${p}`]} {t('pbis')}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty">{t('howEmpty')}</p>
      )}
    </section>
  );
}
