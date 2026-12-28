// The direct ad "Seedhi baat". x = seconds in the take; v(x) = seconds in the film, with the silences of jiti-ai-academy/ads/audio/join-seedhi-baat.py.
import { clamp, ramp, outBack, box, flat } from '../kit.js';
import { film, cam, V, me, mine, gaze, mix, mix3, wave, quad, set, HOME, DAY, MORNING, OFFICE } from '../look.js';
import { boss, laptop, phone } from '../do-tiffin/world.js';
import { riya, bubble, room, city, hall, CLASS, CV, CARD, CREAM } from '../teen-phone/world.js';
import { strip, CERT, NOBODY, PHONE, BOARD, stall, ORDER, week, fee } from './world.js';
const GAPS = [[1.8, .15], [4.7, .5], [10.3, .35], [15.85, .15], [18.8, .35], [25.15, .1], [27.85, .35], [29.8, .1], [33.4, .1], [35.2, .15], [38.5, .4], [43.3, .15]];
const v = x => GAPS.reduce((s, [at, g]) => s + (at < x ? g : 0), x + .3), END = 50;
const on = (t, a, b = a + .4) => ramp(t, v(a), v(b)), wink = (t, k = 0) => t > 1 && (t + k * 1.3) % 3.1 < .13, pop = (t, a) => t < v(a) ? 0 : outBack((t - v(a)) / .3);
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const stand = (p, at, yaw = 0) => { p.g.position.set(...at); p.g.rotation.set(0, yaw, 0, 'YXZ'); p.g.updateWorldMatrix(true, true); };

/* ---------- the interview door: first alone, at the end with somebody ---------- */
const HL = hall(), RH = riya(HL), WITH = boss(HL, '#2f8a86', '#2a2526', { skin: '#c98e62', tie: '#1f5f5c' }), gone = quad(HL, .5, 1.65, NOBODY, [-.62, .86, -1.05]), papers = [0, 1, 2, 3].map(() => { const m = box(HL, [.36, .258, .008], flat(CREAM), [0, 0, 0]); quad(m, .36, .258, CERT, [0, 0, .006]); return m; }); HL.file.visible = false;
const SPOT = [-.17, 0, -.85];
function pile(t) { // one more certificate, and one more
  gone.visible = WITH.g.visible = false; HL.swing.rotation.y = 0; stand(RH, SPOT, .1); RH.pose({ at: SPOT, yaw: .1, look: [0, -.55], brow: .3, shut: wink(t), head: [.12, 0, 0], l: [.2, .86, .33], r: [-.2, .86, .33] });
  papers.forEach((m, i) => { const k = i ? ramp(t, .28 + i * .38, .28 + i * .38 + .22) : 1, p = RH.near((i - 1.5) * .06, .9 + i * .012 + .8 * (1 - k), .36 + i * .014); place(m, p, [-.15, .1, (i - 1.5) * -.13]); m.visible = k > .01; });
}
function alone(t) { // nobody stands beside her
  WITH.g.visible = false; HL.swing.rotation.y = 0; const k = on(t, 3.5, 3.8), b = 1 + .05 * wave(t * 7); gone.visible = k > .01; gone.scale.set(k * b, k * b, 1); stand(RH, SPOT, .1); RH.pose({ at: SPOT, yaw: .1, look: [mix(.75, -.75, on(t, 3.2, 3.6)), .0], brow: .8, mood: 'sad', shut: false, head: [0, mix(.3, -.35, on(t, 3.2, 3.6)), 0], l: [.2, .76, .33], r: [-.2, .76, .33] });
  papers.forEach((m, i) => place(m, RH.near((i - 1.5) * .06, .8 + i * .012, .36 + i * .014), [-.15, .1, (i - 1.5) * -.13]));
}
function withher(t) { // the same angle: the empty place is filled, the door is open
  papers.forEach(m => m.visible = false); gone.visible = false; HL.swing.rotation.y = -1.9 * on(t, 38.75, 39.25); const s = on(t, 39.3, 39.6); stand(RH, SPOT, .15); RH.pose({ at: SPOT, yaw: .15, look: [mix(.6, 0, s), .05], brow: .6, mood: 'smile', shut: wink(t), head: [0, .2 * (1 - s), 0], l: [.29, .8, .06], r: [-.29, .8, .06] }); WITH.pose({ at: [-.66, 0, -1.1], yaw: .25, look: [.3, 0], brow: .4, mood: 'smile', shut: wink(t, 1), head: [0, .1, 0] });
}

