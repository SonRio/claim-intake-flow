import { STEP_IDS } from '../types';
import { useI18n } from '../i18n/i18n-context';
import { useWizard } from '../hooks/wizard-context';

/** Horizontal progress indicator. Completed/visited steps are clickable to jump
 *  back; the current step is highlighted; future steps are disabled. */
export function ProgressStepper() {
  const { t } = useI18n();
  const { stepIndex, maxVisited, goTo } = useWizard();

  return (
    <nav aria-label={t.stepOf(stepIndex + 1, STEP_IDS.length)}>
      <ol className="flex items-center gap-1.5">
        {STEP_IDS.map((id, i) => {
          const done = i < stepIndex;
          const current = i === stepIndex;
          const reachable = i <= maxVisited;
          return (
            <li key={id} className="flex flex-1 items-center gap-1.5">
              <button
                type="button"
                disabled={!reachable}
                onClick={() => goTo(i)}
                aria-current={current ? 'step' : undefined}
                className="group flex flex-1 flex-col items-start gap-1.5 disabled:cursor-not-allowed"
              >
                <span className="flex w-full items-center gap-2">
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors ${
                      current
                        ? 'bg-accent text-accent-fg shadow-glow'
                        : done
                          ? 'bg-accent-soft text-accent'
                          : 'bg-line-soft text-muted'
                    }`}
                  >
                    {done ? '✓' : i + 1}
                  </span>
                  <span
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      i < maxVisited ? 'bg-accent/60' : 'bg-line-soft'
                    } ${i === STEP_IDS.length - 1 ? 'hidden' : ''}`}
                  />
                </span>
                <span
                  className={`hidden text-xs font-medium sm:block ${
                    current ? 'text-fg' : 'text-muted'
                  }`}
                >
                  {t.stepTitles[id]}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
