// FridayFinds rendering: the deal cards and the deal detail page. Everything
// is built from the deal data, so a card can never show a price, a store or a
// check time that the data does not hold. Text from the data is escaped before
// it reaches the page, and every store link opens in a new tab with the
// opener cut off.

import { DEALS, CHECKED_ON } from './data.js';
import { discountPct, dollarsSaved, signalOf, money } from './verdict.js';

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function sameProduct(deal) {
  return DEALS.filter((d) => d.product === deal.product && d.id !== deal.id);
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const sig = signalOf(deal);
  const others = sameProduct(deal);
  return `<article class="card" data-id="${esc(deal.id)}">
  <div class="card-top">
    <span class="tag">${esc(deal.category)}</span>
    <span class="signal signal-${esc(deal.signal)}">${esc(sig.label)}</span>
  </div>
  <h3 class="card-name"><a href="#/deal/${esc(deal.id)}">${esc(deal.product)}</a></h3>
  <p class="card-store">${esc(deal.store)} &middot; checked ${esc(CHECKED_ON)}</p>
  <p class="card-price"><span class="now">${esc(money(deal.price))}</span>
    <span class="was">${esc(money(deal.was))}</span>
    <span class="pct">-${pct}%</span></p>
  <p class="card-save">You save ${esc(money(dollarsSaved(deal)))} &middot; ${esc(sig.note)}</p>
  <p class="card-why">${esc(deal.evidence)}</p>
  ${others.length ? `<p class="card-also">Also at ${others.map((o) => `${esc(o.store)} for ${esc(money(o.price))}`).join(', ')}.</p>` : ''}
  <p class="card-actions"><a class="btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &nearr;</a>
  <a class="btn btn-ghost" href="#/deal/${esc(deal.id)}">Details</a></p>
  <p class="card-source">Source: ${esc(deal.source)}</p>
</article>`;
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  const sig = signalOf(deal);
  const others = sameProduct(deal);
  const rows = others
    .map(
      (o) =>
        `<tr><td>${esc(o.store)}</td><td>${esc(money(o.price))}</td><td>-${discountPct(o)}%</td><td>${esc(o.source)}</td></tr>`,
    )
    .join('');
  return `<article class="detail">
  <p class="back"><a href="#/">&larr; All deals</a></p>
  <div class="card-top">
    <span class="tag">${esc(deal.category)}</span>
    <span class="signal signal-${esc(deal.signal)}">${esc(sig.label)}</span>
  </div>
  <h2>${esc(deal.product)}</h2>
  <p class="detail-store">${esc(deal.store)} &middot; price checked ${esc(CHECKED_ON)}</p>
  <p class="detail-price"><span class="now">${esc(money(deal.price))}</span>
    <span class="was">${esc(money(deal.was))}</span>
    <span class="pct">-${pct}%</span></p>
  <p class="detail-save">You save ${esc(money(dollarsSaved(deal)))} off the usual ${esc(money(deal.was))}.</p>
  <h3>Is it really a deal?</h3>
  <p class="detail-why">${esc(sig.label)} &mdash; ${esc(sig.note)}. ${esc(deal.evidence)}</p>
  ${
    others.length
      ? `<h3>Same product elsewhere</h3>
  <table class="compare"><thead><tr><th>Store</th><th>Price</th><th>Off</th><th>Source</th></tr></thead>
  <tbody><tr><td>${esc(deal.store)}</td><td>${esc(money(deal.price))}</td><td>-${pct}%</td><td>${esc(deal.source)}</td></tr>${rows}</tbody></table>
  <p class="detail-note">Same product, same usual price: the cheaper store wins.</p>`
      : `<p class="detail-note">Only one store in this finder carries this product at a checked Black Friday price.</p>`
  }
  <p class="detail-actions"><a class="btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &nearr;</a></p>
  <p class="card-source">Source: ${esc(deal.source)} &middot; Checked ${esc(CHECKED_ON)} &middot; Prices move during Black Friday: check the price again at checkout.</p>
</article>`;
}
