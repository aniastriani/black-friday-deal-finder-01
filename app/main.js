// FridayFinds boot and state: search, filters, sorting and hash routing. The
// list is rendered from the deal data on every state change, so the search box
// and the filters always show what the data actually holds: a filter with no
// matches says so instead of showing an empty page, and the counts in the
// toolbar always match the cards on screen.

import { DEALS, STORES, CATEGORIES, CHECKED_ON } from './data.js';
import { discountPct, dealScore } from './verdict.js';
import { dealCard, dealDetail } from './render.js';

const state = { q: '', category: 'All', store: 'All', minOff: 0, sort: 'best' };

const $ = (id) => document.getElementById(id);

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountPct(d) < state.minOff) return false;
    if (q && !(d.product + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === 'best') list = [...list].sort((a, b) => dealScore(b) - dealScore(a));
  if (state.sort === 'discount') list = [...list].sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === 'price') list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === 'saving') list = [...list].sort((a, b) => b.was - b.price - (a.was - a.price));
  return list;
}

function renderList() {
  const list = applyFilters();
  const stats = $('stats');
  const grid = $('grid');
  const empty = $('empty');
  const newlows = DEALS.filter((d) => d.signal === 'newlow').length;
  const best = Math.max(...DEALS.map(discountPct));
  stats.textContent = `${DEALS.length} deals checked ${CHECKED_ON} · ${STORES.length} stores · ${newlows} new lows · up to ${best}% off · showing ${list.length}`;
  if (!list.length) {
    grid.innerHTML = '';
    empty.hidden = false;
    empty.textContent = 'No deals match those filters. Clear the search or lower the minimum discount.';
    return;
  }
  empty.hidden = true;
  grid.innerHTML = list.map(dealCard).join('\n');
}

function render() {
  const hash = location.hash || '#/';
  const view = $('view');
  const listView = $('list-view');
  const m = hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (m) {
    const deal = DEALS.find((d) => d.id === m[1]);
    if (deal) {
      listView.hidden = true;
      view.hidden = false;
      view.innerHTML = dealDetail(deal);
      document.title = `${deal.product} — FridayFinds`;
      window.scrollTo(0, 0);
      return;
    }
  }
  document.title = 'FridayFinds — Black Friday Deal Finder';
  view.hidden = true;
  view.innerHTML = '';
  listView.hidden = false;
  renderList();
}

function fillSelect(id, options) {
  const el = $(id);
  el.innerHTML = options.map((o) => `<option value="${o}">${o}</option>`).join('');
}

function readShareParams() {
  // A filtered view is shareable: ?q=airpods&category=Headphones&store=Amazon
  // &minoff=40&sort=discount restores the same list on load.
  const p = new URLSearchParams(location.search);
  const q = p.get('q');
  if (q) state.q = q;
  const cat = p.get('category');
  if (cat && (cat === 'All' || CATEGORIES.includes(cat))) state.category = cat;
  const store = p.get('store');
  if (store && (store === 'All' || STORES.includes(store))) state.store = store;
  const min = Number(p.get('minoff'));
  if ([0, 20, 40, 50].includes(min)) state.minOff = min;
  const sort = p.get('sort');
  if (['best', 'discount', 'saving', 'price'].includes(sort)) state.sort = sort;
}

function boot() {
  readShareParams();
  fillSelect('category', ['All', ...CATEGORIES]);
  fillSelect('store', ['All', ...STORES]);
  $('q').value = state.q;
  $('category').value = state.category;
  $('store').value = state.store;
  $('minoff').value = String(state.minOff);
  $('sort').value = state.sort;
  $('q').addEventListener('input', (e) => {
    state.q = e.target.value;
    renderList();
  });
  $('category').addEventListener('change', (e) => {
    state.category = e.target.value;
    renderList();
  });
  $('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    renderList();
  });
  $('minoff').addEventListener('change', (e) => {
    state.minOff = Number(e.target.value);
    renderList();
  });
  $('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderList();
  });
  $('clear').addEventListener('click', () => {
    state.q = '';
    state.category = 'All';
    state.store = 'All';
    state.minOff = 0;
    state.sort = 'best';
    $('q').value = '';
    $('category').value = 'All';
    $('store').value = 'All';
    $('minoff').value = '0';
    $('sort').value = 'best';
    renderList();
  });
  window.addEventListener('hashchange', render);
  render();
}

boot();
