import type { MessageKey } from '../lib/i18n';
import type { JiraSettings } from '../lib/types';
import { TabIntro } from './TabIntro';

interface Props {
  t: (key: MessageKey) => string;
  settings: JiraSettings;
  teams: string[];
  loading: boolean;
  message: string | null;
  error: string | null;
  lastSyncedAt: string | null;
  onChange: (next: JiraSettings) => void;
  onTest: () => void;
  onLoadTeams: () => void;
  onSync: () => void;
  onReset: () => void;
  onLoadDemo: () => void;
}

export function SettingsPanel({
  t,
  settings,
  teams,
  loading,
  message,
  error,
  lastSyncedAt,
  onChange,
  onTest,
  onLoadTeams,
  onSync,
  onReset,
  onLoadDemo,
}: Props) {
  const set = (patch: Partial<JiraSettings>) =>
    onChange({ ...settings, ...patch });

  return (
    <section className="panel">
      <h2>{t('settingsTitle')}</h2>
      <TabIntro purpose={t('settingsPurpose')} how={t('settingsHint')} />

      <div className="form-grid">
        <div className="field">
          <label htmlFor="baseUrl">{t('labelUrl')}</label>
          <input
            id="baseUrl"
            type="url"
            placeholder="https://tu-org.atlassian.net"
            value={settings.baseUrl}
            onChange={(e) => set({ baseUrl: e.target.value })}
            autoComplete="off"
          />
        </div>
        <div className="field">
          <label htmlFor="email">{t('labelEmail')}</label>
          <input
            id="email"
            type="email"
            placeholder="tu@empresa.com"
            value={settings.email}
            onChange={(e) => set({ email: e.target.value })}
            autoComplete="username"
          />
        </div>
        <div className="field">
          <label htmlFor="apiToken">{t('labelToken')}</label>
          <input
            id="apiToken"
            type="password"
            placeholder="Atlassian API token"
            value={settings.apiToken}
            onChange={(e) => set({ apiToken: e.target.value })}
            autoComplete="current-password"
          />
        </div>
        <div className="field">
          <label htmlFor="team">{t('labelTeam')}</label>
          <input
            id="team"
            type="text"
            list="assigned-team-options"
            placeholder={t('placeholderTeam')}
            value={settings.team}
            onChange={(e) => set({ team: e.target.value })}
            autoComplete="off"
          />
          <datalist id="assigned-team-options">
            {teams.map((team) => (
              <option key={team} value={team} />
            ))}
          </datalist>
        </div>
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          disabled={loading}
          onClick={onTest}
        >
          {t('btnTest')}
        </button>
        <button
          type="button"
          className="btn"
          disabled={loading}
          onClick={onLoadTeams}
        >
          {t('btnLoadTeams')}
        </button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={loading || !settings.team}
          onClick={onSync}
        >
          {t('btnSync')}
        </button>
        <button
          type="button"
          className="btn"
          disabled={loading}
          onClick={onReset}
        >
          {t('btnClear')}
        </button>
        <button
          type="button"
          className="btn"
          disabled={loading}
          onClick={onLoadDemo}
        >
          {t('btnDemo')}
        </button>
      </div>
      <p className="meta" style={{ marginTop: '0.65rem' }}>
        {t('demoHint')}
      </p>

      {lastSyncedAt ? (
        <p className="meta" style={{ marginTop: '0.75rem' }}>
          {t('lastSync')}: {lastSyncedAt}
        </p>
      ) : null}
      {message ? <div className="banner ok">{message}</div> : null}
      {error ? <div className="banner err">{error}</div> : null}
    </section>
  );
}
