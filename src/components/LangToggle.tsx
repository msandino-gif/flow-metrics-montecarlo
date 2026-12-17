import type { Locale } from '../lib/i18n';

interface Props {
  locale: Locale;
  onToggle: () => void;
  ariaLabel: string;
}

export function LangToggle({ locale, onToggle, ariaLabel }: Props) {
  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={onToggle}
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      <span className={locale === 'es' ? 'active' : undefined}>ES</span>
      <span className="sep">/</span>
      <span className={locale === 'en' ? 'active' : undefined}>EN</span>
    </button>
  );
}
