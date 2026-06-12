import { MOCK_PROVIDERS } from '../../data/mock-data';
import { isDateRange, hasMajorDentalToggle } from '../../data/claim-config';
import { lengthOfStay } from '../../lib/length-of-stay';
import { useI18n } from '../../i18n/i18n-context';
import { useWizard } from '../../hooks/wizard-context';
import { useStepErrors } from '../../hooks/use-step-errors';
import { Field, TextInput, TextArea, CheckboxRow } from '../ui/form-controls';
import { Icd10Autocomplete } from '../ui/icd10-autocomplete';

/** Step 3 — diagnosis & treatment. Fields adapt to the claim type: inpatient
 *  shows a date range, admission reason, and auto length-of-stay; dental shows
 *  the major-dental toggle. */
export function StepDiagnosis() {
  const { t } = useI18n();
  const { data, update } = useWizard();
  const err = useStepErrors('diagnosis');
  const range = data.claimType ? isDateRange(data.claimType) : false;
  const los = range ? lengthOfStay(data.treatmentStart, data.treatmentEnd) : null;

  return (
    <div className="space-y-5">
      <Field
        label={t.diagnosisDescription}
        htmlFor="diagnosis"
        error={err('diagnosisDescription')}
      >
        <TextArea
          id="diagnosis"
          placeholder={t.diagnosisPlaceholder}
          value={data.diagnosisDescription}
          hasError={!!err('diagnosisDescription')}
          onChange={(e) => update({ diagnosisDescription: e.target.value })}
        />
      </Field>

      <Field label={t.icd10Label} error={err('icd10Code')}>
        <Icd10Autocomplete
          value={data.icd10Code}
          hasError={!!err('icd10Code')}
          onSelect={(code) => update({ icd10Code: code })}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={range ? t.admissionDate : t.treatmentDate}
          htmlFor="start"
          error={err('treatmentStart')}
        >
          <TextInput
            id="start"
            type="date"
            value={data.treatmentStart}
            hasError={!!err('treatmentStart')}
            onChange={(e) => update({ treatmentStart: e.target.value })}
          />
        </Field>
        {range && (
          <Field label={t.dischargeDate} htmlFor="end" error={err('treatmentEnd')}>
            <TextInput
              id="end"
              type="date"
              value={data.treatmentEnd}
              hasError={!!err('treatmentEnd')}
              onChange={(e) => update({ treatmentEnd: e.target.value })}
            />
          </Field>
        )}
      </div>

      {range && los !== null && (
        <p className="rounded-xl bg-accent-soft px-3.5 py-2 text-sm font-medium text-accent">
          {t.lengthOfStay(los)}
        </p>
      )}

      <Field label={t.providerName} htmlFor="provider" error={err('providerName')}>
        <TextInput
          id="provider"
          list="provider-options"
          placeholder={t.providerPlaceholder}
          value={data.providerName}
          hasError={!!err('providerName')}
          onChange={(e) => update({ providerName: e.target.value })}
        />
        <datalist id="provider-options">
          {MOCK_PROVIDERS.map((p) => (
            <option key={p} value={p} />
          ))}
        </datalist>
      </Field>

      {range && (
        <Field label={t.admissionReason} htmlFor="reason" error={err('admissionReason')}>
          <TextArea
            id="reason"
            value={data.admissionReason}
            hasError={!!err('admissionReason')}
            onChange={(e) => update({ admissionReason: e.target.value })}
          />
        </Field>
      )}

      {data.claimType && hasMajorDentalToggle(data.claimType) && (
        <div className="rounded-2xl border border-line bg-surface/60 p-4">
          <CheckboxRow
            id="majorDental"
            checked={data.majorDental}
            onChange={(checked) => update({ majorDental: checked })}
            label={t.majorDental}
            hint={t.majorDentalHint}
          />
        </div>
      )}
    </div>
  );
}
