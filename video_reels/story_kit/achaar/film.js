// "Achaar", the full film, seen through Meera's eyes. We see her from outside only in the first shot.
// x = seconds in the take; v(x) = seconds in the film, with the silences of audio/join-achaar.py.
import LIPS from './lips.js';
import { clamp, ramp, flat, box } from '../kit.js';
import { film, cam, V, me, mine, gaze, dive, mix, mix3, wave, P2, R, group, quad, put, HOME, NIGHT, OFFICE, MORNING, DAY } from '../look.js';
import { boss, phone, laptop, home } from '../do-tiffin/world.js';
import { desk } from '../recorded-call/world.js';
import { meera, maa, lady as madam, jar, bag, CVS, AROMA, SCR, PHONE, waiting, kitchen, office } from './world.js';
const GAPS = [[6.6, .3], [9, .5], [22.7, .3], [29.7, .4], [35.7, .5], [38.05, 1], [51.95, .4], [59.3, .5], [61.1, .3], [64.55, .3], [65.47, .3], [67.42, 1.1], [72.8, .3], [76.9, .4], [78.25, .4], [80.55, 1], [82.65, .4], [84.8, .3], [86.75, .6]];
const v = x => GAPS.reduce((s, [at, g]) => s + (at < x ? g : 0), x + .3), END = 99.8;
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.1 < .13;
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const stand = (p, at, yaw = 0) => { p.g.position.set(...at); p.g.rotation.set(0, yaw, 0, 'YXZ'); }; // before p.to(): on the first frame of a shot the person is still where the last shot left them
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };

/* ---------- her hands ---------- */
const hands = mine({ sleeve: '#d9776b', cuff: '#e89a8c', skin: '#c98e62' }), LAP = laptop(me), FONE = phone(me, PHONE), CV = box(me, [.3, .411, .006], flat('#fffdf6'), [0, 0, 0]), props = [LAP, FONE, CV]; quad(CV, .3, .411, CVS, [0, 0, .005]);
LAP.show(1); LAP.children.at(-1).children[2].material = flat('#fff', { map: SCR, transparent: true });
const use = (o, ...show) => { props.forEach(p => p.visible = show.includes(p)); hands(o); };
const spot = (x, y, z) => cam.worldToLocal(V(x, y, z)).sub(V(0, .03, -.5 / Math.tan(cam.fov * Math.PI / 360))).toArray(); // a place in the room, for a hand
const REST = { l: [.2, -.45, 0], r: [-.2, -.45, 0] }, bare = o => use({ ...REST, ...o });
const cell = (t, up, size = 1.7) => { use({ l: [.088 * size, -.19, -.02], r: [-.088 * size, -.19 + .008 * wave(t * 2), -.02], thumb: [.055, .05, .06], at: [0, -1.1 * (1 - up), 0] }, FONE); FONE.scale.setScalar(size); FONE.position.set(0, .03, 0); FONE.rotation.set(-.08, 0, 0); };

const COVER = location.search.includes('cover'); // film.html?achaar&cover at 3.55 s: the still for the cover, jar half out
/* ---------- 1. from outside: something goes down into the bag ---------- */
const F = waiting(), her = meera(F), FB = bag(F);
function first(t) {
  const push = on(t, 1.1, 2.5), up = on(t, 2.7, 3.3), again = on(t, 3.8, 4.3) * (1 - on(t, 5.3, 5.7)), y = COVER ? .15 : mix(.2, .012, push) + .012 * wave(t * 11) * (1 - push) * push * 4; FB.jar.position.y = y; place(FB, [0, .5, .36], [-.16, 0, 0]);
  stand(her, [0, -.3, 0]); const top = FB.localToWorld(V(0, y + .175, 0)).toArray(), h = her.to([top[0], Math.max(top[1], .79), top[2]]);
  her.pose({ sit: 1, look: [.75 * wave(t * 2.1) * (up - again) * (1 - on(t, 5.3, 5.7)), mix(-.8, .05, up) - .75 * again], brow: .8, mood: again > .3 ? 'sad' : undefined, shut: wink(t) && t < v(5.4), head: [.22 * (1 - up) + .16 * again, .28 * wave(t * 2.1) * (up - again) * (1 - on(t, 5.3, 5.7)), 0], r: mix3([-.3, 1.12, .4], [h[0], h[1] + .012, h[2]], COVER ? 0 : ramp(t, .45, 1.0)), l: [.19, .98, .44] });
}

