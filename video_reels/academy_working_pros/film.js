// The cartoon half of the working-people ad "Send", seen through the employee's eyes; we see him from outside twice, in the same place.
// The ad half (cards, captions) is in scene.html. Times are seconds of voice_mayank.mp3.
import { ramp, flat, add, box, ball, limb, paint, THREE } from '../story_kit/kit.js';
import { film, me, mine, gaze, mix, mix3, wave, P2, group, quad, put, HOME, NIGHT, OFFICE, MORNING } from '../story_kit/look.js';
import { boss, mummy, laptop, home, office } from '../story_kit/do-tiffin/world.js';
const on = (t, a, b = a + .5) => ramp(t, a, b), wink = (t, k = 0) => (t + 1 + k * 1.3) % 3.1 < .13;
const said = (t, ...spans) => spans.some(([a, b]) => t > a && t < b) ? .2 + .6 * Math.abs(wave(t * 11)) : 0;
const font = (n, w = 800) => `${w} ${n}px Jakarta`, only = (all, ...who) => all.forEach(g => g.visible = who.includes(g));
const text = (c, s, x, y, n, color = '#141414', align = 'left', w) => { c.fillStyle = color; c.font = font(n, w); c.textAlign = align; c.fillText(s, x, y); };
const pill = (c, x, y, w, h, color, r = 30) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };

/* ---------- what he holds: the phone with the letter (the story's object) and the salary slip ---------- */
const MAIL = paint(690, 960, (c, w, h, { glow = 0, saved = 0 } = {}) => {
  c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); text(c, 'New email', 44, 84, 52); text(c, '✕', 610, 84, 46, '#999');
  text(c, 'To: Boss', 44, 180, 44, '#666', 'left', 700); c.fillStyle = '#e8e8e8'; c.fillRect(44, 212, 602, 4); text(c, 'Resignation letter', 44, 290, 58); c.fillStyle = '#e8e8e8'; c.fillRect(44, 324, 602, 4);
  ['Dear Sir,', '2 saal kaam karne ke', 'baad main apni job se', 'resign kar raha hoon.'].forEach((s, i) => text(c, s, 44, 410 + i * 66, 46, '#333', 'left', 700));
  if (saved) { pill(c, 44, 676, 602, 100, '#25a244', 50); text(c, 'Draft saved ✓', 345, 744, 52, '#fff', 'center'); }
  c.strokeStyle = '#141414'; c.lineWidth = 6; pill(c, 40, 808, 330, 118, saved ? '#ffc527' : '#fff', 59); c.stroke(); text(c, 'Save draft', 205, 884, 50, '#141414', 'center');
  if (glow > 0) pill(c, 402 - 10 * glow, 808 - 10 * glow, 248 + 20 * glow, 118 + 20 * glow, 'rgba(215,38,30,.28)', 70); pill(c, 402, 808, 248, 118, saved ? '#efb1ad' : '#d7261e', 59); text(c, 'Send', 526, 886, 56, '#fff', 'center');
});
const SLIP = paint(860, 600, (c, w, h, m = 1) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); text(c, 'Salary slip', 46, 96, 58, '#777'); text(c, 'Month ' + m, 814, 96, 58, '#141414', 'right'); c.fillStyle = '#d9d4c6'; c.fillRect(46, 136, 768, 5); text(c, '₹15,000', 430, 370, 168, m > 20 ? '#d7261e' : '#141414', 'center'); for (let i = 0; i < 2; i++) { c.fillStyle = '#ddd8cb'; c.fillRect(46, 480 + i * 44, 768 - 220 * i, 14); } });
const FONE = group(me); box(FONE, [.372, .51, .02], '#16181f', [0, 0, 0]); quad(FONE, .345, .48, MAIL, [0, 0, .012]);
const PAY = group(me); box(PAY, [.44, .307, .006], flat('#fffdf6'), [0, 0, 0]); quad(PAY, .44, .307, SLIP, [0, 0, .005]);
const arms = () => { const n = me.children.length, f = mine({ sleeve: '#4f6bed', cuff: '#7a90f2', skin: '#b97f55' }); return { f, own: me.children.slice(n) }; };
const TAP = arms(), GRIP = arms(), hold = (o = {}) => { FONE.visible = PAY.visible = false; TAP.f(o); TAP.own.forEach(m => m.visible = true); GRIP.own.forEach(m => m.visible = false); };
// k: 0 = the thumb waits beside the phone, 1 = just above Send, 2 = on Save draft; low: phone down, out of sight
const TIP = [[.12, -.2], [.086, -.172], [-.046, -.166]];
function phone(t, k, low = 0, shake = 0) {
  const a = Math.min(1, Math.floor(k)), f = mix3(TIP[a], TIP[a + 1], k - a), x = f[0] + shake * .004 * wave(t * 46), y = f[1] + .003 * wave(t * 2.9) - .62 * low, d = k > 1 ? .1 : .085;
  hold({ l: [x + d, y - .115, .06], thumb: [d, .115, .02] }); GRIP.f({ r: [-.185, -.2 - .62 * low, .03], thumb: [.045, .04, .04] }); // two pairs of arms: one taps, one grips
  [TAP, GRIP].forEach((a, i) => a.own.forEach((m, j) => m.visible = i ? j > 4 : j < 5)); FONE.visible = true; FONE.scale.setScalar(.87); FONE.position.set(0, -.01 - .62 * low, .02); FONE.rotation.z = .008 * wave(t * 1.4);
}

