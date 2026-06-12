import type { ClaimType, DocumentKey, DocumentSpec, WizardData } from '../types';
import { CLAIM_DOCUMENTS } from '../data/claim-config';

/** A document slot resolved for the current claim — its required/optional state
 *  already accounts for conditional rules (e.g. major-dental treatment plan). */
export interface ResolvedDocument {
  key: DocumentKey;
  required: boolean;
}

/**
 * Resolve the document slots for a claim type, applying conditional rules. The
 * dental "treatment plan" is required only when `majorDental` is set; otherwise
 * it stays an optional slot. Pure — the form, validation, and review all use
 * this so requirements never diverge.
 */
export function resolveDocuments(
  claimType: ClaimType,
  flags: { majorDental?: boolean } = {},
): ResolvedDocument[] {
  const specs: DocumentSpec[] = CLAIM_DOCUMENTS[claimType];
  return specs.map((spec) => ({
    key: spec.key,
    required:
      spec.conditional === 'majorDental'
        ? Boolean(flags.majorDental)
        : spec.required,
  }));
}

/** Keys of documents that are required but not yet uploaded. Empty array means
 *  Step 4 is complete and the user may proceed. */
export function missingRequiredDocuments(data: WizardData): DocumentKey[] {
  if (!data.claimType) return [];
  return resolveDocuments(data.claimType, { majorDental: data.majorDental })
    .filter((doc) => doc.required && !data.documents[doc.key])
    .map((doc) => doc.key);
}
