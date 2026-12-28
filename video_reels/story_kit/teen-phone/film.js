// Ad "Teen phone". The camera stands across the table from Papa; the list, the class and the CV are seen from close.
// x = seconds in the take; v(x) = seconds in the film, with the silences of jiti-ai-academy/ads/audio/join-teen-phone.py.
import LIPS from './lips.js';
import { clamp, ramp, outBack, box, flat } from '../kit.js';
import { film, cam, V, me, mine, gaze, mix, mix3, wave, quad, set, HOME, DAY, MORNING, OFFICE } from '../look.js';
import { boss, phone, laptop } from '../do-tiffin/world.js';
import { papa, riya, bubble, room, desk, pen, pad, city, hall, strip, LIST, CLASS, CV, CARD, WORDY, WORDS, zig, along, ring } from './world.js';
const GAPS = [[2.72, .15], [4.35, .2], [9.43, .1], [12.72, .3], [15.8, .4], [19.92, .4], [20.62, 1.3], [22.97, .3], [24.7, .2], [27.45, .25], [28.7, .25], [31.38, .25], [34.56, .6], [36.63, .5], [37.52, .7], [40.95, .1]];
const v = x => GAPS.reduce((s, [at, g]) => s + (at < x ? g : 0), x + .3), END = 52.8;
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.1 < .13, pop = (t, a) => t < v(a) ? 0 : outBack((t - v(a)) / .3);
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const stand = (p, at, yaw = 0) => { p.g.position.set(...at); p.g.rotation.set(0, yaw, 0, 'YXZ'); p.g.updateWorldMatrix(true, true); }; // before p.to() and p.near()

