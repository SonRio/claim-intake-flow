import type { StepId } from '../types';
import { validateStep } from '../lib/validation';
import { useWizard } from './wizard-context';
import { useI18n } from '../i18n/i18n-context';

/**
 * Returns a resolver `err(field)` giving the localized error message for a field
 * on the given step — but only after a blocked "Next" press (`showErrors`), so
 * the form doesn't shout at the user before they've tried to proceed.
 */
export function useStepErrors(step: StepId): (field: string) => string | undefined {
  const { data, showErrors } = useWizard();
  const { t } = useI18n();
  const errors = showErrors ? validateStep(step, data) : {};
  return (field) => {
    const key = errors[field];
    return key ? t.errors[key] : undefined;
  };
}
