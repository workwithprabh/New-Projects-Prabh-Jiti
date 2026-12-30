// People, places and screens of "Badhai Ho Sonu". Marigold yellow is kept for the banner.
import { THREE, HAIR, clamp, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, R, set, group, quad, put } from '../look.js';
import { jiti, boss, collar, office } from '../do-tiffin/world.js';
import { font, text, card, face } from '../recorded-call/world.js';
export { boss, office };
export const GREEN = '#4f8a5b', SKIN = '#c08a5c', INK = '#141414';
const TEAL = '#2f8a86', RED = '#b3261e', CREAM = '#fffdf6', PEN = '#23409a', HAIRC = '#1f1a1b', id = { id: HAIR };
const YELLOW = '#ffc21f', HOT = '#c81e2b', SF = { skin: SKIN, hair: HAIRC, top: GREEN, old: false };

/* ---------- the banner, 2.4 x 1.74 m. a, b, s: how much of Sonu's two lines and his name is written; p: Papa's line; hot: a marker under Sonu's lines ---------- */
const script = (c, s, x, y, k, color, size = 96) => { if (k <= 0) return; c.save(); c.font = `700 ${size}px Kalam`; const w = c.measureText(s).width; c.beginPath(); c.rect(x - w / 2 - 10, y - size, (w + 20) * k, size * 1.5); c.clip(); c.fillStyle = color; c.textAlign = 'center'; c.fillText(s, x, y); c.restore(); };
export const LINES = ['Naukri abhi lagi nahi.', 'Interview Shukravaar ko hai.', '- Sonu', 'Phir bhi, badhai ho. - Papa'];
export const BANNER = paint(3200, 2320, (c, w, h, { a = 0, b = 0, s = 0, p = 0, hot = 0 } = {}) => {
  c.fillStyle = YELLOW; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd457'; for (let i = 0; i < 24; i += 2) { c.beginPath(); c.moveTo(1600, 900); c.arc(1600, 900, 2600, i * Math.PI / 12, (i + 1) * Math.PI / 12); c.fill(); } // rays
  c.strokeStyle = HOT; c.lineWidth = 44; c.strokeRect(40, 40, w - 80, h - 80);
  c.textAlign = 'center'; c.lineJoin = 'round'; const big = (s, x, y, n, col = HOT) => { c.font = font(n); c.strokeStyle = '#fff'; c.lineWidth = n * .13; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); };
  big('BADHAI HO', 1600, 590, 500); big('SONU!', 2110, 1130, 520, '#8a1420'); big('Naukri', 2110, 1440, 290); big('lag gayi!', 2110, 1720, 290);
  c.save(); c.beginPath(); c.arc(730, 1230, 510, 0, 7); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(730, 1230, 470, 0, 7); c.clip(); c.fillStyle = '#9fd0e8'; c.fillRect(200, 700, 1100, 1100); face(c, 730, 1240, 300, { ...SF, top: '#f4f4f0' }); c.fillStyle = '#2f3f66'; c.beginPath(); c.moveTo(690, 1560); c.lineTo(770, 1560); c.lineTo(790, 1760); c.lineTo(670, 1760); c.fill(); c.restore(); // his school photo
  if (hot > 0) { c.save(); c.globalAlpha = .85 * hot; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(880, 1810, 1440, 320, 40); c.fill(); c.restore(); }
  script(c, LINES[0], 1600, 1905, a, PEN); script(c, LINES[1], 1600, 2000, b, PEN); script(c, LINES[2], 2060, 2090, s, PEN); script(c, LINES[3], 1600, 2208, p, '#1d5a34');
});
const state = {}; export const write = s => { const k = JSON.stringify(s); if (state.k !== k) { state.k = k; BANNER.redraw(s); } };

