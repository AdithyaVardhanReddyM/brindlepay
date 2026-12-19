const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** $1,234.56 from a whole number of cents. */
export function formatCents(cents: number): string {
  return usd.format(cents / 100);
}

/** Keeps what the user types to digits and at most two decimal places. */
export function cleanAmountInput(text: string): string {
  const cleaned = text.replace(/[^0-9.]/g, '');
  const [whole, ...rest] = cleaned.split('.');
  const trimmedWhole = whole.replace(/^0+(?=\d)/, '').slice(0, 6);
  if (rest.length === 0) return trimmedWhole;
  return `${trimmedWhole || '0'}.${rest.join('').slice(0, 2)}`;
}

/** Whole cents for an amount typed as text, or 0 when it is empty or not a number. */
export function toCents(text: string): number {
  const value = Number.parseFloat(text);
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.round(value * 100);
}
