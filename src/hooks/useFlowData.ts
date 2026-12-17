import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fetchIssues, fetchTeams, testJiraConnection } from '../lib/api';
import { buildDemoIssues, DEMO_TEAM_LABEL } from '../lib/demoData';
import { t, type Locale } from '../lib/i18n';
import { computeFlowMetrics } from '../lib/metrics';
import { loadSettings, saveSettings, emptySettings } from '../lib/settings';
import type { FlowIssue, FlowMetrics, JiraSettings } from '../lib/types';

export function useFlowData(locale: Locale) {
  const [settings, setSettings] = useState<JiraSettings>(() => loadSettings());
  const [teams, setTeams] = useState<string[]>([]);
  const [issues, setIssues] = useState<FlowIssue[]>([]);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const metrics: FlowMetrics | null = useMemo(
    () => (issues.length ? computeFlowMetrics(issues) : null),
    [issues],
  );

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const beginRequest = useCallback(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    return controller;
  }, []);

  const updateSettings = useCallback((next: JiraSettings) => {
    setSettings(next);
    saveSettings(next);
  }, []);

  const testConnection = useCallback(async () => {
    const controller = beginRequest();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const result = await testJiraConnection(settings, controller.signal);
      setMessage(`${t('connectedAs', locale)} ${result.displayName}`);
      const teamList = await fetchTeams(settings, controller.signal);
      setTeams(teamList);
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setError(
        err instanceof Error ? err.message : t('connectionError', locale),
      );
    } finally {
      setLoading(false);
    }
  }, [settings, locale, beginRequest]);

  const loadTeams = useCallback(async () => {
    const controller = beginRequest();
    setLoading(true);
    setError(null);
    try {
      const teamList = await fetchTeams(settings, controller.signal);
      setTeams(teamList);
      setMessage(`${teamList.length} ${t('teamsFound', locale)}`);
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setError(err instanceof Error ? err.message : t('teamsError', locale));
    } finally {
      setLoading(false);
    }
  }, [settings, locale, beginRequest]);

  const syncIssues = useCallback(async () => {
    if (!settings.team) {
      setError(t('needTeam', locale));
      return;
    }
    const controller = beginRequest();
    setLoading(true);
    setSyncing(true);
    setError(null);
    setMessage(null);
    try {
      saveSettings(settings);
      const data = await fetchIssues(settings, controller.signal);
      setIssues(data);
      setLastSyncedAt(
        new Date().toLocaleString(locale === 'es' ? 'es-ES' : 'en-GB'),
      );
      setMessage(
        `${data.length} ${t('itemsSynced', locale)} ${settings.team}`,
      );
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setError(err instanceof Error ? err.message : t('syncError', locale));
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  }, [settings, locale, beginRequest]);

  const resetSettings = useCallback(() => {
    abortRef.current?.abort();
    const empty = emptySettings();
    updateSettings(empty);
    setTeams([]);
    setIssues([]);
    setMessage(null);
    setError(null);
    setLastSyncedAt(null);
  }, [updateSettings]);

  const loadDemoData = useCallback(() => {
    const demoIssues = buildDemoIssues();
    const next = { ...settings, team: settings.team || DEMO_TEAM_LABEL };
    updateSettings(next);
    setIssues(demoIssues);
    setLastSyncedAt(
      new Date().toLocaleString(locale === 'es' ? 'es-ES' : 'en-GB'),
    );
    setError(null);
    setMessage(`${demoIssues.length} ${t('itemsSynced', locale)} ${next.team} (demo)`);
  }, [settings, locale, updateSettings]);

  return {
    settings,
    updateSettings,
    teams,
    issues,
    metrics,
    loading,
    syncing,
    message,
    error,
    lastSyncedAt,
    testConnection,
    loadTeams,
    syncIssues,
    resetSettings,
    loadDemoData,
  };
}