/* ---------- the table at home ---------- */
const H = room(), P = papa(H, { top: '#8a4b3c' }), D = riya(H), PAD = pad(H), PEN = pen(H), FONE = phone(H, null), LAP = laptop(H), B = [bubble(H, 0), bubble(H, 1), bubble(H, 2, 'Jiti AI Academy'), bubble(H, 3, 'Mock interview')], SEAT = [-.2, 0, -.78], NEXT = [.21, 1.67, -.42];
LAP.position.set(0, .655, -.12); LAP.rotation.y = Math.PI;
const hide = () => { B.forEach(b => b.show(0)); [P.g, D.g, PAD, PEN, FONE, LAP].forEach(m => m.visible = false); };
// ear: 0..1 the phone goes up; tip: where the pen is; the rest goes to pose()
const sits = (t, { ear = 1, tip = [-.36, .69, -.2], ...o } = {}) => {
  LIST.redraw({ a: +(t > v(4)), b: +(t > v(10.45)), words: WORDS.map(() => +(t > v(33))) }); // the pad on the table shows the same list
  stand(P, [SEAT[0], -.3, SEAT[2]]); place(PAD, [-.2, .665, -.17]); place(PEN, tip, [.35, 0, .3]); const e = mix3(P.near(.24, 1.12, .42), P.near(.232, 1.56, .07), ear); place(FONE, e, mix3([-1, 0, 0], [.12, 1.25, .2], ear));
  P.pose({ at: SEAT, sit: 1, shut: wink(t), l: P.to([e[0] + .035, e[1] - .07, e[2] + .02]), r: P.to([tip[0] - .04, tip[1] + .07, tip[2] - .03]), ...o });
};
const girl = (t, o = {}) => D.pose({ at: [.42, 0, -1.2], yaw: -.3, shut: wink(t, 1), l: [.12, 1.02, .24], r: [-.12, 1.0, .26], ...o });
const other = (t, i, k, talk, o = {}) => { B[i].position.set(...NEXT); B[i].rotation.z = i < 2 && talk ? .05 * wave(t * 9) : 0; B[i].show(k, { talk, shut: wink(t, 2), grin: i < 2 ? 1 : 0, ...o }); };
function first(t) { hide(); const k = pop(t, 1.18), a = said(t, .08, 1.1); sits(t, { look: [.35, .05], brow: mix(.6, .1, on(t, 1.05, 1.25)), talk: a, shut: t > 1 && wink(t), head: [.03, .05, .04] }); other(t, 0, 1 + .08 * (k - 1) * (t > v(1.18)), said(t, 1.3, 2.7), { shut: false }); }
function wide(t) { hide(); const d = on(t, 6.3, 6.6); sits(t, { ear: d, look: [mix(0, .1, d), mix(-.7, 0, d)], brow: -.1, head: [.14 * (1 - d), 0, 0] }); girl(t, { look: [-.5, -.25], brow: .5, head: [.08, -.1, 0] }); }
function second(t) { hide(); sits(t, { look: [.35, .05], brow: -.2 + .7 * on(t, 9.0, 9.3), head: [.03, .05, .04] }); other(t, 1, pop(t, 7.5), said(t, 8.4, 9.45)); }
function why(t) { hide(); sits(t, { ear: 0, look: [.6, .1], brow: .2, head: [0, .4, 0] }); const u = on(t, 11.5, 11.8), h = .025 * wave(t * 8) * (1 - u); girl(t, { look: [-.45, -.1], brow: .9, talk: said(t, 10.94, 12.72), shut: false, head: [.03, -.12, .05 * wave(t * 6)], l: mix3([.21, 1.6 + h, .1], [.3, 1.12, .36], u), r: mix3([-.21, 1.6 - h, .1], [-.3, 1.12, .36], u) }); }
function wall(t) { hide(); const k = on(t, 13.1, 13.5), a = said(t, 12.94, 15.9); sits(t, { ear: 0, look: [mix(.3, .9, k), mix(0, .5, k)], brow: .5, mood: t < v(12.94) ? 'sad' : undefined, talk: a, shut: false, head: [0, .55 * k, 0] }); girl(t, { look: [.8 * k, .45 * k], brow: .4, mood: 'sad', head: [0, .75 * k, 0] }); }
function third(t) { hide(); const a = said(t, 19, 19.95); sits(t, { ear: on(t, 16.05, 16.4), look: [.35, .05], brow: -.1, talk: a, head: [.03, .05, .04] }); other(t, 2, pop(t, 17.2), 0); }
function stunned(t) { hide(); const s = said(t, 20.88, 22.98); other(t, 2, 1, s, { shut: false }); sits(t, { tip: [-.38, .95, -.3], look: [.3 * on(t, 20.7, 21.1), .02], brow: 1.1, shut: false, head: [-.05, 0, 0] }); }
function asks(t) { hide(); const s = said(t, 23.17, 24.72), k = on(t, 23.0, 23.35); sits(t, { tip: [-.38, .9, -.3], look: [.1, .02], brow: .8, talk: s, lean: .07 * k, head: [.02, .04, 0], shut: false }); girl(t, { look: [-.5, -.15], brow: .9, head: [.03, -.1, 0] }); }
function no(t) { hide(); const k = on(t, 34.7, 35.0); sits(t, { ear: 0, look: [.75, .3], brow: .3, mood: 'smile', head: [-.02, .35, 0] }); girl(t, { at: [.36, 0, -.95], look: [mix(0, -.55, k), -.25], brow: 1, talk: said(t, 34.79, 36.82), shut: false, head: [.04, -.1, .03 * wave(t * 5)], r: [-.12, 1.05, .42], l: mix3([.29, .8, .1], [.36, 1.2, .32], k) }); }
function both(t) { // together at one phone
  hide(); const up = on(t, 38.9, 39.2), s = on(t, 40.35, 40.55), f = [.02, .98, -.34]; stand(P, [-.24, -.3, -.78], .12); stand(D, [.27, -.3, -.8], -.12); place(FONE, f, [-.35, Math.PI, 0]);
  P.pose({ at: [-.24, 0, -.78], yaw: .12, sit: 1, shut: wink(t), mood: 'smile', look: [mix(.35, .8, s), mix(-.6, .15, s)], brow: .3 + .3 * up, head: [.12 * (1 - s), .15 + .25 * s, 0], l: P.to([f[0] - .07, f[1] - .08, f[2] - .03]), r: [-.2, .98, .35] });
  D.pose({ at: [.27, 0, -.8], yaw: -.12, sit: 1, shut: wink(t, 1), mood: 'smile', look: [mix(-.4, -.8, s), mix(-.6, .15, s)], brow: .5, head: [.12 * (1 - s), -.15 - .25 * s, 0], r: D.to([f[0] + .08, f[1] - .08, f[2] - .03]), l: [.2, .98, .35] });
}
function mock(t) { // practice: somebody asks, she answers
  hide(); LAP.visible = true; const q = t < v(32.2) ? lips(t) : 0, a = t < v(32.2) ? 0 : .35 + .35 * Math.abs(wave(t * 11)); other(t, 3, 1, q); B[3].position.set(.3, 1.5, -.5); D.pose({ at: [-.16, 0, -.78], sit: 1, look: [.2, -.1], brow: .4, mood: a ? undefined : 'smile', talk: a, shut: false, head: [0, .06, .03 * wave(t * 4)], l: a ? [.27, 1.15 + .03 * wave(t * 7), .36] : [.16, .98, .4], r: [-.16, .98, .4] }); word(t, 3, 31.6);
}