/* ---------- people ---------- */
const tops = (p, hair, list) => list.forEach(([x, y, z, r]) => ball(p.head, r, hair, [x, y, z], { ...id, scale: [1.15, .75, 1] }));
export const sonu = (g, neat) => { // green T-shirt, hair falling to one side; a white shirt and a tie on Friday
  const p = put(g, { skin: SKIN, top: neat ? '#f1f1ea' : GREEN, legs: neat ? '#2f333d' : '#4a5470', hair: HAIRC, shoe: neat ? '#22262f' : '#e9e4d6' }); tops(p, HAIRC, [[-.1, .22, .04, .085], [0, .26, .03, .095], [.1, .235, .03, .08], [.02, .28, -.08, .1], [-.14, .16, .07, .05]]);
  if (neat) { collar(p, '#ffffff'); limb(p.g, [0, 1.27, .17], [0, 1.02, .2], .022, '#2f4f86'); } else box(p.g, [.3, .045, .02], '#e9e4d6', [0, 1.1, .172], { noInk: true }); return p;
};
const specs = (p, z = .2) => { const s = group(p), K = flat('#15151d'); for (const k of [-1, 1]) { add(s, new THREE.TorusGeometry(.082, .0085, 10, 32), K, [k * .083, 0, 0]); limb(s, [k * .165, .01, 0], [k * .185, .02, -.17], .006, '#15151d'); } box(s, [.03, .01, .01], K, [0, .01, 0]); s.position.z = z; return s; };
export const papa = (g, best) => { // moustache, thinning hair. On Thursday his best shirt; glasses on his nose or folded in the pocket
  const p = put(g, { skin: '#b3794d', top: best ? '#7b2f55' : '#8d7a63', legs: '#4a4038', hair: '#4b464b', moustache: true, shoe: '#4a382c' }); collar(p, best ? '#8f3b66' : '#a08d74'); tops(p, '#4b464b', [[-.1, .19, -.06, .08], [.1, .19, -.06, .08], [0, .2, -.13, .11]]); for (const s of [-1, 1]) ball(p.head, .05, '#8d8990', [s * .152, .05, .012], { ...id, scale: [.6, 1.3, .8] });
  box(p.g, [.11, .1, .012], best ? '#6b274a' : '#7d6b56', [.09, 1.12, .172], { rot: [-.12, .2, 0] }); p.on = specs(p.head); p.on.position.y = .025; p.off = group(p.g); p.off.position.set(.095, 1.185, .188); p.off.scale.setScalar(.42); for (const y of [0, .012]) add(p.off, new THREE.TorusGeometry(.075, .012, 8, 24), flat('#15151d'), [y * 2, y, y], { scale: [1, .8, 1] });
  p.specs = on => { p.on.visible = on; p.off.visible = !on; }; p.specs(false); return p;
};
export const aunty = g => { // violet sari, big bun, red bindi
  const c = '#6f5a9c', h = '#2b2022', p = put(g, { skin: '#c98e62', top: c, legs: c, hair: h }); add(p.g, new THREE.CylinderGeometry(.18, .3, .62, 24), c, [0, .68, 0], { scale: [1, 1, .85] }); limb(p.g, [-.17, 1.32, .09], [.19, .86, .2], .058, '#cbbfe2'); limb(p.g, [-.17, 1.3, -.03], [-.15, .9, -.2], .055, '#cbbfe2'); ball(p.head, .115, h, [0, .12, -.24]); ball(p.head, .017, RED, [0, .115, .172], { noInk: true }); for (const s of [-1, 1]) ball(p.head, .018, '#e2b84a', [s * .185, -.07, .03]); return p;
};
export const uncle = g => { const p = put(g, { skin: '#d0a077', top: '#5f7f96', legs: '#5b5148', hair: '#77747a', moustache: true, balding: true }); collar(p, '#f1efe8'); add(p.g, new THREE.SphereGeometry(.2, 24, 18), '#5f7f96', [0, .92, .05], { scale: [1.05, .9, .95] }); return p; };
export const milkman = g => { // white kurta, red gamcha round the head, two steel cans
  const p = put(g, { skin: '#9a6540', top: '#e9e4d6', legs: '#e9e4d6', hair: '#1d1a1c', moustache: true }); add(p.g, new THREE.CylinderGeometry(.18, .25, .4, 24), '#e9e4d6', [0, .78, 0], { scale: [1, 1, .82] }); add(p.head, new THREE.TorusGeometry(.165, .05, 14, 30), '#b8483e', [0, .13, -.02], { rot: [P2 - .12, 0, 0] }); add(p.head, new THREE.TorusGeometry(.14, .045, 14, 30), '#c85a4c', [0, .19, -.03], { rot: [P2 + .15, .1, 0] }); ball(p.head, .13, '#b8483e', [0, .2, -.03], { scale: [1, .6, 1] }); return p;
};
export const can = g => { const m = group(g); cyl(m, .12, .14, .3, '#b9c2cc', [0, .15, 0]); cyl(m, .07, .12, .08, '#a5aeb9', [0, .34, 0]); cyl(m, .085, .085, .04, '#cfd6de', [0, .4, 0]); add(m, new THREE.TorusGeometry(.09, .009, 8, 20, Math.PI), '#6d7480', [0, .4, 0]); return m; };

