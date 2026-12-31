// "Sauvi Rejection". The camera stands beside Kabir; only his phone is seen through his eyes.
// x = seconds in audio/sauvi-voice.mp3 (see sauvi-map.json); v(x) = seconds in the film.
// The point of the film: the 100th place on the wall stays empty from the first picture to the last. The same tune is sung twice.
import LIPS from './lips.js';
import { box, ball, clamp, ramp, limb } from '../kit.js';
import { film, V, me, mine, gaze, mix, mix3, wave, quad, HOME, OFFICE, MORNING, DAY } from '../look.js';
import { phone, laptop } from '../do-tiffin/world.js';
import { pill, cup } from '../biodata/world.js';
import { boss, office, kabir, dost, harry, lamba, newboys, aunty, papa, hammer, brush, bag, plate, notes, CAKE, cake, spoon, wall, COUNT, MONTHS, pg, dukaan, SCR, HOOD, SKIN } from './world.js';
const v = x => x + .3, END = 141.9, NIGHT2 = [.9, 1.07, .95, '#9fb6ff', 1.1, .95], EVE = [1.04, 1.04, 1.01, '#ffc98c', 1.9, 1.5];
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13, hop = (t, k = 0, h = .03) => h * Math.abs(wave(t * 6 + k));
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const IDLE = { l: [.29, .74, .1], r: [-.29, .74, .1] }, CLAP = t => { const k = .06 + .07 * Math.abs(wave(t * 11)); return { l: [k, 1.18, .36], r: [-k, 1.18, .36] }; };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; };

/* ---------- his phone, through his eyes ---------- */
const HG = mine({ skin: SKIN, sleeve: HOOD, cuff: '#cf9223' }), TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]); quad(TALL, .468, .749, SCR, [0, 0, .012]);
function cell_(t, s) { only(all); cal(t); SCR.redraw(s); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)]); TALL.scale.setScalar(.96); HG({ l: [.226, -.2, .02], r: [-.226, -.2, .02], thumb: [.05, .03, .04] }); }

/* ---------- the PG room ---------- */
const G = pg(), K = kabir(G), KG = kabir(G, 'gown'), D = dost(G), H = harry(G), M = lamba(G), N = newboys(G), A = aunty(G);
const HAM = hammer(G), BR = brush(G), BAGS = ['#c7653a', '#2f8a86', '#7a5c9c'].map(c => bag(G, c)), PL = plate(G), CELL = phone(G), LAP = laptop(G), CUP = cup(G), CK = cake(G), SP = spoon(G), TUNE = notes(G), NAME = pill(G, 'Kabir', .6), SIGN = quad(G, .9, .244, COUNT, [0, 0, 0]), KH_ = [0, 1, 2].map(() => pill(G, 'Khaali', .44));
SIGN.renderOrder = 9; CELL.scale.setScalar(.62);
const all = [K, KG, D, H, M, ...N, A, HAM, BR, ...BAGS, PL, CELL, LAP, CUP, CK, SP, ...TUNE, NAME, SIGN, ...KH_, G.table, G.high];
const OLD = ['#7d95ad', '#b9705f', '#9d86b4'], NEW = ['#8fb8e8', '#a9c98f', '#e3a7b2'], BARE = [null, null, null];
const cal = t => { const k = t < v(28) ? 0 : t < v(71) ? 3 : t < v(84.2) ? 2 : 1; G.cal.visible = k > 0; if (k && cal.k !== k) { cal.k = k; MONTHS.redraw({ k }); } };
function pg_(t, { n = 99, flip = -1, beds = BARE }, ...show) { only(all, ...show); [D, H, M, ...N].forEach(p => legs(p, true)); wall({ n, flip }); G.hi.forEach((m, i) => { m.visible = n >= 97 + i; m.rotation.z = .02 * wave(t * 1.3 + i); m.show((flip - [.75 * 2, .75, 0][i]) / 2); }); G.beds[0].dress('#d8a35a'); [1, 2, 3].forEach(i => G.beds[i].dress(beds[i - 1])); G.fan.rotation.y = t * 5; cal(t); }
const legs = (p, on) => p.shoes.forEach(s => { s.parent.parent.visible = on; }), up_ = p => legs(p, false); // on a top bunk the legs are under the blanket, so they hide nobody below
// places: up on the left bunk, down on the right one, up on the right one
const UL = { at: [-.98, 1.05, -.75], yaw: .28, sit: 1 }, LR = { at: [.6, .03, -.3], yaw: -.7, sit: 1 }, UR = { at: [.98, 1.05, -.8], yaw: -.28, sit: 1 }, OWN = { at: [-.56, .03, -.25], yaw: .6, sit: 1 }, LAPS = { l: [.13, .98, .3], r: [-.13, .98, .3] };
const LOW = t => Object.fromEntries(Object.entries(CLAP(t)).map(([k, [x, y, z]]) => [k, [x, 1.0, z + .04]])); // seated, hands below the face
const three = (t, o, P = [D, H, M]) => [UL, LR, UR].forEach((s, i) => P[i].pose({ ...s, look: [i ? -.4 : .4, i === 1 ? .2 : -.4], brow: .5, mood: 'smile', shut: wink(t, i), head: [i === 1 ? -.08 : .1, 0, .06 * wave(t * 5 + i)], ...(o === 'clap' ? i === 1 ? LOW(t) : CLAP(t + i * .1) : LAPS) })) || [P[0], P[2]].forEach(up_);
const tune = (t, a, b, x, y) => TUNE.forEach((m, i) => { const k = (t - v(a)) * .75 - i * .32; m.visible = k > 0 && k < 1.6 && t < v(b); m.position.set(x + (i % 2 ? 1 : -1) * (.24 + .16 * k) + .05 * wave(t * 5 + i), y + .5 * k, .25); m.rotation.z = .25 * wave(t * 4 + i); m.scale.setScalar(Math.min(1, k * 4 + .01)); });

