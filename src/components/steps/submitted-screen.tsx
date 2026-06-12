import { useMemo } from 'react';
import { useI18n } from '../../i18n/i18n-context';
import { useWizard } from '../../hooks/wizard-context';

/** Success screen shown after a (mock) submission. Displays a generated
 *  reference number and a "start over" action that clears the wizard. */
export function SubmittedScreen() {
  const { t } = useI18n();
  const { reset } = useWizard();

  // Stable reference for this submission (mock — not persisted server-side).
  const reference = useMemo(() => {
    const n = Math.floor(Date.now() % 100000)
      .toString()
      .padStart(5, '0');
    return `CLM-${n}`;
  }, []);

  return (
    <div className="reveal flex flex-col items-center gap-4 py-8 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-accent-soft text-accent">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <h2 className="font-display text-2xl font-bold text-fg">{t.submittedTitle}</h2>
      <p className="max-w-sm text-muted">{t.submittedBody}</p>
      <p className="rounded-xl bg-surface px-4 py-2 text-sm">
        <span className="text-muted">{t.referenceNo}: </span>
        <span className="font-semibold text-fg">{reference}</span>
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-2 rounded-xl border border-line bg-surface px-5 py-2.5 font-medium text-fg-soft transition-colors hover:border-accent hover:text-accent"
      >
        {t.startOver}
      </button>
    </div>
  );
}