/* ---------- the lane: one place, one angle, one big sign ---------- */
const door = (g, x, z, c, s) => { box(g, [.08, 2.05, .95], '#6b4a34', [x, 1.02, z]); box(g, [.1, 1.92, .8], c, [x - s * .01, .98, z]); for (const y of [.55, 1.4]) box(g, [.115, .6, .55], c, [x - s * .01, y, z]); };
const window_ = (g, x, y, z, s) => { box(g, [.08, .95, .8], '#f0e8d6', [x, y, z]); const p = box(g, [.1, .8, .64], flat('#8fb7c6'), [x - s * .005, y, z]); for (const d of [-.16, 0, .16]) box(g, [.12, .8, .02], '#f0e8d6', [x - s * .01, y, z + d]); return p; };
export const lane = () => {
  const g = set(), H = ['#d9b99a', '#b9c8bd', '#cdb9c6', '#c9c2a4'], H2 = ['#b8c5cf', '#dcc3a8', '#c3cfb4', '#d3b6ac']; g.panes = [];
  box(g, [3.9, .1, 28], '#a9a296', [0, -.05, 0]); for (let i = -8; i < 15; i++) box(g, [3.8, .006, .015], '#938c80', [0, .003, 3.4 - i * .8], { noInk: true }); for (const s of [-1, 1]) box(g, [.22, .05, 28], '#8b857a', [s * 1.72, .02, 0]);
  for (const s of [-1, 1]) for (let i = -2; i < 4; i++) { const z = 2.6 - i * 3, x = s * 2.0, h = [5.4, 4.6, 5.8, 4.4][(i + 4 + (s > 0)) % 4]; box(g, [.3, h, 2.96], (s < 0 ? H : H2)[(i + 4) % 4], [x, h / 2, z], { id: .2 + .13 * ((i + 4) % 4) + (s > 0 ? .06 : 0) }); box(g, [.36, .12, 3], '#efe6d2', [x, h, z]); box(g, [.34, .1, 2.98], '#efe6d2', [x, 2.75, z]); const f = x - s * .16; door(g, f, z + .75, ['#5f8a80', '#8a5a3c', '#6f7fa6', '#8f5a56'][(i + 4 + (s > 0) * 2) % 4], s); g.panes.push(window_(g, f, 1.5, z - .65, s), window_(g, f, 3.6, z - .5, s), window_(g, f, 3.6, z + .7, s)); if ((i + 4) % 2 === (s > 0 ? 1 : 0)) { box(g, [.6, .07, 1.5], '#c9b79b', [f - s * .2, 2.86, z + .1]); for (let k = 0; k < 7; k++) limb(g, [f - s * .46, 2.9, z - .55 + k * .22], [f - s * .46, 3.35, z - .55 + k * .22], .011, '#5a5148'); limb(g, [f - s * .46, 3.36, z - .6], [f - s * .46, 3.36, z + .82], .016, '#5a5148'); } }
  g.sky = add(g, new THREE.PlaneGeometry(30, 20), flat('#bfe0ea'), [0, 6, -14], { noInk: true }); add(g, new THREE.PlaneGeometry(30, 20), g.sky.material, [0, 6, 14], { noInk: true, rot: [0, Math.PI, 0] }); box(g, [2.2, 3.6, .4], '#b9b0bd', [-.7, 1.8, 11.4]); box(g, [1.4, 4.4, .4], '#cdbba0', [1.1, 2.2, 11.6]); for (const [x, w, h, c] of [[-1.3, 1.6, 3.4, '#cdbba0'], [.6, 2, 4.2, '#b9b0bd']]) box(g, [w, h, .4], c, [x, h / 2, -11.4]);
  for (const [y0, y1, z] of [[4.6, 4.2, -2.6], [4.4, 4.75, -4.4], [4.9, 4.5, -6]]) { let q; for (let i = 0; i <= 8; i++) { const k = i / 8, n = [-1.85 + 3.7 * k, y0 + (y1 - y0) * k - .3 * Math.sin(Math.PI * k), z]; if (q) limb(g, q, n, .009, '#3a3640'); q = n; } } // wires
  const s = group(g); s.position.set(-1.38, 0, -2.4); s.rotation.y = .15; for (const z of [-.4, .4]) add(s, new THREE.TorusGeometry(.17, .05, 12, 28), '#2a2c33', [0, .2, z], { rot: [0, P2, 0] }); box(s, [.24, .3, .5], '#7fa3a8', [0, .5, -.25]); box(s, [.24, .1, .5], '#3a3034', [0, .7, -.2]); box(s, [.26, .5, .08], '#7fa3a8', [0, .55, .32], { rot: [-.2, 0, 0] }); box(s, [.22, .06, .4], '#7fa3a8', [0, .28, .1]); limb(s, [-.22, .95, .28], [.22, .95, .28], .018, '#2a2c33'); // a scooter
  g.banner = group(g); g.banner.position.set(0, 3.91, -.6); const cloth = box(g.banner, [2.4, 1.74, .02], YELLOW, [0, -.87, 0]); quad(cloth, 2.4, 1.74, BANNER, [0, 0, .012]); for (const x of [-1.2, 1.2]) for (const y of [0, -1.74]) limb(g, [x, 3.91 + y, -.6], [x * 1.55, 3.91 + y + (y ? -.06 : .22), -.6], .01, '#efe9da');
  g.night = on => { g.sky.material.color.set(on ? '#1b2340' : '#bfe0ea'); g.panes.forEach((p, i) => p.material.color.set(on ? i % 5 === 1 ? '#ffd98a' : '#2a3350' : '#8fb7c6')); }; return g;
};

