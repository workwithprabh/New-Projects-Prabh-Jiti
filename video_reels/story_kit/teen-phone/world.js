// People, places and papers of the ad "Teen phone". Gold is kept for Papa's pen.
import { THREE, HAIR, clamp, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, R, set, group, quad, put } from '../look.js';
import { papa, jiti, home } from '../do-tiffin/world.js';
import { font, text, card, face } from '../recorded-call/world.js';
export { papa };
export const GOLD = '#ffc527', TEAL = '#2f8a86', RED = '#b3261e', INK = '#141414', CREAM = '#fffdf6';
const id = { id: HAIR }, RIYA = { skin: '#d0996e', hair: '#241a20', top: '#7d6bb0', old: false, girl: true };

/* ---------- people ---------- */
export const riya = g => { const hair = '#241a20', p = put(g, { skin: '#d0996e', top: '#7d6bb0', legs: '#3a4a63', hair }); // lavender kurta, open hair
  ball(p.head, .175, hair, [0, -.05, -.1], { ...id, scale: [1.1, 1.3, .7] }); for (const s of [-1, 1]) { ball(p.head, .1, hair, [s * .075, .2, .03], { ...id, scale: [1.05, .62, .8] }); limb(p.head, [s * .185, .06, -.04], [s * .185, -.25, -.02], .042, hair, id); ball(p.head, .015, '#cfd6df', [s * .2, -.08, .05]); }
  p.head.children.filter(m => m.geometry?.parameters.depth === .03).forEach(b => b.scale.set(.75, .4, .8)); return p; };

/* ---------- who is on the phone: a round picture beside it ---------- */
const WHO = [{ skin: '#d9a57c', hair: '#1d1a1c', top: '#c9571c', wall: '#f0b48a' }, { skin: '#a87048', hair: '#2a2526', top: '#3f5f8a', wall: '#a9c0dc' }, { skin: '#c98e62', hair: '#2a2526', top: TEAL, wall: '#cfe6df' }, { skin: '#d0a077', hair: '#3a2420', top: '#59637a', wall: '#d9d3c4' }];
export const bubble = (g, i, name) => {
  const b = group(g), tex = paint(600, 600, (c, w, h, { talk = 0, shut = false, grin = 0 } = {}) => {
    const o = WHO[i]; c.save(); c.beginPath(); c.arc(300, 300, 292, 0, 7); c.fillStyle = '#fff'; c.fill(); c.beginPath(); c.arc(300, 300, 270, 0, 7); c.clip(); c.fillStyle = o.wall; c.fillRect(0, 0, 600, 600); face(c, 300, 300, 200, { ...o, old: false, talk, shut, calm: !grin });
    if (grin && talk < .1) { c.fillStyle = '#fff'; c.strokeStyle = '#3a1518'; c.lineWidth = 7; c.beginPath(); c.arc(300, 372, 52, 0, Math.PI); c.closePath(); c.fill(); c.stroke(); }
    if (i < 3) { c.strokeStyle = INK; c.lineWidth = 20; c.beginPath(); c.arc(300, 285, 176, Math.PI * 1.05, -Math.PI * .05); c.stroke(); c.fillStyle = INK; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(300 + s * 160, 312, 26, 48, 0, 0, 7); c.fill(); } c.lineWidth = 10; c.beginPath(); c.moveTo(140, 345); c.quadraticCurveTo(160, 440, 236, 430); c.stroke(); } c.restore(); });
  cyl(b, .24, .24, .012, '#ffffff', [0, 0, -.012], { rot: [P2, 0, 0] }); quad(b, .48, .48, tex, [0, 0, .001]);
  if (name) { const w = name.length * .029 + .05; box(b, [w, .085, .012], INK, [0, -.245, .012]); quad(b, w, .085, paint(Math.round(w * 1600), 136, (c, W) => { c.fillStyle = INK; c.fillRect(0, 0, W, 136); text(c, name, W / 2, 96, 80, '#fff', 'center'); }), [0, -.245, .02]); }
  b.show = (k, o) => { b.visible = k > .02; b.scale.setScalar(Math.max(.02, k)); if (b.visible) tex.redraw(o); }; b.show(0); return b;
};

