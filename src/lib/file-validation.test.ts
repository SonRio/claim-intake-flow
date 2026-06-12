import { describe, it, expect } from 'vitest';
import { validateFile, isAllowedType, formatFileSize } from './file-validation';
import { MAX_FILE_SIZE_BYTES } from '../data/claim-config';

const ok = { name: 'receipt.pdf', size: 1024, type: 'application/pdf' };

describe('validateFile', () => {
  it('accepts a valid PDF under the size cap', () => {
    expect(validateFile(ok)).toBeNull();
  });

  it('accepts JPG and PNG', () => {
    expect(validateFile({ name: 'x.jpg', size: 1024, type: 'image/jpeg' })).toBeNull();
    expect(validateFile({ name: 'x.png', size: 1024, type: 'image/png' })).toBeNull();
  });

  it('rejects a disallowed type', () => {
    expect(validateFile({ name: 'x.docx', size: 1024, type: 'application/msword' })).toBe('type');
  });

  it('rejects a file over 10MB', () => {
    expect(validateFile({ ...ok, size: MAX_FILE_SIZE_BYTES + 1 })).toBe('size');
  });

  it('accepts exactly 10MB (boundary)', () => {
    expect(validateFile({ ...ok, size: MAX_FILE_SIZE_BYTES })).toBeNull();
  });

  it('checks type before size', () => {
    expect(validateFile({ name: 'x.gif', size: MAX_FILE_SIZE_BYTES + 1, type: 'image/gif' })).toBe(
      'type',
    );
  });
});

describe('isAllowedType', () => {
  it('falls back to extension when MIME is empty', () => {
    expect(isAllowedType('scan.PNG', '')).toBe(true);
    expect(isAllowedType('scan.bmp', '')).toBe(false);
  });
});

describe('formatFileSize', () => {
  it('formats bytes, KB and MB', () => {
    expect(formatFileSize(512)).toBe('512 B');
    expect(formatFileSize(2048)).toBe('2 KB');
    expect(formatFileSize(2_500_000)).toBe('2.4 MB');
  });
});