function hook(t) { // he points at the empty nail. Everybody is happy, the wall is not
  pg_(t, { beds: OLD }, K, D, H, M, HAM, ...(t < v(2.7) ? [NAME] : [])); three(t, t > v(1.3) && 'clap'); const up = ramp(t, .05, .5), s = said(t, 0, 2.7), tap = .04 * wave(t * 13) * up * (t < v(2.6) ? 1 : 0);
  K.pose({ at: [-.24, hop(t, 0, .02), -.45], yaw: .12, look: [mix(.6, 0, on(t, .7, 1.0)), mix(.6, .05, on(t, .7, 1.0))], brow: .9, mood: s > .08 ? undefined : 'smile', talk: s, shut: false, head: [mix(-.12, 0, on(t, .7, 1.0)), 0, .06 * wave(t * 5)], l: mix3([.42, 1.4, .3], [.5, 1.6 + tap, .06], up), r: [-.36, .98, -.02] });
  place(HAM, K.near(.53, 1.68 + tap, .08), [0, 0, -.5]); if (NAME.visible) place(NAME, [-.24, 2.02, -.3]);
}
function ninety(t) { pg_(t, { beds: OLD }); const k = t - v(2.95); G.hi[2].rotation.z = .42 * Math.exp(-k * 1.6) * Math.cos(k * 8); G.hi[1].rotation.z = .1 * Math.exp(-k * 1.5) * Math.cos(k * 6); }
function months(t) { // fourteen months in two seconds
  const k = clamp((t - v(6.35)) / 1.75), n = Math.round(99 * k), done = t > v(8.55); pg_(t, { n, beds: OLD }, k < .12 ? KG : K, SIGN); const s = done ? 'Naukri: 0' : 'Mahina ' + Math.max(1, Math.round(14 * k)); if (months.s !== s) { months.s = s; COUNT.redraw({ s }); } place(SIGN, [0, 2.2, -.3]);
  if (k < .12) { KG.pose({ at: [0, hop(t), -.45], look: [0, .1], brow: .9, mood: 'smile', shut: false, l: [.42, 1.62, .1], r: [-.42, 1.62, .1] }); return; } const sh = on(t, 8.7, 9.0); K.pose({ at: [0, 0, -.45], look: [done ? 0 : .4 * wave(t * 5), done ? 0 : .5], brow: mix(.3, 1, sh), mood: done || k > .6 ? 'sad' : undefined, shut: false, head: [done ? 0 : -.12, 0, .12 * sh], l: mix3(IDLE.l, [.5, 1.12, .24], sh), r: mix3(IDLE.r, [-.5, 1.12, .24], sh) });
}
const inbox = t => cell_(t, { step: 'inbox', k: 5.2 * ramp(t, v(10.7), v(12.6)) });
const SING = (t, o) => ({ brow: .8 + .3 * wave(t * 3), head: [-.1, 0, .13 * wave(t * 3.1)], l: [.5, 1.35 + .1 * wave(t * 3), .22], r: [-.1, 1.36, .3], ...o });
const mic = p => place(BR, p.near(-.08, 1.36, .34), [.5, 0, -.1]);
function sings(t) { // the hairbrush is his microphone
  pg_(t, { beds: OLD }, K, D, H, M, BR, ...TUNE); three(t, 'clap'); const s = said(t, 15.4, 18.8), sing = t > v(15.4); K.pose({ at: [.06 * wave(t * 2), hop(t, 0, .02), -.35], look: [.2 * wave(t * 2), .1], mood: s > .06 ? undefined : 'smile', talk: s, shut: sing ? s > .3 && t % 1.9 < .7 : wink(t), ...SING(t) }); mic(K); tune(t, 15.4, 19.3, K.g.position.x, 1.75);
}
function four(t) { pg_(t, { beds: OLD }, K, D, H, M); three(t); [D, H, M].forEach((p, i) => { const w = t > v(20 + i * .25) && t < v(21.2 + i * .1); if (w) p.hand('l', [.4, 1.62 + .05 * wave(t * 12 + i), .15]); }); K.pose({ ...OWN, look: [.2, .1], brow: .6, mood: 'smile', shut: wink(t, 3), l: LAPS.l, r: [-.4, 1.6 + .05 * wave(t * 12), .15] }); }
function leaves(t) { // the same place, three times. Each time one bed is bare and he claps a little less
  const q = t < v(22.5) ? 0 : t < v(23.2) ? 1 : 2, P = [D, H, M][q], t0 = v([21.72, 22.5, 23.2][q]), k = clamp((t - t0) / .8); pg_(t, { beds: OLD.map((c, i) => i > q - 1 && i !== q ? c : null) }, K, BAGS[q], P, ...[D, H, M].slice(q + 1)); [D, H, M].forEach((p, i) => { if (i > q) p.pose({ ...[UL, LR, UR][i], look: [-.4, .1], brow: .6, mood: 'smile', ...CLAP(t) }); }); if (q < 2) up_(M);
  P.pose({ at: [mix(.12, .5, k), hop(t, 0, .03), .1], yaw: mix(-.1, .5, k), step: .25 * wave(t * 9), look: [-.5, .1], brow: .9, mood: 'smile', shut: false, l: [.3, .8, .1], r: [-.4, 1.66 + .06 * wave(t * 14), .16] }); place(BAGS[q], [mix(.55, .93, k), 0, .15], [0, .2, 0]); K.pose({ at: [-.5, 0, -.35], yaw: .5, look: [.5, 0], brow: [.7, .6, .9][q], mood: q < 2 ? 'smile' : undefined, shut: false, ...(q < 2 ? CLAP(t * (1 - .3 * q)) : { l: [.29, .74, .1], r: [-.36, 1.3 + .03 * wave(t * 8), .3] }) });
}
function alone(t) { // same song, nobody listening. The brush sinks
  pg_(t, {}, K, BR, ...TUNE); const low = on(t, 26.2, 27.2), s = SING(t); K.pose({ at: [.05 * wave(t * 2) * (1 - low), 0, -.35], look: [mix(0, wave(t * 1.6), low), mix(.1, .05, low)], mood: low > .4 ? 'sad' : 'smile', ...s, brow: mix(s.brow, 1, low), head: s.head.map(x => x * (1 - low)), shut: false, l: mix3(s.l, IDLE.l, low), r: mix3(s.r, [-.27, .84, .16], low) }); place(BR, low < .5 ? K.near(-.08, mix(1.36, 1.1, low * 2), .34) : K.near(-.25, .8, .22), [low < .5 ? .5 : 2.6, 0, -.1]); tune(t, 23.4, 26.3, 0, 1.75);
}
function listens(t) { pg_(t, {}, K, CELL); K.pose({ ...OWN, look: [.05, mix(0, -.6, on(t, 31.75, 32.2))], brow: 1, mood: 'sad', shut: false, head: [.12 * on(t, 31.75, 32.2), 0, 0], l: LAPS.l, r: [-.26, 1.56, .08] }); place(CELL, K.near(-.23, 1.6, .06), [0, .6 - 1.35, .12]); }
function night(t) { // no song tonight
  const up = on(t, 38.6, 39.3); pg_(t, {}, K, BR); place(BR, [.42, .03, .1], [P, 0, .9]); K.pose({ at: [-.04, -.36, -.75], sit: 1, look: [0, mix(-.75, .5, up)], brow: 1, mood: 'sad', shut: t > v(36.9) && t < v(37.1), head: [mix(.22, -.25, up), 0, 0], l: [.13, .98, .3], r: [-.13, .98, .3] }); K.shoes.forEach(s => { s.parent.rotation.x = 0; }); }