/* ---------- interview rooms ---------- */
const O = office(), OB = bag(O), men = [boss(O, '#59637a', '#2a2526', { glasses: true }), boss(O, '#7a4b57', '#3a2420', { tie: '#e6ddc8' }), boss(O, '#46605a', '#77747a', { moustache: true }), boss(O, '#8a6f4e', '#1d1a1c', { skin: '#a87048' }), boss(O, '#4b5b8a', '#4b434b', { moustache: true, glasses: true })], mate = put(O, { skin: '#c98e62', top: '#8a4f5c', legs: '#2f333d', hair: '#2a2526' }), mam = madam(O), dabba = jar(O, 1.25), smell = quad(O, .95, 1.2, AROMA, [0, 1.15, .12]), offAll = [...men, mate, mam, OB, dabba, smell];
const blinds = O.children.filter(m => m.geometry?.parameters.width === 1.6 && m.geometry.parameters.height === .05), sky = box(O, [1.6, 1, .072], flat('#cdeaf6'), [-.75, 1.85, -1.624]); O.desk.position.set(0, 0, .05);
const inbag = (o = {}) => place(OB, [0, .4, .8], [-.42, 0, 0]) || (OB.jar.position.y = o.y ?? .012, OB.jar.visible = o.has ?? true, OB.zip(o.zip ?? 0), OB.oil(o.oil ?? 0));
const ask = (p, t, a, b, o = {}) => p.pose({ sit: 1, at: [0, 0, -.5], look: [0, -.02], brow: .3, talk: said(t, a, b), shut: wink(t, 1), head: [.02 + .05 * lips(t) * (said(t, a, b) > 0), .05 * wave(t * .9), 0], l: [.2, .98, .4], r: [-.16, 1.0 + .05 * said(t, a, b), .42], ...o });
function lie(t) { only(offAll, men[0], OB); men[0].g.visible = true; const z = on(t, 8.35, 8.95), reach = on(t, 7.9, 8.3); ask(men[0], t, 6.88, 7.8); inbag({ zip: z }); const a = OB.localToWorld(V(-.15 + .3 * z, .27, .0)); bare({ r: mix3([-.2, -.45, 0], spot(a.x, a.y, a.z), reach) }); }
function laugh(t) { // what she is afraid of
  only(offAll, men[1], mate); const k = on(t, 17.1, 17.5); [men[1], mate].forEach((p, i) => p.pose({ sit: 1, at: [i ? .36 : -.34, .02 * Math.abs(wave(t * 12 + i)) * k, -.5], yaw: (i ? -.25 : .25) * k, look: [(i ? -.4 : .4) * (1 - on(t, 17.6, 18)), 0], brow: .9, mood: k > .3 ? 'smile' : undefined, talk: 0, shut: k > .5 && wave(t * 2.3 + i) > -.6, head: [-.18 * k + .07 * wave(t * 12 + i) * k, 0, .1 * (i ? -1 : 1) * k], l: [.2, 1, .38], r: i ? [-.2, 1, .38] : mix3([-.2, 1, .38], [-.05, 1.12, .3], k) })); bare();
}
function four(t) { // four interviews, the same empty box
  const i = Math.min(3, Math.max(0, Math.floor((t - v(19)) / .42))), p = men[i], cv = on(t, 20.7, 21.1); only(offAll, p); ask(p, t, 0, 0, { look: [.0, mix(-.1, -.7, cv)], brow: -.2 + .5 * cv, mood: 'sad', head: [.1 + .1 * cv, .14 * wave((t - v(21.4)) * 6) * on(t, 21.4, 21.6), 0] });
  use({ l: [.15, -.2, -.02], r: [-.15, -.2, -.02], thumb: [.05, .03, .05], at: [0, -.8 * (1 - on(t, 20.6, 21)), 0] }, CV); CV.scale.setScalar(1.12); CV.position.set(0, .02, 0); CV.rotation.set(-.12, 0, .01 * wave(t * 1.3));
}
function leak(t) { // the fifth
  const oil = on(t, 23.5, 24.8), nose = on(t, 25.4, 25.8), up = on(t, 27.6, 28.1), open = on(t, 28.35, 28.9), A = men[4]; only(offAll, A, mate, OB, smell); inbag({ zip: 1, oil }); AROMA.redraw(t, on(t, 25.1, 26.4) * (1 - .8 * open)); smell.position.x = mix(0, -.4, open);
  const sn = Math.max(0, wave(t * 7)) * nose * (1 - up); bare({ l: mix3([.2, -.45, 0], spot(.12, .62, .92), on(t, 24.3, 24.7) * (1 - nose)), r: mix3([-.2, -.45, 0], spot(-.12, .62, .92), on(t, 24.3, 24.7) * (1 - nose)) });
  mate.pose({ sit: 1, at: [.38, 0, -.5], yaw: -.12, look: [mix(-.2, -.75, up), mix(-.6, .15 + .3 * wave(t * 2), nose)], brow: .1 + .8 * nose, shut: nose > .5 && up < .1 && sn > .6, head: [.12 - .24 * nose - .08 * sn, .2 * wave(t * 2.4) * nose - .3 * up, 0], l: [.2, 1, .38], r: [-.16, 1.02, .4] });
  A.pose({ sit: 1 - up, at: [mix(-.3, -.62, up), 0, mix(-.5, -1.2, up)], yaw: mix(.1, Math.PI, up), look: [mix(.1, .5, nose), mix(-.6, .1, nose)], brow: .1 + .8 * nose, head: [.12 - .24 * nose - .08 * sn, -.2 * wave(t * 2.1) * nose * (1 - up), 0], l: mix3([.2, 1, .38], [.3, 1.35 + .28 * open, .28], up), r: mix3([-.16, 1.02, .4], [-.3, 1.35 + .28 * open, .28], up) });
  shades(open);
}
const shades = k => { blinds.forEach((b, i) => b.visible = b.position.y > 1.37 + .85 * k); sky.visible = k > .02; sky.scale.y = Math.max(.02, k); sky.position.y = 1.35 + .5 * k; };
function truth(t) { // the same question. This time the bag opens
  only(offAll, mam, OB, dabba); const reach = on(t, 78.6, 78.9), z = 1 - on(t, 78.75, 79.15), lift = on(t, 79.25, 79.7), land = on(t, 79.7, 80.15), see = on(t, 79.9, 80.2), glad = ramp(t, v(80.45) + .1, v(80.45) + .7); inbag({ zip: z, has: lift <= 0 }); const base = OB.localToWorld(V(0, .012, 0)).toArray(), p = lift < 1 ? mix3(base, [0, 1.0, .5], lift) : mix3([0, 1.0, .5], [0, .672, .12], land); place(dabba, p, [-.42 * (1 - Math.max(lift, land)), 0, 0]); dabba.visible = lift > 0; dabba.lid(0);
  ask(mam, t, 77.2, 78.1, { look: [0, mix(-.02, -.72, see)], brow: mix(.3, .95, see), mood: glad > .4 ? 'smile' : undefined, head: [.12 * see, 0, .08 * glad] });
  const pull = OB.localToWorld(V(-.15 + .3 * z, .27, 0)), side = s => spot(p[0] + s * .105, p[1] + .08, p[2] + .02), away = on(t, 80.2, 80.5), go = lift > 0 ? 1 : 0; bare(go ? { l: mix3(side(1), REST.l, away), r: mix3(side(-1), REST.r, away), thumb: [.03, .03, .04] } : { r: mix3(REST.r, spot(pull.x, pull.y, pull.z), reach) });
}

