import type { ClaimType, DocumentSpec } from '../types';

/**
 * The single source of truth for conditional logic per claim type. Steps 3 and
 * 4 read this map so document requirements and treatment fields stay consistent
 * everywhere (the form, validation, and the review summary all derive from it).
 *
 * Document rules (from the brief):
 *   Outpatient → medical receipt (required), prescription (optional)
 *   Inpatient  → discharge summary + itemized bill + medical receipt (all required)
 *   Dental     → dental receipt (required), treatment plan (required for major dental)
 */
export const CLAIM_DOCUMENTS: Record<ClaimType, DocumentSpec[]> = {
  OUTPATIENT: [
    { key: 'medical_receipt', required: true },
    { key: 'prescription', required: false },
  ],
  INPATIENT: [
    { key: 'discharge_summary', required: true },
    { key: 'itemized_bill', required: true },
    { key: 'medical_receipt', required: true },
  ],
  DENTAL: [
    { key: 'dental_receipt', required: true },
    { key: 'treatment_plan', required: false, conditional: 'majorDental' },
  ],
};

/** Inpatient claims capture a date range + admission reason; outpatient and
 *  dental capture a single treatment date. */
export function isDateRange(claimType: ClaimType): boolean {
  return claimType === 'INPATIENT';
}

/** Only dental claims expose the "major dental" toggle (drives treatment plan). */
export function hasMajorDentalToggle(claimType: ClaimType): boolean {
  return claimType === 'DENTAL';
}

/** Allowed upload formats and per-file size cap (brief: PDF/JPG/PNG, max 10MB). */
export const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
] as const;

export const ALLOWED_EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png'] as const;

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