export const ladder = g => { const m = group(g); for (const s of [-1, 1]) limb(m, [s * .2, 0, 0], [s * .17, 2.5, 0], .022, '#8a6b45'); for (let i = 0; i < 8; i++) limb(m, [-.19, .25 + i * .29, 0], [.19, .25 + i * .29, 0], .016, '#a5834f'); return m; };
export const laddoo = g => ball(g, .05, '#f0a63a', [0, 0, 0]);
export const sheet = (g, w, h, tex) => { const m = box(g, [w, h, .006], CREAM, [0, 0, 0]); quad(m, w, h, tex, [0, 0, .005]); return m; };
export const CV = paint(420, 560, c => { c.fillStyle = CREAM; c.fillRect(0, 0, 420, 560); text(c, 'CV', 210, 190, 190, RED, 'center'); text(c, 'Golu', 210, 290, 90, INK, 'center'); c.fillStyle = '#c8c3b6'; for (let i = 0; i < 4; i++) c.fillRect(50, 350 + i * 46, 320 - 70 * (i % 2), 14); });
export const BILL = paint(420, 1200, c => { c.fillStyle = CREAM; c.fillRect(0, 0, 420, 1200); text(c, 'Doodh', 210, 110, 100, RED, 'center'); text(c, '3 saal', 210, 220, 100, INK, 'center'); c.fillStyle = '#9aa7b5'; for (let i = 0; i < 19; i++) { c.fillRect(44, 280 + i * 46, 150 + 50 * R(i), 13); c.fillRect(290, 280 + i * 46, 80, 13); } });
const sheetHead = (c, s) => { c.fillStyle = RED; c.fillRect(0, 0, 1000, 130); text(c, s, 500, 94, 80, '#fff', 'center'); };
export const CAL = paint(1000, 1550, (c, w, h, { ring = 0, count = 0 } = {}) => { // from today to the interview
  c.fillStyle = CREAM; c.fillRect(0, 0, w, h); sheetHead(c, 'Is hafte'); ['Ravivaar', 'Somvaar', 'Mangalvaar', 'Budhvaar', 'Guruvaar', 'Shukravaar'].forEach((d, i) => { const y = 250 + i * 136; c.fillStyle = '#dcd5c4'; c.fillRect(50, y + 40, 900, 4); text(c, d, 80, y, 82, i === 5 ? RED : INK, 'left', i === 5 ? 800 : 700); if (!i) text(c, 'Aaj', 905, y, 66, TEAL, 'right'); else if (count * 5 >= i - .5) { c.fillStyle = i === 5 ? RED : '#b9c7cf'; c.beginPath(); c.arc(860, y - 28, 48, 0, 7); c.fill(); text(c, i, 860, y, 72, '#fff', 'center'); } });
  if (ring > 0) { c.strokeStyle = RED; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.ellipse(310, 902, 288, 76, -.03, -2.4, -2.4 + 6.5 * ring); c.stroke(); } if (count > .9) { card(c, 150, 1220, 700, 220, RED, 50); text(c, '5 din', 500, 1382, 150, '#fff', 'center'); }
});
const ISHA = { skin: '#d9a57c', hair: '#2a1c1e', top: '#c77f8c', old: false, girl: true };
const tile = (c, f, x, y, w, h, name, bg, o) => { c.save(); c.beginPath(); c.roundRect(x, y, w, h, 24); c.clip(); c.fillStyle = bg; c.fillRect(x, y, w, h); face(c, x + w / 2, y + h * .5, h * .33, { ...f, ...o }); if (f === SF) { c.fillStyle = HAIRC; c.beginPath(); c.ellipse(x + w / 2 + h * .06, y + h * .25, h * .22, h * .09, .12, 0, 7); c.fill(); } c.fillStyle = 'rgba(15,15,15,.8)'; c.font = font(44); c.fillRect(x, y + h - 62, c.measureText(name).width + 36, 62); text(c, name, x + 18, y + h - 16, 44, '#fff'); c.restore(); };
export const SCR = paint(1000, 1600, (c, w, h, { step = 0, now = 0, title = 0, what = 0, talk = 0, q = 0, a = 0, b = 0 } = {}) => { // the caption lies over y 1010 to 1190
  const calm = i => ({ shut: (now + i * .8) % 3.1 < .12 });
  if (step === 0) { c.fillStyle = '#fff8e6'; c.fillRect(0, 0, w, h); card(c, 370, 36, 260, 74, RED, 18); text(c, 'LIVE CLASS', 500, 90, 42, '#fff', 'center'); c.globalAlpha = title; jiti(c, 220, 140, 560, 590); text(c, 'Jiti AI Academy', 500, 846, 108, INK, 'center'); c.globalAlpha = what; text(c, 'Digital marketing, AI ke saath', 500, 938, 60, TEAL, 'center'); c.globalAlpha = 1; tile(c, SF, 24, 1210, 468, 340, 'Sonu', '#cfd9c6', calm(0)); tile(c, ISHA, 508, 1210, 468, 340, 'Isha', '#b9c4d6', calm(1)); return; }
  if (step === 1) { c.fillStyle = '#17191f'; c.fillRect(0, 0, w, h); text(c, 'Mock interview', 500, 96, 80, '#fff', 'center'); tile(c, ISHA, 60, 140, 880, 860, 'Isha: interviewer', '#b9c4d6', { talk, calm: true }); tile(c, SF, 60, 1210, 880, 350, 'Sonu', '#cfd9c6', { down: b, calm: true, shut: false }); return; }
  c.fillStyle = '#efe7da'; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.fillRect(0, 0, w, 140); text(c, 'AI', 50, 104, 90, '#fff'); if (q > 0) { c.globalAlpha = q; card(c, 270, 180, 680, 150, '#d5f3c4', 40); text(c, 'Fail ad matlab?', 310, 282, 80); c.globalAlpha = 1; }
  if (a > 0) { c.globalAlpha = Math.min(1, a * 6); card(c, 50, 370, 900, 600, '#fff', 40); c.globalAlpha = 1; const L = ['Jise sab', 'dekhein, par', 'samjhe koi nahi.']; let left = Math.round(a * L.join('').length); L.forEach((l, i) => { text(c, l.slice(0, Math.max(0, left)), 95, 530 + i * 160, 108, i === 2 ? RED : INK); left -= l.length; }); }
});
export const SAYS = paint(1000, 420, (c, w, h, { horn = 0 } = {}) => { // what reached Papa's ear
  c.clearRect(0, 0, w, h); card(c, 14, 14, 972, 300, INK, 60); card(c, 28, 28, 944, 272, '#fff', 50); c.fillStyle = INK; c.beginPath(); c.moveTo(420, 300); c.lineTo(560, 300); c.lineTo(500, 408); c.fill(); text(c, 'Papa,', 66, 205, 80); text(c, 'lag gaya.', 604, 205, 80); c.save(); c.translate(436, 172); c.rotate(-.12 + .05 * Math.sin(horn * 30)); c.fillStyle = RED; c.beginPath(); for (let i = 0; i < 20; i++) { const r = i % 2 ? 92 : 134; c.lineTo(r * 1.12 * Math.cos(i * Math.PI / 10), r * .92 * Math.sin(i * Math.PI / 10)); } c.fill(); text(c, 'PONN!', 0, 22, 64, '#fff', 'center'); c.restore();
});

