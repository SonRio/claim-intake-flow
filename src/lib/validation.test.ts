import { describe, it, expect } from 'vitest';
import { validateStep, isStepValid } from './validation';
import { createInitialData } from './initial-data';
import type { WizardData } from '../types';

function base(extra: Partial<WizardData> = {}): WizardData {
  return { ...createInitialData(), ...extra };
}

describe('claimType step', () => {
  it('invalid until a type is chosen', () => {
    expect(isStepValid('claimType', base())).toBe(false);
    expect(isStepValid('claimType', base({ claimType: 'DENTAL' }))).toBe(true);
  });
});

describe('member step', () => {
  it('valid with pre-filled mock data', () => {
    expect(isStepValid('member', base({ claimType: 'OUTPATIENT' }))).toBe(true);
  });

  it('flags an empty required field', () => {
    expect(validateStep('member', base({ memberName: '' })).memberName).toBe('errRequired');
  });

  it('rejects a future date of birth', () => {
    expect(validateStep('member', base({ dateOfBirth: '2999-01-01' })).dateOfBirth).toBe(
      'errFutureDob',
    );
  });

  it('requires a dependent when the claim is for one', () => {
    expect(validateStep('member', base({ forDependent: true })).dependentId).toBe('errDependent');
    expect(
      validateStep('member', base({ forDependent: true, dependentId: 'DEP-01' })).dependentId,
    ).toBeUndefined();
  });
});

describe('diagnosis step', () => {
  const filled = {
    diagnosisDescription: 'Fever and cough',
    icd10Code: 'J06.9',
    treatmentStart: '2024-03-01',
    providerName: 'FV Hospital',
  };

  it('outpatient valid without a date range', () => {
    expect(isStepValid('diagnosis', base({ claimType: 'OUTPATIENT', ...filled }))).toBe(true);
  });

  it('requires an ICD-10 code', () => {
    expect(
      validateStep('diagnosis', base({ claimType: 'OUTPATIENT', ...filled, icd10Code: '' }))
        .icd10Code,
    ).toBe('errIcd10');
  });

  it('inpatient requires discharge date and admission reason', () => {
    const e = validateStep('diagnosis', base({ claimType: 'INPATIENT', ...filled }));
    expect(e.treatmentEnd).toBe('errRequired');
    expect(e.admissionReason).toBe('errRequired');
  });

  it('inpatient rejects an inverted date range', () => {
    const e = validateStep(
      'diagnosis',
      base({
        claimType: 'INPATIENT',
        ...filled,
        treatmentEnd: '2024-02-01',
        admissionReason: 'Surgery',
      }),
    );
    expect(e.treatmentEnd).toBe('errDateRange');
  });

  it('inpatient valid with a proper range', () => {
    expect(
      isStepValid(
        'diagnosis',
        base({
          claimType: 'INPATIENT',
          ...filled,
          treatmentEnd: '2024-03-05',
          admissionReason: 'Surgery',
        }),
      ),
    ).toBe(true);
  });
});

describe('documents + review steps', () => {
  it('documents invalid until required uploaded', () => {
    expect(isStepValid('documents', base({ claimType: 'OUTPATIENT' }))).toBe(false);
  });

  it('review requires the confirm checkbox', () => {
    expect(validateStep('review', base()).confirmed).toBe('errConfirm');
    expect(isStepValid('review', base({ confirmed: true }))).toBe(true);
  });
});
