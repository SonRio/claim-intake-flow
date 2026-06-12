import type { Icd10Code } from '../types';
import { ICD10_CODES } from '../data/icd10-codes';

/**
 * Pure ICD-10 autocomplete filter. Matches the query against both the code and
 * the description (case-insensitive). Code-prefix matches rank first, then code
 * substring, then description matches — so typing "E11" surfaces the exact codes
 * before description hits. Results are capped for snappy rendering.
 */
export function searchIcd10(
  query: string,
  codes: Icd10Code[] = ICD10_CODES,
  limit = 8,
): Icd10Code[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const scored: { item: Icd10Code; rank: number }[] = [];
  for (const item of codes) {
    const code = item.code.toLowerCase();
    const desc = item.description.toLowerCase();
    let rank = -1;
    if (code.startsWith(q)) rank = 0;
    else if (code.includes(q)) rank = 1;
    else if (desc.startsWith(q)) rank = 2;
    else if (desc.includes(q)) rank = 3;
    if (rank >= 0) scored.push({ item, rank });
  }

  scored.sort((a, b) => a.rank - b.rank || a.item.code.localeCompare(b.item.code));
  return scored.slice(0, limit).map((s) => s.item);
}

/** Look up the full record for an exact code (for showing the description in
 *  the review step). Returns null if the code is not in the catalog. */
export function findIcd10(code: string): Icd10Code | null {
  const c = code.trim().toLowerCase();
  return ICD10_CODES.find((x) => x.code.toLowerCase() === c) ?? null;
}