/* ---------- the list, as he sees it ---------- */
const DK = desk(), PN = pen(DK), group = f => { const n = me.children.length, h = f(); return [h, me.children.slice(n)]; }, his = group(() => mine({ sleeve: '#8a4b3c', cuff: '#f1efe8', skin: '#bd8556' }));
const spot = (x, y, z) => cam.worldToLocal(V(x, y, z)).sub(V(0, .03, -.5 / Math.tan(cam.fov * Math.PI / 360))).toArray(); // a place in the room, for a hand
const hold = (x, y, up = 0) => { place(PN, [(x - 500) * .0005, .669 + up, (y - 700) * .0005], [.95, 0, -.45]); PN.updateWorldMatrix(true, false); const h = PN.localToWorld(V(0, .1, 0)); his[1].forEach(m => m.visible = true); his[0]({ r: [-.3, -.75, 0], l: spot(h.x + .03, h.y, h.z + .04), thumb: [.035, .012, .02] }); };
const DONE = { a: 1, b: 1 }, PARK = [900, 900], draws = k => k > 0 && k < 1;
function one(t) { const k = on(t, 3.5, 4.0), go = on(t, 3.05, 3.45), off = on(t, 4.1, 4.6), p = k > 0 ? [80 + 680 * k, 335 - 18 * k] : [mix(860, 80, go), mix(800, 335, go)]; LIST.redraw({ a: k }); hold(mix(p[0], PARK[0], off), mix(p[1], PARK[1], off), draws(k) ? 0 : .05); }
function two(t) { const k = clamp((t - v(9.7)) / (v(10.45) - v(9.7))), off = on(t, 10.5, 10.85), p = along(zig, k); LIST.redraw({ a: 1, b: k }); hold(mix(p[0], PARK[0], off), mix(p[1], PARK[1], off), draws(k) ? 0 : .04); }
const STOP = v(20.24);
function stops(t) { const g = ramp(t, v(18.95), v(19.75)), low = ramp(t, v(19.75), STOP), jolt = t > STOP ? Math.exp(-(t - STOP) * 7) : 0; LIST.redraw(DONE); hold(mix(PARK[0], 120, g) + 14 * jolt * wave((t - STOP) * 46), mix(PARK[1], 628, g), .06 - .035 * low + .02 * ramp(t, STOP, STOP + .15)); }
function learns(t) { const k = clamp((t - v(24.95)) / .62); LIST.redraw({ ...DONE, words: [k, 0, 0, 0] }); hold(160 + 330 * k, WORDY[0][1] - 25 + 22 * wave(t * 34) * draws(k), draws(k) ? 0 : .04); }
function circle(t) { const s = v(36.8), k = clamp((t - s) / .45), off = ramp(t, s + .5, s + .8), p = ring(k); LIST.redraw({ ...DONE, words: [1, 1, 1, 1], loop: k }); hold(mix(p[0], 930, off), mix(p[1], 1150, off), draws(k) ? 0 : .04); }

