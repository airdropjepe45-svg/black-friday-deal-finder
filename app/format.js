// Small formatting helpers shared by every view: HTML escaping, money,
// percentages, check times, and the words for a deal's honest signal.

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// $149 for whole dollars, $1,899.99 when the price carries cents.
export function money(n) {
  const cents = Math.round(n * 100) % 100 !== 0;
  return '$' + n.toLocaleString('en-US', {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

// The discount is always computed from the two prices on the card, so the
// percentage a shopper sees is the percentage the prices actually give.
export const pctOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saved = (d) => d.was - d.price;

// "Nov 27, 2026, 7:24 PM UTC" — every price on the site carries its check time.
export const when = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

// The "really a deal" signal, in the shopper's words. "low" is used only
// where the source itself called the price its lowest / an all-time low;
// "strong" is a deep cut of 30% or more; "routine" is ordinary sale pricing.
export function tagLabel(tag) {
  if (tag === 'low') return 'Lowest price';
  if (tag === 'strong') return 'Strong deal';
  return 'Routine sale';
}

export function tagEvidence(d) {
  const pct = pctOff(d);
  if (d.tag === 'low') return 'The source calls this its lowest price — see the source line.';
  if (d.tag === 'strong') return `A deep cut: ${pct}% under the usual price of ${money(d.was)}.`;
  return `Ordinary sale pricing: ${pct}% off the usual price of ${money(d.was)}.`;
}

// A simple 0–100 deal score for sorting: the discount itself, plus a small
// bonus when the source vouches for the price (lowest / strong). It ranks
// deals against each other; it is not a claim about price history.
export function score(d) {
  const bonus = d.tag === 'low' ? 15 : d.tag === 'strong' ? 5 : 0;
  return Math.min(100, pctOff(d) + bonus);
}