const P = Math.PI / 2;
function looks(t) { pg_(t, {}, K); K.pose({ at: [-.1, 0, .35], yaw: Math.PI, look: [0, .5], head: [-.3, .25 * wave((t - v(39)) * 1.6), 0], ...IDLE }); }
const sheets = t => pg_(t, {});
function flips(t) { pg_(t, { flip: (t - v(46.15)) * 9.5 }); }
const allcv = t => { pg_(t, { flip: 40 }, K); K.pose({ at: [0, 0, -.5], look: [0, 0], brow: 1.1, shut: false, ...IDLE }); };

/* ---------- the academy, the beds ---------- */
const DESK = { at: [0, .03, -.55], sit: 1 }, TYPE = t => ({ l: [.13, 1.0 + .012 * wave(t * 17), .42], r: [-.13, 1.0 + .012 * wave(t * 19), .42] }), lap = () => { place(LAP, [0, .665, .02], [0, Math.PI, 0]); LAP.scale.setScalar(.9); };
function opens(t) { pg_(t, {}, K, LAP, G.table); lap(); K.pose({ ...DESK, look: [0, -.3], brow: .5, shut: wink(t), ...TYPE(t) }); }
const klass = t => cell_(t, { step: 'class', now: t, a: on(t, 51.0, 51.4) }), asked = t => cell_(t, { step: 'ask', now: t, a: clamp((t - v(54.7)) / 1.3), b: t > v(59.0) ? 1 : 0 });
function chai(t) { pg_(t, {}, K, LAP, CUP, G.table); lap(); const s = said(t, 58.2, 59.1), up = on(t, 57.75, 58.1); K.pose({ ...DESK, look: [0, mix(-.3, 0, up)], brow: mix(.4, 1, up), mood: t > v(59.1) ? 'smile' : undefined, talk: s, shut: false, l: [.13, 1.0, .42], r: mix3([-.13, 1.0, .42], [-.27, 1.3, .36], up) }); place(CUP, K.near(-.27, mix(1.03, 1.39, up), .42)); }
function empty(t) { // three bare beds
  pg_(t, {}, K, ...KH_); [[-.66, 1.72, .45], [.66, .74, .45], [.66, 1.72, .45]].forEach((p, i) => { const k = on(t, 60.7 + i * .35, 60.95 + i * .35); place(KH_[i], p); KH_[i].visible = k > .02; KH_[i].scale.setScalar(Math.max(.02, k)); }); K.pose({ at: [-.1, 0, -.4], look: [.9 * wave((t - v(60)) * 2.2), .3], brow: .5, shut: false, head: [-.05, .35 * wave((t - v(60)) * 2.2), 0], l: [.36, .98, -.02], r: [-.36, .98, -.02] });
}
const lux = t => cell_(t, { step: 'ai', a: clamp((t - v(63.75)) / .9), cut: on(t, 66.0, 66.4), b: clamp((t - v(67.9)) / 1.4) });
function heart(t) { // Aunty's heart is the big thing in this small room
  pg_(t, {}, K, A, PL); const g = on(t, 68.6, 69.2); A.pose({ at: [mix(.75, .3, g), 0, -.1], yaw: -.45, look: [-.5, -.05], brow: .6, mood: 'smile', shut: wink(t, 1), l: [.13, 1.06, .42], r: [-.13, 1.06, .42] }); place(PL, A.near(0, 1.08, .5)); K.pose({ at: [-.42, 0, -.15], yaw: .5, look: [.5, -.2], brow: .8, mood: 'smile', shut: wink(t, 2), l: [.2, 1.02, .4], r: [-.1, 1.02, .4] });
}
function filled(t) { // two days later
  const k = i => on(t, 71.55 + i * .3, 71.85 + i * .3), full = [0, 1, 2].map(i => k(i) > .1); pg_(t, { beds: NEW.map((c, i) => full[i] ? c : null) }, K, ...N.filter((_, i) => full[i]), ...BAGS); [UL, LR, UR].forEach((s, i) => { if (full[i]) N[i].pose({ ...s, at: [s.at[0], s.at[1] + .1 * (1 - k(i)), s.at[2]], look: [i ? -.3 : .3, 0], brow: .7, mood: 'smile', shut: wink(t, i), l: [.4, 1.6 + .05 * wave(t * 12 + i), .15], r: LAPS.r }); }); up_(N[0]); up_(N[2]); BAGS.forEach((b, i) => place(b, [[-.55, 0, .45], [.62, 0, .55], [.16, 0, .5]][i], [0, .3 * i - .2, 0]));
  const j = on(t, 72.7, 73.0); K.pose({ at: [-.12, hop(t, 0, .05 * j), -.4], look: [0, .1], brow: 1, mood: 'smile', shut: false, l: mix3(IDLE.l, [.4, 1.68, .1], j), r: mix3(IDLE.r, [-.4, 1.68, .1], j) });
}
const review = t => cell_(t, { step: 'cv', a: on(t, 76.35, 77.1) });