/* ---------- people and places ---------- */
const O = office(); O.children.filter(m => m.geometry?.parameters.width === .62).forEach(m => m.visible = false); // no hiring poster in the boss's room
const sir = boss(O, '#59637a', '#4a4548', { moustache: true, skin: '#c08a5c', tie: '#b3563e' }), YEAR = [1, 2].map(n => { const m = box(O, [.66, .72, .03], '#fffdf6', [.7, 1.78, -1.58]); quad(m, .64, .7, paint(400, 440, c => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 400, 440); c.fillStyle = '#b3261e'; c.fillRect(0, 0, 400, 130); text(c, 'SAAL', 200, 92, 84, '#fff', 'center'); text(c, String(n), 200, 385, 270, '#141414', 'center'); }), [0, 0, .017]); m.scale.setScalar(.8); return m; });
box(O.desk, [.34, .07, .24], '#6d7f9c', [-.58, .69, .05]); box(O.desk, [.3, .05, .22], '#e6ddc8', [-.57, .75, .05]);
const seat = (t, o) => sir.pose({ sit: 1, at: [.02, .06, -.62], look: [0, .05], brow: .5, mood: 'smile', shut: wink(t, 1), l: [.16, .98, .34], r: [-.16, .98, .34], ...o });
const year = n => YEAR.forEach((y, i) => y.visible = i === n - 1);
function hook(t) { // the letter, the thumb, and behind the phone the man it is for
  O.desk.position.z = .05; year(2); seat(t, { look: [.4, -.2], head: [.05, .3, 0] }); MAIL.redraw({ glow: .5 + .5 * wave(t * 7) });
  const go = on(t, 2.2, 2.9), stop = on(t, 4.45, 4.7), low = on(t, 5.35, 5.8); phone(t, go * (1 - stop), low, t > 4.5 ? Math.max(0, 1 - (t - 4.5) / .8) : 0);
}
let month = 0;
function slip(t) { // the months run, the amount does not
  year(1); seat(t, { look: [0, -.1] }); const m = Math.round(1 + 23 * on(t, 6.2, 8.0)), up = on(t, 5.55, 6.0) * (1 - on(t, 8.45, 8.75)); if (m !== month) SLIP.redraw(month = m);
  const y = -.08 - .6 * (1 - up) + (t < 8 ? .006 * Math.abs(wave(t * 14)) : 0); hold({ l: [.235, y - .13, .03], r: [-.235, y - .13, .03], thumb: [.05, .05, .04] }); PAY.visible = true; PAY.position.set(0, y, .02);
}
const line = (n, a, b) => t => { year(n); const k = said(t, [a, b]), w = on(t, a, a + .3); seat(t, { talk: k, mood: k ? undefined : 'smile', head: [0, .08 * wave(t * 2.4), .05 * wave(t * 3)], r: mix3([-.16, .98, .34], [-.3 + .03 * wave(t * 9), 1.24, .3], w) }); hold({ l: [.2, -.42, 0], r: [-.2, -.42, 0] }); };

