import { useMemo } from 'react';
import type { MessageKey } from '../lib/i18n';
import {
  detectFlowSignals,
  fillTemplate,
  type SignalLevel,
} from '../lib/signals';
import type { FlowMetrics } from '../lib/types';
import { TabIntro } from './TabIntro';

interface Props {
  t: (key: MessageKey) => string;
  metrics: FlowMetrics | null;
}

function levelClass(level: SignalLevel): string {
  if (level === 'alert') return 'signal alert';
  if (level === 'watch') return 'signal watch';
  return 'signal ok';
}

function levelLabel(level: SignalLevel, t: Props['t']): string {
  if (level === 'alert') return t('playbookLevelAlert');
  if (level === 'watch') return t('playbookLevelWatch');
  return t('playbookLevelOk');
}

export function PlaybookPanel({ t, metrics }: Props) {
  const signals = useMemo(
    () => (metrics ? detectFlowSignals(metrics) : []),
    [metrics],
  );

  return (
    <section className="panel playbook">
      <h2>{t('playbookTitle')}</h2>
      <TabIntro purpose={t('playbookIntro')} how={t('playbookHow')} />

      <div className="playbook-block">
        <h3>{t('playbookLiveTitle')}</h3>
        {!metrics ? (
          <p className="meta">{t('playbookLiveEmpty')}</p>
        ) : (
          <ul className="signal-list">
            {signals.map((s) => (
              <li key={s.id} className={levelClass(s.level)}>
                <div className="signal-head">
                  <span className="signal-level">{levelLabel(s.level, t)}</span>
                  <strong>
                    {fillTemplate(
                      t(s.titleKey as MessageKey),
                      s.values,
                    )}
                  </strong>
                </div>
                <p>
                  {fillTemplate(t(s.detailKey as MessageKey), s.values)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="playbook-block">
        <h3>{t('playbookCadenceTitle')}</h3>
        <div className="playbook-grid">
          <article>
            <h4>{t('playbookCadenceDailyTitle')}</h4>
            <p>{t('playbookCadenceDailyBody')}</p>
          </article>
          <article>
            <h4>{t('playbookCadenceWeekTitle')}</h4>
            <p>{t('playbookCadenceWeekBody')}</p>
          </article>
          <article>
            <h4>{t('playbookCadencePlanTitle')}</h4>
            <p>{t('playbookCadencePlanBody')}</p>
          </article>
        </div>
      </div>

      <div className="playbook-block">
        <h3>{t('playbookProblemsTitle')}</h3>
        <div className="playbook-grid">
          <article>
            <h4>{t('playbookProblem1Title')}</h4>
            <p>{t('playbookProblem1Body')}</p>
          </article>
          <article>
            <h4>{t('playbookProblem2Title')}</h4>
            <p>{t('playbookProblem2Body')}</p>
          </article>
          <article>
            <h4>{t('playbookProblem3Title')}</h4>
            <p>{t('playbookProblem3Body')}</p>
          </article>
          <article>
            <h4>{t('playbookProblem4Title')}</h4>
            <p>{t('playbookProblem4Body')}</p>
          </article>
        </div>
      </div>

      <div className="playbook-block">
        <h3>{t('playbookImproveTitle')}</h3>
        <ol className="playbook-list">
          <li>{t('playbookImprove1')}</li>
          <li>{t('playbookImprove2')}</li>
          <li>{t('playbookImprove3')}</li>
          <li>{t('playbookImprove4')}</li>
          <li>{t('playbookImprove5')}</li>
        </ol>
      </div>

      <div className="playbook-block">
        <h3>{t('playbookAntiTitle')}</h3>
        <ul className="playbook-list anti">
          <li>{t('playbookAnti1')}</li>
          <li>{t('playbookAnti2')}</li>
          <li>{t('playbookAnti3')}</li>
          <li>{t('playbookAnti4')}</li>
        </ul>
      </div>
    </section>
  );
}