/* ---------- mock interviews: one place, three tries. The empty nail stays above him ---------- */
function mock(t) {
  const q = t < v(82.1) ? 0 : t < v(84.3) ? 1 : 2, s = 'Mock ' + (q + 1); if (months.s !== s) { months.s = s; COUNT.redraw({ s }); } pg_(t, { beds: NEW }, K, LAP, G.table, SIGN); lap(); place(SIGN, [0, 1.93, -.3]);
  if (q === 0) K.pose({ ...DESK, look: [.7 * wave(t * 2.6), .1], brow: 1.2, mood: 'sad', shut: false, head: [0, 0, 0], l: [.05, 1.02, .4], r: [-.05, 1.02, .4] });
  if (q === 1) K.pose({ ...DESK, look: [.3 * wave(t * 7), .1], brow: .8 + .4 * wave(t * 9), talk: .35 + .65 * Math.abs(wave(t * 15)), shut: false, head: [.05 * wave(t * 13), .1 * wave(t * 6), .1 * wave(t * 8)], l: [.45, 1.25 + .2 * wave(t * 10), .28], r: [-.45, 1.25 - .2 * wave(t * 11), .28] });
  if (q === 2) { const ok = on(t, 85.1, 85.4); K.pose({ ...DESK, at: [0, .06, -.55], look: [0, 0], brow: .5, mood: 'smile', shut: wink(t, 1), head: [.06 * wave(t * 6) * (1 - ok), 0, 0], l: [.13, 1.02, .4], r: mix3([-.13, 1.02, .4], [-.32, 1.36, .34], ok) }); }
}
function pings(t) { pg_(t, { beds: NEW }, K, CELL); const w = on(t, 87.6, 87.9); K.pose({ ...OWN, look: [.1, -.6], brow: mix(.3, 1.2, w), mood: w > .5 ? 'smile' : undefined, shut: false, head: [.12, 0, 0], l: [.09, 1.14, .4], r: [-.07, 1.14, .4] }); place(CELL, K.near(.01, 1.18, .44), [-.5, .6, 0]); }
const invite = t => cell_(t, { step: 'invite', a: on(t, 89.0, 89.4) }), chat = t => cell_(t, { step: 'chat', a: t > v(92.35) ? 1 : 0, b: t > v(93.35) ? 1 : 0 });
function ready(t) { pg_(t, { beds: NEW }, K, HAM); const k = on(t, 93.95, 94.4); K.pose({ at: [.16, 0, -.7], yaw: mix(0, .1, k), look: [.4, .8], brow: .8, mood: 'smile', shut: false, head: [-.3, .25, 0], l: [.38, 1.68, .02], r: [-.36, .98, -.02] }); place(HAM, K.near(.4, 1.78, .04), [0, 0, -.25 + .15 * wave(t * 7)]); }

/* ---------- the interview ---------- */
const O = office(), SIR = boss(O, '#4d5a4b', '#77747a', { moustache: true, tie: '#e0c890' }), KI = kabir(O, 'shirt'), PAD = box(O, [.27, .008, .37], '#fffdf6', [0, .66, .1]), BIRO = limb(O, [0, 0, 0], [0, .14, 0], .008, '#23409a'), oAll = [SIR, KI, PAD, BIRO]; O.desk.position.set(0, 0, .05);
const seat = o => ({ sit: 1, at: [0, 0, -.5], l: [.2, .98, .4], r: [-.2, .98, .4], shut: false, ...o }), across = { sit: 1, at: [-.44, 0, .85], yaw: Math.PI - .3, look: [0, 0], l: [.17, .98, .34], r: [-.17, .98, .34] };
function asks(t) { only(oAll, SIR, KI, PAD, BIRO); const why = t > v(104.6); KI.pose(across); SIR.pose(seat({ at: [.08, 0, -.5], lean: why ? .12 : 0, look: [-.25, 0], brow: why ? 1 : .3, talk: said(t, 96.3, 98.3) + said(t, 105.1, 105.75), shut: !why && wink(t, 1), head: [0, -.1, 0] })); place(BIRO, SIR.near(-.17, 1.02, .42), [-.5, 0, .3]); }
function tells(t) { only(oAll, KI, PAD); const think = t < v(99.8), gulp = on(t, 98.8, 99.0) * (1 - on(t, 99.2, 99.4)), end = t > v(107.6); KI.pose(seat({ yaw: -.3, look: think ? [mix(.1, -.3, gulp), mix(.05, -.5, gulp)] : [0, .05], brow: think ? 1.1 : .6, mood: end ? 'smile' : think ? 'sad' : undefined, talk: said(t, 99.8, 101.7) + said(t, 102.1, 104.7) + said(t, 106.2, 107.65), shut: t > v(99.45) && t < v(99.62), head: [.08 * gulp, 0, 0], ...(!think && !end ? { r: [-.24, 1.08 + .03 * wave(t * 5), .4] } : {}) })); }
function memory(t) { pg_(v(80), { beds: NEW }, K, A, ...N); [UL, LR, UR].forEach((s, i) => N[i].pose({ ...s, look: [i ? -.4 : .4, 0], brow: .6, mood: 'smile', shut: wink(t, i), ...LAPS })); up_(N[0]); up_(N[2]); K.pose({ at: [-.24, 0, -.3], look: [0, .1], brow: .6, mood: 'smile', shut: false, ...IDLE }); A.pose({ at: [.24, 0, -.25], look: [0, .1], brow: .6, mood: 'smile', shut: wink(t, 2), ...IDLE }); }

