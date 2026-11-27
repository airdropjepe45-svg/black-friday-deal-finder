// Filtering, sorting and the header statistics: everything that decides
// which deals a shopper sees, and in what order. Pure functions over the
// deal data — no DOM, no rendering.

import { pctOff, saved, score } from './format.js';

export const DEFAULT_STATE = { q: '', cat: 'all', store: 'all', minOff: 0, tag: 'all', sort: 'score' };

const SORTERS = {
  score: (a, b) => score(b) - score(a) || pctOff(b) - pctOff(a),
  off: (a, b) => pctOff(b) - pctOff(a) || a.price - b.price,
  save: (a, b) => saved(b) - saved(a),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
};

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (state.cat !== 'all' && d.cat !== state.cat) return false;
    if (state.store !== 'all' && d.store !== state.store) return false;
    if (state.tag !== 'all' && d.tag !== state.tag) return false;
    if (pctOff(d) < state.minOff) return false;
    if (q !== '' && !`${d.name} ${d.store} ${d.cat}`.toLowerCase().includes(q)) return false;
    return true;
  });
  return shown.sort(SORTERS[state.sort] ?? SORTERS.score);
}

// Distinct values with counts, for the filter dropdowns.
function tally(deals, key) {
  const counts = new Map();
  for (const d of deals) counts.set(d[key], (counts.get(d[key]) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
}

export const categories = (deals) => tally(deals, 'cat');
export const stores = (deals) => tally(deals, 'store');

// The numbers in the header strip, computed from the data itself.
export function stats(deals) {
  const avgOff = Math.round(deals.reduce((sum, d) => sum + pctOff(d), 0) / deals.length);
  const lastChecked = deals.map((d) => d.checked).sort().at(-1);
  return {
    count: deals.length,
    storeCount: new Set(deals.map((d) => d.store)).size,
    catCount: new Set(deals.map((d) => d.cat)).size,
    avgOff,
    lows: deals.filter((d) => d.tag === 'low').length,
    strong: deals.filter((d) => d.tag === 'strong').length,
    lastChecked,
  };
}

// The three deals a shopper should see first: highest deal score, ties
// broken by the deeper discount.
export function topPicks(deals, n = 3) {
  return [...deals].sort(SORTERS.score).slice(0, n);
}
