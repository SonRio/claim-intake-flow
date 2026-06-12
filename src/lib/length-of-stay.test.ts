import { describe, it, expect } from 'vitest';
import { lengthOfStay } from './length-of-stay';

describe('lengthOfStay', () => {
  it('counts inclusive bed-days', () => {
    expect(lengthOfStay('2024-03-01', '2024-03-05')).toBe(5);
  });

  it('same-day admit+discharge is 1 day', () => {
    expect(lengthOfStay('2024-03-01', '2024-03-01')).toBe(1);
  });

  it('returns null when a date is missing', () => {
    expect(lengthOfStay('', '2024-03-05')).toBeNull();
    expect(lengthOfStay('2024-03-01', '')).toBeNull();
  });

  it('returns null when discharge precedes admission', () => {
    expect(lengthOfStay('2024-03-05', '2024-03-01')).toBeNull();
  });

  it('returns null for an unparseable date', () => {
    expect(lengthOfStay('not-a-date', '2024-03-05')).toBeNull();
  });

  it('spans month boundaries', () => {
    expect(lengthOfStay('2024-01-30', '2024-02-02')).toBe(4);
  });
});
