// People and places of "Do Tiffin". Gold is kept for the tiffin.
import { THREE, HAIR, clamp, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { V, P2, R, set, group, quad, put } from '../look.js';
export const GOLD = '#ffc527';
const font = (n, w = 800) => `${w} ${n}px Jakarta`;

/* ---------- people ---------- */
export const rohan = g => { const p = put(g, { skin: '#c98e62', top: '#8fb8e8', legs: '#3b4256', hair: '#1d1a1c', shoe: '#5d4634' }); collar(p, '#a9caf0'); for (const [x, y, z, r] of [[-.1, .24, .03, .072], [.01, .275, .04, .08], [.11, .235, .02, .068], [-.05, .3, -.07, .08], [.08, .3, -.08, .08]]) ball(p.head, r, '#1d1a1c', [x, y, z], { id: HAIR }); return p; }; // curls
export const papa = (g, o) => { // white ironed shirt, pen in the pocket, grey at the sides, moustache
  const p = put(g, { skin: '#bd8556', top: '#f1efe8', legs: '#6a5a48', hair: '#67646b', moustache: true, glasses: true, shoe: '#4a382c', ...o }); collar(p, '#ffffff'); for (const [x, y, z, q] of [[-.09, .27, 0, .095], [.05, .29, .0, .1], [.12, .25, -.03, .08], [-.02, .3, -.13, .11]]) ball(p.head, q, '#67646b', [x, y, z], { id: HAIR }); for (const s of [-1, 1]) ball(p.head, .05, '#98959b', [s * .152, .05, .012], { scale: [.6, 1.3, .8], id: HAIR });
  box(p.g, [.1, .1, .012], '#dcd9cf', [.09, 1.12, .172], { rot: [-.12, .2, 0] }); limb(p.g, [.1, 1.12, .19], [.1, 1.2, .18], .009, '#2a4fb0'); return p;
};
export const mummy = g => { // teal suit, maroon dupatta, bun, bindi
  const p = put(g, { skin: '#d0996e', top: '#2f8a86', legs: '#e6ddc8', hair: '#2b2022' });
  add(p.g, new THREE.CylinderGeometry(.17, .29, .52, 24), '#2f8a86', [0, .72, 0], { scale: [1, 1, .85] }); limb(p.g, [-.18, 1.3, .1], [.2, .82, .19], .048, '#8e2f45'); limb(p.g, [-.18, 1.28, -.02], [-.16, .95, -.2], .042, '#8e2f45');
  ball(p.head, .1, '#2b2022', [0, .02, -.25]); ball(p.head, .015, '#b3261e', [0, .115, .172], { noInk: true }); for (const s of [-1, 1]) ball(p.head, .017, '#cfd6df', [s * .185, -.07, .03]); return p;
};
export const boss = (g, top, hair, o = {}) => { const p = put(g, { skin: '#d0a077', top, legs: '#2f333d', hair, ...o }); collar(p, '#ffffff'); limb(p.g, [0, 1.27, .17], [0, 1.02, .2], .022, o.tie || '#7c2f3b'); return p; };
export function collar(p, c) { for (const s of [-1, 1]) limb(p.g, [s * .02, 1.27, .165], [s * .085, 1.335, .105], .02, c); for (let i = 0; i < 3; i++) ball(p.g, .009, flat('#6b7280'), [0, 1.2 - i * .1, .176 + .004 * i], { noInk: true }); }

/* ---------- things ---------- */
export const tiffin = (g, big = 1) => { // round tiers, clip and handle. t.lid(0..1) lifts the top
  const t = group(g), r = .105 * big, h = .075 * big; for (let i = 0; i < 3; i++) { cyl(t, r, r, h, GOLD, [0, h * (i + .5), 0]); cyl(t, r * 1.05, r * 1.05, .012, '#d99f12', [0, h * (i + 1), 0]); }
  const top = group(t); cyl(top, r * 1.02, r * 1.05, .035 * big, GOLD, [0, 0, 0]); add(top, new THREE.TorusGeometry(.055 * big, .011 * big, 8, 24, Math.PI), '#8b6a16', [0, .015 * big, 0]);
  for (const s of [-1, 1]) box(t, [.014, h * 3.1, .035 * big], '#d99f12', [s * r * 1.06, h * 1.5, 0]);
  const food = group(t); cyl(food, r * .9, r * .9, .01, '#e9dcc0', [0, h * 3 + .012, 0]); for (let i = 0; i < 11; i++) limb(food, [r * .62 * Math.cos(i * 2.4) * R(i + 3) ** .5, h * 3 + .03, r * .62 * Math.sin(i * 2.4) * R(i + 3) ** .5], [r * .62 * Math.cos(i * 2.4) * R(i + 3) ** .5 + .025 * big, h * 3 + .038, r * .62 * Math.sin(i * 2.4) * R(i + 3) ** .5 + .02 * (i % 3 - 1)], .011 * big, i % 4 ? '#4f8f3c' : '#7a5a2c');
  t.lid = k => { top.position.set(-.26 * big * k, h * 3 + .018 * big - (h * 3) * k + .16 * big * Math.sin(Math.PI * k), .02 * k); food.visible = k > .02; }; t.lid(0); return t;
};
export const note = (p, n, w = .2) => { const m = box(p, [w, w * .46, .005], n === 500 ? '#b9bda9' : '#dbe3a0', [0, 0, 0]); quad(m, w, w * .46, paint(400, 184, c => { c.fillStyle = n === 500 ? '#a9ad97' : '#c9d482'; c.fillRect(14, 14, 372, 156); c.fillStyle = '#39402f'; c.font = font(104); c.textAlign = 'center'; c.fillText('₹' + n, 200, 130); }), [0, 0, .004]); return m; };
const JITI = new Image(); JITI.src = new URL('../jiti.jpg', import.meta.url).href; await JITI.decode(); // Jiti's real photo, from the landing page: only cropped, never redrawn
export const jiti = (c, x, y, w, h, r = 22) => { const k = Math.max(w / JITI.width, h / JITI.height), a = w / k, b = h / k; c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); c.drawImage(JITI, (JITI.width - a) / 2, 0, a, b, x, y, w, h); c.restore(); };
const slip = (p, w, lines, seed, photo) => { // a page torn from a kitchen notebook, in Mummy's handwriting, with her turmeric thumb on it
  const m = box(p, [w, w * .62, .003], '#fffdf6', [0, 0, 0]); quad(m, w, w * .62, paint(800, 496, c => {
    c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 800, 496); c.fillStyle = '#c4d5ea'; for (let y = 96; y < 480; y += 84) c.fillRect(0, y, 800, 4); c.fillStyle = '#e3a9a0'; c.fillRect(64, 0, 4, 496);
    c.fillStyle = '#e2a21b'; for (let i = 0; i < 26; i++) { c.globalAlpha = .16 + .3 * R(i + seed); c.beginPath(); c.ellipse(712 + 62 * (R(i * 3 + seed) - .5), 84 + 88 * (R(i * 5 + seed) - .5), 26, 19, .5, 0, 7); c.fill(); } c.globalAlpha = 1;
    c.fillStyle = '#23409a'; c.textAlign = 'left'; lines.forEach(([s, size, y]) => { c.font = `700 ${size}px Kalam`; c.save(); c.translate(96, y); c.rotate(-.025); c.fillText(s, 0, 0); c.restore(); });
    if (photo) { c.save(); c.translate(664, 318); c.rotate(.05); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(-111, -139, 230, 290); c.fillStyle = '#fff'; c.fillRect(-115, -143, 230, 286); jiti(c, -103, -131, 206, 262, 0); c.fillStyle = 'rgba(240,222,160,.85)'; c.fillRect(-42, -164, 84, 34); c.restore(); } // cut out and taped on
  }), [0, 0, .003]); return m;
};
export const slip1 = (p, w) => slip(p, w, [['Jiti AI', 120, 170], ['Academy', 112, 284], ['Digital marketing,', 52, 370], ['AI ke saath', 58, 440]], 3, true);
export const slip2 = (p, w) => slip(p, w, [['Aaj saath', 120, 200], ['mein khaana.', 108, 330]], 40);
export const phone = (p, tex) => { const m = box(p, [.16, .31, .018], '#16181f', [0, 0, 0]); if (tex) quad(m, .145, .29, tex, [0, 0, .011]); box(m, [.055, .075, .008], '#343844', [.042, .105, -.012]); for (const y of [.085, .122]) ball(m, .012, '#0d0e12', [.042, y, -.016]); return m; };
export const AD = paint(580, 1160, c => {
  c.fillStyle = '#fff'; c.fillRect(0, 0, 580, 1160); c.fillStyle = '#2f8a86'; c.fillRect(0, 0, 580, 470); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = font(74); c.fillText('Hisaab', 290, 150); c.fillText('ki tension?', 290, 240); c.font = font(46, 700); c.fillText('GST, salary, bills', 290, 350);
  c.fillStyle = '#141414'; c.font = font(68); c.fillText('25 saal ka', 290, 610); c.fillText('experience', 290, 690); c.fillStyle = '#2f8a86'; c.beginPath(); c.roundRect(80, 800, 420, 130, 40); c.fill(); c.fillStyle = '#fff'; c.font = font(56); c.fillText('Call karein', 290, 884); c.fillStyle = '#777'; c.font = font(36, 700); c.fillText('Aapke shehar mein', 290, 1030);
});
const RING = paint(580, 1160, c => { c.fillStyle = '#143b36'; c.fillRect(0, 0, 580, 1160); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = font(70); c.fillText('Naya', 290, 330); c.fillText('customer', 290, 420); c.font = font(44, 700); c.fillText('calling', 290, 510); c.fillStyle = '#2fae66'; c.beginPath(); c.arc(290, 880, 105, 0, 7); c.fill(); });
const QUIET = paint(580, 1160, c => { c.fillStyle = '#1b2230'; c.fillRect(0, 0, 580, 1160); c.fillStyle = '#e8ecf5'; c.textAlign = 'center'; c.font = font(150); c.fillText('4:10', 290, 380); c.font = font(46, 700); c.fillText('No missed calls', 290, 500); });
const CHAT = n => paint(580, 1160, c => { // he borrows from a friend
  c.fillStyle = '#efe7da'; c.fillRect(0, 0, 580, 1160); c.fillStyle = '#143b36'; c.fillRect(0, 0, 580, 130); c.fillStyle = '#fff'; c.font = font(52); c.fillText('Aman', 150, 84); c.fillStyle = '#c98e62'; c.beginPath(); c.arc(80, 66, 40, 0, 7); c.fill();
  const say = (y, h, mine, lines) => { c.fillStyle = mine ? '#d5f3c4' : '#fff'; c.beginPath(); c.roundRect(mine ? 90 : 24, y, 466, h, 28); c.fill(); c.fillStyle = '#141414'; c.font = font(50); lines.forEach((l, i) => c.fillText(l, mine ? 122 : 56, y + 68 + i * 62)); };
  say(165, 170, true, ['Kiraya bharna hai.', 'Udhaar dega?']); if (n > 0) say(360, 105, false, ['Bhej diya.']); if (n > 1) say(490, 105, false, ['Office kaisa hai?']);
});
export const screens = { AD, RING, QUIET, CHAT: [CHAT(0), CHAT(1), CHAT(2)] };
export const ledger = g => { const m = box(g, [.44, .3, .02], '#a32a2a', [0, 0, 0]); quad(m, .42, .28, paint(840, 560, c => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 840, 560); c.strokeStyle = '#d8a9a0'; c.lineWidth = 5; for (const x of [250, 420, 670]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 560); c.stroke(); } c.fillStyle = '#2a4fb0'; c.font = font(40, 700); for (let i = 0; i < 7; i++) for (const x of [30, 450]) { c.fillRect(x, 58 + i * 72, 130 + 50 * R(i + x), 9); c.fillText(String(Math.round(120 + 8800 * R(i * 3 + x))), x + 232, 72 + i * 72); } }), [0, 0, .012]); return m; };
export function klass(c, { now = 0, ticks = 0, hand = 0, name = 'Rohan', hero, title = 'Pehla ad', steps = ['Customer kaun?', 'AI se draft', 'Khud sahi karo', 'Chalao, seekho'] } = {}) { // the live class: Jiti teaches, the steps get ticked off, ten students move, one raises a hand. hero(x, y) draws the first tile
  const card = (x, y, w, h, color, r) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }, text = (s, x, y, size, color = '#141414', w) => { c.fillStyle = color; c.font = font(size, w); c.textAlign = 'left'; c.fillText(s, x, y); };
  c.fillStyle = '#17191f'; c.fillRect(0, 0, 1000, 640); card(24, 24, 580, 408, '#fff8e6', 0); text(title, 66, 112, 62); card(456, 52, 120, 52, '#b3261e', 14); text('LIVE', 477, 90, 32, '#fff');
  steps.forEach((q, i) => { const y = 190 + i * 70, k = clamp((ticks - i) * 3); if (Math.floor(ticks) === i) card(46, y - 46, 536, 64, '#dfe6f5', 14); text((i + 1) + '. ' + q, 66, y, 40, '#141414', 700); if (k > 0) { c.strokeStyle = '#23935a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(497, y - 16); c.lineTo(514, y); if (k > .4) c.lineTo(514 + 38 * k, y - 38 * k); c.stroke(); } });
  jiti(c, 620, 24, 356, 408, 0); c.fillStyle = 'rgba(15,15,15,.8)'; c.fillRect(620, 372, 116, 60); text('Jiti', 640, 416, 46, '#fff');
  for (let i = 0; i < 10; i++) { const x = 24 + (i % 5) * 192, y = 446 + Math.floor(i / 5) * 95, u = x + 13, z = y - 8, n = 4 * Math.sin(now * (1.3 + .17 * i) + i * 2), nod = 3 * Math.sin(now * 3 + i); c.save(); c.beginPath(); c.rect(x, y, 184, 88); c.clip(); c.fillStyle = ['#5b6f8f', '#7a5a68', '#4f7a68', '#80704e', '#5f5a86', '#7a5a68', '#4f7a68', '#5f5a86', '#5b6f8f', '#80704e'][i]; c.fillRect(x, y, 184, 88);
    if (i === 0 && hero) hero(u + 79 + n, z + 52 + nod); else { const skin = ['#c98e62', '#d9a57c', '#a87048'][i % 3]; c.fillStyle = skin; c.beginPath(); c.arc(u + 79 + n, z + 50 + nod, 25, 0, 7); c.fill(); c.fillStyle = '#1d1a1c'; c.beginPath(); c.arc(u + 79 + n, z + 44 + nod, 27, Math.PI, 0); c.fill(); c.fillStyle = ['#8fb8e8', '#e6ddc8', '#c77f8c'][i % 3]; c.fillRect(u + 45 + n * .5, z + 78, 68, 30); if (i === 5) { c.fillStyle = skin; c.beginPath(); c.arc(u + 130, z + 96 - 58 * hand, 13, 0, 7); c.fill(); c.fillRect(u + 123, z + 98 - 58 * hand, 14, 70); } }
    if (i === 0) { c.fillStyle = 'rgba(15,15,15,.75)'; c.fillRect(x, y + 58, 78, 30); text(name, x + 8, y + 81, 24, '#fff'); } c.restore(); }
}
export const CLASS = paint(1000, 640, (c, w, h, s) => klass(c, s));
export const DRAFT = paint(1000, 640, (c, w, h, { cut = 1, fix = 1 } = {}) => { // AI writes, he crosses it out and writes his own
  c.fillStyle = '#fffdf8'; c.fillRect(0, 0, 1000, 640); c.fillStyle = '#141414'; c.beginPath(); c.roundRect(40, 36, 250, 74, 20); c.fill(); c.fillStyle = '#fff'; c.font = font(40); c.fillText('AI draft', 78, 88);
  c.fillStyle = '#8b8b8b'; c.font = font(62); c.fillText("India's No. 1", 50, 210); c.fillText('accountant!', 50, 285); c.strokeStyle = '#b3261e'; c.lineWidth = 10; [190, 265].forEach((y, i) => { const k = clamp(cut * 2 - i); if (!k) return; c.beginPath(); c.moveTo(40, y + 4); c.lineTo(40 + 480 * k, y + 4 - 12 * k); c.stroke(); });
  c.globalAlpha = fix; c.fillStyle = '#2f8a86'; c.font = font(40); c.fillText('Rohan ne badla:', 50, 380); c.fillStyle = '#141414'; c.font = font(76); c.fillText('25 saal ka', 50, 480); c.fillText('experience', 50, 570); c.globalAlpha = 1;
  c.fillStyle = '#e3efe9'; c.beginPath(); c.roundRect(640, 130, 310, 420, 28); c.fill(); c.fillStyle = '#bd8556'; c.beginPath(); c.arc(795, 270, 72, 0, 7); c.fill(); c.fillStyle = '#56535a'; c.beginPath(); c.arc(795, 252, 76, Math.PI, 0); c.fill(); c.fillRect(765, 296, 60, 14); c.fillStyle = '#f1efe8'; c.fillRect(705, 350, 180, 120); c.fillStyle = '#2f8a86'; c.fillRect(680, 490, 230, 36);
});
export const laptop = g => { const l = group(g); box(l, [.44, .02, .3], '#aeb4bf', [0, 0, 0]); box(l, [.38, .004, .14], '#4b5160', [0, .012, -.04], { noInk: true }); const s = group(l); s.position.set(0, .01, -.15); s.rotation.x = -.22; box(s, [.46, .31, .014], '#2a2e38', [0, .16, 0]); const a = quad(s, .43, .275, CLASS, [0, .16, .009]), b = quad(s, .43, .275, DRAFT, [0, .16, .009]); l.show = n => { a.visible = n === 0; b.visible = n === 1; }; l.show(0); return l; };
export const pigeon = g => { const p = group(g); ball(p, .075, '#8c93a3', [0, .1, 0], { scale: [.8, .85, 1.35] }); const h = group(p); ball(h, .042, '#6d7488', [0, .19, .085]); ball(h, .044, '#4f8a7c', [0, .155, .07], { scale: [1, .7, 1] }); limb(h, [0, .188, .12], [0, .183, .15], .008, '#d8a23a'); for (const s of [-1, 1]) { ball(h, .008, flat('#d2512e'), [s * .036, .2, .1], { noInk: true }); limb(p, [s * .025, .05, 0], [s * .025, 0, .01], .008, '#c2685a'); } box(p, [.07, .02, .1], '#5e6576', [0, .1, -.12], { rot: [.25, 0, 0] }); p.peck = k => { h.rotation.x = 1.1 * k; h.position.set(0, .06 * k, .03 * k); }; return p; };

/* ---------- places ---------- */
export function bench(g, x = 0, z = 0, yaw = 0) { const b = group(g); b.position.set(x, 0, z); b.rotation.y = yaw; for (let i = 0; i < 3; i++) box(b, [1.75, .04, .12], '#9a6338', [0, .325, -.12 + i * .14]); for (let i = 0; i < 2; i++) box(b, [1.75, .11, .035], '#9a6338', [0, .56 + i * .17, -.27 - .02 * i]); for (const s of [-1, 1]) { box(b, [.05, .32, .42], '#3a4048', [s * .74, .16, 0]); limb(b, [s * .74, .3, -.22], [s * .74, .85, -.31], .022, '#3a4048'); } return b; }
const tree = (g, x, z, h, c) => { cyl(g, .1, .15, h, '#7a5637', [x, h / 2, z]); for (const [a, b, d, r] of [[0, .3, 0, .75], [-.5, .05, .1, .55], [.5, .1, -.1, .58], [.1, .75, 0, .5]]) ball(g, r, c, [x + a, h + b, z + d], { id: .4 + (x * .07 + z * .03) % .1 }); };
function skyline(p, wet, yaw, far) { // sky, offices, trees and bushes on one side. The offices are behind the boy who has none
  const g = group(p), leaf = wet ? '#4c7358' : '#5fa45c'; g.rotation.y = yaw; g.position.set(-Math.sin(yaw) * far, 0, -Math.cos(yaw) * far);
  add(g, new THREE.PlaneGeometry(30, 14), flat(wet ? '#8e9cab' : '#bfe2ee'), [0, 5, -7], { noInk: true });
  for (let i = 0; i < 9; i++) { const h = 2.4 + 2.8 * R(i + 2 + far * 9), x = -6.5 + i * 1.65; box(g, [1.35, h, .3], wet ? ['#74808d', '#7f8a96'][i % 2] : ['#a9c4d2', '#b9cfd9', '#9dbccc'][i % 3], [x, h / 2, -6.4], { noInk: true }); for (let j = 0; j < Math.floor(h / .5) - 1; j++) for (let k = 0; k < 3; k++) box(g, [.2, .22, .02], flat(wet ? (R(i * 9 + j * 3 + k + far) > .84 ? '#ffe2a0' : '#a5b0ba') : '#dcecf2'), [x - .4 + k * .4, .7 + j * .5, -6.24], { noInk: true }); }
  tree(g, -2.6, -3.2, 1.7, leaf); tree(g, 2.5, -3.7, 2.1, wet ? '#456a52' : '#4f9554'); tree(g, .5, -5, 1.6, leaf); for (let i = 0; i < 9; i++) ball(g, .34 + .14 * R(i), wet ? '#476b50' : '#68ad5f', [-4.6 + i * 1.15, .12, -2.5 - .5 * R(i + 4)], { id: .33 });
}
function outdoors(wet) {
  const g = set();
  box(g, [24, .1, 24], wet ? '#587a5b' : '#86bd6b', [0, -.05, 0]); box(g, [24, .012, 1.9], wet ? '#8b8275' : '#dcc09a', [0, .004, .55], { noInk: true });
  skyline(g, wet, 0, 0); skyline(g, wet, Math.PI, 1.3); skyline(g, wet, P2, 1.6); skyline(g, wet, -P2, 1.6);
  for (let i = 0; i < 26; i++) limb(g, [-3 + 6 * R(i), 0, -2 + 1.1 * R(i + 30)], [-3 + 6 * R(i) + .02, .09, -2 + 1.1 * R(i + 30)], .01, wet ? '#3f6649' : '#4f9554').userData.id = 0;
  return g;
}
export const park = () => { const g = outdoors(false); bench(g); return g; };
export function rain(g, n = 90, w = 5) { const m = flat('#e4f1fb', { transparent: true, opacity: .5 }), d = [...Array(n)].map(() => add(g, new THREE.BoxGeometry(.008, .32, .008), m, [0, 0, 0], { noInk: true })); return (t, clear = () => false) => d.forEach((q, i) => { const y = 4.2 - ((t * 6.5 + R(i) * 4.4) % 4.4); q.position.set((R(i + 50) - .5) * w, y, -2.4 + 4.6 * R(i + 90)); q.visible = !clear(q.position); }); }
export const wetPark = () => { const g = outdoors(true); bench(g); for (const [x, z, r] of [[-.75, .7, .5], [.7, 1.1, .65], [1.6, .4, .4]]) quad(g, r * 2, r * 1.1, paint(300, 160, c => { c.fillStyle = 'rgba(190,212,228,.85)'; c.beginPath(); c.ellipse(150, 80, 146, 76, 0, 0, 7); c.fill(); }), [x, .02, z], { rot: [-P2, 0, 0] }); return g; };
export function shed() { // a tin roof on four posts
  const g = outdoors(true); bench(g);
  box(g, [3.3, .02, 2.6], '#9b9388', [0, .01, 0]); for (const x of [-1.5, 1.5]) for (const z of [-1.1, 1.1]) limb(g, [x, 0, z], [x, 2.35, z], .045, '#54606b');
  const r = group(g); r.position.y = 2.42; r.rotation.x = .1; box(r, [3.6, .05, 3], '#8a5a4a', [0, 0, 0]); for (let i = 0; i < 13; i++) box(r, [.06, .05, 3], '#774b3d', [-1.68 + i * .28, -.03, 0]); return g;
}
export const CAL = [paint(300, 360, d => cal(d, '21')), paint(300, 360, d => cal(d, '1'))];
function cal(c, n) { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 300, 360); c.fillStyle = '#b3261e'; c.fillRect(0, 0, 300, 84); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = font(44); c.fillText('TAAREEKH', 150, 58); c.fillStyle = '#141414'; c.font = font(210); c.fillText(n, 150, 290); }
export function home() {
  const g = set(), wall = '#c9dccb'; box(g, [4.4, 3, .1], wall, [0, 1.45, -1.7]); for (const s of [-1, 1]) box(g, [.1, 3, 4], '#b9d0bd', [s * 2.15, 1.45, .2]); box(g, [4.4, .1, 4.4], '#b5795a', [0, -.05, .3]); box(g, [4.4, .1, 4.4], flat('#f2efe2'), [0, 2.95, .3]); box(g, [4.3, .1, .05], '#8a5a3c', [0, .05, -1.63]);
  for (let i = -5; i < 6; i++) box(g, [.012, .006, 4], '#9c6549', [i * .42, .003, .2], { noInk: true }); for (let i = -4; i < 6; i++) box(g, [4.3, .006, .012], '#9c6549', [0, .003, i * .42], { noInk: true });
  box(g, [.95, .85, .06], '#f6f1e4', [-1.25, 1.75, -1.63]); const win = box(g, [.83, .73, .07], flat('#24344f'), [-1.25, 1.75, -1.625]); for (const s of [-1, 0, 1]) box(g, [.025, .73, .09], '#f6f1e4', [-1.25 + s * .24, 1.75, -1.62]); for (const s of [-1, 1]) box(g, [.22, 1.05, .05], '#8e2f45', [-1.25 + s * .55, 1.7, -1.57]);
  box(g, [.62, .5, .04], '#6d4630', [1.25, 1.9, -1.63]); quad(g, .53, .41, paint(530, 410, c => { c.fillStyle = '#cfe0e6'; c.fillRect(0, 0, 530, 410); for (const [x, k, t, h] of [[150, 1, '#f1efe8', '#56535a'], [380, 1, '#2f8a86', '#2b2022'], [265, .72, '#8fb8e8', '#1d1a1c']]) { const y = k < 1 ? 250 : 170; c.fillStyle = t; c.beginPath(); c.ellipse(x, y + 170 * k, 92 * k, 110 * k, 0, 0, 7); c.fill(); c.fillStyle = '#c98e62'; c.beginPath(); c.arc(x, y, 58 * k, 0, 7); c.fill(); c.fillStyle = h; c.beginPath(); c.arc(x, y - 10 * k, 61 * k, Math.PI, 0); c.fill(); } }), [1.25, 1.9, -1.605]);
  const cals = CAL.map(t => quad(g, .34, .41, t, [.2, 1.95, -1.64])); limb(g, [0, 2.9, .1], [0, 2.55, .1], .008, '#22242c'); add(g, new THREE.ConeGeometry(.2, .16, 24, 1, true), toon('#b3563e', { side: THREE.DoubleSide }), [0, 2.5, .1]); ball(g, .06, flat('#fff0b8'), [0, 2.42, .1]);
  g.table = group(g); box(g.table, [1.5, .05, .72], '#8a5a3c', [0, .62, 0]); for (const x of [-.66, .66]) for (const z of [-.28, .28]) box(g.table, [.06, .6, .06], '#754a31', [x, .3, z]); const plates = group(g.table); for (const [x, z] of [[-.45, .02], [.45, .02]]) { cyl(plates, .15, .12, .02, '#d5dbe2', [x, .66, z]); for (let i = 0; i < 2; i++) cyl(plates, .09, .09, .012, '#e3bd85', [x - .03, .678 + i * .012, z]); cyl(plates, .045, .035, .045, '#d5dbe2', [x + .08, .69, z - .06]); cyl(plates, .038, .038, .005, '#c06a2c', [x + .08, .713, z - .06]); } cyl(plates, .04, .035, .12, '#cfe3ea', [0, .7, .1]); g.plates = plates;
  g.when = (n, night = true) => { cals.forEach((c, i) => c.visible = i === n); win.material.color.set(night ? '#24344f' : '#cfeaf5'); }; g.when(0); return g;
}
export function office() {
  const g = set(); box(g, [4.4, 3, .1], '#dfe4ea', [0, 1.45, -1.7]); for (const s of [-1, 1]) box(g, [.1, 3, 4], '#cfd6de', [s * 2.15, 1.45, .2]); box(g, [4.4, .1, 4.4], '#7d8795', [0, -.05, .3]); box(g, [4.4, .1, 4.4], flat('#f4f6f8'), [0, 2.95, .3]);
  box(g, [1.7, 1.1, .06], '#ffffff', [-.75, 1.85, -1.63]); box(g, [1.6, 1, .07], flat('#bcd9e8'), [-.75, 1.85, -1.625]); for (let i = 0; i < 9; i++) box(g, [1.6, .05, .08], '#f3f5f7', [-.75, 1.42 + i * .11, -1.6]);
  quad(g, .62, .62, paint(400, 400, c => { c.fillStyle = '#3b4256'; c.fillRect(0, 0, 400, 400); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = font(62); c.fillText('WE ARE', 200, 180); c.fillText('HIRING', 200, 255); }), [.95, 1.85, -1.64]); cyl(g, .13, .1, .26, '#eceff3', [1.6, .13, -1.3]); for (let i = 0; i < 8; i++) limb(g, [1.6, .25, -1.3], [1.6 + .3 * Math.sin(i * .8), .95 + .12 * (i % 3), -1.3 + .2 * Math.cos(i * .8)], .03, '#4f9554');
  g.desk = group(g); box(g.desk, [1.7, .05, .75], '#b98d68', [0, .63, 0]); box(g.desk, [1.6, .55, .04], '#a37a58', [0, .33, .3]); return g;
}
export const cv = p => { const m = box(p, [.27, .37, .008], flat('#fffdf6'), [0, 0, 0]); for (const [z, r] of [[.006, 0], [-.006, Math.PI]]) quad(m, .27, .37, paint(270, 370, c => { c.fillStyle = '#141414'; c.font = font(64); c.fillText('CV', 24, 72); c.fillStyle = '#c8c3b6'; c.fillRect(170, 22, 76, 84); for (let i = 0; i < 5; i++) c.fillRect(24, 188 + i * 30, 222, 9); c.fillStyle = '#b3261e'; c.font = font(33); c.fillText('Experience: 0', 22, 152); }), [0, 0, z], { rot: [0, r, 0] }); return m; };