/* ---------- at home ---------- */
const H = room(), D = riya(H), LAP = laptop(H), SIR = bubble(H, 3, 'Mock interview'), WEEK = week(H), FEE = fee(H), SHEET = box(H, [.3, .405, .008], flat(CREAM), [0, 0, 0]); quad(SHEET, .3, .405, CV, [0, 0, .006]); LAP.position.set(0, .655, -.12); LAP.rotation.y = Math.PI;
const hide = () => { SIR.show(0); [D.g, LAP, WEEK, FEE, SHEET].forEach(m => m.visible = false); }, SEAT = { at: [-.1, 0, -.78], sit: 1 };
function you(t) { hide(); LAP.visible = true; const k = on(t, 4.95, 5.3); D.pose({ ...SEAT, at: [0, 0, -.78], look: [0, mix(-.7, .02, k)], brow: .2 + .5 * k, mood: k > .5 ? 'smile' : undefined, shut: k > .9 && wink(t), head: [.14 * (1 - k), 0, .03 * wave(t * 2)], l: [.16, .98, .4], r: [-.16, .98, .4] }); }
function mock(t) { hide(); LAP.visible = true; CV.redraw({ k: 1 }); place(SHEET, [-.4, 1.02, -.3], [-.12, .15, .05]); const a = t > v(34.5), q = a ? .35 + .35 * Math.abs(wave(t * 11)) : 0; SIR.position.set(.4, 1.56, -.6); SIR.show(pop(t, 34.15), { talk: a ? 0 : .4 + .3 * wave(t * 13), shut: false }); D.pose({ ...SEAT, at: [0, 0, -.85], look: [.2, -.05], brow: .4, mood: q ? undefined : 'smile', talk: q, shut: false, head: [0, .06, .03 * wave(t * 4)], l: [.18, 1.02 + .03 * wave(t * 7), .4], r: [-.16, .98, .4] }); say(t, 'CV + mock interview'); }
function refund(t) { hide(); const k = on(t, 37.3, 37.95), hold = k > .97; place(WEEK, [.34, 1.45, -.7], [0, 0, .04]); WEEK.scale.setScalar(Math.max(.02, pop(t, 35.55))); stand(D, [-.1, -.3, -.78]); const f = mix3([.95, .8, .05], [-.1, .9, -.3], k); place(FEE, f, [-.35, 0, .12 * (1 - k)]); D.pose({ ...SEAT, look: [mix(.35, 0, k), mix(.25, -.5, k * (1 - on(t, 38.1, 38.4)))], brow: .3 + .4 * k, mood: k > .3 ? 'smile' : undefined, shut: !k && wink(t), head: [.08 * k, .1 * (1 - k), 0], l: k > .2 ? D.to([f[0] + .215, f[1] - .02, f[2]]) : [.2, .98, .4], r: hold ? D.to([f[0] - .215, f[1] - .02, f[2]]) : [-.2, .98, .4] }); say(t, 'Poori fee wapas'); }

/* ---------- phone screens ---------- */
const NOTE = strip(cam), TALL = box(me, [.5, .8, .02], '#16181f', [0, 0, 0]), A = quad(TALL, .468, .749, PHONE, [0, 0, .012]), B = quad(TALL, .468, .749, CLASS, [0, 0, .012]), hers = mine({ sleeve: '#7d6bb0', cuff: '#6a59a0', skin: '#d0996e' });
const say = (t, line, tick) => { NOTE.visible = true; NOTE.position.set(0, .335, -.5 / Math.tan(cam.fov * Math.PI / 360)); NOTE.say(line, tick); };
const shows = (t, cls) => { hide(); me.visible = true; A.visible = !cls; B.visible = cls; place(TALL, [0, -.115 + .005 * wave(t * 1.4), -.03], [-.04, 0, .006 * wave(t * 1.1)]); hers({ l: [.24, -.27, 0], r: [-.24, -.27, 0], thumb: [.05, .03, .04] }); };
function intro(t) { PHONE.redraw({ step: 0, a: on(t, 8.2, 8.45), b: on(t, 9.0, 9.3) }); shows(t, false); }
function klass(t) { CLASS.redraw({ now: t }); shows(t, true); say(t, 'Live, weekend pe', false); }
function ads(t) { PHONE.redraw({ step: 1, a: on(t, 21.95, 22.2), b: on(t, 22.7, 22.95), d: on(t, 23.6, 23.9) }); shows(t, false); say(t, 'Khud karke seekho', false); }
function ten(t) { PHONE.redraw({ step: 2, now: t, count: Math.floor(10 * clamp((t - v(28.1)) / (v(29.35) - v(28.1))) + .01) }); shows(t, false); say(t, 'Sirf 10 log'); }

