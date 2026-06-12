import type { WizardData } from '../types';
import { MOCK_MEMBER } from '../data/mock-data';

/** A fresh wizard state, pre-filled from the mock member profile (Step 2 fields
 *  are editable). Used on first load and on "start over". */
export function createInitialData(): WizardData {
  return {
    claimType: null,

    memberName: MOCK_MEMBER.memberName,
    policyNumber: MOCK_MEMBER.policyNumber,
    memberId: MOCK_MEMBER.memberId,
    dateOfBirth: MOCK_MEMBER.dateOfBirth,
    forDependent: false,
    dependentId: null,

    diagnosisDescription: '',
    icd10Code: '',
    treatmentStart: '',
    treatmentEnd: '',
    providerName: '',
    admissionReason: '',
    majorDental: false,

    documents: {},

    confirmed: false,
  };
}