const H = home(), maa = mummy(H), NAMES = [['Kiraya', '#2f8a86'], ['Ration', '#4f7a3c'], ['Bijli', '#b8860b'], ['Mobile', '#b3261e']], LAP = laptop(H);
const BILL = NAMES.map(([n, col]) => { const b = group(H); box(b, [.25, .006, .27], '#fffdf6', [0, 0, 0]); quad(b, .25, .27, paint(400, 432, c => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 400, 432); c.fillStyle = col; c.fillRect(0, 0, 400, 150); text(c, n, 200, 104, 88, '#fff', 'center'); c.fillStyle = '#c8c3b6'; for (let k = 0; k < 3; k++) c.fillRect(44, 200 + k * 46, 312 - 60 * (k % 2), 14); text(c, 'BAAKI', 200, 400, 62, '#d7261e', 'center'); }), [0, .005, 0], { rot: [-P2, 0, 0] }); return b; });
const houseAll = [maa.g, LAP, ...BILL], house = (night, ...who) => { only(houseAll, ...who); H.when(1, night); H.plates.visible = false; H.table.position.set(0, 0, .3); };
const worry = t => maa.pose({ sit: 1, at: [0, -.04, -.72], look: [0, mix(-.7, .1, on(t, 14.3, 14.7))], brow: 1, mood: 'sad', shut: wink(t, 2), head: [.12 * (1 - on(t, 14.3, 14.7)), 0, .06], l: [.14, .97, .34], r: [-.14, .97, .34] });
const drop = (t, n = BILL.length) => BILL.forEach((b, i) => { const k = on(t, 13.5 + i * .3, 13.75 + i * .3); b.visible = k > 0 && i < n; b.scale.setScalar(.85); b.position.set(i % 2 ? .125 : -.125, .66 + (i < 2 ? 0 : .012) + .5 * (1 - k), i < 2 ? .4 : .57); b.rotation.set(.32, [.1, -.08, -.06, .09][i], 0); });
function bills(t) { house(true, maa.g); worry(t); drop(t); hold({ l: [.25, -.43, 0], r: [-.25, -.43, 0] }); }
function wait(t) { house(true, maa.g); worry(t); drop(t, 0); MAIL.redraw({}); phone(t, .35 * (1 - on(t, 15.7, 15.95))); } // "Par ruko"
function draft(t) { // the same office as the first second
  O.desk.position.z = .05; year(2); seat(t, { look: [.4, -.2], head: [.05, .3, 0] }); const go = on(t, 45.95, 46.45), tap = Math.max(0, wave(Math.PI * on(t, 46.5, 46.8))); MAIL.redraw({ saved: t > 46.65 ? 1 : 0 }); phone(t, 1 + go); me.position.y -= .008 * tap;
}

/* ---------- his laptop at home, through his eyes ---------- */
const load = f => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `../academy_ai_hiring/assets/tools/${f}.svg`; });
const TOOLS = [['Ads', ['google-ads', 'meta'], 31.9], ['Reports', ['sheets', 'google-analytics'], 32.3], ['Automation', ['zapier', 'pabbly'], 32.9], ['AI ke saath', ['chatgpt', 'claude', 'gemini'], 33.65]];
for (const x of TOOLS) x[1] = await Promise.all(x[1].map(load));
const WORK = paint(1000, 640, (c, w, h, n = 0) => { c.fillStyle = '#eef1f7'; c.fillRect(0, 0, w, h); TOOLS.forEach(([s, pics], i) => { const x = 24 + (i % 2) * 484, y = 24 + Math.floor(i / 2) * 304; pill(c, x, y, 468, 288, i < n ? '#fff' : '#dde2ec', 34); if (i >= n) return; pics.forEach((p, k) => c.drawImage(p, x + 234 - pics.length * 58 + k * 116, y + 42, 100, 100)); text(c, s, x + 234, y + 232, 66, '#141414', 'center'); }); });
const SHOW = quad(LAP.children.at(-1), .43, .275, WORK, [0, .16, .0095]); let tiles = -1;
function learn(t) { house(false, LAP); LAP.position.set(0, .66, .12); LAP.scale.setScalar(1.05); const work = t > 31.85, n = TOOLS.filter(x => t >= x[2]).length; LAP.show(work ? -1 : 0); SHOW.visible = work; if (work && n !== tiles) WORK.redraw(tiles = n); const k = .012 * wave(t * 19) * (work ? 1 : .2); hold({ l: [.15, -.31 + k, .06], r: [-.15, -.31 - k, .06], thumb: [.05, .05, .05] }); }