/* ---------- other places ---------- */
export const home = () => { // Sonu's room
  const g = set(); box(g, [5, 3, .1], '#cdd3e0', [0, 1.45, -1.5]); for (const s of [-1, 1]) box(g, [.1, 3, 4.6], '#bcc4d4', [s * 1.7, 1.45, .7]); box(g, [5, .1, 5], '#a9785a', [0, -.05, .8]); box(g, [5, .1, .05], '#8a5a3c', [0, .05, -1.43]);
  box(g, [.8, 1.0, .06], '#f6f1e4', [-.85, 1.75, -1.44]); g.win = box(g, [.68, .88, .07], flat('#bfe2ee'), [-.85, 1.75, -1.435]); box(g, [.02, .88, .08], '#f6f1e4', [-.85, 1.75, -1.43]);
  box(g, [1.0, .04, .42], '#8a5a3c', [.9, .78, -1.2]); for (const x of [.45, 1.35]) box(g, [.05, .76, .38], '#754a31', [x, .39, -1.2]); [['#b3473e', 0], ['#4f7a68', 1], ['#c9a05c', 2]].forEach(([c, i]) => box(g, [.3, .05, .22], c, [.75, .825 + i * .052, -1.2], { rot: [0, .1 * i, 0] })); cyl(g, .045, .04, .12, '#5f7f96', [1.2, .86, -1.2]); for (const s of [-1, 1]) limb(g, [1.2 + s * .01, .9, -1.2], [1.2 + s * .035, 1.06, -1.2], .006, s > 0 ? RED : PEN);
  box(g, [1.0, .7, .04], '#7a5a3c', [.75, 1.8, -1.44]); quad(g, .92, .62, paint(920, 620, c => { c.fillStyle = '#efe6d2'; c.fillRect(0, 0, 920, 620); [['CV', '#fff', 60, 60], ['Ads', '#ffe3d6', 480, 50], ['AI', '#dff0e4', 90, 330], ['Class', '#dfe8f5', 500, 330]].forEach(([s, col, x, y], i) => { c.save(); c.translate(x, y); c.rotate(.05 * (i % 2 ? 1 : -1)); c.fillStyle = col; c.fillRect(0, 0, 350, 230); text(c, s, 175, 150, 96, INK, 'center'); c.restore(); }); }), [.75, 1.8, -1.415]); return g;
};
export const road = () => { // a bus, an auto and their horns
  const g = set(); box(g, [16, .1, 9], '#6d7078', [0, -.05, -1]); box(g, [16, .16, 1.6], '#b9b3a6', [0, .03, .5]); box(g, [16, 6, .1], '#cdb99c', [0, 3, -5]); for (let i = -4; i < 5; i++) { box(g, [1.5, 1.9, .1], ['#8fa7a0', '#b98f7a', '#9aa7c0'][(i + 6) % 3], [i * 1.8, .95, -4.92]); box(g, [1.7, .4, .5], ['#3f6fb0', '#a63d2f', '#2f8a86'][(i + 6) % 3], [i * 1.8, 2.2, -4.75], { rot: [.3, 0, 0] }); }
  g.bus = group(g); box(g.bus, [4.4, 2.2, 1.4], '#b8453c', [0, 1.5, 0]); box(g.bus, [4.42, .14, 1.42], '#efe6d2', [0, 1.35, 0]); for (let i = 0; i < 5; i++) box(g.bus, [.66, .6, 1.44], flat('#cfe6ee'), [-1.65 + i * .82, 2.0, 0]); for (const x of [-1.4, 1.4]) cyl(g.bus, .36, .36, 1.46, '#24262e', [x, .36, 0], { rot: [P2, 0, 0] });
  g.auto = group(g); box(g.auto, [1.3, .55, .9], '#3f7a4f', [0, .62, 0]); box(g.auto, [1.2, .12, .92], '#2a2c33', [-.05, 1.6, 0]); for (const x of [-.55, .5]) box(g.auto, [.05, .75, .85], '#2a2c33', [x, 1.22, 0]); for (const x of [-.45, .5]) cyl(g.auto, .2, .2, .94, '#24262e', [x, .2, 0], { rot: [P2, 0, 0] }); return g;
};
export const press = () => { // the shop that prints banners. g.out(0..1) rolls one out
  const g = set(); box(g, [7, 5, .1], '#c9d3dc', [0, 2.4, -1.6]); box(g, [7, .1, 6], '#8d97a5', [0, -.05, .6]); box(g, [2.9, .42, .7], '#4b5568', [0, 2.75, -.7]); box(g, [2.9, .06, .72], '#2f8a86', [0, 2.6, -.7]); for (const s of [-1, 1]) box(g, [.22, 2.6, .6], '#3b4456', [s * 1.35, 1.3, -.75]);
  const geo = new THREE.PlaneGeometry(2.4, 1.74), m = add(g, geo, flat('#fff', { map: BANNER }), [0, 0, -.38], { noInk: true }), back = box(g, [2.44, 1, .01], YELLOW, [0, 0, -.4]); g.out = k => { k = Math.max(.01, k); m.scale.y = k; m.position.y = 2.55 - .87 * k; back.scale.y = 1.76 * k; back.position.y = m.position.y; const u = geo.attributes.uv; for (let i = 0; i < 4; i++) u.setY(i, i < 2 ? k : 0); u.needsUpdate = true; }; return g;
};