/* ---------- the evening: a cake for the hundredth no ---------- */
const st = {}, eaten = (a, b) => { const k = a.toFixed(2) + b.toFixed(2); if (st.k !== k) { st.k = k; CAKE.redraw({ a, b }); } };
function party(t, extra = {}) { // the cake in the middle, friends on both sides, one place on the wall
  pg_(t, { beds: NEW }, K, D, H, M, A, CK, G.high, ...(extra.show || [])); place(CK, [0, 1.12, .12], [-.42, 0, 0]); eaten(0, 0);
  D.pose({ at: [-.47, 0, -.35], yaw: .35, look: [.4, -.2], brow: .5, mood: 'smile', shut: wink(t, 0), ...IDLE, ...extra.D }); H.pose({ at: [.47, 0, -.4], yaw: -.35, look: [-.4, -.2], brow: .5, mood: 'smile', shut: wink(t, 1), ...IDLE, ...extra.H }); M.pose({ ...UR, look: [-.4, -.5], brow: .5, mood: 'smile', shut: wink(t, 2), head: [.15, 0, 0], ...LAPS, ...extra.M }); up_(M); A.pose({ at: [-.68, 0, .45], yaw: .6, look: [.4, -.1], brow: .5, mood: 'smile', shut: wink(t, 3), ...IDLE, ...extra.A });
  K.pose({ at: [0, 0, -.32], look: [0, 0], brow: .5, mood: 'smile', shut: false, l: [.12, 1.12, .3], r: [-.12, 1.12, .3], ...extra.K });
}
const HOLD = { r: [-.06, 1.22, .38], l: IDLE.l };
function sit(t) { party(t, { show: [HAM], H: HOLD }); place(HAM, H.near(-.06, 1.3, .42), [0, 0, .25]); }
function mail(t) { // all hold their breath, the hammer is up
  const got = on(t, 114.15, 114.5); party(t, { show: [HAM, CELL], K: { look: [0, mix(0, -.6, got)], brow: mix(.5, 1, got), head: [.1 * got, 0, 0], l: [.13, 1.26, .36], r: [-.04, 1.3, .38] }, D: { look: [.6, 0], brow: 1, mood: got > .5 ? undefined : 'smile', shut: false }, H: { look: [-.6, 0], brow: 1, mood: got > .5 ? undefined : 'smile', shut: false, r: [-.06, 1.24 + .01 * wave(t * 9), .38] }, A: { brow: 1, shut: false } }); place(HAM, H.near(-.06, 1.32, .42), [0, 0, .25]); place(CELL, K.near(.04, 1.36, .44), [-.35, Math.PI, 0]);
}
function song2(t) { // the same tune, other words. He hears it last
  const s = said(t, 116.1, 118.3), d = said(t, 118.6, 121.95), stop = t > v(121.9), wide = on(t, 122.2, 122.5), glad = on(t, 125.6, 126.1); party(t, { show: [CELL, HAM, ...(t < v(118.9) ? TUNE : [])],
    K: { look: [0, t < v(118.4) ? -.45 : mix(-.55, stop ? -.55 : 0, 1)], brow: mix(.8, 1.3, wide), mood: glad > .3 ? 'smile' : stop || s > .06 ? undefined : 'smile', talk: s + .22 * wide * (1 - glad), shut: false, head: [.08, 0, t < v(118.4) ? .12 * wave(t * 3.1) : 0], l: [.13, 1.24, .36], r: [-.04, 1.28, .38] },
    D: { look: [.6, 0], brow: stop ? 1.2 : .8, mood: d > .06 || stop ? undefined : 'smile', talk: d, shut: false, head: [0, 0, d ? .1 * wave(t * 9) : 0], r: d ? [-.3, 1.3, .36] : IDLE.r, l: IDLE.l }, H: { look: [-.6, 0], brow: stop ? 1.2 : .7, mood: stop ? undefined : 'smile', shut: false, r: [-.06, mix(1.24, 1.05, wide), .38] }, A: { brow: stop ? 1.2 : .6, mood: stop ? undefined : 'smile', shut: false } }); place(HAM, H.near(-.06, mix(1.32, 1.1, wide), .42), [0, 0, mix(.25, 1.2, wide)]); place(CELL, K.near(.04, 1.34, .44), [-.35, Math.PI, 0]); if (t < v(118.9)) tune(t, 116.1, 118.8, 0, 1.75);
}
const round = t => cell_(t, { step: 'round' }), papaChat = t => cell_(t, { step: 'papa', a: t > v(125.75) ? 1 : 0 });
const nail = t => pg_(t, { beds: NEW });
function what(t) { const l = i => .5 * wave((t - v(131)) * 4 + i); party(t, { K: { look: [l(0), -.7], brow: .9, mood: undefined, ...IDLE, r: [-.07, 1.4, .27] }, D: { look: [.5, -.6], brow: .9, mood: undefined }, H: { look: [-.5, -.6], brow: .9, mood: undefined }, A: { look: [.7, -.4], brow: .4, mood: 'smile' } }); }
function eats(t) { // Aunty has the answer
  const show = [K, D, H, A, CK, SP, G.high]; pg_(t, { beds: NEW }, ...show); place(CK, [0, 1.12, .12], [-.42, 0, 0]);
  const a = on(t, 134.0, 134.5), b = on(t, 135.35, 135.85), e = [[133.2, 0, 0], [133.9, -.01, 1], [134.55, -.01, 3], [134.95, 0, 2], [135.3, .115, 1], [135.95, .115, 3], [136.4, 0, 2], [137, 0, 0]]; eaten(a, b); let i = 0; while (i < e.length - 2 && t >= v(e[i + 1][0])) i++; const k = on(t, e[i][0], e[i + 1][0]), spot = ([, x, m]) => m === 0 ? A.near(-.36, 1.36, .24) : m === 2 ? A.near(-.08, 1.47, .27) : m === 1 ? [x - .05, 1.24, .3] : [x - .05, 1.04, .38], carry = i === 2 || i === 5 || (i === 3 && k < .1) || (i === 6 && k < .1), full = t > v(134.9) && t < v(137.1), s = said(t, 137.1, 138.65), end = t > v(138.7);
  A.pose({ at: [0, .08, -.22], look: [0, t < v(136.6) && !full ? -.6 : 0], brow: end ? .9 : .6, mood: s > .06 || (full && t % .5 < .25) ? undefined : 'smile', talk: s || (full ? .35 * Math.abs(wave(t * 9)) : 0), shut: end ? t > v(139.6) && t < v(139.75) : t > v(136.5) && t < v(136.95), head: [0, 0, end ? .05 * wave(t * 5) : 0], l: [.29, .84, .12], r: [-.2, 1.15, .4] }); A.cream.visible = t > v(134.9); const q = mix3(spot(e[i]), spot(e[i + 1]), k), h = reach(A, 'r', q); A.hand('r', h); const n = A.near(...h); place(SP, [n[0] + .05, n[1] + .03, n[2] + .05], [-.3, 0, .9]); SP.bite.visible = carry;
  const joy = t > v(138.7); K.pose({ at: [.5, hop(t, 0, joy ? .03 : 0), -.55], yaw: -.35, look: [-.5, joy ? 0 : -.3], brow: .9, mood: t > v(134.6) ? 'smile' : undefined, shut: false, ...(joy ? CLAP(t) : IDLE) }); D.pose({ at: [-.52, hop(t, 1, joy ? .03 : 0), -.6], yaw: .35, look: [.5, joy ? 0 : -.3], brow: .9, mood: t > v(134.6) ? 'smile' : undefined, shut: false, ...(joy ? CLAP(t + .1) : IDLE) }); H.g.visible = false;
}