/* ---------- Papa's list: 1000 x 1400, lies on the table ---------- */
export const ROW = [360, 500, 640], WORDY = [[96, 850], [545, 850], [96, 990], [545, 990]], WORDS = ['Seekhna', 'CV', 'Profile', 'Interview'];
const hand = (c, s, x, y, size) => { c.fillStyle = '#23409a'; c.textAlign = 'left'; c.font = `700 ${size}px Kalam`; c.fillText(s, x, y); };
export const zig = [[90, 505], [760, 440], [110, 485], [770, 470], [120, 460], [740, 505]]; // how he crosses out the second one
export const along = (pts, k) => { const n = (pts.length - 1) * clamp(k, 0, .9999), i = Math.floor(n), f = n - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; };
export const ring = a => [495 + 440 * Math.cos(-2.2 + 6.6 * a), 606 + (74 - 6 * a) * Math.sin(-2.2 + 6.6 * a)];
export const LIST = paint(1000, 1400, (c, w, h, { a = 0, b = 0, words = [0, 0, 0, 0], loop = 0 } = {}) => {
  c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.fillStyle = '#c4d5ea'; for (let y = 250; y < 1380; y += 135) c.fillRect(0, y + 125, w, 4); c.fillStyle = '#e3a9a0'; c.fillRect(66, 0, 4, h); for (let i = 0; i < 12; i++) { c.fillStyle = '#d8d2c0'; c.beginPath(); c.arc(60 + i * 80, 26, 12, 0, 7); c.fill(); }
  hand(c, 'Naukri pakki hai?', 96, 190, 118); c.fillStyle = RED; c.fillRect(96, 212, 800, 9); ['1. Institute A', '2. Institute B', '3. Jiti AI Academy'].forEach((s, i) => hand(c, s, 96, ROW[i], 100));
  WORDS.forEach((s, i) => { const k = words[i]; if (!k) return; hand(c, '- ' + s.slice(0, Math.ceil(k * s.length)), ...WORDY[i], 88); });
  c.strokeStyle = '#1b2f78'; c.lineCap = c.lineJoin = 'round'; c.lineWidth = 17; if (a > 0) { c.beginPath(); c.moveTo(80, 335); c.lineTo(80 + 680 * a, 335 - 18 * a); c.stroke(); } if (b > 0) { c.beginPath(); c.moveTo(...zig[0]); for (let i = 1; i <= 40; i++) c.lineTo(...along(zig, b * i / 40)); c.stroke(); }
  if (loop > 0) { c.beginPath(); for (let i = 0; i <= 50; i++) c[i ? 'lineTo' : 'moveTo'](...ring(loop * i / 50)); c.stroke(); }
});
export const desk = () => { const g = set(); box(g, [3, .05, 3], '#8a5a3c', [0, .62, 0]); for (let i = -6; i < 7; i++) box(g, [.008, .004, 3], '#754a31', [i * .23, .646, 0], { noInk: true }); box(g, [.52, .02, .72], '#e8e2d0', [.004, .655, .004]); quad(g, .5, .7, LIST, [0, .668, 0], { rot: [-P2, 0, 0] }); return g; };
export const pen = g => { const p = group(g); limb(p, [0, .03, 0], [0, .25, 0], .0105, GOLD); add(p, new THREE.ConeGeometry(.0105, .034, 16), '#22262f', [0, .013, 0], { rot: [Math.PI, 0, 0] }); box(p, [.006, .07, .006], '#d99f12', [0, .22, .013]); return p; }; // its tip is at 0, 0, 0
export const pad = g => { const m = box(g, [.3, .02, .42], '#e8e2d0', [0, 0, 0]); quad(m, .29, .41, LIST, [0, .013, 0], { rot: [-P2, 0, Math.PI] }); return m; };

