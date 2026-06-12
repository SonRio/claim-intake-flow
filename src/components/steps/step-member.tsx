import { MOCK_MEMBER } from '../../data/mock-data';
import { useI18n } from '../../i18n/i18n-context';
import { useWizard } from '../../hooks/wizard-context';
import { useStepErrors } from '../../hooks/use-step-errors';
import { Field, TextInput, Select, CheckboxRow } from '../ui/form-controls';

/** Step 2 — member & policy info, pre-filled from mock data and editable, plus
 *  an optional dependent selector. */
export function StepMember() {
  const { t } = useI18n();
  const { data, update } = useWizard();
  const err = useStepErrors('member');

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.memberName} htmlFor="memberName" error={err('memberName')}>
          <TextInput
            id="memberName"
            value={data.memberName}
            hasError={!!err('memberName')}
            onChange={(e) => update({ memberName: e.target.value })}
          />
        </Field>
        <Field label={t.dateOfBirth} htmlFor="dob" error={err('dateOfBirth')}>
          <TextInput
            id="dob"
            type="date"
            value={data.dateOfBirth}
            hasError={!!err('dateOfBirth')}
            onChange={(e) => update({ dateOfBirth: e.target.value })}
          />
        </Field>
        <Field label={t.policyNumber} htmlFor="policy" error={err('policyNumber')}>
          <TextInput
            id="policy"
            value={data.policyNumber}
            hasError={!!err('policyNumber')}
            onChange={(e) => update({ policyNumber: e.target.value })}
          />
        </Field>
        <Field label={t.memberId} htmlFor="memberId" error={err('memberId')}>
          <TextInput
            id="memberId"
            value={data.memberId}
            hasError={!!err('memberId')}
            onChange={(e) => update({ memberId: e.target.value })}
          />
        </Field>
      </div>

      <div className="space-y-4 rounded-2xl border border-line bg-surface/60 p-4">
        <CheckboxRow
          id="forDependent"
          checked={data.forDependent}
          onChange={(checked) =>
            update({ forDependent: checked, dependentId: checked ? data.dependentId : null })
          }
          label={t.forDependent}
        />
        {data.forDependent && (
          <Field label={t.selectDependent} htmlFor="dependent" error={err('dependentId')}>
            <Select
              id="dependent"
              value={data.dependentId ?? ''}
              hasError={!!err('dependentId')}
              onChange={(e) => update({ dependentId: e.target.value || null })}
            >
              <option value="">—</option>
              {MOCK_MEMBER.dependents.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} · {t.relationship[d.relationship]}
                </option>
              ))}
            </Select>
          </Field>
        )}
      </div>
    </div>
  );
}
