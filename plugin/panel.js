// Draws the department list from data.js. The only thing it asks Orca to do is open a link you press.
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const $ = id => document.getElementById(id);
const status = $('status');

async function open(url) {
  status.textContent = '';
  try {
    const { opened, reason } = await window.orca.shell.openExternal(url);
    if (opened || reason === 'cancelled') return;
  } catch (error) {
    console.warn(`openExternal: ${error.message}`);
  }
  // Orca in a browser has no orca.shell, so give the address itself.
  status.textContent = `Orca could not open the link. Copy it into your browser: ${url}`;
}

const picture = bot => el('img', { src: `data:image/svg+xml,${encodeURIComponent(bot.art)}`, alt: '' });
const link = (text, url) => el('a', { href: url, onclick: event => { event.preventDefault(); open(url); } }, text);

const items = window.DEPARTMENTS.map(({ name, team, page, share, bots }) => {
  const note = el('small');
  const summary = el('summary', {},
    el('span', { className: 'door' }, picture(bots[0])),
    el('span', {}, el('b', {}, name), note));
  const crew = el('div', { className: 'crew' }, ...bots.map(picture));
  const table = el('table', {},
    el('thead', {}, el('tr', {}, el('th', { scope: 'col' }, 'Bot'), el('th', { scope: 'col' }, 'You get back'))),
    el('tbody', {}, ...bots.map((bot, i) => el('tr', {},
      el('th', { scope: 'row' }, bot.name, ...(i ? [] : [el('small', {}, 'Leads the others')])),
      el('td', {}, bot.gives)))));
  const actions = share
    ? [el('button', { type: 'button', onclick: () => open(share) }, 'Add to Orca', el('span', { className: 'sr' }, `: ${team}`)),
      el('p', {}, `Adds ${team}, one bot for the whole department. You see it before you create it. `, link('Read more', page))]
    : [el('p', {}, `${team}, one bot for the whole department, has no link yet. `, link('Set it up from the website', page))];
  const details = el('details', {}, summary, el('div', { className: 'body' }, crew, table, el('div', { className: 'actions' }, ...actions)));
  return { details, note, name, team, bots, usual: `${team}, or ${bots.length} separate bots` };
});
$('list').append(...items.map(item => item.details));

function search() {
  // Matches the start of a word, so "hr" finds HR and not "through".
  const split = text => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const words = split($('q').value);
  const matches = text => words.every(word => split(text).some(w => w.startsWith(word)));
  let shown = 0;
  for (const { details, note, name, team, bots, usual } of items) {
    const found = matches(`${name} ${team}`) ? [] : bots.filter(b => matches(`${name} ${b.name} ${b.gives} ${b.does}`));
    details.hidden = !matches(`${name} ${team}`) && !found.length;
    note.textContent = found.length ? found.map(b => b.name).join(', ') : usual;
    shown += !details.hidden;
  }
  $('none').textContent = shown ? '' : 'Nothing matches. Try a shorter word.';
  $('count').textContent = words.length && shown ? `${shown} ${shown === 1 ? 'department' : 'departments'}` : '';
}
$('q').addEventListener('input', search);
search();
items[0].details.open = true;
