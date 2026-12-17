import type { JiraSettings } from './types';

const KEY = 'flow-metrics-jira-settings';

export const emptySettings = (): JiraSettings => ({
  baseUrl: '',
  email: '',
  apiToken: '',
  team: '',
});

export function loadSettings(): JiraSettings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptySettings();
    const parsed = JSON.parse(raw) as Partial<JiraSettings>;
    return {
      baseUrl: parsed.baseUrl ?? '',
      email: parsed.email ?? '',
      apiToken: parsed.apiToken ?? '',
      team: parsed.team ?? '',
    };
  } catch {
    return emptySettings();
  }
}

export function saveSettings(settings: JiraSettings): void {
  localStorage.setItem(KEY, JSON.stringify(settings));
}
