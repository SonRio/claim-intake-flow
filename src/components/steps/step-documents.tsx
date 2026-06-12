import type { DocumentKey } from '../../types';
import { resolveDocuments, missingRequiredDocuments } from '../../lib/document-requirements';
import { useI18n } from '../../i18n/i18n-context';
import { useWizard } from '../../hooks/wizard-context';
import { DocumentSlot } from './document-slot';

/** Step 4 — upload required vs optional documents for the chosen claim type. A
 *  warning banner shows how many required docs are still missing; "Next" is
 *  blocked (by validation) until none remain. */
export function StepDocuments() {
  const { t } = useI18n();
  const { data, update } = useWizard();
  if (!data.claimType) return null;

  const slots = resolveDocuments(data.claimType, { majorDental: data.majorDental });
  const missing = missingRequiredDocuments(data).length;

  function setDoc(key: DocumentKey, file: (typeof data.documents)[DocumentKey] | null) {
    const documents = { ...data.documents };
    if (file) documents[key] = file;
    else delete documents[key];
    update({ documents });
  }

  return (
    <div className="space-y-4">
      {missing > 0 && (
        <p className="rounded-xl border border-warn/30 bg-warn/10 px-3.5 py-2 text-sm font-medium text-warn">
          {t.missingDocsWarning(missing)}
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {slots.map((slot) => (
          <DocumentSlot
            key={slot.key}
            docKey={slot.key}
            required={slot.required}
            value={data.documents[slot.key]}
            onChange={(file) => setDoc(slot.key, file)}
          />
        ))}
      </div>
    </div>
  );
}
