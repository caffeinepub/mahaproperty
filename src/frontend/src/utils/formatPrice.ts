/**
 * Format property price from Lakhs (bigint) to human-readable Indian format.
 * >= 100 Lakhs → "₹X.X Cr"
 * < 100 Lakhs → "₹X Lac"
 */
export function formatPrice(priceInLakhs: bigint): string {
  const price = Number(priceInLakhs);
  if (price >= 100) {
    const cr = price / 100;
    // Show one decimal if not a whole number
    const formatted = cr % 1 === 0 ? cr.toString() : cr.toFixed(1);
    return `₹${formatted} Cr`;
  }
  return `₹${price} Lac`;
}

/**
 * Format price as a short numeric string for filters/sorting
 */
export function priceToNumber(priceInLakhs: bigint): number {
  return Number(priceInLakhs);
}
