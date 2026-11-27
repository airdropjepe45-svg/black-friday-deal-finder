// Rendering: every page of TrueDeal as HTML strings built from the deal
// data. Views only — filtering lives in filters.js, formatting in format.js.

import { esc, money, pctOff, saved, score, tagEvidence, tagLabel, when } from './format.js';
import { applyFilters, categories, stats, stores, topPicks } from './filters.js';

const badge = (d) => `<span class="badge badge-${d.tag}">${tagLabel(d.tag)}</span>`;

// A one-line version of where the price was read, for the card; the deal
// page carries the full source text.
const shortSource = (d) => d.source.split(';')[0].split(' (')[0];

const priceLine = (d) =>
  `<p class="prices"><span class="now">${money(d.price)}</span> <s>${money(d.was)}</s> <span class="off">${pctOff(d)}% off</span></p>`;

export function card(d) {
  return `<article class="card">
  <div class="card-top">${badge(d)}<span class="score" title="Deal score: discount plus a bonus when the source vouches for the price">Score ${score(d)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${esc(d.name)}</a></h3>
  <p class="where">${esc(d.store)} · ${esc(d.cat)}</p>
  ${priceLine(d)}
  <p class="save">You save ${money(saved(d))}</p>
  <p class="evidence">${esc(tagEvidence(d))}</p>
  ${d.cond ? `<p class="cond">${esc(d.cond)}</p>` : ''}
  <p class="checked">Price checked ${when(d.checked)} · Read in: ${esc(shortSource(d))}</p>
  <p class="actions"><a class="btn" href="${esc(d.url)}" rel="noopener">See it at ${esc(d.store)}</a> <a class="more" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

function options(pairs, current, allLabel) {
  const all = `<option value="all"${current === 'all' ? ' selected' : ''}>${allLabel}</option>`;
  const rest = pairs
    .map(([name, n]) => `<option value="${esc(name)}"${current === name ? ' selected' : ''}>${esc(name)} (${n})</option>`)
    .join('');
  return all + rest;
}

export function filterBar(deals, state) {
  const offOptions = [0, 25, 40, 50]
    .map((n) => `<option value="${n}"${state.minOff === n ? ' selected' : ''}>${n === 0 ? 'Any discount' : n + '% off or more'}</option>`)
    .join('');
  const tagOptions = [
    ['all', 'Any signal'],
    ['low', 'Lowest price'],
    ['strong', 'Strong deal'],
    ['routine', 'Routine sale'],
  ]
    .map(([v, label]) => `<option value="${v}"${state.tag === v ? ' selected' : ''}>${label}</option>`)
    .join('');
  const sortOptions = [
    ['score', 'Best deal score'],
    ['off', 'Biggest % off'],
    ['save', 'Biggest $ saving'],
    ['low', 'Price: low to high'],
    ['high', 'Price: high to low'],
  ]
    .map(([v, label]) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${label}</option>`)
    .join('');
  return `<form class="filters" id="filters">
  <label class="search">Search deals <input type="search" name="q" value="${esc(state.q)}" placeholder="Try OLED, LEGO, AirPods…"></label>
  <label>Category <select name="cat">${options(categories(deals), state.cat, 'All categories')}</select></label>
  <label>Store <select name="store">${options(stores(deals), state.store, 'All stores')}</select></label>
  <label>Discount <select name="minOff">${offOptions}</select></label>
  <label>Signal <select name="tag">${tagOptions}</select></label>
  <label>Sort <select name="sort">${sortOptions}</select></label>
</form>`;
}

export function grid(deals, state) {
  const shown = applyFilters(deals, state);
  if (shown.length === 0) {
    return `<p class="count">No deals match those filters. <a href="#/">Clear them</a> to see all ${deals.length}.</p>`;
  }
  return `<p class="count">Showing <strong>${shown.length}</strong> of ${deals.length} checked deals</p>
<div class="grid">${shown.map(card).join('')}</div>`;
}

