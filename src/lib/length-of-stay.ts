/**
 * Inpatient length-of-stay, auto-calculated from the admission/discharge dates.
 * Inclusive of both days (a same-day admit+discharge counts as 1 day), matching
 * how hospitals bill bed-days. Returns null if either date is missing or the
 * range is invalid (end before start).
 */
export function lengthOfStay(start: string, end: string): number | null {
  if (!start || !end) return null;
  const s = Date.parse(start);
  const e = Date.parse(end);
  if (Number.isNaN(s) || Number.isNaN(e)) return null;
  if (e < s) return null;
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  return Math.round((e - s) / MS_PER_DAY) + 1;
}
