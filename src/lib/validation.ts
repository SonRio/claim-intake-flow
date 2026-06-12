import type { Errors, StepId, WizardData } from '../types';
import { isDateRange } from '../data/claim-config';
import { lengthOfStay } from './length-of-stay';
import { missingRequiredDocuments } from './document-requirements';

/**
 * Per-step validation. Each validator is pure: (data) => Errors, where Errors
 * maps a field id to a machine message key the UI localizes. An empty object
 * means the step is valid and navigation forward is allowed. The wizard blocks
 * "Next" while the current step has errors.
 */
export function validateStep(step: StepId, data: WizardData): Errors {
  switch (step) {
    case 'claimType':
      return validateClaimType(data);
    case 'member':
      return validateMember(data);
    case 'diagnosis':
      return validateDiagnosis(data);
    case 'documents':
      return validateDocuments(data);
    case 'review':
      return validateReview(data);
  }
}

export function validateClaimType(data: WizardData): Errors {
  const e: Errors = {};
  if (!data.claimType) e.claimType = 'errClaimType';
  return e;
}

export function validateMember(data: WizardData): Errors {
  const e: Errors = {};
  if (!data.memberName.trim()) e.memberName = 'errRequired';
  if (!data.policyNumber.trim()) e.policyNumber = 'errRequired';
  if (!data.memberId.trim()) e.memberId = 'errRequired';
  if (!data.dateOfBirth) e.dateOfBirth = 'errRequired';
  else if (Date.parse(data.dateOfBirth) > Date.now()) e.dateOfBirth = 'errFutureDob';
  if (data.forDependent && !data.dependentId) e.dependentId = 'errDependent';
  return e;
}

export function validateDiagnosis(data: WizardData): Errors {
  const e: Errors = {};
  if (!data.diagnosisDescription.trim()) e.diagnosisDescription = 'errRequired';
  if (!data.icd10Code.trim()) e.icd10Code = 'errIcd10';
  if (!data.treatmentStart) e.treatmentStart = 'errRequired';
  if (!data.providerName.trim()) e.providerName = 'errRequired';

  if (data.claimType && isDateRange(data.claimType)) {
    if (!data.treatmentEnd) {
      e.treatmentEnd = 'errRequired';
    } else if (lengthOfStay(data.treatmentStart, data.treatmentEnd) === null) {
      e.treatmentEnd = 'errDateRange';
    }
    if (!data.admissionReason.trim()) e.admissionReason = 'errRequired';
  }
  return e;
}

export function validateDocuments(data: WizardData): Errors {
  const e: Errors = {};
  if (missingRequiredDocuments(data).length > 0) e.documents = 'errDocuments';
  return e;
}

export function validateReview(data: WizardData): Errors {
  const e: Errors = {};
  if (!data.confirmed) e.confirmed = 'errConfirm';
  return e;
}

/** True when a step has no validation errors. */
export function isStepValid(step: StepId, data: WizardData): boolean {
  return Object.keys(validateStep(step, data)).length === 0;
}