/* ---------- offices, whole pictures, her small shop ---------- */
const CT = city(), PIC = set(), pics = [BOARD, CARD].map(m => quad(PIC, 1.08, 1.92, m, [0, 0, 0])), pic = i => pics.forEach((p, j) => p.visible = i === j);
function sends(t) { const lit = on(t, 12.95, 13.2), k = ramp(t, v(14.3), v(15.35)), s = (1 - .72 * k) * (1 - ramp(t, v(15.3), v(15.55))); CV.redraw({ k: 1 }); CT.b.forEach((b, i) => b.lit(i === 1 ? lit : 0)); place(CT.cv, [-.26 * (1 - k) + .02 * wave(t * 3) * (1 - k), mix(.72, .4, k) + .5 * Math.sin(Math.PI * k), mix(1.0, -1.05, k)], [-.12 - .3 * k, 0, .12 * wave(t * 4) * (1 - k)]); CT.cv.scale.setScalar(Math.max(.03, s)); CT.cv.visible = s > .03; say(t, 'Hiring partners', false); }
const NAMED = [0, 1, 2, 3, 4, 5]; // all six stand there from the start, long enough to read
function names(t) { pic(0); BOARD.redraw({ step: 0, k: NAMED.map(() => 1), hot: t < v(16.35) ? -1 : t < v(17.15) ? 0 : t < v(18.0) ? 1 : 2 }); }
function months(t) { pic(0); BOARD.redraw({ step: 1, k: [0, 1, 2].map(i => on(t, 18.86 + i * .1, 19.0 + i * .1)) }); }
function teaches(t) { pic(0); BOARD.redraw({ step: 2, k: [on(t, 31.5, 31.8)] }); say(t, 'Jiti khud padhati hain'); }
function card(t) { pic(1); CARD.redraw({ price: on(t, 40.2, 40.45), day: on(t, 42.12, 42.35), time: on(t, 42.75, 43.0), cta: on(t, 43.5, 43.75), foot: 'Naukri ki guarantee nahi.' }); }
const ST = stall(), DS = riya(ST), HANDY = phone(ST, null), TALLY = quad(ST, .62, .188, ORDER, [0, 0, 0]);
function shop(t) { const n = 1 + (t > v(26.4)) + (t > v(27.0)), hit = [25.7, 26.4, 27.0].reduce((s, a) => s + Math.max(0, 1 - Math.abs(t - v(a) - .1) * 8), 0); ORDER.redraw(n); stand(DS, [.12, 0, -.75], 0); const f = DS.near(.16, 1.2, .38); place(HANDY, f, [-.5, Math.PI + .2, 0]); TALLY.visible = t > v(25.7); TALLY.position.set(.05, .66, .06); TALLY.scale.setScalar(1 + .12 * hit); DS.pose({ at: [.12, 0, -.75], look: [mix(.3, 0, on(t, 27.1, 27.4)), mix(-.6, 0, on(t, 27.1, 27.4))], brow: .5, mood: 'smile', shut: wink(t), head: [.1 * (1 - on(t, 27.1, 27.4)), .06, .03 * wave(t * 5)], l: [.18, 1.13, .34], r: [-.26, .98, .3] }); }

