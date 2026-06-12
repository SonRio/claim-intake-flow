import type { FormEvent } from 'react';
import { STEP_IDS } from '../types';
import { useI18n } from '../i18n/i18n-context';
import { useWizard } from '../hooks/wizard-context';
import { ProgressStepper } from './progress-stepper';
import { WizardNav } from './wizard-nav';
import { StepClaimType } from './steps/step-claim-type';
import { StepMember } from './steps/step-member';
import { StepDiagnosis } from './steps/step-diagnosis';
import { StepDocuments } from './steps/step-documents';
import { StepReview } from './steps/step-review';
import { SubmittedScreen } from './steps/submitted-screen';

/** Orchestrates the wizard: progress stepper, the active step, and navigation.
 *  The whole step area is a <form> so pressing Enter advances (or submits on the
 *  last step). After submit, the success screen replaces the form. */
export function WizardShell() {
  const { t } = useI18n();
  const { stepId, stepIndex, next, submit, data, submitted } = useWizard();

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (stepIndex < STEP_IDS.length - 1) {
      next();
      return;
    }
    // Final step → mock submission (brief: log to console / show success).
    // eslint-disable-next-line no-console
    console.log('Claim submitted:', JSON.stringify(data, null, 2));
    submit();
  }

  return (
    <section className="rounded-3xl border border-line bg-surface/70 p-5 shadow-soft backdrop-blur sm:p-7">
      {submitted ? (
        <SubmittedScreen />
      ) : (
        <>
          <ProgressStepper />

          <form onSubmit={onSubmit} className="mt-6 space-y-6">
            <header className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wide text-accent">
                {t.stepOf(stepIndex + 1, STEP_IDS.length)}
              </p>
              <h2 className="font-display text-xl font-bold text-fg">
                {t.stepTitles[stepId]}
              </h2>
              <p className="text-sm text-muted">{t.stepHints[stepId]}</p>
            </header>

            <div key={stepId} className="reveal">
              <CurrentStep />
            </div>

            <WizardNav />
          </form>
        </>
      )}
    </section>
  );
}

function CurrentStep() {
  const { stepId } = useWizard();
  switch (stepId) {
    case 'claimType':
      return <StepClaimType />;
    case 'member':
      return <StepMember />;
    case 'diagnosis':
      return <StepDiagnosis />;
    case 'documents':
      return <StepDocuments />;
    case 'review':
      return <StepReview />;
  }
}
