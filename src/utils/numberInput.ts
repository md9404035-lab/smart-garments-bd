const BN_DIGITS: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

/** Converts Bengali digits (০-৯) to ASCII digits (0-9) cleanly. */
export const bnToEnDigits = (value: string | number): string =>
  String(value).replace(/[০-৯]/g, (ch) => BN_DIGITS[ch] ?? ch);

/** Converts ASCII digits (0-9) to Bengali digits (০-৯) for display. */
export const enToBnDigits = (value: string | number): string =>
  String(value).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)] ?? d);

/**
 * Sanitizes text typed into numeric calculator inputs so both Bengali and English digits work,
 * backspace/empty strings are allowed without snapping back, and only valid decimal characters remain.
 */
export const sanitizeNumericInput = (raw: string): string => {
  const en = bnToEnDigits(raw).replace(/,/g, '');
  let result = '';
  let seenDot = false;
  for (const ch of en) {
    if (ch >= '0' && ch <= '9') {
      result += ch;
    } else if (ch === '.' && !seenDot) {
      seenDot = true;
      result += ch;
    }
  }
  return result;
};

/** Parses either Bengali or English numeric strings into a finite non-negative number. */
export const parseBnNumber = (value: string | number, fallback = 0, min = 0): number => {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return fallback;
    return Math.max(min, value);
  }
  const cleaned = sanitizeNumericInput(value);
  if (!cleaned || cleaned === '.') return fallback;
  const parsed = parseFloat(cleaned);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, parsed);
};