/* ---------- home ---------- */
const K = kitchen(), m = maa(K), KB = bag(K), work = jar(K, 1.25), two = [jar(K, 1.25), jar(K, 1.25)], kAll = [m, KB, work, ...two, K.barni, K.spoon, ...K.row];
const row = n => K.row.forEach((j, i) => { place(j, [-.62 + (i % 3) * .19, .645, .22 - Math.floor(i / 3) * .2]); j.visible = i < n; });
const stir = t => { stand(m, [.1, 0, -.68]); const a = t * 3.2; place(K.barni, [.1, .645, -.12]); const tip = [.1 + .035 * Math.cos(a), .92, -.12 + .035 * wave(a)], top = [.1 + .07 * Math.cos(a), 1.2, -.12 + .07 * wave(a) - .06]; K.spoon.visible = true; const A = V(...tip), B = V(...top); K.spoon.position.copy(A).lerp(B, .5); K.spoon.quaternion.setFromUnitVectors(V(0, 1, 0), B.sub(A).normalize()); return m.to(top); };
function trade(t) { // Mummy makes it, Meera sells it, and nobody is told
  only(kAll, m, K.barni, K.spoon, ...K.row); K.when(-1, false); K.mon.visible = false; row(6); const h = stir(t), smile = on(t, 11.9, 12.2), up = on(t, 13.1, 13.5), hide = on(t, 15.2, 15.8);
  m.pose({ at: [.1, 0, -.68], look: [0, mix(-.7, .02, smile * (1 - on(t, 13, 13.3)))], brow: .25, mood: 'smile', shut: wink(t), head: [.16 * (1 - smile), .05 * wave(t * 1.6), 0], r: h, l: [.2, .98, .42] });
  PHONE.redraw({ step: 0, scroll: on(t, 13.4, 15) }); cell(t, up * (1 - hide));
}
function hurt(t) { // the worst line in the film
  only(kAll, m, KB, work); K.when(-1, true); K.mon.visible = false; KB.zip(0); KB.oil(.9); KB.jar.visible = false; place(KB, [.27, .645, .02], [-.12, -.2, 0]); const lift = on(t, 30.2, 31.2), stop = on(t, 33.1, 33.4), back = on(t, 34.5, 35.5), p = mix3(mix3([-.18, .645, -.05], [.2, .99, -.05], lift), [-.16, .66, -.12], back); place(work, p); work.lid(0); stand(m, [0, 0, -.66]); const q = m.to([p[0], p[1] + .08, p[2]]);
  m.pose({ at: [0, 0, -.66], look: [mix(.35, 0, on(t, 32, 32.4)), mix(mix(-.4, .08, on(t, 32, 32.4)), -.85, on(t, 34.1, 34.6))], brow: mix(.2, 1, stop), mood: stop > .5 ? 'sad' : 'smile', shut: wink(t), head: [.05 + .2 * on(t, 34.1, 34.8), 0, 0], l: [q[0] + .1, q[1], q[2]], r: [q[0] - .1, q[1], q[2]] }); bare();
}
function gone(t) { // next morning: a clean bag with an empty place
  only(kAll, KB); K.when(-1, false); K.mon.visible = true; KB.zip(0); KB.oil(0); KB.jar.visible = false; place(KB, [0, .645, .2], [-.12, 0, 0]); const o = on(t, 36, 36.6); bare({ l: mix3(REST.l, spot(.2, .84, .28), o), r: mix3(REST.r, spot(-.2, .84, .28), o) });
}
function mends(t) { // she asks for two
  only(kAll, m, ...two); K.when(-1, false); K.mon.visible = true; const turn = on(t, 75.35, 75.95), give = on(t, 76.2, 76.75), y = ramp(t, v(75.9), v(75.9) + .5);
  m.pose({ at: [0, 0, -.72], yaw: Math.PI * (1 - turn), look: [0, mix(.05, .0, give)], brow: .9, mood: turn > .8 ? 'smile' : undefined, shut: wink(t, 1), head: [mix(.15, .02, turn), 0, .06 * y], cry: y > .3 ? .01 : 0, l: mix3([.14, 1.02, .34], [.15, 1.0, .52], give), r: mix3([-.14, 1.02, .34], [-.15, 1.0, .52], give) });
  two.forEach((j, i) => { const s = i ? .15 : -.15, h = m.near(i ? .14 : -.14, .92, .4); place(j, mix3(h, [s, .647, .02], give)); j.visible = turn > .3; });
}
function sold(t) { // jars leave the table and nobody counts them
  only(kAll, m, ...K.row, ...two); K.when(-1, false); K.mon.visible = false; [...K.row, ...two].forEach((j, i) => { const x = ((i * .22 + (t - v(59.3)) * .62) % 1.76) - .88; place(j, [x, .647 + .02 * Math.abs(wave(t * 9 + i * 2)), .12]); j.visible = Math.abs(x) < .72; });
  m.pose({ at: [0, 0, -.68], look: [.5 * wave(t * 2.6), -.5], brow: .8, mood: 'smile', shut: wink(t), head: [.1, .22 * wave(t * 2.6), 0], l: [.24, 1.0 + .05 * wave(t * 9), .42], r: [-.24, 1.0 - .05 * wave(t * 9), .42] }); bare();
}
const COUNTED = v(67.42) + .4;
function proud(t) { // two years of work, and the person who did it
  only(kAll, m, K.barni, K.spoon, ...K.row); K.when(-1, false); K.mon.visible = false; row(6); const h = stir(t), up = ramp(t, COUNTED + .15, COUNTED + .5); m.pose({ at: [.1, 0, -.68], look: [0, mix(-.7, .04, up)], brow: .3 + .4 * up, mood: 'smile', shut: false, head: [.16 * (1 - up), 0, .06 * up], r: h, l: [.2, .98, .42] }); bare();
}
function order(t) { // the last message, then the lid
  only(kAll, m, K.barni, K.spoon, ...K.row); K.when(-1, true); K.mon.visible = false; row(6); const h = stir(t), seen = on(t, 82.35, 82.6) * (1 - on(t, 83.4, 83.8)); m.pose({ at: [.1, 0, -.68], look: [0, mix(-.6, .03, seen)], brow: .2 + .4 * seen, mood: 'smile', shut: wink(t), head: [.14 * (1 - seen), 0, .05 * seen], r: h, l: [.2, .98, .42] });
  const buzz = ramp(t, v(83.3), v(83.6)); PHONE.redraw({ step: 2, a: buzz, b: on(t, 85, 85.4), who: ramp(t, v(86.96) - .1, v(86.96) + .15) }); cell(t, on(t, 80.75, 81.2) * (1 - on(t, 82.2, 82.6)) + on(t, 83.2, 83.55), 1.7 + .1 * on(t, 85, 86.6)); FONE.position.x += .006 * wave(t * 70) * buzz * (1 - ramp(t, v(83.6), v(83.9)));
}
const LASTAT = v(87.83) + .35;
function shutlid(t) { // the first object of the film, closed on purpose
  only(kAll, m, work); K.when(-1, true); K.mon.visible = false; const k = ramp(t, LASTAT + .15, LASTAT + .75), turn = ramp(t, LASTAT + .75, LASTAT + 1.25); place(work, [0, .645, .2]); work.lid(1 - k, -1.1 * turn); m.pose({ at: [.05, 0, -.68], look: [0, -.55], brow: .4, mood: 'smile', shut: wink(t), head: [.1, 0, .05], l: [.2, .98, .4], r: [-.2, .98, .4] });
  const y = .645 + .125 * 1.25 + .1 * 1.25 * (1 - k) + .035, off = ramp(t, LASTAT + 1.3, LASTAT + 1.6); bare({ r: mix3(spot(-.1 + .03 * turn, y - .005, .22 + .05 * turn), REST.r, off), l: mix3(spot(.115, .72, .22), REST.l, off), thumb: [.035, .02, .04] });
}

