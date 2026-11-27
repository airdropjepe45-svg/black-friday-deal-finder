// TrueDeal's router and wiring: hash routes for the home page, one page per
// deal, and the cross-store comparison page. The home page's filter state
// lives in the hash query (#/?cat=…&sort=…) so a filtered view has its own
// address; changing a control updates the results in place.
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { COMPARED, DEALS } from './deals.js';
import { DEFAULT_STATE } from './filters.js';
import { comparePage, detail, grid, home, missing } from './views.js';

const app = document.getElementById('app');

function stateFromHash() {
  const query = location.hash.split('?')[1] ?? '';
  const params = new URLSearchParams(query);
  const state = { ...DEFAULT_STATE };
  if (params.has('q')) state.q = params.get('q');
  if (params.has('cat')) state.cat = params.get('cat');
  if (params.has('store')) state.store = params.get('store');
  if (params.has('tag')) state.tag = params.get('tag');
  if (params.has('sort')) state.sort = params.get('sort');
  if (params.has('off')) state.minOff = Number(params.get('off')) || 0;
  return state;
}

function hashFor(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.cat !== 'all') params.set('cat', state.cat);
  if (state.store !== 'all') params.set('store', state.store);
  if (state.tag !== 'all') params.set('tag', state.tag);
  if (state.minOff > 0) params.set('off', String(state.minOff));
  if (state.sort !== 'score') params.set('sort', state.sort);
  const qs = params.toString();
  return qs ? `#/?${qs}` : '#/';
}

function wireFilters(state) {
  const form = document.getElementById('filters');
  const results = document.getElementById('results');
  if (!form || !results) return;
  const update = () => {
    state.q = form.q.value;
    state.cat = form.cat.value;
    state.store = form.store.value;
    state.tag = form.tag.value;
    state.sort = form.sort.value;
    state.minOff = Number(form.minOff.value) || 0;
    results.innerHTML = grid(DEALS, state);
    history.replaceState(null, '', hashFor(state));
  };
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (e) => e.preventDefault());
}

function render() {
  window.__shotReady = false;
  const path = location.hash.split('?')[0];
  const dealMatch = path.match(/^#\/deal\/([^/]+)$/);
  if (dealMatch) {
    const found = DEALS.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.name : 'Not found'} | TrueDeal`;
    app.innerHTML = found ? detail(found) : missing();
  } else if (path === '#/compare') {
    document.title = 'Compared across stores | TrueDeal';
    app.innerHTML = comparePage(COMPARED);
  } else {
    document.title = 'TrueDeal — Black Friday deals, checked';
    const state = stateFromHash();
    app.innerHTML = home(DEALS, COMPARED, state);
    wireFilters(state);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
