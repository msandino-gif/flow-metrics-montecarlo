import { useState } from 'react';
import { CycleTimeScatter } from './components/CycleTimeScatter';
import { DailyRadar } from './components/DailyRadar';
import { LangToggle } from './components/LangToggle';
import { MonteCarloHowMany } from './components/MonteCarloHowMany';
import { MonteCarloWhen } from './components/MonteCarloWhen';
import { PlaybookPanel } from './components/PlaybookPanel';
import { SettingsPanel } from './components/SettingsPanel';
import { SyncOverlay } from './components/SyncOverlay';
import { useFlowData } from './hooks/useFlowData';
import { useLocale } from './hooks/useLocale';
import type { MessageKey } from './lib/i18n';

type TabId =
  | 'settings'
  | 'radar'
  | 'cycle'
  | 'when'
  | 'howmany'
  | 'playbook';

const TAB_KEYS: { id: TabId; labelKey: MessageKey }[] = [
  { id: 'playbook', labelKey: 'tabPlaybook' },
  { id: 'radar', labelKey: 'tabRadar' },
  { id: 'cycle', labelKey: 'tabCycle' },
  { id: 'when', labelKey: 'tabWhen' },
  { id: 'howmany', labelKey: 'tabHowMany' },
  { id: 'settings', labelKey: 'tabSettings' },
];

export default function App() {
  const [tab, setTab] = useState<TabId>('settings');
  const { locale, toggleLocale, t } = useLocale();
  const flow = useFlowData(locale);
  const { metrics } = flow;

  return (
    <div className="app">
      <SyncOverlay active={flow.syncing} t={t} />
      <header className="header">
        <div className="brand">
          <div className="brand-row">
            <h1>{t('appTitle')}</h1>
            <LangToggle
              locale={locale}
              onToggle={toggleLocale}
              ariaLabel={t('langToggleAria')}
            />
          </div>
          <p>
            {t('appSubtitle')}
            {flow.settings.team ? ` · ${flow.settings.team}` : ''}
          </p>
        </div>
        <div className="kpis">
          <div className="kpi">
            <span className="label">{t('kpiWip')}</span>
            <span className="value">{metrics?.wip ?? '—'}</span>
          </div>
          <div className="kpi">
            <span className="label">{t('kpiThroughput')}</span>
            <span className="value">
              {metrics ? metrics.lastWeekThroughput : '—'}
            </span>
          </div>
          <div className="kpi">
            <span className="label">{t('kpiSle')}</span>
            <span className="value">
              {metrics ? `${metrics.sleDays}${t('dayUnit')}` : '—'}
            </span>
          </div>
        </div>
      </header>

      <nav className="nav" aria-label={t('navAria')}>
        {TAB_KEYS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={tab === item.id ? 'active' : undefined}
            onClick={() => setTab(item.id)}
          >
            {t(item.labelKey)}
          </button>
        ))}
      </nav>

      {tab === 'settings' ? (
        <SettingsPanel
          t={t}
          settings={flow.settings}
          teams={flow.teams}
          loading={flow.loading}
          message={flow.message}
          error={flow.error}
          lastSyncedAt={flow.lastSyncedAt}
          onChange={flow.updateSettings}
          onTest={flow.testConnection}
          onLoadTeams={flow.loadTeams}
          onSync={flow.syncIssues}
          onReset={flow.resetSettings}
          onLoadDemo={flow.loadDemoData}
        />
      ) : null}

      {tab === 'playbook' ? (
        <PlaybookPanel t={t} metrics={metrics} />
      ) : null}

      {tab !== 'settings' && tab !== 'playbook' && !metrics ? (
        <section className="panel">
          <p className="empty">{t('needSync')}</p>
        </section>
      ) : null}

      {tab === 'radar' && metrics ? (
        <DailyRadar
          metrics={metrics}
          t={t}
          jiraBaseUrl={flow.settings.baseUrl}
        />
      ) : null}
      {tab === 'cycle' && metrics ? (
        <CycleTimeScatter
          metrics={metrics}
          t={t}
          locale={locale}
          jiraBaseUrl={flow.settings.baseUrl}
        />
      ) : null}
      {tab === 'when' && metrics ? (
        <MonteCarloWhen metrics={metrics} t={t} />
      ) : null}
      {tab === 'howmany' && metrics ? (
        <MonteCarloHowMany metrics={metrics} t={t} />
      ) : null}
    </div>
  );
}
