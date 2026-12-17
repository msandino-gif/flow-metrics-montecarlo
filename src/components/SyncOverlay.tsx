import { useEffect, useState } from 'react';
import type { MessageKey } from '../lib/i18n';

/** Typical sync with changelog pages — used for UX countdown only. */
export const SYNC_ESTIMATE_SECONDS = 90;

interface Props {
  active: boolean;
  t: (key: MessageKey) => string;
}

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function SyncOverlay({ active, t }: Props) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!active) {
      setElapsed(0);
      return;
    }
    setElapsed(0);
    const id = window.setInterval(() => {
      setElapsed((e) => e + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [active]);

  if (!active) return null;

  const remaining = Math.max(0, SYNC_ESTIMATE_SECONDS - elapsed);
  const pastEstimate = elapsed >= SYNC_ESTIMATE_SECONDS;
  const progress = pastEstimate
    ? 92 + Math.min(6, (elapsed - SYNC_ESTIMATE_SECONDS) * 0.15)
    : Math.min(90, (elapsed / SYNC_ESTIMATE_SECONDS) * 90);

  return (
    <div className="sync-overlay" role="alertdialog" aria-busy="true" aria-live="polite">
      <div className="sync-card">
        <h3>{t('syncOverlayTitle')}</h3>
        <p>{t('syncOverlayBody')}</p>

        <div className="sync-progress" aria-hidden="true">
          <div className="sync-progress-bar" style={{ width: `${progress}%` }} />
        </div>

        {!pastEstimate ? (
          <div className="sync-countdown">
            <span className="sync-countdown-label">{t('syncCountdown')}</span>
            <span className="sync-countdown-value mono">{formatClock(remaining)}</span>
          </div>
        ) : (
          <div className="sync-countdown past">
            <span className="sync-countdown-label">{t('syncStillWorking')}</span>
            <span className="sync-countdown-value mono">
              {t('syncElapsed')}: {formatClock(elapsed)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
