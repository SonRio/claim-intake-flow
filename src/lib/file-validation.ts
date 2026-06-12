import {
  ALLOWED_EXTENSIONS,
  ALLOWED_FILE_TYPES,
  MAX_FILE_SIZE_BYTES,
} from '../data/claim-config';

const ALLOWED_TYPES_GUARD = new Set<string>(ALLOWED_FILE_TYPES);

export type FileError = 'type' | 'size' | null;

/**
 * Validate a single uploaded file against the brief's rules: PDF/JPG/PNG only,
 * max 10MB each. Pure — takes the minimal shape it needs so it is testable
 * without constructing a real File. Returns a machine error key (resolved to a
 * localized message in the UI) or null when the file is acceptable.
 */
export function validateFile(file: {
  name: string;
  size: number;
  type: string;
}): FileError {
  if (!isAllowedType(file.name, file.type)) return 'type';
  if (file.size > MAX_FILE_SIZE_BYTES) return 'size';
  return null;
}

/** Accept by MIME type when present, else fall back to the filename extension
 *  (some browsers report an empty type for certain files). */
export function isAllowedType(name: string, mime: string): boolean {
  if (mime && ALLOWED_TYPES_GUARD.has(mime)) return true;
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  return (ALLOWED_EXTENSIONS as readonly string[]).includes(ext);
}

/** Human-readable file size, e.g. "2.4 MB". */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