function compareCard(group) {
  const rows = group.offers
    .map((o) => {
      const link = o.url ? `<a href="${esc(o.url)}" rel="noopener">${esc(o.store)}</a>` : esc(o.store);
      return `<tr><td>${link}</td><td class="num">${money(o.price)}</td><td class="num"><s>${money(o.was)}</s></td><td>${esc(o.note)}</td><td class="src">${esc(o.src)}</td></tr>`;
    })
    .join('');
  return `<article class="compare-card">
  <h3>${esc(group.name)}</h3>
  <p class="verdict">${esc(group.verdict)}</p>
  <table><thead><tr><th>Store</th><th>Price</th><th>Usual</th><th>Note</th><th>Read in</th></tr></thead><tbody>${rows}</tbody></table>
</article>`;
}

export function home(deals, compared, state) {
  const s = stats(deals);
  const picks = topPicks(deals)
    .map((d) => `<li>${badge(d)} <a href="#/deal/${encodeURIComponent(d.id)}">${esc(d.name)}</a> — <strong>${money(d.price)}</strong> at ${esc(d.store)} (${pctOff(d)}% off, score ${score(d)})</li>`)
    .join('');
  return `<section class="hero">
  <h1>Black Friday deals, checked — with the receipts.</h1>
  <p class="lede">Every deal below was found and price-checked on <strong>${when(s.lastChecked)}</strong>. Each card shows the sale price, the usual price, where the price was read, and an honest signal for whether it is really a deal.</p>
  <ul class="stats">
    <li><strong>${s.count}</strong> deals checked</li>
    <li><strong>${s.storeCount}</strong> stores</li>
    <li><strong>${s.catCount}</strong> categories</li>
    <li><strong>${s.avgOff}%</strong> average discount</li>
    <li><strong>${s.lows}</strong> lowest-price finds</li>
    <li><strong>${s.strong}</strong> strong deals</li>
  </ul>
  <div class="picks"><h2>Start here — the three strongest deals</h2><ol>${picks}</ol></div>
</section>
${filterBar(deals, state)}
<section id="results">${grid(deals, state)}</section>
<section class="compared">
  <h2>Same product, compared across stores</h2>
  <p>Four products turned up at more than one store while checking. Prices read on the store page or in the named source; Walmart prices come from DealNews's Walmart page (its click-through to walmart.com returned HTTP 429, so no direct Walmart link could be captured).</p>
  ${compared.map(compareCard).join('')}
</section>`;
}

export function detail(d) {
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top">${badge(d)}<span class="score">Score ${score(d)}</span></div>
  <h1>${esc(d.name)}</h1>
  ${priceLine(d)}
  <p class="save">You save ${money(saved(d))} against the usual price.</p>
  <p class="evidence">${esc(tagEvidence(d))}</p>
  <dl>
    <dt>Store</dt><dd>${esc(d.store)}</dd>
    <dt>Category</dt><dd>${esc(d.cat)}</dd>
    <dt>Sale price</dt><dd>${money(d.price)}</dd>
    <dt>Usual price</dt><dd>${money(d.was)}</dd>
    <dt>Discount</dt><dd>${pctOff(d)}% off (computed from the two prices above)</dd>
    ${d.cond ? `<dt>Condition</dt><dd>${esc(d.cond)}</dd>` : ''}
    <dt>Price checked</dt><dd>${when(d.checked)}</dd>
    <dt>Read in</dt><dd>${esc(d.source)}</dd>
  </dl>
  <p><a class="btn big" href="${esc(d.url)}" rel="noopener">See it at ${esc(d.store)}</a></p>
  <p class="fineprint">Prices move during Black Friday week. This price was read at the time above, in the source above; check the store page before you buy.</p>
</article>`;
}

export function comparePage(compared) {
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>Same product, compared across stores</h1>
<p>Four products turned up at more than one store while checking the deals. Walmart prices were read on DealNews's Walmart page (marked “Verified 1 hr ago” at read time, 2026-11-27 ~19:24 UTC); its click-through to walmart.com returned HTTP 429, so those rows carry the price and its source, and no link.</p>
${compared.map(compareCard).join('')}`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
