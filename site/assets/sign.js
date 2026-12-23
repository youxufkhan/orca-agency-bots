// The approval line: a job is held until the visitor signs it, by drawing or with the button.
const sheet = document.querySelector('[data-sheet]');
const canvas = sheet.querySelector('canvas');
const pen = canvas.getContext('2d');
const verdict = sheet.querySelector('.verdict');
const ask = sheet.querySelector('.ask');
const sign = sheet.querySelector('[data-sign]');
const clear = sheet.querySelector('[data-clear]');
const motion = matchMedia('(prefers-reduced-motion: no-preference)').matches;
let last = null, mid = null, length = 0;

// A fresh sheet takes the size it is shown at. Lengths below are in CSS pixels.
function fresh() {
  const box = canvas.getBoundingClientRect(), dense = Math.min(2, devicePixelRatio || 1);
  canvas.width = box.width * dense; canvas.height = box.height * dense;
  pen.scale(dense, dense);
  Object.assign(pen, { lineWidth: 4.5, lineCap: 'round', lineJoin: 'round', strokeStyle: '#2f55f5' });
  length = 0;
}
const point = e => {
  const box = canvas.getBoundingClientRect();
  return [e.clientX - box.left, e.clientY - box.top];
};
function line(a, b) {
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  pen.beginPath(); pen.moveTo(...(mid ?? a)); pen.quadraticCurveTo(...a, ...m); pen.stroke();
  mid = m;
  length += Math.hypot(b[0] - a[0], b[1] - a[1]);
}
function set(released) {
  sheet.classList.toggle('released', released);
  verdict.textContent = released ? 'Released' : 'Held until you sign.';
  ask.hidden = sign.hidden = released;
  clear.hidden = !released;
}
function release() {
  if (sheet.classList.contains('released')) return;
  set(true);
  if (!motion) return;
  verdict.animate([{ scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
  for (const h of document.querySelectorAll('.holder')) {
    h.animate([{ transform: 'none' }, { transform: 'translateY(-9%)' }, { transform: 'none' }], { duration: 480, delay: 260, easing: 'ease-out' });
  }
}
canvas.addEventListener('pointerdown', e => {
  if (e.button) return;
  canvas.setPointerCapture(e.pointerId);
  if (!length) fresh();
  ask.hidden = true;
  last = point(e); mid = null;
});
canvas.addEventListener('pointermove', e => { if (!last) return; const p = point(e); line(last, p); last = p; });
const up = () => {
  if (!last) return;
  last = null;
  if (length > 130) release();
  else if (!sheet.classList.contains('released')) ask.hidden = length > 0; // a dot or a slip is not a signature
};
canvas.addEventListener('pointerup', up);
canvas.addEventListener('pointercancel', up);
sign.addEventListener('click', () => {
  fresh();
  ask.hidden = true;
  sign.disabled = true;
  mid = null;
  const w = Math.min(500, canvas.clientWidth * (canvas.clientWidth < 500 ? .36 : .5)), h = canvas.clientHeight;
  const at = i => {
    const t = i / 69;
    return [w * (.1 + t + Math.sin(t * 22) * .08 * (1 - t)), h * (.62 - Math.sin(t * 31) * .32 * (1 - t * .7) - t * .14)];
  };
  let i = 1;
  const step = () => {
    for (let k = 0; k < (motion ? 2 : 70) && i < 70; k += 1, i += 1) line(at(i - 1), at(i));
    if (i < 70) requestAnimationFrame(step);
    else { sign.disabled = false; release(); clear.focus({ preventScroll: true }); }
  };
  step();
});
clear.addEventListener('click', () => {
  fresh();
  set(false);
  sign.focus({ preventScroll: true });
});