/* ---------- weekend: the class on her laptop ---------- */
const D = home(); desk(D, { z: -.2, wall: false, monitor: false }); box(D, [2.6, .05, 1.8], '#c3a27c', [0, .629, -1.1]); D.table.visible = false; D.when(-1, false);
function learn(t) {
  const step = t < v(46.5) ? 0 : t < v(48.45) ? 1 : t < v(57) ? 2 : t < v(61.2) ? 5 : t < COUNTED + .1 ? 3 : 4, ph = on(t, 52.5, 53) * (1 - on(t, 56.84, 57)), big = step === 4 ? on(t, 69, 70.4) : step === 3 ? .6 * on(t, 64.6, 66.4) : step === 5 ? .5 * on(t, 57.2, 58.4) : .5 * on(t, 50.8, 51.6);
  const n = clamp((t - v(65.4)) / (v(67.26) - v(65.4))); // the counter lands on 240 with the voice
  SCR.redraw({ step, now: t, title: on(t, 41.4, 41.8), what: on(t, 44.3, 44.7), ticks: on(t, 47.2, 47.7), hand: 0, talk: said(t, 49.89, 50.85), down: on(t, 51, 51.3), shut: wink(t), feed: on(t, 61.4, 64.5), years: on(t, 64.88, 65.2), count: 240 * (1 - (1 - n) ** 2), wow: step === 5 ? (t < v(58.4) ? lips(t) * .6 + .4 : 0) * (t < v(57.62) || t > v(57.62) ? 1 - on(t, 57.6, 57.75) : 0) : ramp(t, v(67.2), v(67.2) + .25) * (1 - ramp(t, v(67.2) + .25, v(67.2) + .6)), line1: ramp(t, v(68.2), v(71.75)), line2: ramp(t, v(72.02), v(72.66)), chips: ramp(t, v(72.75), v(72.75) + .3), blink: t % 1 < .55 });
  if (ph > .01) { PHONE.redraw({ step: 1, a: on(t, 53.4, 53.7), b: on(t, 55.35, 55.6), d: on(t, 56.2, 56.45) }); cell(t, ph); FONE.position.x += .007 * wave(t * 70) * [53.4, 55.35, 56.2].reduce((s, a) => s + on(t, a - .1, a) * (1 - on(t, a + .25, a + .35)), 0); return; }
  const type = step === 4 && t < v(72.7) ? 1 : .15, k = .016 * wave(t * 21) * type; use({ l: [.12, -.2 + k - .03 * big, .11 + .1 * big], r: [-.12, -.2 - k - .03 * big, .11 + .1 * big], thumb: [.05, 0, .05] }, LAP); LAP.scale.setScalar(1.12 + .2 * big); LAP.position.set(0, -.1 - .05 * big, -.02); LAP.rotation.set(.3, 0, 0);
}