/* ---------- Papa's shop ---------- */
const S = dukaan(), PA = papa(S), CP = phone(S); CP.scale.setScalar(.62);
function shop(t) { const pat = t > v(32.6), s = said(t, 28.8, 34); PA.pose({ at: [-.38, 0, -.3], sit: 1, yaw: .1, look: pat ? [.7, -.3] : [.1, 0], brow: .8, mood: s > .08 ? undefined : 'sad', talk: s, shut: wink(t, 1), head: [0, pat ? .35 : 0, 0], l: pat ? [.62, 1.0 + .05 * Math.abs(wave(t * 7)), .06] : [.2, 1.02, .34], r: [-.26, 1.56, .08] }); place(CP, PA.near(-.23, 1.6, .06), [0, -1.25, .12]); }

/* ---------- shots ---------- */
const g = (...k) => gaze(v, k), WIDE = [0, 1.5, 4.2, 0, 1.6, -1.6, 48], WIDE2 = [0, 1.5, 4.0, 0, 1.62, -1.6, 48], MID = [0, 1.45, 3.1, 0, 1.45, -1.6, 50], MID2 = [0, 1.45, 2.9, 0, 1.45, -1.6, 50], PHONE = g([-1, 0, 1.7, 1.6, 0, 1.95, -1.6, 50], [END, 0, 1.7, 1.6, 0, 1.95, -1.6, 50]);
const NAIL = [.5, 2.75, -.1, .59, 2.805, -1.6, 25], NAIL2 = [.52, 2.75, -.2, .6, 2.805, -1.6, 25], MOCK = [0, 1.4, 2.6, 0, 1.3, -1.6, 52], MOCK2 = [0, 1.4, 2.45, 0, 1.3, -1.6, 52], LEFT = [.3, 1.35, 1.9, -.5, 1.28, -.3, 46], LEFT2 = [.24, 1.35, 1.6, -.5, 1.28, -.3, 46];
const IVS = [.12, 1.46, 1.75, .04, 1.2, -.5, 50], KIV = [-.5, 1.45, 1.4, .02, 1.16, -.5, 50], KIV2 = [-.42, 1.45, 1.1, .02, 1.18, -.5, 48], CAKE1 = [0, 1.45, 2.3, 0, 1.1, .12, 48], CAKE2 = [0, 1.45, 2.2, 0, 1.1, .12, 48], TRIO = [0, 1.55, 2.5, 0, 1.08, .12, 48], TRIO2 = [0, 1.55, 2.35, 0, 1.08, .12, 48];
const SHOTS = [
  [0, G, hook, g([-.3, 0, 1.5, 3.4, .02, 1.6, -1.6, 50], [2.9, .02, 1.52, 3.1, .04, 1.64, -1.6, 50]), 0, DAY],
  [v(2.95), G, ninety, g([2.9, ...NAIL], [5.9, ...NAIL2]), 0, DAY],
  [v(5.75), G, months, g([5.7, ...MID], [10.6, ...MID2]), 0, DAY],
  [v(10.55), G, inbox, PHONE, 0, HOME],
  [v(12.8), G, sings, g([12.7, ...WIDE], [15.4, 0, 1.5, 3.7, 0, 1.6, -1.6, 48]), 0, EVE],
  [v(15.35), G, sings, g([15.3, 0, 1.5, 2.1, 0, 1.52, -.4, 48], [19.4, 0, 1.5, 1.8, 0, 1.52, -.4, 48]), 0, EVE],
  [v(19.35), G, four, g([19.3, ...WIDE2], [21.8, ...WIDE]), 0, HOME],
  [v(21.72), G, leaves, g([21.7, ...WIDE], [24.4, ...WIDE]), 0, DAY],
  [v(22.5), G, leaves, g([21.7, ...WIDE], [24.4, ...WIDE]), 0, HOME],
  [v(23.2), G, leaves, g([21.7, ...WIDE], [24.4, ...WIDE]), 0, DAY],
  [v(24.2), G, alone, g([24.1, 0, 1.5, 2.1, 0, 1.52, -.4, 48], [26, 0, 1.5, 2.0, 0, 1.52, -.4, 48]), 0, EVE],
  [v(25.85), G, alone, g([25.8, ...WIDE2], [28.6, 0, 1.5, 4.4, 0, 1.6, -1.6, 48]), 0, EVE],
  [v(28.55), S, shop, g([28.5, -.1, 1.5, 2.2, -.2, 1.25, -.3, 48], [31.6, -.1, 1.5, 2.0, -.2, 1.25, -.3, 48]), 0, DAY],
  [v(31.5), G, listens, g([31.4, ...LEFT], [32.7, ...LEFT2]), 0, EVE],
  [v(32.62), S, shop, g([32.6, 0, 1.5, 2.6, 0, 1.12, -.3, 48], [34.5, 0, 1.5, 2.45, 0, 1.12, -.3, 48]), 0, DAY],
  [v(34.4), G, night, g([34.3, 0, 1.4, 4.1, 0, 1.1, -1.6, 48], [36.4, 0, 1.4, 4.0, 0, 1.1, -1.6, 48], [39.1, 0, 1.25, 1.6, 0, 1.02, -.8, 48]), 0, NIGHT2],
  [v(39.0), G, looks, g([38.9, -.1, 1.5, 3.2, 0, 1.75, -1.6, 50], [41.3, -.1, 1.55, 2.8, 0, 1.85, -1.6, 50]), 0, NIGHT2],
  [v(41.2), G, sheets, g([41.1, .22, 2.76, -.72, .225, 2.8, -1.6, 34], [42.0, .22, 2.76, -.76, .225, 2.8, -1.6, 34], [43.4, .52, 2.76, -.76, .525, 2.8, -1.6, 34], [46, .5, 2.76, -.7, .5, 2.8, -1.6, 34]), 0, NIGHT2],
  [v(45.6), G, flips, g([45.5, .5, 2.74, -.6, .5, 2.8, -1.6, 34], [46.3, .48, 2.72, -.5, .48, 2.78, -1.6, 36], [47.7, 0, 1.9, 2.3, 0, 1.92, -1.6, 48]), 0, NIGHT2],
  [v(47.55), G, allcv, g([47.5, 0, 1.5, 1.7, 0, 1.56, -.5, 48], [48.8, 0, 1.5, 1.5, 0, 1.56, -.5, 48]), 0, NIGHT2],
  [v(48.55), G, opens, g([48.5, ...MOCK], [50.6, ...MOCK2]), 0, MORNING],
  [v(50.3), G, klass, PHONE, 0, HOME],
  [v(54.75), G, asked, PHONE, 0, HOME],
  [v(57.65), G, chai, g([57.6, 0, 1.4, 1.5, 0, 1.24, -.55, 48], [59.2, 0, 1.4, 1.35, 0, 1.24, -.55, 48]), 0, HOME],
  [v(59.02), G, asked, PHONE, 0, HOME],
  [v(59.9), G, empty, g([59.8, ...WIDE], [63.1, ...WIDE2]), 0, DAY],
  [v(62.95), G, lux, PHONE, 0, HOME],
  [v(69.35), G, heart, g([69.2, 0, 1.45, 2.35, -.04, 1.42, -.3, 48], [71.5, 0, 1.45, 2.2, -.04, 1.42, -.3, 48]), 0, HOME],
  [v(71.4), G, filled, g([71.3, ...WIDE], [74.2, ...WIDE2]), 0, MORNING],
  [v(74.2), G, review, PHONE, 0, HOME],
  [v(78.55), G, mock, g([78.5, ...MOCK], [82.2, ...MOCK2]), 0, DAY],
  [v(82.1), G, mock, g([82, ...MOCK], [84.4, ...MOCK2]), 0, EVE],
  [v(84.3), G, mock, g([84.2, ...MOCK], [86.8, ...MOCK2]), 0, MORNING],
  [v(86.65), G, pings, g([86.6, ...LEFT], [88.6, ...LEFT2]), 0, DAY],
  [v(88.45), G, invite, PHONE, 0, HOME],
  [v(91.1), G, chat, PHONE, 0, HOME],
  [v(94.1), G, ready, g([94, .1, 1.5, 2.3, .16, 1.8, -1.6, 50], [96.2, .14, 1.55, 2.0, .2, 1.9, -1.6, 50]), 0, EVE],
  [v(96.1), O, asks, g([96, ...IVS], [98.5, .1, 1.46, 1.5, .05, 1.2, -.5, 49]), 0, OFFICE],
  [v(98.4), O, tells, g([98.3, ...KIV], [101.8, ...KIV2]), 0, OFFICE],
  [v(101.9), O, tells, g([101.8, -.34, 1.42, .95, .02, 1.2, -.5, 46], [103.2, -.34, 1.42, .9, .02, 1.2, -.5, 46]), 0, OFFICE],
  [v(103.1), G, memory, g([103, 0, 1.5, 3.6, 0, 1.55, -1.6, 48], [104.9, 0, 1.5, 3.4, 0, 1.55, -1.6, 48]), 0, MORNING],
  [v(104.85), O, asks, g([104.8, .1, 1.46, 1.4, .05, 1.2, -.5, 48], [106.2, .1, 1.46, 1.25, .05, 1.2, -.5, 48]), 0, OFFICE],
  [v(106.05), O, tells, g([106, ...KIV2], [108.8, -.36, 1.44, .95, .02, 1.19, -.5, 46]), 0, OFFICE],
  [v(108.65), G, sit, g([108.6, 0, 1.5, 4.2, 0, .9, -1.6, 48], [111, 0, 1.5, 4.0, 0, .9, -1.6, 48]), 0, EVE],
  [v(110.85), G, sit, g([110.8, 0, 1.52, 2.0, 0, 1.08, .12, 48], [113.8, 0, 1.52, 1.85, 0, 1.08, .12, 48]), 0, EVE],
  [v(113.7), G, mail, g([113.6, ...TRIO], [116.2, ...TRIO2]), 0, EVE],
  [v(116.0), G, song2, g([115.9, 0, 1.55, 1.7, 0, 1.5, -.4, 48], [118.7, 0, 1.55, 1.55, 0, 1.5, -.4, 48]), 0, EVE],
  [v(118.6), G, song2, g([118.5, -.08, 1.55, 2.2, -.2, 1.65, -.4, 48], [122.0, -.08, 1.55, 2.08, -.2, 1.65, -.4, 48]), 0, EVE],
  [v(121.95), G, song2, g([121.9, 0, 1.55, 1.35, 0, 1.5, -.4, 46], [123.8, 0, 1.55, 1.1, 0, 1.52, -.4, 46]), 0, EVE],
  [v(123.7), G, round, PHONE, 0, EVE],
  [v(125.5), G, papaChat, PHONE, 0, EVE],
  [v(127.75), G, nail, g([127.7, ...NAIL], [130, ...NAIL2], [131, ...NAIL2]), 0, EVE],
  [v(131.0), G, what, g([130.9, ...TRIO], [133, ...TRIO2]), 0, EVE],
  [v(132.95), G, eats, g([132.9, ...CAKE1], [137.1, ...CAKE2], [138.7, 0, 1.45, 2.2, 0, 1.1, .12, 48], [141.4, 0, 1.45, 2.4, 0, 1.12, .12, 48]), 0, EVE],
];
const sway = s => `<span style="display:inline-block;transform:rotate(-3deg)">${s}</span>`;
const SUBS = [
  [0, 1.25, '"<b>Sauvi rejection</b> pe,'], [1.25, 2.8, '<b>party</b> dunga."'], [3.4, 5.4, '<b>Ninyaanve</b> ho chuki thi.'], [6.1, 7.2, 'College khatam hue,'], [7.2, 8.5, '<b>chaudah mahine.</b>'], [8.7, 10.45, 'Naukri, <b>ek bhi nahi.</b>'], [10.75, 12.7, 'Har email<br><b>ek jaisa.</b>'], [12.95, 14.0, 'Kabir use'], [14.0, 15.2, '<b>gaane</b> ki tarah gaata tha.'], [15.5, 17.0, sway('"We <b>regret</b>')], [17.0, 19.1, sway('to <b>inform you...</b>"')],
  [19.7, 21.5, 'PG mein <b>chaar dost</b> the.'], [21.7, 22.5, 'Ek ek karke,'], [22.5, 24.0, '<b>teeno ki</b><br>naukri lagi.'], [24.4, 25.7, 'Gaana <b>wahi</b> tha.'], [25.95, 28.2, 'Sunne wala, <b>koi nahi.</b>'], [28.8, 30.0, '"<b>Teen mahine</b> ka kharcha'], [30.0, 31.45, 'aur bhejunga, beta.'], [31.7, 32.6, 'Phir <b>ghar aa ja.</b>'], [32.8, 34.1, '<b>Dukaan</b> pe baith."'],
  [34.8, 37.6, 'Us raat, Kabir ne<br><b>gaana nahi gaaya.</b>'], [39.0, 41.1, 'Usne <b>ninyaanve</b><br>kaagaz dekhe.'], [41.3, 42.35, '<b>Company</b> alag,'], [42.35, 43.6, '<b>taareekh</b> alag.'], [43.7, 45.7, 'Bas, <b>ek cheez</b> same thi.'], [47.55, 48.6, 'Uski <b>CV.</b>'],
  [48.6, 50.3, 'Kabir ne <b>Jiti AI<br>Academy</b> join ki,'], [50.3, 52.4, 'jahan <b>digital marketing</b>'], [52.4, 54.7, '<b>AI ke saath</b><br>sikhayi jaati hai.'], [55.0, 56.2, 'Class mein sawaal aaya,'], [56.2, 57.7, '"Ab tak <b>kya banaya</b> hai?"'], [58.3, 59.6, '"<b>Chai.</b>"'],
  [59.95, 60.9, '<b>Pehla kaam,</b>'], [60.9, 62.9, 'PG ke <b>teen khaali bed.</b>'], [63.1, 64.0, 'AI ne likha,'], [64.0, 65.6, '"<b>Luxury stay.</b>"'], [65.75, 67.4, 'Kabir ne <b>kaat diya.</b>'], [67.55, 69.3, 'Likha, "Kamra<br><b>chhota</b> hai.'], [69.3, 71.2, 'Aunty ka dil <b>bada.</b>"'], [71.45, 73.9, 'Do din mein, <b>teeno bed</b><br>bhar gaye.'],
  [74.35, 76.1, '<b>Jiti</b> ne CV dekhi.'], [76.2, 78.4, 'Woh kaam,<br><b>sabse upar</b> aaya.'], [78.7, 80.1, 'Phir <b>mock interview.</b>'], [80.15, 82.1, 'Pehle mein, Kabir <b>chup.</b>'], [82.2, 84.3, 'Doosre mein,<br><b>chup hi nahi</b> hua.'], [84.4, 86.5, 'Teesre mein, <b>theek.</b>'], [86.85, 89.0, 'Phir academy ne, ek<br><b>hiring partner</b> ke saath'], [89.0, 91.0, '<b>interview schedule</b><br>karwaya.'],
  [91.2, 92.4, 'Kabir ne doston ko likha,'], [92.4, 93.4, '"<b>Cake</b> le aao.'], [93.4, 95.8, '<b>Sau poore</b><br>hone wale hain."'], [96.35, 98.35, '"<b>College ke baad,</b><br>kya kiya?"'], [99.85, 101.85, '"<b>Ninyaanve baar</b><br>na suni, sir.'], [102.1, 103.1, 'Phir <b>seekha,</b>'], [103.1, 104.8, 'log <b>haan</b> kab bolte hain."'], [105.2, 105.95, '"<b>Kab?</b>"'], [106.25, 108.0, '"Jab line <b>sach</b> ho."'],
  [108.75, 110.75, 'Shaam ko, <b>sab</b> baithe the.'], [110.9, 111.9, 'Cake pe likha tha,'], [111.9, 113.6, '"<b>Happy hundred.</b>"'], [114.15, 115.6, '<b>Email</b> aaya.'], [116.15, 118.5, sway('"We are <b>pleased</b> to..."')], [118.6, 119.4, '"Arre,'], [119.4, 122.0, 'gaana <b>galat</b><br>gaa raha hai!"'],
  [123.8, 125.5, '<b>Doosre round</b><br>ka bulaawa tha.'], [125.8, 127.6, 'Naukri <b>abhi baaki</b> thi.'], [127.8, 128.9, 'Par <b>sauvi na,</b>'], [128.9, 130.7, '<b>aayi hi nahi.</b>'], [131.1, 132.9, 'Ab <b>cake ka</b> kya karein?'], [133.0, 134.5, 'Aunty ne <b>chammach</b> uthaya,'], [134.5, 136.7, 'aur <b>dono zero</b> kha gayi.'], [137.15, 139.3, '"<b>Pehli haan.</b>"'],
].map(([a, b, s]) => [a < .1 ? 0 : v(a), v(b), s]);
film({ shots: SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { TALL.visible = false; act(t, k); }, ...x]), subs: SUBS, rooms: [G, O, S], end: END, lens: .3 });
