// The landing crowd: lays out all the bots, turns their eyes to the pointer and lines up a picked department.
const stage = document.querySelector('.stage');
const people = [...stage.querySelectorAll('.team li')].map((el, i) => ({
  el, i, link: el.querySelector('a'), body: el.querySelector('.body'), pupils: el.querySelector('.p'),
  team: +el.closest('.team').dataset.team, lead: el.classList.contains('lead'), x: 0, y: 0, s: 1,
}));
const buttons = [...document.querySelectorAll('[data-pick]')];
const offers = [...stage.querySelectorAll('.offer')];
const status = document.querySelector('[data-crew-status]');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const RATIO = 202 / 142;
// Mix the teams through the crowd so nobody stands beside a teammate, the same way every visit.
const mixed = people.map((_, i) => people[i * 27 % people.length]);
let picked = -1, W = 0, H = 0, w = 0, pointer = null, frame = 0;

const put = (p, x, y, s, z, d = 0) => {
  Object.assign(p, { x, y, s });
  p.el.style.cssText = `--x:${x.toFixed(1)}px;--y:${y.toFixed(1)}px;--s:${s.toFixed(3)};--d:${still ? 0 : d}s;z-index:${z}`;
};

function layout() {
  W = stage.clientWidth; H = stage.clientHeight;
  const small = W < 700, cols = small ? 8 : W < 1100 ? 13 : 16, rows = people.length / cols;
  w = Math.min(W / (cols - .6) * 1.22, (H * (small ? .3 : .44)) / RATIO);
  stage.style.setProperty('--w', `${w}px`);
  const h = w * RATIO;
  stage.classList.toggle('crowd', picked < 0);
  if (picked < 0) {
    const n = Math.ceil(rows), step = (H - h - 26) / (n - 1);
    mixed.forEach((p, k) => {
      const row = Math.floor(k / cols), col = k % cols;
      const count = Math.min(cols, people.length - row * cols);
      const gap = (W - w * .8) / (cols - .5);
      const shove = Math.sin(k * 12.9898) * 43758.5453, r = shove - Math.floor(shove);
      const x = -w * .1 + (col + (row % 2 ? .5 : 0) + (cols - count) / 2) * gap + (r - .5) * gap * .16;
      p.el.classList.remove('front');
      p.el.classList.toggle('edge-l', x < 70);
      p.el.classList.toggle('edge-r', x > W - w - 70);
      p.el.inert = false;
      put(p, x, 14 + row * step + (r - .5) * 12, p.lead ? 1.06 : .97, row * 10 + 1, r * .25);
    });
    return;
  }
  // The picked team lines up, lead first; everyone else ducks and watches from the front of the floor.
  const team = people.filter(p => p.team === picked);
  // Phones: two across, with an odd lead on its own row at the back, so everyone stays large.
  const odd = team.length % 2;
  const spots = team.map((_, k) => !small ? [0, k - (team.length - 1) / 2]
    : odd && !k ? [0, 0] : [Math.floor((k + odd) / 2), (k + odd) % 2 ? .5 : -.5]);
  const deep = spots.at(-1)[0] + 1;
  const room = small ? W / 2 : Math.min(W / team.length, W * .24);
  const label = small ? 16 : 20;
  // The department bot and its button sit above the line-up.
  const offer = offers[picked], top = offer.offsetHeight + 8;
  const base = H - (small ? 88 : 150), floor = (base - top) / deep;
  const big = Math.min(room * (small ? 1.02 : .95) / w, (floor - (deep > 1 ? 40 : 6)) / h);
  stage.style.setProperty('--label', `${label}px`);
  team.forEach((p, k) => {
    p.el.classList.add('front');
    p.el.classList.remove('edge-l', 'edge-r');
    p.el.inert = false;
    const s = big * (k ? .92 : 1);
    put(p, W / 2 + spots[k][1] * room - w / 2, base - h - (deep - 1 - spots[k][0]) * floor, s, 200, .12 + k * .09);
    p.el.style.setProperty('--room', `${room * .94 / s}px`);
  });
  const rest = mixed.filter(p => p.team !== picked), half = Math.ceil(rest.length / 2);
  const s = small ? .72 : .66;
  rest.forEach((p, k) => {
    const row = k < half ? 0 : 1, gap = W / (half - 1);
    p.el.classList.remove('front');
    p.el.inert = true;
    put(p, ((k % half) + row * .5) * gap - w / 2, H - h + h * s * (row ? .62 : .44), s, 210 + row, (k % 7) * .02);
  });
}

function look() {
  frame = 0;
  const h = w * RATIO;
  const team = picked < 0 ? null : people.filter(p => p.team === picked);
  for (const p of people) {
    const cx = p.x + w / 2, cy = p.y + h - h * p.s * .68;
    // the audience watches the line-up; everyone else watches the pointer
    const at = team && p.team !== picked ? { x: W / 2, y: H * .3 } : pointer;
    const dx = at ? at.x - cx : 0, dy = at ? at.y - cy : 0, far = Math.hypot(dx, dy) || 1;
    const reach = Math.min(1, far / 60) * 3.6;
    p.pupils.setAttribute('transform', `translate(${(dx / far * reach).toFixed(2)} ${(dy / far * reach).toFixed(2)})`);
    const near = !team && at && !still ? Math.max(0, 1 - far / 230) : 0;
    p.body.style.setProperty('--lean', `${(-Math.sign(dx) * near * 13).toFixed(1)}deg`);
  }
}
const ask = () => { frame ||= requestAnimationFrame(look); };

function pick(i) {
  picked = picked === i ? -1 : i;
  buttons.forEach((b, k) => b.setAttribute('aria-pressed', k === picked));
  offers.forEach((o, k) => o.classList.toggle('on', k === picked));
  layout(); ask();
  if (picked < 0) { status.textContent = ''; return; }
  status.textContent = `${buttons[picked].textContent}: ${people.filter(p => p.team === picked).map(p => p.link.textContent.trim()).join(', ')}`;
  const b = buttons[picked], row = b.parentElement, behavior = still ? 'auto' : 'smooth';
  row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior });
  // On phones the line-up is taller than what is left of the first screen.
  if (W < 700) row.scrollIntoView({ block: 'start', behavior });
}
buttons.forEach((b, i) => b.addEventListener('click', () => pick(i)));
addEventListener('keydown', e => { if (e.key === 'Escape' && picked >= 0) { const b = buttons[picked]; pick(picked); b.focus({ preventScroll: true }); } });
stage.addEventListener('click', e => { if (picked >= 0 && !e.target.closest('a, .offer')) pick(picked); });
document.querySelector('.hero').addEventListener('pointermove', e => {
  const box = stage.getBoundingClientRect();
  pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
  ask();
});
document.querySelector('.hero').addEventListener('pointerleave', () => { pointer = null; ask(); });
new ResizeObserver(() => { layout(); ask(); }).observe(stage);

// Small signs of life, only while the stage is on screen.
if (!still) {
  let timer = 0;
  const live = () => {
    const p = people[Math.random() * people.length | 0];
    const cls = Math.random() < .3 && !p.el.classList.contains('front') ? 'hop' : 'blink';
    p.el.classList.add(cls);
    setTimeout(() => p.el.classList.remove(cls), cls === 'hop' ? 520 : 130);
  };
  new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting) timer = setInterval(() => { if (!document.hidden) live(); }, 240); }).observe(stage);
}