const g = keys => gaze(v, keys), DOOR = [-.07, 1.45, 2.1, -.07, 1.28, -1.2, 58], HELD = [0, 1.5, .4, 0, 1.15, -.9, 50], TABLE = [0, 1.5, 1.45, 0, 1.24, -.8, 56], FLAT = [0, 0, 2.318, 0, 0, 0, 45], PLAIN = [1, 1, 1, '#ffffff', 1, 1];
const SHOTS = [
  [0, HL, pile, gaze(x => x, [[-.3, -.14, 1.45, .8, -.11, 1.26, -1, 58], [2.3, -.12, 1.45, .98, -.09, 1.26, -1, 58]]), 0, OFFICE],
  [v(2.0), HL, alone, g([[2, ...DOOR], [4.9, -.1, 1.45, 1.95, -.1, 1.28, -1.2, 58]]), 0, OFFICE],
  [v(4.72) + .25, H, you, g([[4.7, ...TABLE], [8, 0, 1.5, 1.1, 0, 1.26, -.8, 54]]), 0, MORNING],
  [v(8.0), H, intro, g([[8, ...HELD], [11, ...HELD]]), 0, HOME],
  [v(10.35), CT, sends, g([[10.3, 0, 1.45, 2.75, 0, 1.12, -1.2, 58], [16, 0, 1.4, 2.3, 0, 1.06, -1.2, 58]]), 0, DAY],
  [v(15.95), PIC, names, FLAT, FLAT, PLAIN],
  [v(18.9), PIC, months, FLAT, FLAT, PLAIN],
  [v(20.55), H, klass, g([[20, ...HELD], [23, ...HELD]]), 0, HOME],
  [v(21.9), H, ads, g([[20, ...HELD], [26, ...HELD]]), 0, HOME],
  [v(25.4), ST, shop, g([[25.4, 0, 1.55, 1.9, .02, 1.36, -.6, 58], [28, 0, 1.55, 1.65, .02, 1.38, -.6, 58]]), 0, MORNING],
  [v(28.0), H, ten, g([[28, ...HELD], [31, ...HELD]]), 0, HOME],
  [v(29.97), PIC, teaches, FLAT, [0, 0, 2.2, 0, 0, 0, 45], PLAIN],
  [v(33.6), H, mock, g([[33.6, 0, 1.5, 1.85, 0, 1.24, -.8, 56], [35.4, 0, 1.5, 1.75, 0, 1.24, -.8, 56]]), 0, DAY],
  [v(35.36), H, refund, g([[35.3, ...TABLE], [38.7, 0, 1.5, 1.35, 0, 1.24, -.8, 56]]), 0, MORNING],
  [v(38.6), HL, withher, g([[38.6, ...DOOR], [40.3, -.1, 1.45, 1.95, -.1, 1.28, -1.2, 58]]), 0, MORNING],
  [v(40.12), PIC, card, FLAT, FLAT, PLAIN],
];
const SUBS = [
  [0, 1.9, '<b>Course</b> toh<br>sab sikha dete hain.'], [2.05, 3.5, 'Par <b>interview tak,</b>'], [3.52, 4.72, '<b>saath kaun</b> deta hai?'], [4.9, 6.45, 'Agar aap <b>AI</b> aur<br><b>digital marketing</b>'], [6.47, 8.0, 'seekhna chahte hain,'], [8.03, 9.46, 'toh <b>Jiti AI Academy</b>'], [9.47, 10.35, 'hai aapke liye.'], [10.6, 12.35, 'Jab hamare<br><b>hiring partners</b> ke paas'], [12.38, 14.05, 'aapke layak<br><b>jagah khulti hai,</b>'], [14.07, 15.95, 'hum aapki <b>profile</b><br>unhe bhejte hain.'],
  [16.05, 17.17, 'Jaise <b>Cognizant,</b>'], [17.18, 17.88, '<b>Accenture</b>'], [17.89, 18.85, 'aur <b>Genpact.</b>'], [19, 20, '<b>Teen mahine.</b>'], [20.02, 21.9, '<b>Live classes,</b><br>weekend pe.'], [21.97, 22.7, '<b>Google ads,</b>'], [22.72, 23.45, '<b>Meta ads,</b>'], [23.47, 25.38, 'aur roz ka kaam<br><b>AI se.</b>'], [25.42, 27.05, 'Sab apne<br><b>chhote business</b> par,'], [27.07, 27.98, '<b>khud karke.</b>'],
  [28.05, 29.95, 'Ek batch mein<br>sirf <b>das log.</b>'], [30.02, 31.48, '<b>Jiti khud</b> padhati hain,'], [31.5, 33.55, 'IIM Visakhapatnam<br><b>alumna.</b>'], [33.65, 35.33, '<b>CV</b> aur<br><b>mock interview</b> bhi.'], [35.4, 37.13, 'Aur <b>pehle hafte</b> mein<br>theek na lage,'], [37.15, 38.58, 'toh <b>poori fee wapas.</b>'], [38.68, 40.12, 'Pehle <b>demo</b><br>dekh lijiye.'],
].map(([a, b, s]) => [a ? v(a) : 0, v(b), s]);
const inner = SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { NOTE.visible = false; act(t, k); }, ...x]);
film({ shots: inner, subs: SUBS, rooms: [HL, H, CT, PIC, ST], end: END, lens: t => (t > v(15.95) && t < v(20.55)) || (t > v(29.97) && t < v(33.6)) || t > v(40.12) ? 0 : .2 });