const KITCH = [1.06, 1.04, 1.03, '#ffe6bd', 1.9, 1.75], EVE = [.95, 1.05, 1.02, '#ffc98e', 1.6, 1.3], FEAR = [.55, 1.08, .98, '#dfe4ff', 1.5, 1.6], SUNNY = [1.05, 1.04, 1.03, '#fff0d6', 1.9, 1.75];
const TAG = [0, 1.28, 1.12, 0, .73, .36, 36], AT = [0, 1.36, 1.12, 0, 1.12, -.5, 56], DOWN = [0, 1.36, 1.14, 0, .56, .8, 60];
const cut = (z, from, a, b) => gaze(v, [[from, ...a], [z, ...b]]);
const LOOK = gaze(v, [[40.2, 0, 1.3, 1.1, 0, 1.12, -1, 62], [48.4, 0, 1.3, 1.08, 0, 1.1, -1, 56], [57, 0, 1.3, 1.08, 0, 1.08, -1, 56], [73, 0, 1.3, 1.08, 0, 1.08, -1, 54]]);
const SHOTS = [
  [0, F, first, dive(gaze(v, [[-.3, ...TAG], [1.6, ...TAG], [2.6, 0, 1.28, 1.95, 0, 1.0, .1, 42], [3.6, 0, 1.28, 1.9, 0, 1.02, .1, 42], [4.3, 0, 1.3, 1.45, 0, .92, .3, 40], [5.2, 0, 1.3, 1.4, 0, .92, .3, 40], [5.8, 0, 1.34, .95, 0, 1.3, 0, 40]]), .081, 1.3355, v(5.75), v(6.55)), 0, OFFICE],
  [v(6.62), O, lie, gaze(v, [[6.6, ...AT], [7.75, ...AT], [8.2, ...DOWN], [9.2, ...DOWN]]), 0, OFFICE],
  [v(9.15), K, trade, gaze(v, [[9.1, -.3, 1.3, .95, -.45, .6, .1, 56], [11, -.2, 1.32, 1.0, -.3, .66, .0, 58], [11.9, .02, 1.38, 1.05, .1, 1.18, -.5, 54], [13, .02, 1.38, 1.02, .1, 1.2, -.5, 52], [16.8, .02, 1.38, .98, .1, 1.16, -.5, 52]]), 0, KITCH],
  [v(16.72), O, laugh, gaze(v, [[16.7, 0, 1.36, 1.2, 0, 1.16, -.5, 60], [18.7, 0, 1.36, 1.0, 0, 1.2, -.5, 66]]), 0, FEAR],
  [v(18.85), O, four, gaze(v, [[18.8, ...AT], [20.6, ...AT], [22.7, 0, 1.36, 1.06, 0, 1.1, -.5, 52]]), 0, OFFICE],
  [v(22.75), O, leak, gaze(v, [[22.7, ...DOWN], [24.7, 0, 1.36, 1.1, 0, .58, .8, 54], [25.35, 0, 1.38, 1.18, .03, 1.12, -.5, 60], [27.7, 0, 1.38, 1.14, .02, 1.14, -.5, 58], [28.3, 0, 1.4, 1.1, -.36, 1.38, -1, 56], [29.8, 0, 1.4, 1.0, -.42, 1.42, -1, 54]]), 0, OFFICE],
  [v(29.75), K, hurt, gaze(v, [[29.7, 0, 1.38, 1.14, .02, 1.1, -.4, 60], [33, 0, 1.38, 1.04, .02, 1.2, -.5, 56], [34.2, 0, 1.38, 1.0, .0, 1.2, -.5, 55], [35.8, 0, 1.38, .98, 0, 1.08, -.5, 56]]), 0, NIGHT],
  [v(35.72), K, gone, gaze(v, [[35.7, 0, 1.4, 1.0, 0, .9, -.1, 60], [36.8, 0, 1.4, .82, 0, .72, .2, 52], [38.02, 0, 1.4, .72, 0, .72, .2, 46], [38.3, 0, 1.4, .72, 0, .74, .2, 46], [39, .15, 1.5, .5, .32, 1.75, -1.6, 38], [40.2, .16, 1.52, .4, .32, 1.75, -1.6, 35]]), 0, MORNING],
  [v(40.2), D, learn, LOOK, 0, SUNNY],
  [v(59.3), K, sold, gaze(v, [[59.2, 0, 1.38, 1.2, 0, 1.02, -.2, 62], [61.2, 0, 1.38, 1.12, 0, 1.03, -.2, 60]]), 0, KITCH],
  [v(61.15), D, learn, LOOK, 0, SUNNY],
  [COUNTED, K, proud, gaze(v, [[67, .02, 1.38, 1.05, .1, 1.2, -.5, 54], [68, .02, 1.38, .95, .1, 1.24, -.5, 50]]), 0, KITCH],
  [v(67.7), D, learn, LOOK, 0, SUNNY],
  [v(72.85), K, mends, gaze(v, [[72.8, 0, 1.38, 1.2, 0, 1.14, -.6, 56], [75.3, 0, 1.38, 1.1, 0, 1.16, -.6, 52], [76.1, 0, 1.38, .95, 0, 1.22, -.6, 48], [76.9, 0, 1.38, 1.0, 0, 1.02, -.4, 54]]), 0, MORNING],
  [v(76.92), O, truth, gaze(v, [[76.9, ...AT], [78.1, ...AT], [78.6, ...DOWN], [79.25, ...DOWN], [79.8, 0, 1.38, 1.12, 0, .92, -.05, 58], [80.6, 0, 1.38, 1.04, 0, .98, -.3, 57], [80.8, 0, 1.38, 1.03, 0, .98, -.3, 57]]), 0, OFFICE],
  [v(80.72), K, order, gaze(v, [[80.7, .02, 1.38, 1.1, .1, 1.08, -.5, 58], [87, .02, 1.38, 1.04, .1, 1.08, -.5, 54]]), 0, EVE],
  [LASTAT, K, shutlid, gaze(x => x + LASTAT, [[-.1, 0, 1.2, .95, 0, .84, .15, 44], [1.6, 0, 1.18, .82, 0, .82, .2, 36]]), 0, EVE],
];
const SUBS = [
  [.1, 1.62, '<b>Meera</b> har interview mein'], [1.64, 3.5, 'ek hi <b>jhooth</b> bolti thi.'], [3.72, 6.5, 'Aur sach uske<br><b>bag mein</b> rakha tha.'], [6.84, 8.05, '"Ghar pe <b>kya karti ho?"</b>'], [8.28, 9.1, '<b>"Kuch nahi."</b>'], [9.24, 11.75, 'Asal mein, ghar<br><b>achaar</b> se chalta tha.'], [11.96, 13.2, '<b>Mummy</b> banati thi.'], [13.28, 14.45, '<b>Meera</b> bechti thi.'], [14.64, 16.6, 'Par yeh usne<br><b>kabhi nahi</b> bataya.'], [16.76, 18.75, 'Dar tha, <b>log hasenge.</b>'],
  [19.13, 20.62, '<b>Chaar interview</b><br>ho chuke the.'], [20.84, 22.75, 'Chaaron mein<br>CV <b>khaali</b> thi.'], [22.92, 25, 'Paanchve interview mein<br><b>dabba khul gaya.</b>'], [25.19, 27.9, 'Poore kamre mein <b>nimbu</b><br><b>ke achaar</b> ki khushboo.'], [28.12, 29.72, 'Interviewer ne<br><b>khidki khol di.</b>'],
  [29.88, 31.75, 'Us raat Meera ne<br>Mummy se kaha,'], [31.96, 34, '"Mere bag mein achaar<br><b>mat rakha karo."</b>'], [34.28, 35.7, 'Mummy ne<br><b>kuch nahi</b> kaha.'], [35.96, 38.04, 'Agle din,<br><b>dabba nahi tha.</b>'], [38.36, 40.18, 'Somvaar ko<br><b>chhatha interview</b> tha.'],
  [40.4, 41.4, 'Meera weekend pe'], [41.42, 43.2, '<b>Jiti AI Academy</b><br>mein seekhti thi,'], [43.4, 44.85, 'jahan <b>digital marketing</b>'], [44.87, 46.4, '<b>AI ke saath</b><br>sikhayi jaati hai.'], [46.6, 48.4, 'Us din sabki<br><b>CV</b> ban rahi thi.'], [48.52, 49.8, 'Ek student ne poochha,'], [49.85, 51.1, '"Shaam ko<br><b>kya karti ho?"</b>'], [51.23, 51.94, '<b>"Kuch nahi."</b>'],
  [52.12, 53.4, 'Tabhi uska <b>phone</b> baja.'], [53.53, 55.2, '"Didi, <b>do dabbe</b> nimbu."'], [55.4, 56.0, 'Phir baja.'], [56.25, 56.95, '<b>Phir baja.</b>'], [57.05, 57.8, '"Yeh <b>kaun</b> hain?"'], [57.9, 58.6, '<b>"Customer."</b>'], [58.72, 59.28, '"Kitne?"'], [59.48, 61.05, 'Meera ko <b>khud</b><br>nahi pata tha.'],
  [61.32, 63.5, 'Usne apne saare order<br><b>AI ko diye.</b>'], [63.72, 64.54, 'AI ne <b>gine.</b>'], [64.84, 65.46, '<b>Do saal.</b>'], [65.8, 67.4, 'Do sau chaalis<br><b>customer.</b>'], [67.72, 70.2, 'CV ki khaali jagah pe<br>Meera ne <b>khud likha,</b>'], [70.41, 71.9, '"Mummy ka <b>achaar</b><br>bechti hoon.'], [72.03, 72.8, '<b>WhatsApp</b> pe."'],
  [73.08, 75, 'Somvaar subah Meera ne<br>khud kaha,'], [75.16, 76.9, '"Mummy, aaj<br><b>do dabbe</b> dena."'], [77.16, 78.2, '"Ghar pe <b>kya karti ho?"</b>'], [78.49, 80.5, 'Is baar, Meera ne<br><b>bag khola.</b>'], [80.84, 82.62, 'Naukri ka <b>jawab</b><br>aana baaki tha.'], [82.84, 84.78, 'Par us shaam ek<br><b>naya order</b> aaya.'], [84.95, 86.74, 'Number, <b>do sau iktaalis.</b>'], [86.92, 87.95, '<b>Interviewer</b> ka.'],
].map(([a, b, s]) => [a < .2 ? 0 : v(a), v(b), s]);
shades(0);
const inner = SHOTS.map(([a, r, act, ...x]) => [a, r, act === leak ? act : (t, k) => { if (r === O) shades(0); act(t, k); }, ...x]);
film({ shots: inner, subs: SUBS, rooms: [F, O, K, D], end: END, lens: .42 });
