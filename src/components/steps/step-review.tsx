import type { ReactNode } from 'react';
import { MOCK_MEMBER } from '../../data/mock-data';
import { isDateRange } from '../../data/claim-config';
import { resolveDocuments } from '../../lib/document-requirements';
import { findIcd10 } from '../../lib/icd10-search';
import { lengthOfStay } from '../../lib/length-of-stay';
import { useI18n } from '../../i18n/i18n-context';
import { useWizard } from '../../hooks/wizard-context';
import { useStepErrors } from '../../hooks/use-step-errors';
import { CheckboxRow } from '../ui/form-controls';

/** Step 5 — review every entered value with per-section "Edit" jumps, confirm
 *  the accuracy checkbox, then submit. Back-navigation never loses data. */
export function StepReview() {
  const { t } = useI18n();
  const { data, update, goTo } = useWizard();
  const err = useStepErrors('review');
  if (!data.claimType) return null;

  const icd = findIcd10(data.icd10Code);
  const dependent = MOCK_MEMBER.dependents.find((d) => d.id === data.dependentId);
  const range = isDateRange(data.claimType);
  const los = range ? lengthOfStay(data.treatmentStart, data.treatmentEnd) : null;
  const docs = resolveDocuments(data.claimType, { majorDental: data.majorDental });

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">{t.reviewIntro}</p>

      <Section title={t.sectionClaim} onEdit={() => goTo(0)} editLabel={t.edit}>
        <Row label={t.stepTitles.claimType} value={t.claimTypeNames[data.claimType]} />
      </Section>

      <Section title={t.sectionMember} onEdit={() => goTo(1)} editLabel={t.edit}>
        <Row label={t.memberName} value={data.memberName} />
        <Row label={t.policyNumber} value={data.policyNumber} />
        <Row label={t.memberId} value={data.memberId} />
        <Row label={t.dateOfBirth} value={data.dateOfBirth} />
        <Row
          label={t.forDependent}
          value={data.forDependent ? (dependent?.name ?? t.yes) : t.no}
        />
      </Section>

      <Section title={t.sectionDiagnosis} onEdit={() => goTo(2)} editLabel={t.edit}>
        <Row label={t.diagnosisDescription} value={data.diagnosisDescription} />
        <Row
          label={t.icd10Label}
          value={icd ? `${icd.code} — ${icd.description}` : data.icd10Code}
        />
        <Row
          label={range ? t.admissionDate : t.treatmentDate}
          value={data.treatmentStart}
        />
        {range && <Row label={t.dischargeDate} value={data.treatmentEnd} />}
        {los !== null && <Row label={t.lengthOfStay(los)} value="" />}
        <Row label={t.providerName} value={data.providerName} />
        {range && <Row label={t.admissionReason} value={data.admissionReason} />}
      </Section>

      <Section title={t.sectionDocuments} onEdit={() => goTo(3)} editLabel={t.edit}>
        {docs.map((doc) => (
          <Row
            key={doc.key}
            label={t.documentNames[doc.key]}
            value={data.documents[doc.key]?.name ?? t.notProvided}
          />
        ))}
      </Section>

      <div className="rounded-2xl border border-line bg-surface/60 p-4">
        <CheckboxRow
          id="confirm"
          checked={data.confirmed}
          onChange={(checked) => update({ confirmed: checked })}
          label={t.confirmLabel}
        />
        {err('confirmed') && (
          <p role="alert" className="mt-2 text-sm text-bad">
            {err('confirmed')}
          </p>
        )}
      </div>
    </div>
  );
}

function Section({
  title,
  editLabel,
  onEdit,
  children,
}: {
  title: string;
  editLabel: string;
  onEdit: () => void;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold text-fg">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="text-sm font-medium text-accent hover:underline"
        >
          {editLabel}
        </button>
      </div>
      <dl className="space-y-1.5">{children}</dl>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className="text-right font-medium text-fg">{value || '—'}</dd>
    </div>
  );
}