/* ---------- what each word means ---------- */
const NOTE = strip(cam), TALL = box(me, [.5, .8, .02], '#16181f', [0, 0, 0]), SHEET = box(me, [.44, .595, .006], flat('#fffdf6'), [0, 0, 0]), hers = group(() => mine({ sleeve: '#7d6bb0', cuff: '#6a59a0', skin: '#d0996e' }));
quad(TALL, .468, .749, CLASS, [0, 0, .012]); quad(SHEET, .44, .595, CV, [0, 0, .005]);
const word = (t, i, a) => { NOTE.visible = true; NOTE.position.set(0, .335, -.5 / Math.tan(cam.fov * Math.PI / 360)); NOTE.write(WORDS[i], clamp((t - v(a)) / .45)); };
const shows = (m, y, tilt, e) => { hide(); hers[1].forEach(q => q.visible = true); place(m, [0, y, -.03], [-.04, 0, tilt]); hers[0]({ l: [e, -.25, 0], r: [-e, -.25, 0], thumb: [.05, .03, .04] }); };
function klass(t) { CLASS.redraw({ now: t }); shows(TALL, -.115 + .005 * wave(t * 1.4), .006 * wave(t * 1.1), .24); word(t, 0, 20); }
function sheet(t) { CV.redraw({ k: on(t, 27.55, 28.35) }); shows(SHEET, -.045, .01 * wave(t * 1.3), .215); word(t, 1, 27.55); }
const CT = city();
function sends(t) { // one office has a free place: her profile flies there
  const lit = on(t, 29.5, 29.7), k = ramp(t, v(30.15), v(31.1)), s = (1 - .72 * k) * (1 - ramp(t, v(31.05), v(31.3))); CV.redraw({ k: 1 }); CT.b.forEach((b, i) => b.lit(i === 1 ? lit : 0)); place(CT.cv, [-.26 * (1 - k) + .02 * wave(t * 3) * (1 - k), mix(.72, .4, k) + .5 * Math.sin(Math.PI * k), mix(1.0, -1.05, k)], [-.12 - .3 * k, 0, .12 * wave(t * 4) * (1 - k)]); CT.cv.scale.setScalar(Math.max(.03, s)); CT.cv.visible = s > .03; word(t, 2, 28.85);
}
const HL = hall(), RH = riya(HL), WITH = boss(HL, '#2f8a86', '#2a2526', { skin: '#c98e62', tie: '#1f5f5c' }); // the same man as on the phone, now beside her
function inter(t) {
  const k = on(t, 33.75, 34.35), up = on(t, 33.95, 34.4), at = [-.32, 0, -1.0], yaw = .15 + .4 * up; HL.swing.rotation.y = -1.9 * k; stand(RH, [at[0], -.3 * (1 - up), at[2]], yaw); RH.pose({ at, yaw, sit: 1 - up, look: [.6 * k, .1 * k], brow: .4 + .4 * k, mood: 'smile', shut: wink(t, 1), head: [0, .15 * k, 0], l: [.13, mix(.9, 1.0, up), .34], r: [-.13, mix(.9, 1.0, up), .34] }); place(HL.file, RH.near(0, .98, .35), [-.2, yaw, 0]);
  WITH.pose({ at: [-.84, 0, -1.15], yaw: .35, look: [.4, mix(-.4, 0, up)], brow: .3, mood: 'smile', shut: wink(t), head: [.05, .15, 0] }); word(t, 3, 20);
}
const CD = set(); quad(CD, 1.08, 1.92, CARD, [0, 0, 0]);
function card(t) { CARD.redraw({ price: on(t, 41.2, 41.45), day: on(t, 42.62, 42.85), time: on(t, 43.55, 43.85) }); }