/* ---------- him, from outside: first tired, at the end not ---------- */
const W = office(), he = put(W, { skin: '#b97f55', top: '#4f6bed', legs: '#2f333d', hair: '#1d1a1c', glasses: true }), PC = laptop(W), files = group(W); PC.position.set(.09, .665, .1); PC.rotation.y = Math.PI; W.desk.position.z = 0;
box(W, [1.2, .8, .05], '#8a5a3c', [.95, 1.95, -1.62]); box(W, [1.12, .72, .06], '#e6d3ae', [.95, 1.95, -1.61]); [['#f7e08a', .62, 2.1], ['#a9d8c0', .95, 2.08], ['#f3b0a5', 1.27, 2.12], ['#b9cdf0', .75, 1.8], ['#f7e08a', 1.12, 1.78]].forEach(([k, x, y], i) => box(W, [.22, .22, .01], k, [x, y, -1.57], { rot: [0, 0, .08 * (i % 3 - 1)] })); // a notice board over the hiring poster
for (const s of [-1, 1]) limb(he.g, [s * .09, 1.36, .08], [0, 1.1, .185], .01, '#141414'); box(he.g, [.13, .16, .012], '#ffffff', [0, 1.02, .195], { rot: [-.06, 0, 0] }); box(he.g, [.05, .055, .014], '#b97f55', [0, 1.045, .197]); // office ID card
['#6d7f9c', '#b3563e', '#4f7a68', '#80704e', '#7a5a68'].forEach((k, i) => box(files, [.34, .062, .26], k, [.012 * (i % 2), .03 + i * .064, 0])); quad(files, .22, .088, paint(500, 200, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 500, 200); text(c, '2 SAAL', 250, 142, 120, '#141414', 'center'); }), [.055, .16, .142]); files.position.set(-.33, .655, .14); files.scale.setScalar(.8);
function tired(t) { hold(); me.visible = false; const up = on(t, 19.1, 19.6), k = .01 * wave(t * 17) * (1 - up); he.pose({ sit: 1, at: [.02, .04, -.5], look: [0, mix(-.8, .12, up)], brow: mix(1, .6, up), mood: up > .5 ? 'smile' : 'sad', shut: wink(t), head: [.2 * (1 - up), 0, .05 * (1 - up)], l: [.13, .98 + k, .4], r: [-.13, .98 - k, .4] }); }
function ready(t) { hold(); me.visible = false; const k = .012 * wave(t * 19), up = on(t, 48.9, 49.2); he.pose({ sit: 1, at: [.02, .04, -.5], look: [0, mix(-.55, .12, up)], brow: .6, mood: 'smile', shut: wink(t), head: [.08 * (1 - up), .05 * wave(t * 1.4), 0], l: [.13, .98 + k, .4], r: mix3([-.13, .98 - k, .4], [-.32, 1.3, .3], up) }); }

const eyes = (...k) => gaze(x => x, k);
film({ rooms: [O, H, W], subs: [], end: 60, shots: [
  [0, O, hook, eyes([0, 0, 1.4, 1.85, 0, 1.22, -.6, 54], [5.5, 0, 1.4, 1.75, 0, 1.22, -.6, 52]), 0, OFFICE],
  [5.5, O, slip, eyes([5.5, 0, 1.4, 1.75, 0, 1.22, -.6, 52], [8.6, 0, 1.4, 1.7, 0, 1.22, -.6, 52]), 0, OFFICE],
  [8.6, O, line(1, 9.2, 10.2), eyes([8.6, .1, 1.42, 1.5, .2, 1.3, -.7, 54], [10.5, .1, 1.42, 1.4, .2, 1.3, -.7, 54]), 0, OFFICE],
  [10.5, O, line(2, 10.85, 12.2), eyes([10.5, .1, 1.42, 1.5, .2, 1.3, -.7, 54], [12.6, .1, 1.42, 1.3, .2, 1.3, -.7, 54]), 0, OFFICE],
  [12.6, H, bills, eyes([12.6, 0, 1.6, 1.55, 0, 1.07, -.1, 59], [15.6, 0, 1.6, 1.48, 0, 1.07, -.1, 58]), 0, NIGHT],
  [15.55, H, wait, eyes([15.55, 0, 1.45, 1.5, 0, 1.15, -.3, 56], [17.8, 0, 1.45, 1.45, 0, 1.15, -.3, 56]), 0, NIGHT],
  [17.75, W, tired, eyes([17.75, 0, 1.42, 1.75, -.02, 1.2, -.4, 53], [20.4, 0, 1.42, 1.6, -.02, 1.22, -.4, 53]), 0, OFFICE],
  [27.15, H, learn, eyes([27.15, 0, 1.32, 1.02, 0, .9, -.1, 50], [34.8, 0, 1.32, 1.02, 0, .9, -.1, 48.6]), 0, MORNING],
  [45.85, O, draft, eyes([45.85, 0, 1.4, 1.85, 0, 1.22, -.6, 54], [47.7, 0, 1.4, 1.8, 0, 1.22, -.6, 54]), 0, HOME],
  [47.6, W, ready, eyes([47.6, 0, 1.42, 1.75, -.02, 1.15, -.4, 55], [50.3, 0, 1.42, 1.65, -.02, 1.17, -.4, 54]), 0, MORNING],
] });
