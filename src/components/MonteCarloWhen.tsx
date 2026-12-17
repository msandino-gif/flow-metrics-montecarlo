import { useMemo, useState } from 'react';
import type { MessageKey } from '../lib/i18n';
import { defaultForecastStart, forecastWhen } from '../lib/montecarlo';
import type { FlowMetrics } from '../lib/types';
import { TabIntro } from './TabIntro';

interface Props {
  metrics: FlowMetrics;
  t: (key: MessageKey) => string;
}

export function MonteCarloWhen({ metrics, t }: Props) {
  const [remaining, setRemaining] = useState(10);
  const [startDate, setStartDate] = useState(defaultForecastStart);
  const [runKey, setRunKey] = useState(0);

  const result = useMemo(() => {
    if (runKey === 0) return null;
    return forecastWhen(remaining, startDate, metrics.last8WeeksThroughput);
  }, [runKey, remaining, startDate, metrics.last8WeeksThroughput]);

  const series = metrics.last8WeeksThroughput;

  return (
    <section className="panel">
      <h2>{t('whenTitle')}</h2>
      <TabIntro purpose={t('whenPurpose')} how={t('whenHow')} />

      <div className="form-grid">
        <div className="field">
          <label htmlFor="remaining">{t('whenRemaining')}</label>
          <input
            id="remaining"
            type="number"
            min={1}
            step={1}
            value={remaining}
            onChange={(e) => setRemaining(Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="startWhen">{t('whenStart')}</label>
          <input
            id="startWhen"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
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
          disabled={series.every((v) => v <= 0)}
        >
          {t('whenRun')}
        </button>
      </div>

      {series.every((v) => v <= 0) ? (
        <div className="banner err">{t('whenNoThroughput')}</div>
      ) : null}

      {result ? (
        <div className="results">
          {([50, 70, 85, 95] as const).map((p) => (
            <div className="result-card" key={p}>
              <div className="pct">
                {p} % {t('confidence')}
              </div>
              <div className="val">{result[`p${p}`]}</div>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty">{t('whenEmpty')}</p>
      )}
    </section>
  );
}
