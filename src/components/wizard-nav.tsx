import { STEP_IDS } from '../types';
import { useI18n } from '../i18n/i18n-context';
import { useWizard } from '../hooks/wizard-context';

/** Bottom navigation: Back (when not on the first step) and a primary submit-
 *  type button (Continue / Submit) so Enter anywhere in the form advances the
 *  step. The actual submit logic lives in the wizard shell's form handler. */
export function WizardNav() {
  const { t } = useI18n();
  const { stepIndex, back } = useWizard();
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === STEP_IDS.length - 1;

  return (
    <div className="flex items-center justify-between gap-3 pt-2">
      {!isFirst ? (
        <button
          type="button"
          onClick={back}
          className="rounded-xl border border-line bg-surface px-5 py-2.5 font-medium text-fg-soft transition-colors hover:border-accent hover:text-accent"
        >
          ← {t.back}
        </button>
      ) : (
        <span />
      )}

      <button
        type="submit"
        className="rounded-xl bg-accent px-6 py-2.5 font-semibold text-accent-fg shadow-glow transition-transform hover:scale-[1.02]"
      >
        {isLast ? t.submit : `${t.next} →`}
      </button>
    </div>
  );
}
