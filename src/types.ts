/** Core domain model for the claims intake wizard. */

/** The three supported claim types. Selection in Step 1 drives the conditional
 *  logic (fields + required documents) for every later step. */
export type ClaimType = 'OUTPATIENT' | 'INPATIENT' | 'DENTAL';

export const CLAIM_TYPES: ClaimType[] = ['OUTPATIENT', 'INPATIENT', 'DENTAL'];

/** A single insurance term — an ICD-10 diagnosis code with its description. */
export interface Icd10Code {
  code: string;
  description: string;
}

/** A dependent covered under the member's policy. */
export interface Dependent {
  id: string;
  name: string;
  dateOfBirth: string; // ISO yyyy-mm-dd
  relationship: 'Spouse' | 'Child' | 'Parent';
}

/** Member & policy profile, pre-filled from mock data (editable in Step 2). */
export interface MemberProfile {
  memberName: string;
  policyNumber: string;
  memberId: string;
  dateOfBirth: string; // ISO yyyy-mm-dd
  dependents: Dependent[];
}

/** Document slots are keyed by a stable id so upload state maps to requirements. */
export type DocumentKey =
  | 'medical_receipt'
  | 'prescription'
  | 'discharge_summary'
  | 'itemized_bill'
  | 'dental_receipt'
  | 'treatment_plan';

/** A document requirement for a given claim type. `requiredWhen` lets a doc be
 *  conditionally required (e.g. dental treatment plan only for major dental). */
export interface DocumentSpec {
  key: DocumentKey;
  required: boolean;
  /** Only meaningful when `required` depends on a flag (major dental). */
  conditional?: 'majorDental';
}

/** An uploaded file's metadata. The File object itself is kept for the mock
 *  submission; only serialisable fields are persisted to sessionStorage. */
export interface UploadedFile {
  name: string;
  size: number;
  type: string;
}

/** Validation error map: field id → message key (resolved through i18n). */
export type Errors = Record<string, string>;

/** The full wizard state — every field across all five steps. Persisted to
 *  sessionStorage so back/forward navigation and refresh never lose data. */
export interface WizardData {
  // Step 1
  claimType: ClaimType | null;

  // Step 2 — member & policy (pre-filled, editable)
  memberName: string;
  policyNumber: string;
  memberId: string;
  dateOfBirth: string;
  forDependent: boolean;
  dependentId: string | null;

  // Step 3 — diagnosis & treatment
  diagnosisDescription: string;
  icd10Code: string; // the selected code, e.g. "E11.9"
  treatmentStart: string; // single date (outpatient/dental) or range start (inpatient)
  treatmentEnd: string; // inpatient only
  providerName: string;
  admissionReason: string; // inpatient only
  majorDental: boolean; // dental only — toggles treatment-plan requirement

  // Step 4 — documents: key → uploaded file (or absent)
  documents: Partial<Record<DocumentKey, UploadedFile>>;

  // Step 5 — review & submit
  confirmed: boolean;
}

/** Identifiers for the five steps, in order. */
export const STEP_IDS = [
  'claimType',
  'member',
  'diagnosis',
  'documents',
  'review',
] as const;

export type StepId = (typeof STEP_IDS)[number];
