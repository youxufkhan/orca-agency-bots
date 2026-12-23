// One drawing system for all 64 characters: painted wooden bots with dials for ears.
// Shape, face and paint cycle by roster index; hat and craft tool are chosen per bot.
// To add a bot, give it a line in `cast` and, if its tool is new, a drawing in `tools`.
const K = '#1c1440', W = '#fff8ea', Y = '#ffc928', R = '#f0452d', B = '#2f55f5', P = '#ff8fc4', G = '#0b8a57', S = '#74c9ff', O = '#ff8126', V = '#7d4be8';
const r = (x, y, w, h, f, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
const l = (d, s = K, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// Craft tools, drawn around the hand at 0,0.
const sheet = (inner, f = W) => r(-15, -24, 30, 38, f, 3) + inner;
const lens = inner => l('M4 6L13 18', K, 6) + c(-4, -8, 17, K) + c(-4, -8, 12.5, S) + inner;
const phone = inner => r(-12, -27, 24, 42, K, 5) + r(-9, -22, 18, 31, W, 2) + inner;
const screen = inner => r(-21, -25, 42, 30, K, 4) + r(-17, -21, 34, 22, S, 2) + r(-4, 5, 8, 6, K) + r(-11, 10, 22, 4, K) + inner;
const tools = {
  tray: r(-22, -4, 44, 6, K, 3) + r(-14, -19, 28, 15, R, 3) + l('M0-19v15M-14-12h28', W, 3),
  ruler: `<g transform="rotate(-18)">${r(-8, -36, 14, 54, Y)}${l('M-8-28h7M-8-20h10M-8-12h7M-8-4h10M-8 4h7', K, 2)}</g>`,
  report: sheet(l('M-8 6V-4M0 6v-18M8 6V-9', B, 5)),
  handshake: r(-22, -14, 44, 30, O, 5) + l('M-7-14v-6h14v6', K, 4) + r(-22, -3, 44, 5, K, 0) + r(-4, -5, 8, 9, Y),
  binoculars: r(-17, -18, 14, 28, K, 5) + r(3, -18, 14, 28, K, 5) + r(-4, -10, 8, 8, K) + c(-10, -18, 7, S) + c(10, -18, 7, S),
  envelope: r(-22, -20, 44, 30, W, 3) + l('M-20-18L0-2 20-18') + c(0, -1, 6, R),
  flag: l('M-10 20V-34', K, 4) + p('M-9-33h32l-8 10 8 10H-9z', R),
  tuningfork: l('M0 20V-6M-9-32v18a9 9 0 0 0 18 0v-18', B, 5),
  compass: c(0, -8, 19, K) + c(0, -8, 14.5, W) + p('M8-18L3-4l-5-6z', R) + p('M-8 2L-3-12l5 6z', K),
  microphone: r(-5, -8, 10, 30, K, 4) + c(0, -16, 12, V) + l('M-10-17h20M-8-11h16M-8-23h16', W, 2),
  addressbook: r(-15, -24, 30, 38, G, 3) + r(-11, -24, 3, 38, K, 0) + c(4, -9, 5, W) + p('M-5 5a9 9 0 0 1 18 0z', W) + l('M16-17v6M16-5v6', Y, 4),
  dart: `<g transform="rotate(-35)">${p('M-24-5L22 0-24 5-17 0z', W)}${p('M-24-5L22 0-20 1z', S)}</g>`,
  umbrella: l('M0-16v32a6 6 0 0 0 12 0', K, 4) + p('M-26-14a26 24 0 0 1 52 0q-6-6-13 0-6-6-13 0-7-6-13 0-7-6-13 0z', R),
  trumpet: p('M-18-8h20l20-13v32L2-2h-20z', Y) + r(-24, -10, 7, 10, K, 3) + l('M-10-8v-8M-3-8v-8', K, 3),
  calendar: r(-18, -22, 36, 34, W, 3) + p('M-18-19a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v7h-36z', R) + [-11, 0, 11].map(x => c(x, -4, 3, K) + c(x, 5, 3, x ? K : R)).join('') + l('M-9-26v7M9-26v7', K, 3),
  pigeon: p('M-22-6q8-18 24-14 4-8 13-6l7 5-7 1q0 24-22 22-12 0-15-8z', W) + p('M-10-6q10-6 18 2-6 12-18-2z', S) + c(14, -21, 1.8, K) + r(-4, 14, 14, 9, R, 1),
  megaphone: p('M-14-12L18-28v36L-14-6z', O) + r(-21, -15, 11, 14, K, 4) + l('M-8-3l4 16', K, 6) + l('M24-20l6-4M25-10h8M24 0l6 4', K, 3),
  flasks: p('M-6-30v12L-19 10a5 5 0 0 0 4 6h30a5 5 0 0 0 4-6L6-18v-12z', W) + p('M-11-6L-18 10a4 4 0 0 0 3 5h30a4 4 0 0 0 3-5L11-6z', P) + l('M-9-31H9', K, 4) + c(-3, 3, 3, W) + c(6, 8, 2, W),
  gauge: p('M-22 6a22 22 0 0 1 44 0z', K) + p('M-16 3a16 16 0 0 1 32 0z', W) + l('M0 2L8-9', R, 4),
  lighthouse: p('M-9-14H9l5 32h-28z', W) + p('M-11 0h22l1.500 7h-25z', R) + r(-8, -24, 16, 10, Y) + p('M-11-24L0-34l11 10z', R) + l('M13-22l12-5M13-16l12 3', Y, 4),
  wrench: `<g transform="rotate(30)">${r(-5, -14, 10, 36, S, 4)}${p('M-13-32v12l6 7h14l6-7v-12l-7 5v7H-6v-7z', S)}</g>`,
  keys: c(-6, -14, 11, Y) + c(-6, -14, 5, '#9fe6c3') + l('M1-7L17 9M11 3l5-5M16 8l5-5', Y, 6),
  radar: lens(l('M-4-8L3-15M-4-1a7 7 0 1 1 7-7', W, 3)),
  books: r(-20, 4, 40, 10, R) + r(-16, -7, 36, 11, W) + r(-20, -18, 36, 11, B) + l('M-14-12h16M-10-1h20M-12 9h18', K, 2),
  quill: p('M22-36q-34 6-32 40 4-2 8-4 24-8 24-36z', W) + l('M14-26Q-8-10-14 18', K, 3),
  scissors: l('M-12 14L10-28M12 14L-10-28', S, 6) + l('M-16 20a6 6 0 1 0 1-10M16 20a6 6 0 1 1-1-10', R, 5),
  heart: p('M-22-26h44a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H-4l-12 11V6h-6a4 4 0 0 1-4-4v-24a4 4 0 0 1 4-4z', W) + p('M0 0q-24-14-10-21 7-2 10 5 3-7 10-5 14 7-10 21z', R),
  pins: r(-19, -26, 38, 38, O, 3) + r(-13, -20, 11, 11, W, 1) + r(3, -16, 11, 11, Y, 1) + r(-8, -4, 11, 11, S, 1) + c(-7, -20, 3, R) + c(8, -16, 3, B) + c(-2, -4, 3, R),
  speech: p('M-20-28h26a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-16l-8 7v-7h-2a5 5 0 0 1-5-5v-10a5 5 0 0 1 5-5z', W) + p('M-2-10h20a5 5 0 0 1 5 5V5a5 5 0 0 1-5 5v7l-8-7H-2a5 5 0 0 1-5-5V-5a5 5 0 0 1 5-5z', P) + [2, 8, 14].map(x => c(x, 0, 2, K)).join(''),
  palette: p('M-24-8q0-20 24-20t24 18q0 12-14 9-8-1-6 7 1 8-8 6-20-3-20-20z', W) + c(-12, -12, 4.500, R) + c(-1, -19, 4.500, B) + c(11, -14, 4.500, Y) + c(-11, 0, 4.500, G),
  roller: r(-20, -30, 34, 14, P, 5) + l('M14-23h7v11H0V2', K, 3) + r(-4, 2, 8, 18, K, 3),
  easel: l('M-14 20L0-32l14 52', K, 4) + r(-20, -27, 40, 27, W) + p('M0-14V-23a9 9 0 1 1-9 9z', V) + l('M-21 1h42', K, 4),
  clapper: r(-20, -10, 40, 24, K, 3) + `<g transform="rotate(-14 -20 -12)">${r(-20, -20, 40, 9, W)}${p('M-14-20h8l-6 9h-8zM2-20h8l-6 9h-8zM18-20h2v9h-8z', K)}</g>` + p('M-4-4l10 6-10 6z', W),
  storyboard: r(-22, -26, 44, 40, W, 3) + [[-17, S], [2, Y]].map(([x, f]) => r(x, -21, 15, 13, f, 1) + r(x, -4, 15, 13, f === S ? P : B, 1)).join(''),
  gear: Array.from({ length: 8 }, (_, i) => `<rect x="-5" y="-21" width="10" height="12" rx="2" fill="${B}" transform="translate(0 -8) rotate(${i * 45})"/>`).join('') + c(0, -8, 15, B) + c(0, -8, 6, W),
  cube: p('M0-32L22-20 0-8-22-20z', W) + p('M-22-20L0-8v26L-22 6z', B) + p('M22-20L0-8v26L22 6z', S),
  mallet: `<g transform="rotate(22)">${r(-4, -12, 8, 36, O, 3)}${r(-18, -30, 36, 20, Y, 4)}${r(9, -30, 9, 20, K, 3)}</g>`,
  puppet: l('M-20-32H20M0-40v16M-16-32V-8M16-32V-8M0-24v8', K, 2.500) + c(0, -10, 7, R) + r(-6, -3, 12, 13, R, 3) + l('M-6 0L-16-8M6 0l10-8M-3 10v10M3 10v10', R, 4),
  lightbox: r(-22, -26, 44, 34, K, 4) + p('M-17-21h34v24h-34z', V) + c(5, -13, 5, Y) + p('M-17 3l12-14 8 9 5-5 9 10z', P) + l('M0 8v10', K, 5),
  nodes: l('M-14-22v16h28v14M0-6v14', K, 3) + r(-22, -31, 17, 12, R, 3) + r(-8, 5, 15, 12, W, 3) + r(9, 5, 15, 12, Y, 3),
  ear: p('M-14 6q-10-38 14-38 20 0 18 18-1 10-10 13-3 12-12 11-8 0-10-4z', P) + l('M-5-2q-6-20 6-20 9 0 7 9-1 5-7 6', K, 3) + l('M23-24q6 9 0 18M29-29q10 14 0 28', K, 2.500),
  wireframe: screen(r(-13, -17, 11, 14, W, 1) + l('M3-15h10M3-10h10M3-5h6', K, 2.500)),
  browser: r(-24, -27, 48, 38, W, 4) + p('M-24-23a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v6h-48z', K) + [-18, -12, -6].map((x, i) => c(x, -22, 2, [R, Y, G][i])).join('') + p('M-20 7l12-16 9 10 6-6 12 12z', B),
  signpost: l('M0 20v-54', K, 5) + p('M-20-32h32l8 7-8 7h-32z', Y) + p('M20-14h-28l-8 7 8 7h28z', W),
  loupe: r(-16, -4, 24, 18, W) + lens(l('M-10-8l5 5 8-9', W, 4)),
  bricks: r(-22, 2, 21, 12, R) + r(1, 2, 21, 12, O) + r(-11, -11, 22, 12, W) + r(-22, -24, 21, 12, B) + r(1, -24, 21, 12, P),
  jigsaw: p('M-20-22h13q-4-10 6-10t6 10h15v13q10-4 10 6t-10 6V16h-13q4-9-6-9t-6 9h-15z', G),
  cane: c(0, -10, 21, B) + c(0, -20, 4, W) + l('M-11-13h22M0-13v9M0-4l-6 11M0-4l6 11', W, 4),
  rack: r(-18, -30, 36, 46, K, 4) + [-24, -11, 2].map((y, i) => r(-13, y, 26, 9, W, 2) + c(8, y + 4.500, 2.500, [G, R, Y][i])).join(''),
  basket: l('M-26-24h8l6 26h26l6-19h-34', K, 4) + p('M-15-17h34l-5 17h-25z', Y) + c(-8, 10, 4.500, R) + c(11, 10, 4.500, R),
  plug: r(-13, -16, 26, 20, V, 5) + l('M-6-16v-11M6-16v-11', K, 5) + l('M0 4q0 14 12 14t14-10', K, 4),
  stopwatch: c(0, -8, 20, K) + c(0, -8, 15, W) + r(-4, -35, 8, 8, K) + l('M0-8v-9M0-8l7 4', R, 3.500),
  phonegrid: phone([-5, 5].map(x => [-16, -7, 2].map((y, i) => r(x - 3.500, y - 2, 7, 7, [R, B, G][(i + (x > 0)) % 3], 2)).join('')).join('')),
  phonewrench: phone(p('M-6-14h5l4 5v9H-6z', P) + l('M-5 4h10', K, 3)),
  rocket: p('M0-40q16 16 10 42h-20q-6-26 10-42z', W) + p('M-10-8l-11 14 11-3zM10-8l11 14-11-3z', R) + c(0, -16, 5, S) + p('M-6 4h12L0 21z', O),
  clipboard: r(-17, -24, 34, 42, O, 3) + r(-13, -19, 26, 33, W, 1) + r(-7, -28, 14, 8, K, 3) + l('M-9-10l3 3 5-6M-9 1l3 3 5-6', G, 3) + l('M3-8h6M3 3h6', K, 3),
  bug: lens(`<ellipse cx="-4" cy="-7" rx="5" ry="7" fill="${R}"/>` + l('M-4-14v14M-11-12l4 3M-11-3l4-1M3-12l-4 3M3-3l-4-1', K, 1.800)),
  lever: r(-18, 4, 36, 13, K, 4) + l('M0 6L10-20', W, 5) + c(11, -22, 8, R),
  plant: p('M-13-2h26l-4 20H-9z', R) + p('M0-2Q-24-6-18-28 0-24 0-2z', G) + p('M0-2Q22-8 16-34-2-26 0-2z', G) + l('M0-2q0-20 0-24', G, 3),
  doorway: r(-15, -32, 30, 48, Y, 2) + r(-9, -26, 21, 42, K, 1) + p('M-9-26L5-20v36L-9 16z', O) + c(1, -2, 2, K),
  lanyard: l('M-9-32L0-12 9-32', B, 4) + r(-13, -13, 26, 30, W, 3) + c(0, -3, 5, P) + p('M-8 11a8 8 0 0 1 16 0z', P),
  abacus: r(-22, -28, 44, 42, O, 3) + r(-17, -23, 34, 32, W, 1) + l('M-17-16h34M-17-7h34M-17 2h34', K, 1.500) + [[-12, -16], [-6, -16], [11, -16], [-12, -7], [5, -7], [11, -7], [-1, 2], [5, 2], [11, 2]].map(([x, y], i) => c(x, y, 3.500, [R, B, G][i / 3 | 0])).join(''),
  pie: c(0, -8, 20, W) + p('M0-8V-28a20 20 0 0 1 17 30z', R) + p('M0-8L17 2a20 20 0 0 1-25 8z', B),
  footprints: r(-20, -28, 40, 42, W, 3) + l('M-14 8q4-14 12-10t14-16', B, 3) + c(-14, 8, 4, G) + p('M12-26q8 0 8 7 0 5-8 12-8-7-8-12 0-7 8-7z', R) + c(12, -19, 2.500, W),
};

const hats = {
  none: () => '',
  aerial: f => l('M60 28V10', K, 3) + c(60, 8, 6, f),
  beanie: f => p('M36 34q0-24 24-24t24 24z', f) + r(33, 28, 54, 9, K, 4) + c(60, 9, 6, W),
  cap: f => p('M37 33q0-21 23-21t23 21z', f) + p('M58 27h36q5 7-2 8H58z', K),
  bowler: f => p('M41 28q-1-20 19-20t19 20z', K) + r(30, 26, 60, 7, K, 3.500) + r(41, 21, 38, 5, f, 0),
  beret: f => p('M30 30q-2-19 30-19 34 0 32 14-2 8-14 7z', f) + l('M62 12l3-6', f, 4),
  bow: f => p('M60 24L40 12v24zM60 24l20-12v24z', f) + c(60, 24, 5, K),
  phones: f => l('M35 52V44a25 25 0 0 1 50 0v8', K, 5) + r(28, 44, 11, 22, f, 5) + r(81, 44, 11, 22, f, 5),
  hard: f => p('M36 33q0-24 24-24t24 24z', f) + r(55, 6, 10, 26, W, 3) + r(29, 29, 62, 7, f, 3.500),
  bun: f => c(60, 13, 10, f) + p('M35 44q-1-24 25-24t25 24q-12-13-25-13T35 44z', f),
  curls: f => [38, 48, 60, 72, 82].map((x, i) => c(x, [32, 23, 19, 23, 32][i], 10, f)).join(''),
  top: f => r(43, -4, 34, 32, K, 3) + r(43, 17, 34, 7, f, 0) + r(32, 26, 56, 7, K, 3.500),
  tuft: f => p('M50 30q-6-20-14-20 12-4 20 8 0-12 12-18-2 12 4 18 6-8 14-6-10 6-10 18z', f),
  headband: f => p('M34 40q2-8 6-11h40q4 3 6 11z', f) + p('M84 32l15-8-3 11 6 6-17 1z', f),
};

const cast = {
  'delivery-lead': 'tray cap', 'project-scoper': 'ruler hard', 'client-status-reporter': 'report bun',
  'bizdev-lead': 'handshake bowler', 'lead-researcher': 'binoculars headband', 'proposal-rfp-writer': 'envelope tuft',
  'brand-lead': 'flag top', 'brand-voice-keeper': 'tuningfork phones', 'positioning-researcher': 'compass beanie',
  'pr-lead': 'microphone curls', 'media-list-researcher': 'addressbook bow', 'press-pitch-writer': 'dart beret', 'crisis-comms-planner': 'umbrella hard',
  'marketing-lead': 'trumpet top', 'campaign-planner': 'calendar aerial', 'email-lifecycle-marketer': 'pigeon cap',
  'paid-media-lead': 'megaphone bowler', 'ad-copy-tester': 'flasks tuft', 'campaign-qa-checker': 'gauge bun',
  'seo-lead': 'lighthouse beanie', 'technical-seo-auditor': 'wrench hard', 'keyword-brief-strategist': 'keys curls', 'ai-search-optimizer': 'radar aerial',
  'content-lead': 'books beret', 'long-form-writer': 'quill bun', 'copy-editor': 'scissors none',
  'social-lead': 'heart phones', 'content-calendar-planner': 'pins headband', 'community-reply-drafter': 'speech curls',
  'graphic-design-lead': 'palette beret', 'campaign-asset-designer': 'roller cap', 'presentation-designer': 'easel bow',
  'motion-lead': 'clapper bowler', 'storyboard-artist': 'storyboard beret', 'motion-graphics-builder': 'gear phones',
  '3d-lead': 'cube top', '3d-modeler': 'mallet headband', '3d-animator': 'puppet tuft', 'render-qa-checker': 'lightbox beanie',
  'ux-lead': 'nodes bun', 'ux-researcher': 'ear curls', 'wireframe-flow-designer': 'wireframe aerial',
  'web-design-lead': 'browser beret', 'landing-page-designer': 'signpost cap', 'design-qa-reviewer': 'loupe bow',
  'frontend-lead': 'bricks hard', 'component-builder': 'jigsaw beanie', 'accessibility-auditor': 'cane phones',
  'web-dev-lead': 'rack aerial', 'cms-commerce-builder': 'basket bow', 'api-integrator': 'plug hard', 'web-performance-engineer': 'stopwatch headband',
  'app-lead': 'phonegrid phones', 'mobile-feature-builder': 'phonewrench tuft', 'app-release-manager': 'rocket hard',
  'qa-lead': 'clipboard bowler', 'functional-tester': 'bug cap', 'launch-checker': 'lever aerial',
  'people-lead': 'plant curls', 'recruitment-coordinator': 'doorway bow', 'onboarding-coordinator': 'lanyard bun',
  'analytics-lead': 'abacus top', 'client-report-writer': 'pie beret', 'tracking-auditor': 'footprints beanie',
};

const paints = [[R, W, B], [B, Y, R], [W, R, K], [P, B, Y], [Y, V, R], [V, P, Y], [S, R, W], [O, S, K], [G, P, Y]];
const heads = [
  'M36 78V48q0-20 24-20t24 20v30q0 6-6 6H42q-6 0-6-6z', 'M34 84V38q0-8 8-8h36q8 0 8 8v46z', 'M60 28q28 0 28 28t-28 28-28-28 28-28z',
  'M44 28h32l12 28-12 28H44L32 56z', 'M32 72q0-44 28-44t28 44q0 12-12 12H44q-12 0-12-12z', 'M38 28h44l6 42q0 14-14 14H46q-14 0-14-14z',
];
const bodies = [
  'M42 86h36l10 58H32z', 'M40 86h40q8 0 8 10v40q0 8-8 8H40q-8 0-8-8V96q0-10 8-10z', 'M46 86h28q18 26 14 46-2 12-14 12H46q-12 0-14-12-4-20 14-46z',
  'M34 86h52l-8 58H42z', 'M44 86h32l4 30 12 28H28l12-30z',
];
const outfits = [
  (a, b) => [96, 112, 128].map(y => r(20, y, 80, 8, a, 0)).join(''),
  (a, b) => r(42, 106, 36, 44, a, 5) + l('M44 108L40 84M76 108l4-24', a, 5) + r(51, 120, 18, 12, b, 2),
  (a, b) => p('M60 86L44 84v14zM60 86l16-2v14z', a) + l('M60 96v48', K, 2.500) + c(66, 108, 2.500, a) + c(66, 122, 2.500, a),
  (a, b) => [[40, 98], [58, 104], [76, 98], [48, 118], [68, 120], [38, 134], [58, 136], [80, 134]].map(([x, y]) => c(x, y, 4, a)).join(''),
  (a, b) => p('M20 84h40v64H20z', a),
  (a, b) => p('M48 84h24L60 104z', W) + p('M57 94h6l4 24-7 9-7-9z', a),
];
const eyes = (kind, x) => {
  const pair = (q, dx, extra = '') => [60 - dx, 60 + dx].map(cx => c(cx, 54, q, W)).join('') + `<g class="p">${[60 - dx, 60 + dx].map(cx => c(cx, 54, q * .52, K)).join('')}</g>` + extra;
  return [
    () => pair(8.500, 11), () => pair(7, 9), () => c(60, 53, 14, W) + `<g class="p">${c(60, 53, 7, K)}${c(63, 50, 2, W)}</g>`,
    () => pair(9, 12, l('M40 54h-5M80 54h5M57 54h6', K, 3) + [48, 72].map(cx => `<circle cx="${cx}" cy="54" r="10.500" fill="none" stroke="${K}" stroke-width="3"/>`).join('')),
    () => r(38, 44, 44, 20, K, 10) + `<g class="p">${r(46, 49, 7, 10, Y, 3.500)}${r(67, 49, 7, 10, Y, 3.500)}</g>`,
    () => pair(8.500, 11, `<path d="M39 53a10 10 0 0 1 20 0zM61 53a10 10 0 0 1 20 0z" fill="${x}"/>`),
    () => pair(8, 11, l('M42 43q6-5 12-1M78 43q-6-5-12-1', K, 3.500)),
  ][kind]();
};
const mouths = [l('M52 70q8 8 16 0'), l('M54 72h12'), p('M50 68h20q-2 11-10 11t-10-11z', K) + p('M54 69h12v3H54z', W), c(60, 72, 4, K), l('M53 71q8 5 14-3'), p('M51 68h18q0 9-9 9t-9-9z', R)];
const arms = ['M36 98q-18 12-12 30', 'M36 98Q16 104 26 122l8 0', 'M36 98Q14 92 14 70'];
const hands = [[24, 130], [35, 123], [14, 68]];

let uses = 0; // clip ids must stay unique when one page shows a bot twice

export function character(id, i, lead) {
  if (!cast[id]) throw new Error(`${id}: add it to the cast in site/cast.mjs`);
  const u = uses += 1;
  const [tool, hat] = cast[id].split(' ');
  if (!tools[tool] || !hats[hat]) throw new Error(`${id}: no drawing for ${cast[id]}`);
  const [skin, coat, trim] = paints[(i * 4 + (i / 9 | 0)) % 9];
  const kind = i * 3 % 7, arm = i * 2 % 3, body = bodies[i * 2 % 5], head = heads[(i * 5 + (i / 6 | 0)) % 6];
  const legs = lead ? 24 : [14, 20, 10, 17][i % 4], y = 190 - 144 - legs - 7;
  const limb = coat === K ? V : K;
  return `<svg viewBox="-8 -10 142 202" aria-hidden="true"><defs><clipPath id="b${u}"><path d="${body}"/></clipPath><clipPath id="h${u}"><path d="${head}"/></clipPath></defs>
<ellipse cx="60" cy="187" rx="38" ry="5" fill="${K}" opacity=".16"/>
<g transform="translate(0 ${y})">${l(`M49 142v${legs}M71 142v${legs}`, limb, 9)}${p(`M39 ${151 + legs}q0-10 10-10h5v10zM66 ${151 + legs}v-10h5q10 0 10 10z`, trim)}
<g class="up">${l(arms[arm], coat, 11)}${c(...hands[arm], 7, skin)}
${r(54, 80, 12, 10, K, 0)}<path d="${body}" fill="${coat}"/><g clip-path="url(#b${u})">${outfits[i % 6](trim, skin)}${lead ? p('M28 92l12-10 54 52-10 14z', coat === R ? Y : R) : ''}<path d="M72 80h40v70H66q12-34 6-70z" fill="${K}" opacity=".13"/></g>
<g class="head">${r(26, 48, 10, 16, K, 4)}${r(84, 48, 10, 16, K, 4)}<path d="${head}" fill="${skin}"/><g clip-path="url(#h${u})"><path d="M74 20h30v70H70q10-34 4-70z" fill="${K}" opacity=".13"/></g>
<g class="eyes">${eyes(kind, coat === skin ? trim : coat)}</g>${mouths[i * 5 % 6]}${hats[hat](trim === skin ? coat : trim)}</g>
${l('M84 98q20 8 17 34', coat, 11)}<g class="tool" transform="translate(102 118) scale(1.12)">${tools[tool]}</g>${c(101, 134, 7, skin)}</g></g></svg>`;
}

// Things that come with every bot, drawn larger than a hand could hold.
export const kit = {
  role: `<svg viewBox="-24 -46 48 66" aria-hidden="true">${l('M-12-44L0-18 12-44', B, 5)}${r(-19, -20, 38, 40, W, 4)}${r(-6, -17, 12, 3, K, 1.500)}${c(0, -4, 6.500, P)}${p('M-12 14a12 11 0 0 1 24 0z', P)}</svg>`,
  method: `<svg viewBox="-22 -34 44 56" aria-hidden="true">${tools.clipboard}</svg>`,
  schedule: `<svg viewBox="-24 -30 62 56" aria-hidden="true">${tools.calendar}${r(2, 3, 34, 19, K, 9.500)}${c(12, 12.500, 6.500, W)}</svg>`,
};

// The person who sets the goal and signs. No dials, no paint: skin, hair, a jumper and a nose.
const SKIN = '#d99a6c', SHADE = '#b87447', HAIR = '#5a2d1a';
const held = {
  goal: l('M0 40V-40', K, 4) + p('M2-39h34l-7 12 7 12H2z', R) + p('M17-34l2.200 4.600 5 .6-3.700 3.500 1 5-4.500-2.500-4.500 2.500 1-5-3.700-3.500 5-.6z', W),
  sign: `<g transform="rotate(-6)">${r(-16, -34, 38, 48, W, 3)}${l('M-9-25h22M-9-17h24M-9-9h16', K, 2.500)}${l('M-10 5q5-10 7-2t6-3 5 2 9-4', B, 3)}</g>`,
};
export const person = pose => `<svg viewBox="-8 -10 142 202" aria-hidden="true">
<ellipse cx="60" cy="187" rx="38" ry="5" fill="${K}" opacity=".16"/>
${p('M41 132h38l3 48H65l-5-34-5 34H38z', B)}${p('M34 187q0-10 12-10h9v10zM65 187v-10h9q12 0 12 10z', K)}
${pose === 'sign' ? l('M42 96Q18 104 22 124', Y, 13) + c(22, 129, 7, SKIN) + `<g transform="translate(22 129) rotate(38)">${r(-2.5, -22, 5, 24, R, 1)}${p('M-2.500 2h5L0 9z', K)}</g>` : l('M42 98Q18 96 16 72', Y, 13) + c(16, 66, 7, SKIN)}
${r(53, 72, 14, 18, SHADE, 5)}${p('M52 85q8 7 16 0 14 2 17 12l3 42H32l3-42q3-10 17-12z', Y)}${p('M72 88q11 2 13 9l3 42H70q6-26 2-51z', O)}
${c(38, 54, 6, SKIN)}${c(82, 54, 6, SKIN)}${p('M39 48q0-24 21-24t21 24q0 32-21 32T39 48z', SKIN)}
${p('M35 50q-5-34 27-35 27 0 23 35-5-2-6-11-20 1-31-9-3 8-8 10-1 7-5 10z', HAIR)}
${l('M47 46q4-3 8-1M65 45q4-2 8 1', HAIR, 2.500)}${c(51, 53, 2.800, K)}${c(69, 53, 2.800, K)}${l('M60 53q5 8-1 9', SHADE, 2.500)}${l('M52 69q8 6 16 0', K, 2.500)}
${l('M80 98q20 8 21 30', Y, 13)}<g transform="translate(102 118)">${held[pose]}</g>${c(102, 132, 7, SKIN)}</svg>`;
