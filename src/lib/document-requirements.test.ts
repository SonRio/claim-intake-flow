import { describe, it, expect } from 'vitest';
import { resolveDocuments, missingRequiredDocuments } from './document-requirements';
import { createInitialData } from './initial-data';
import type { WizardData } from '../types';

describe('resolveDocuments', () => {
  it('outpatient: medical receipt required, prescription optional', () => {
    const docs = resolveDocuments('OUTPATIENT');
    expect(docs).toEqual([
      { key: 'medical_receipt', required: true },
      { key: 'prescription', required: false },
    ]);
  });

  it('inpatient: all three documents required', () => {
    const docs = resolveDocuments('INPATIENT');
    expect(docs.every((d) => d.required)).toBe(true);
    expect(docs.map((d) => d.key)).toEqual([
      'discharge_summary',
      'itemized_bill',
      'medical_receipt',
    ]);
  });

  it('dental: treatment plan optional by default, required for major dental', () => {
    expect(resolveDocuments('DENTAL')).toContainEqual({ key: 'treatment_plan', required: false });
    expect(resolveDocuments('DENTAL', { majorDental: true })).toContainEqual({
      key: 'treatment_plan',
      required: true,
    });
  });
});

describe('missingRequiredDocuments', () => {
  function withType(type: WizardData['claimType'], extra: Partial<WizardData> = {}): WizardData {
    return { ...createInitialData(), claimType: type, ...extra };
  }

  it('lists all required docs when none uploaded', () => {
    expect(missingRequiredDocuments(withType('INPATIENT'))).toHaveLength(3);
  });

  it('is empty once the required outpatient doc is uploaded', () => {
    const data = withType('OUTPATIENT', {
      documents: { medical_receipt: { name: 'r.pdf', size: 10, type: 'application/pdf' } },
    });
    expect(missingRequiredDocuments(data)).toEqual([]);
  });

  it('optional prescription absence does not block', () => {
    const data = withType('OUTPATIENT', {
      documents: { medical_receipt: { name: 'r.pdf', size: 10, type: 'application/pdf' } },
    });
    expect(missingRequiredDocuments(data)).toEqual([]);
  });

  it('major dental requires the treatment plan', () => {
    const data = withType('DENTAL', {
      majorDental: true,
      documents: { dental_receipt: { name: 'd.pdf', size: 10, type: 'application/pdf' } },
    });
    expect(missingRequiredDocuments(data)).toEqual(['treatment_plan']);
  });
});
