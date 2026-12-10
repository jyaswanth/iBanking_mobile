const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function convertBelowThousand(n: number): string {
  if (n === 0) {
    return '';
  }
  if (n < 20) {
    return ONES[n];
  }
  if (n < 100) {
    const ten = Math.floor(n / 10);
    const rem = n % 10;
    return rem ? `${TENS[ten]} ${ONES[rem].toLowerCase()}` : TENS[ten];
  }
  const hundred = Math.floor(n / 100);
  const rem = n % 100;
  return rem
    ? `${ONES[hundred]} hundred ${convertBelowThousand(rem).toLowerCase()}`
    : `${ONES[hundred]} hundred`;
}

/**
 * Convert a positive number into English dollar words (e.g. 1000 -> "One thousand dollars").
 */
export function numberToDollarWords(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    return '';
  }
  const whole = Math.floor(amount);
  if (whole === 0) {
    return 'Zero dollars';
  }
  const parts: string[] = [];
  const millions = Math.floor(whole / 1_000_000);
  const thousands = Math.floor((whole % 1_000_000) / 1_000);
  const rest = whole % 1_000;

  if (millions > 0) {
    parts.push(`${convertBelowThousand(millions)} million`);
  }
  if (thousands > 0) {
    parts.push(`${convertBelowThousand(thousands)} thousand`);
  }
  if (rest > 0) {
    parts.push(convertBelowThousand(rest));
  }

  const joined = parts.join(' ');
  const capitalized = joined.charAt(0).toUpperCase() + joined.slice(1).toLowerCase();
  return `${capitalized} ${whole === 1 ? 'dollar' : 'dollars'}`;
}
