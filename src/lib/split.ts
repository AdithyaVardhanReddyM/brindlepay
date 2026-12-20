export type SplitPerson = { id: string; name: string; tint: string };

/**
 * Splits a bill evenly in whole cents. Shares can differ by a cent when the total does not divide
 * exactly; the person paying the bill (first in the list) covers the odd cents, so everyone else
 * owes the same amount and the shares always add up to the total.
 */
export function splitEvenly(totalCents: number, count: number): number[] {
  if (count <= 0) return [];
  const base = Math.floor(totalCents / count);
  const remainder = totalCents - base * count;
  return Array.from({ length: count }, (_, i) => (i === 0 ? base + remainder : base));
}

/** "You pay $14.34" / "Maya Chen pays $14.33", for screen readers. */
export function shareLabel(person: SplitPerson, amount: string): string {
  return person.name === 'You' ? `You pay ${amount}` : `${person.name} pays ${amount}`;
}