/* ---------- their room ---------- */
const CERT = paint(900, 640, c => { c.fillStyle = '#f3ead2'; c.fillRect(0, 0, 900, 640); c.strokeStyle = '#8a6b3c'; c.lineWidth = 16; c.strokeRect(24, 24, 852, 592); text(c, 'CERTIFICATE', 450, 140, 92, '#8a6b3c', 'center'); c.save(); c.beginPath(); c.rect(80, 200, 270, 320); c.clip(); c.fillStyle = '#b9cfd9'; c.fillRect(80, 200, 270, 320); face(c, 215, 355, 120, { skin: '#c98e62', hair: '#1d1a1c', top: '#59637a', old: false }); c.restore(); text(c, 'Bhaiya', 400, 310, 116); text(c, '4 saal pehle', 400, 410, 70, '#6b7280', 'left', 700);
  c.fillStyle = 'rgba(150,138,112,.34)'; c.fillRect(0, 0, 900, 640); for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(120,108,86,${.1 + .16 * R(i)})`; c.beginPath(); c.ellipse(900 * R(i + 9), 640 * R(i + 40) ** .5, 40 + 60 * R(i + 3), 12 + 16 * R(i + 7), 0, 0, 7); c.fill(); } // dust
  c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + i * Math.PI / 10; c.beginPath(); c.moveTo(900, 0); c.lineTo(900 + 230 * Math.cos(a), 230 * Math.sin(a)); c.stroke(); } for (let r = 50; r < 230; r += 42) { c.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + i * Math.PI / 10; c[i ? 'lineTo' : 'moveTo'](900 + r * Math.cos(a), r * Math.sin(a)); } c.stroke(); } }); // and a cobweb
export const room = () => { const g = home(); g.when(-1); g.plates.visible = false; g.children.filter(m => m.position.x === 1.25 && m.position.y === 1.9).forEach(m => m.visible = false); box(g, [.84, .62, .04], '#6d4630', [1.2, 1.86, -1.63], { rot: [0, 0, -.05] }); quad(g, .76, .54, CERT, [1.2, 1.86, -1.603], { rot: [0, 0, -.05] }); return g; };

/* ---------- what the academy does ---------- */
export const CLASS = paint(1000, 1600, (c, w, h, { now = 0, ai = 0 } = {}) => { // caption lies over y 760 to 930
  c.fillStyle = '#17191f'; c.fillRect(0, 0, w, h); jiti(c, 24, 20, 952, 720, 24); card(c, 48, 44, 300, 84, RED, 18); text(c, 'LIVE CLASS', 198, 103, 46, '#fff', 'center'); card(c, 48, 640, 190, 80, 'rgba(15,15,15,.8)', 14); text(c, 'Jiti', 143, 700, 60, '#fff', 'center');
  const F = [RIYA, { skin: '#a87048', hair: '#1d1a1c', top: '#4f7a68', old: false }, { skin: '#c98e62', hair: '#3a2420', top: '#e6ddc8', old: false }, { skin: '#d9a57c', hair: '#1d1a1c', top: '#c77f8c', old: false, girl: true }, { skin: '#c98e62', hair: '#2a2526', top: '#8fb8e8', old: false }, { skin: '#a87048', hair: '#241a20', top: '#9ac0a4', old: false, girl: true }];
  F.forEach((f, i) => { const x = 24 + (i % 3) * 322, y = 960 + Math.floor(i / 3) * 190; c.save(); c.beginPath(); c.roundRect(x, y, 308, 176, 18); c.clip(); c.fillStyle = ['#5b6f8f', '#7a5a68', '#80704e', '#4f7a68', '#5f5a86', '#8f6a5a'][i]; c.fillRect(x, y, 308, 176); face(c, x + 154, y + 88 + 3 * Math.sin(now * 3 + i), 72, { ...f, shut: (now + i * .7) % 3.1 < .12 }); c.restore(); });
});
export const CV = paint(740, 1000, (c, w, h, { k = 0 } = {}) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); text(c, 'CV', 50, 140, 130); text(c, 'Riya', 50, 226, 80, '#6b7280', 'left', 700); c.save(); c.beginPath(); c.rect(490, 40, 200, 210); c.clip(); c.fillStyle = '#cfe0e6'; c.fillRect(490, 40, 200, 210); face(c, 590, 150, 80, RIYA); c.restore();
  [['Apna business', 'online laayi', 270], ['Google ads', 'khud chalaye', 424], ['Meta ads', 'AI ke saath', 700]].forEach(([a, b, y], i) => { const q = clamp(k * 3 - i); if (!q) { c.strokeStyle = '#c8c3b6'; c.lineWidth = 6; c.setLineDash([18, 14]); c.strokeRect(50, y, 640, 142); c.setLineDash([]); return; } c.globalAlpha = q; card(c, 50, y, 640, 142, i % 2 ? '#f1ece0' : '#e3efe9', 24); text(c, a, 80, y + 62, 58); text(c, b, 80, y + 122, 50, TEAL); c.globalAlpha = 1; }); }); // the caption lies between the second and the third
export const strip = g => { // the word Papa writes down, over the picture of what it means
  const s = group(g), tex = paint(900, 190, (c, w, h, { word = '', k = 0 } = {}) => { c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.fillStyle = '#c4d5ea'; c.fillRect(0, 152, w, 4); c.fillStyle = '#e3a9a0'; c.fillRect(50, 0, 4, h); hand(c, '- ' + word.slice(0, Math.ceil(k * word.length)), 84, 136, 132); }); box(s, [.46, .0971, .004], '#e8e2d0', [0, 0, -.004]); quad(s, .46, .0971, tex, [0, 0, .001]); s.write = (word, k) => tex.redraw({ word, k }); return s;
};
export const city = () => { // three offices. One of them has a free place
  const g = set(); box(g, [16, .1, 12], '#b9b3a6', [0, -.05, 0]); add(g, new THREE.PlaneGeometry(34, 16), flat('#bfe2ee'), [0, 6, -5], { noInk: true }); for (let i = 0; i < 9; i++) box(g, [1.1, 3.4 + 1.6 * R(i + 4), .3], ['#a9c4d2', '#b9cfd9', '#9dbccc'][i % 3], [-4.6 + i * 1.15, 1.6, -4], { noInk: true });
  g.b = [[-.86, 2.5, '#c3a48c'], [0, 3.0, '#d5dbe2'], [.86, 2.65, '#a9b7a0']].map(([x, h, col], n) => { box(g, [.8, h, .8], col, [x, h / 2, -1.6]); for (let i = 0; i < 3; i++) for (let j = 0; j < Math.floor((h - 1.25) / .42); j++) box(g, [.17, .26, .03], flat(R(i + j * 3 + n * 7) > .6 ? '#fff3cf' : '#7fa6ba'), [x - .25 + i * .25, 1.42 + j * .42, -1.19]); box(g, [.42, .74, .03], '#3a4456', [x, .37, -1.19]); const d = box(g, [.36, .68, .03], flat('#9cc6da'), [x, .35, -1.175]);
    const off = paint(480, 160, c => { c.fillStyle = '#6b7280'; c.fillRect(0, 0, 480, 160); text(c, 'OFFICE', 240, 112, 92, '#cfd6df', 'center'); }), on = paint(480, 160, c => { c.fillStyle = TEAL; c.fillRect(0, 0, 480, 160); text(c, 'Jagah hai', 240, 112, 92, '#fff', 'center'); }); box(g, [.76, .26, .05], '#3a4456', [x, 1.0, -1.17]); const a = quad(g, .72, .24, off, [x, 1.0, -1.14]), b = quad(g, .72, .24, on, [x, 1.0, -1.139]); return { x, door: d, lit: k => { a.visible = k < .5; b.visible = k >= .5; d.material.color.set(k >= .5 ? '#fff3cf' : '#9cc6da'); } }; });
  g.cv = box(g, [.3, .405, .008], flat(CREAM), [0, 0, 0]); quad(g.cv, .3, .405, CV, [0, 0, .006]); return g;
};
export const hall = () => { // outside an interview room
  const g = set(); box(g, [5, 4.4, .1], '#dfe4ea', [0, 2.2, -1.6]); box(g, [5, .1, 4], '#8f98a6', [0, -.05, .2]); box(g, [5, .14, .05], '#7d8795', [0, .07, -1.53]); box(g, [1.0, 2.2, .06], '#5d4634', [.42, 1.1, -1.55]); g.glow = box(g, [.84, 2.04, .05], flat('#fff0b8'), [.42, 1.03, -1.505]); g.swing = group(g); g.swing.position.set(.84, 0, -1.455); box(g.swing, [.84, 2.04, .05], '#a8764a', [-.42, 1.03, 0]); ball(g.swing, .035, '#cfd6df', [-.75, 1.0, .05]);
  quad(g.swing, .7, .2, paint(700, 200, c => { c.fillStyle = CREAM; c.fillRect(0, 0, 700, 200); text(c, 'INTERVIEW', 350, 136, 108, INK, 'center'); }), [-.42, 1.55, .03]); box(g, [.5, .05, .46], '#7d8fb5', [-.42, .325, -1.05]); box(g, [.5, .5, .05], '#7d8fb5', [-.42, .72, -1.28]); for (const x of [-.63, -.21]) for (const z of [-1.24, -.86]) limb(g, [x, 0, z], [x, .32, z], .018, '#3a4048'); g.file = box(g, [.24, .32, .025], '#a63d2f', [0, 0, 0]); return g;
};
export const CARD = paint(1080, 1920, (c, w, h, { price = 0, day = 0, time = 0, cta = 0, foot = 'Kahani banayi hui hai. Naukri ki guarantee nahi.' } = {}) => {
  c.fillStyle = '#0f0f0f'; c.fillRect(0, 0, w, h); jiti(c, 290, 250, 500, 560, 36); text(c, 'Jiti AI Academy', 540, 920, 100, '#fff8e6', 'center'); text(c, 'Digital marketing, AI ke saath', 540, 990, 50, '#fff8e6', 'center', 700);
  const pop = (k, y, f) => { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 1.5); c.translate(540, y); c.scale(.8 + .2 * k, .8 + .2 * k); f(); c.restore(); };
  pop(price, 1160, () => { card(c, -400, -100, 800, 200, GOLD, 40); text(c, '₹299 live demo', 0, 34, 100, INK, 'center'); }); pop(day, 1345, () => text(c, 'Saturday, 12 baje', 0, 0, 86, '#fff8e6', 'center')); pop(time, 1420, () => text(c, 'Google Meet par', 0, 0, 52, '#fff8e6', 'center', 700));
  pop(time, 1520, () => { card(c, -430, -46, 860, 84, '#23302f', 42); text(c, 'Course: pehle hafte mein poori fee wapas', 0, 10, 40, '#fff', 'center', 700); }); pop(cta, 1610, () => { card(c, -260, -52, 520, 104, '#fff8e6', 52); text(c, 'Abhi book kijiye', 0, 17, 52, INK, 'center'); }); text(c, foot, 540, cta ? 1712 : 1620, 34, '#b9b3a6', 'center', 700);
});
