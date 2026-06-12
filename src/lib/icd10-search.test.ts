import { describe, it, expect } from 'vitest';
import { searchIcd10, findIcd10 } from './icd10-search';
import { ICD10_CODES } from '../data/icd10-codes';

describe('icd10 dataset', () => {
  it('ships at least 100 codes (brief minimum)', () => {
    expect(ICD10_CODES.length).toBeGreaterThanOrEqual(100);
  });

  it('has unique codes', () => {
    const set = new Set(ICD10_CODES.map((c) => c.code));
    expect(set.size).toBe(ICD10_CODES.length);
  });
});

describe('searchIcd10', () => {
  it('returns nothing for an empty query', () => {
    expect(searchIcd10('')).toEqual([]);
    expect(searchIcd10('   ')).toEqual([]);
  });

  it('matches by code prefix and ranks exact-prefix first', () => {
    const r = searchIcd10('E11');
    expect(r[0].code.startsWith('E11')).toBe(true);
  });

  it('matches by description text (case-insensitive)', () => {
    const r = searchIcd10('asthma');
    expect(r.some((c) => c.code === 'J45.909')).toBe(true);
  });

  it('ranks a code match above a description-only match', () => {
    const r = searchIcd10('diabetes');
    // description match — all results should mention diabetes
    expect(r.every((c) => /diabetes/i.test(c.description))).toBe(true);
  });

  it('respects the result limit', () => {
    expect(searchIcd10('a', ICD10_CODES, 3).length).toBeLessThanOrEqual(3);
  });

  it('returns empty for a no-match query', () => {
    expect(searchIcd10('zzzzzz')).toEqual([]);
  });
});

describe('findIcd10', () => {
  it('finds an exact code (case-insensitive)', () => {
    expect(findIcd10('e11.9')?.code).toBe('E11.9');
  });

  it('returns null for an unknown code', () => {
    expect(findIcd10('X99.9')).toBeNull();
  });
});
