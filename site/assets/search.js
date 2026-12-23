// Filters the bot index. Without JavaScript the full list and a jump list are on the page.
const q = document.querySelector('[data-filter]');
const buttons = [...document.querySelectorAll('button[data-dept]')];
const items = [...document.querySelectorAll('[data-item]')];
const count = document.querySelector('[data-count]');
const empty = document.querySelector('[data-empty]');
let dept = '';

function apply() {
  const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const el of items) {
    const ok = words.every(w => el.dataset.text.includes(w)) && (!dept || el.dataset.dept === dept);
    el.hidden = !ok;
    if (ok) shown += 1;
  }
  for (const g of document.querySelectorAll('[data-group]')) g.hidden = !g.querySelector('[data-item]:not([hidden])');
  for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.dept === dept);
  count.textContent = words.length || dept ? `${shown} bot${shown === 1 ? '' : 's'}` : '';
  empty.hidden = shown > 0;
}
q.addEventListener('input', apply);
for (const b of buttons) b.addEventListener('click', () => { dept = b.dataset.dept; apply(); });
apply(); // the browser may have kept the search text