const TABLE = [.0, 1.5, 1.5, .0, 1.2, -.8, 56], PAGE = [0, 1.74, .36, 0, .66, .1, 52], NEAR = [0, 1.69, .34, 0, .66, .09, 51], HELD = [0, 1.5, .4, 0, 1.15, -.9, 50], g = keys => gaze(v, keys);
const SHOTS = [
  [0, H, first, gaze(x => x, [[-.3, ...TABLE], [3, 0, 1.5, 1.38, 0, 1.22, -.8, 56]]), 0, HOME],
  [v(2.85), DK, one, PAGE, NEAR, HOME],
  [v(5.95), H, wide, g([[5.9, .12, 1.55, 1.9, .1, 1.2, -.8, 55], [7.4, .12, 1.55, 1.75, .1, 1.2, -.8, 55]]), 0, HOME],
  [v(7.33), H, second, g([[7.3, 0, 1.5, 1.4, 0, 1.22, -.8, 56], [9.6, 0, 1.5, 1.28, 0, 1.23, -.8, 56]]), 0, HOME],
  [v(9.56), DK, two, PAGE, NEAR, HOME],
  [v(10.83), H, why, g([[10.8, .3, 1.6, .75, .38, 1.42, -1.2, 48], [12.9, .3, 1.6, .65, .38, 1.43, -1.2, 47]]), 0, HOME],
  [v(12.83), H, wall, g([[12.8, -.1, 1.5, .9, -.14, 1.22, -.8, 46], [13.45, -.1, 1.5, .9, -.14, 1.22, -.8, 46], [14.1, .95, 1.7, .2, 1.2, 1.78, -1.63, 50], [16, 1.05, 1.74, .1, 1.2, 1.78, -1.63, 50]]), 0, HOME],
  [v(15.95), H, third, g([[15.9, ...TABLE], [19, 0, 1.5, 1.35, 0, 1.22, -.8, 56]]), 0, HOME],
  [v(18.97), DK, stops, PAGE, NEAR, HOME],
  [v(20.62) + .3, H, stunned, g([[20.6, 0, 1.46, 1.25, 0, 1.23, -.8, 58], [22.95, 0, 1.46, 1.13, 0, 1.24, -.8, 58]]), 0, HOME],
  [v(23.05), H, asks, g([[23, .1, 1.5, 1.35, .1, 1.24, -.8, 54], [24.9, .1, 1.5, 1.2, .1, 1.25, -.8, 54]]), 0, HOME],
  [v(24.84), DK, learns, PAGE, NEAR, HOME],
  [v(25.75), H, klass, g([[25, ...HELD], [28, ...HELD]]), 0, HOME],
  [v(27.52), H, sheet, g([[27, ...HELD], [29, ...HELD]]), 0, HOME],
  [v(28.8), CT, sends, g([[28.8, 0, 1.45, 2.75, 0, 1.12, -1.2, 58], [31.7, 0, 1.4, 2.35, 0, 1.08, -1.2, 58]]), 0, DAY],
  [v(31.5), H, mock, g([[31.5, .02, 1.5, 1.4, .02, 1.28, -.8, 58], [32.8, .02, 1.5, 1.3, .02, 1.28, -.8, 58]]), 0, DAY],
  [v(32.74), HL, inter, g([[32.7, -.07, 1.45, 2.15, -.07, 1.3, -1.2, 58], [34.9, -.07, 1.45, 2.0, -.07, 1.3, -1.2, 58]]), 0, OFFICE, MORNING],
  [v(34.56) + .28, H, no, g([[34.7, .1, 1.55, 1.35, .1, 1.24, -.8, 55], [36.9, .1, 1.55, 1.2, .1, 1.26, -.8, 55]]), 0, HOME],
  [v(36.7), DK, circle, PAGE, NEAR, HOME],
  [v(37.62), H, both, g([[37.6, .01, 1.45, 1.2, .01, 1.18, -.75, 57], [41.1, .01, 1.45, 1.05, .01, 1.2, -.75, 56]]), 0, MORNING],
  [v(41.05), CD, card, [0, 0, 2.318, 0, 0, 0, 45], [0, 0, 2.318, 0, 0, 0, 45], [1, 1, 1, '#ffffff', 1, 1]],
];
const SUBS = [
  [0, 1.15, '"Naukri <b>pakki hai?"</b>'], [1.2, 2.8, '<b>"Hundred percent,</b><br>uncle!"'], [2.87, 4.4, 'Papa ne <b>naam kaat diya.</b>'], [4.5, 5.95, '<b>Teen</b> institute.'], [6.0, 7.25, '<b>Ek hi</b> sawaal.'], [7.36, 8.28, 'Doosra bola,'], [8.3, 9.55, '<b>"Likh ke de denge!"</b>'], [9.6, 10.85, 'Woh bhi <b>kaat diya.</b>'],
  [10.9, 12.8, '"Papa, aap<br><b>chahte kya ho?"</b>'], [12.86, 14.52, '"Tere <b>bhaiya</b> ke time bhi,'], [14.55, 15.95, '<b>sabne haan</b> bola tha."'], [16, 17.1, '<b>Teesra</b> phone.'], [17.2, 18.92, '<b>Jiti AI Academy.</b>'], [18.97, 20.1, '"Naukri <b>pakki hai?"</b>'], [20.18, 20.86, '<b>"Nahi."</b>'],
  [20.87, 23.08, '"Naukri ka vaada<br><b>koi nahi</b> kar sakta."'], [23.12, 24.8, '"Toh phir, aap<br><b>karenge kya?"</b>'], [24.88, 26.6, '<b>"Digital marketing</b><br>sikhayenge,'], [26.62, 27.6, '<b>AI ke saath.</b>'], [27.7, 28.7, '<b>CV</b> banwayenge.'], [28.9, 30.18, 'Jahan <b>jagah khulegi,</b>'], [30.2, 31.6, 'wahan <b>profile</b> bhejenge.'], [31.65, 32.74, '<b>Practice</b> karwayenge.'], [32.76, 34.56, '<b>Interview tak,</b><br>hum saath hain."'],
  [34.85, 36.8, '"Papa, inhone toh<br><b>mana kar diya!"</b>'], [36.84, 37.7, '<b>"Isiliye."</b>'], [37.74, 38.9, 'Bharosa <b>baad mein.</b>'], [38.92, 40.37, 'Pehle <b>demo</b> dekhiye.'], [40.38, 41.15, '<b>Saath mein.</b>'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]);
const inner = SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { me.children.forEach(m => m.visible = false); NOTE.visible = false; act(t, k); }, ...x]);
film({ shots: inner, subs: SUBS, rooms: [H, DK, CT, HL, CD], end: END, lens: t => t < v(41.05) ? .2 : 0 });
