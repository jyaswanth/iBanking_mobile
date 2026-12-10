/**
 * Format a numeric value as USD currency string.
 */
export function formatCurrency(amount: number, options?: {signed?: boolean; decimals?: number}): string {
  const decimals = options?.decimals ?? (Number.isInteger(amount) ? 0 : 2);
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  if (options?.signed) {
    return amount >= 0 ? `+$${formatted}` : `-$${formatted}`;
  }
  return amount < 0 ? `-$${formatted}` : `$${formatted}`;
}

/**
 * Format a card or account number with spaces every 4 digits.
 */
export function formatCardDisplay(cardNumber: string): string {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length >= 12) {
    const first4 = digits.slice(0, 4);
    const last4 = digits.slice(-4);
    return `${first4} •••• •••• ${last4}`;
  }
  return cardNumber;
}

/**
 * Generate a 4-digit or 6-digit numeric OTP string.
 */
export function generateOtp(length: 4 | 6 = 6): string {
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;
  return String(Math.floor(min + Math.random() * (max - min + 1)));
}

/**
 * Format a Date as DD/MM/YYYY.
 */
export function formatDateDMY(date: Date = new Date()): string {
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${d}/${m}/${y}`;
}
