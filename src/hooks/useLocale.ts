import { useCallback, useState } from 'react';
import {
  loadLocale,
  saveLocale,
  t,
  type Locale,
  type MessageKey,
} from '../lib/i18n';

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(() => loadLocale());

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    saveLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'es' ? 'en' : 'es');
  }, [locale, setLocale]);

  const translate = useCallback(
    (key: MessageKey) => t(key, locale),
    [locale],
  );

  return { locale, setLocale, toggleLocale, t: translate };
}
