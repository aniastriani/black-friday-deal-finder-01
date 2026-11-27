// FridayFinds verdicts: the "is it really a deal" signal. Every number here is
// computed from the deal's own sale price and usual price, so the discount on
// the card always matches the two prices. The signal itself comes from the
// evidence the maker recorded for the deal, not from the percentage alone: a
// small cut on a brand-new model can still be a genuine low, and a big
// percentage off an inflated usual price is not a deal at all.

export const SIGNALS = {
  newlow: { label: 'NEW LOW', rank: 5, note: 'Lowest price on record' },
  strong: { label: 'STRONG DEAL', rank: 4, note: 'Deep cut off a real price' },
  good: { label: 'GOOD DEAL', rank: 3, note: 'Solid saving' },
  modest: { label: 'MODEST DEAL', rank: 2, note: 'A real cut, but small' },
  weak: { label: 'WEAK — SKIP', rank: 1, note: 'Barely a discount' },
};

// Whole-percent discount, rounded down so the card never overstates a saving.
export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.floor(((deal.was - deal.price) / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function signalOf(deal) {
  return SIGNALS[deal.signal] ?? SIGNALS.modest;
}

// One number for "best deals first": the signal outranks the percentage, and
// the percentage breaks ties, so a new low always beats a merely big cut and
// a big cut always beats a small one on an equal signal.
export function dealScore(deal) {
  return signalOf(deal).rank * 1000 + discountPct(deal) * 10 + Math.min(9, Math.floor(dollarsSaved(deal) / 100));
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

export function shortProduct(deal) {
  return deal.product;
}
