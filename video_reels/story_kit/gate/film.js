// "Gate Number Do", the full film, seen through Deepak's eyes. We see him from outside only when his camera goes on.
// x = seconds in the take; v(x) = seconds in the film, with the silences of audio/join-gate.py.
import LIPS from './lips.js';
import { clamp, ramp, flat, box } from '../kit.js';
import { film, cam, V, me, mine, gaze, mix, mix3, wave, quad, put, HOME, OFFICE, MORNING, DAY, group } from '../look.js';
import { boss, phone, laptop } from '../do-tiffin/world.js';
import { office } from '../achaar/world.js';
import { deepak, newGuard, neha, staff, pass, street, front, shop, cabin, DEGREE, BOOK, CV as CVS, SCR, GROUP, HUD, COUNT } from './world.js';
const GAPS = [[3.3, .5], [5.8, .4], [10.77, .3], [14.05, .2], [16.6, .4], [24.37, .3], [29, .5], [35.92, .3], [37.46, .8], [41.2, .3], [43.1, .4], [47.47, .4], [49.42, 1.6], [53.1, .8], [57.54, .3], [60, .8], [63.95, .3], [68.41, .4], [75.38, .5], [77.07, .7], [79.62, .4], [83.68, .3], [84.47, .5], [87.4, .3], [89.59, .6], [92.84, .4], [94.14, .9], [95.32, .3]];
const v = x => GAPS.reduce((s, [at, g]) => s + (at < x ? g : 0), x + .3), END = 113.2;
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.1 < .13;
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const stand = (p, at, yaw = 0) => { p.g.position.set(...at); p.g.rotation.set(0, yaw, 0, 'YXZ'); p.g.updateWorldMatrix(true, true); }; // before p.to(): on the first frame of a shot the person is still where the last shot left them

/* ---------- his hands: in uniform, and later in his own white shirt ---------- */
let plain = false; const dress = o => { const n = me.children.length, h = mine({ skin: '#b97f52', ...o }); return [h, me.children.slice(n)]; };
const UNI = dress({ sleeve: '#6f86a6', cuff: '#2c3a55' }), OWN = dress({ sleeve: '#f1efe8', cuff: '#ffffff' });
const FONE = phone(me, GROUP), sheet = (w, h, tex) => { const m = box(me, [w, h, .006], flat('#fffdf6'), [0, 0, 0]); quad(m, w, h, tex, [0, 0, .005]); return m; }, DEG = sheet(.42, .306, DEGREE), CV = sheet(.3, .411, CVS), MINE = pass(me, 'Deepak', 'Ad team'), props = [FONE, DEG, CV, MINE];
const use = (o, ...show) => { props.forEach(p => p.visible = show.includes(p)); UNI[1].forEach(m => m.visible = !plain); OWN[1].forEach(m => m.visible = plain); (plain ? OWN : UNI)[0](o); };
const spot = (x, y, z) => cam.worldToLocal(V(x, y, z)).sub(V(0, .03, -.5 / Math.tan(cam.fov * Math.PI / 360))).toArray(); // a place in the room, for a hand
const REST = { l: [.2, -.45, 0], r: [-.2, -.45, 0] }, bare = o => use({ ...REST, ...o });
const view = quad(cam, .9, 1.6, HUD, [0, 0, -1]); view.renderOrder = 9; view.material.depthTest = false;

/* ---------- the gate from inside: his whole day ---------- */
const ST = street(), crew = staff(ST), nehaS = neha(ST), asker = put(ST, { skin: '#c98e62', top: '#8fb8e8', legs: '#3a4a63', hair: '#2a2526' }), tapped = pass(ST, 'Amit', 'Staff'), walkers = [crew[0], crew[1], nehaS, crew[2]], sAll = [...crew, nehaS, asker, tapped];
walkers.forEach(p => { p.fone = box(p.g, [.085, .15, .012], '#16181f', [-.2, 1.13, .37], { rot: [-.5, 0, 0] }); });
const pathx = z => mix(.12, .62, clamp((z + .3) / 1.3));
const walk = (p, t, z, o = {}) => { const s = t * 7.4; p.pose({ at: [pathx(z), .02 * Math.abs(wave(s)), z], yaw: z > -.3 ? .3 : .06, step: .42 * wave(s), look: [-.15, -.85], brow: .05, mood: 'smile', shut: wink(t, z), head: [.2, 0, .03 * wave(s)], r: [-.2, 1.04, .35], l: [.29, .78, .12 + .2 * wave(s)], ...o }); p.g.visible = z < 1.0 && z > -3.6; };
const hold = k => { const [x, y, z] = ST.gate.tip(k); bare({ l: [.2, -.65, 0], r: spot(x, y + .03, z + .03), thumb: [-.03, .0, .05] }); };
const owner = t => ST.shop.owner.pose({ at: [0, 0, -.42], look: [.3 * wave(t), -.6], brow: .2, shut: wink(t), head: [.1, 0, 0], l: [.2, .9, .3 + .06 * wave(t * 6)], r: [-.2, .9, .3 - .06 * wave(t * 6)] });
function first(t) { // somebody else's card. The hand on the gate is his
  only(sAll, crew[0], tapped); const beep = .55, k = ramp(t, .7, 1.25), z = mix(-.86, 1.15, clamp((t - 1.0) / 1.75)), A = crew[0], off = ramp(t, .85, 1.25); ST.gate.light(t > beep); ST.gate.open(k); stand(A, [pathx(z), 0, z], .06);
  const at = mix3([.55, 1.1, -.1 - .05 * ramp(t, .25, beep)], A.near(0, 1.0, .235), off); place(tapped, at, [-.1, 0, .06 * (1 - off)]); const h = A.to([at[0], at[1] - .11, at[2] - .02]); A.pass.visible = false; A.fone.visible = false;
  walk(A, t, z, { step: z > -.85 ? .42 * wave(t * 7.4) : 0, l: mix3(h, [.29, .8, .16 + .2 * wave(t * 7.4)], off), r: [-.29, .8, .12], look: [mix(.6, .0, off), -.6], head: [.12, .2 * (1 - off), 0] }); tapped.visible = z < 1.0; hold(k);
}
const WALK = 1.35; // metres in a second
const queue = (t, t0, gap) => walkers.forEach((p, i) => { p.pass.visible = p.fone.visible = true; walk(p, t, -1.5 + (t - t0 - i * gap) * WALK); });
function crowd(t) { only(sAll); ST.gate.light(true); ST.gate.open(1); queue(t, v(6.1), 1.3); hold(1); } // nobody looks up
function hers(t) { // the same morning again; now we look at one person
  only(sAll, nehaS); ST.gate.light(true); ST.gate.open(1); const z = mix(-2.3, -.45, clamp((t - v(53.1)) / 1.9)), out = clamp((t - v(57.05)) / 1.9); nehaS.pass.visible = nehaS.fone.visible = true; const moving = z < -.46 || out > 0; walk(nehaS, t, z + out * 1.5, { step: moving ? .42 * wave(t * 7.4) : 0, r: [-.24, 1.02, .33] }); hold(1);
}
function choose(t) { only(sAll); ST.gate.open(0); ST.gate.light(false); }
function way(t) { // what people ask first at a gate
  only(sAll, asker); ST.gate.open(0); ST.gate.light(false); const k = on(t, 82.5, 82.9), go = on(t, 82.8, 83.2); asker.pose({ at: [.02, 0, -.95], look: [mix(0, .6, go), .05], brow: .7, talk: said(t, 82.24, 83.0), shut: wink(t), head: [0, .35 * go, 0], r: mix3([-.29, .8, .1], [-.34, 1.25, .34], k), l: [.29, .75, .08] }); bare({ l: mix3(REST.l, [.17, -.02, -.1], go) });
}

/* ---------- the gate from the road: where he now stands ---------- */
const FR = front(), Amit = staff(FR)[0], GUARD = newGuard(FR), HERO = deepak(FR), REG = box(FR, [.46, .025, .315], '#2f4f86', [0, 0, 0]), CARD = pass(FR, 'Deepak', 'Ad team'), fAll = [...FR.children.filter(o => false), Amit, GUARD, HERO, REG, CARD]; quad(REG, .44, .3, BOOK, [0, .014, 0], { rot: [-Math.PI / 2, 0, 0] });
FR.children.filter(o => o.isGroup && o !== FR.gate.swing && ![Amit.g, GUARD.g, HERO.g, CARD].includes(o)).forEach(g => g.visible = false); // the other two office people of staff()
const doors = k => FR.doors.forEach((d, i) => d.position.x = (i ? 1 : -1) * (.52 + .92 * k));
function inside(t) { // the door he has never gone through
  only(fAll, Amit); const z = mix(-2.5, -4.75, clamp((t - v(3.3)) / 2.3)), s = t * 7.4; doors(on(t, 3.75, 4.2) * (1 - on(t, 5.1, 5.7))); FR.gate.open(0); Amit.pose({ at: [0, .02 * Math.abs(wave(s)), z], yaw: Math.PI, step: .42 * wave(s), look: [0, 0], l: [.29, .8, .2 * wave(s)], r: [-.29, .8, -.2 * wave(s)] }); Amit.g.visible = z > -4.5;
}
function seen(t) { // his own camera, by mistake
  only(fAll, HERO); doors(0); FR.gate.open(0); FR.gate.light(false); view.visible = !location.search.includes('cover'); /* film.html?gate&cover: the still for the cover */ const at = v(49.12), k = ramp(t, at + .35, at + .7), low = ramp(t, at + 1.45, at + 2.0); view.scale.setScalar(Math.tan(cam.fov * Math.PI / 360) / .8);
  HERO.pose({ at: [0, 0, .5], look: [mix(-.5, 0, k), mix(-.35, .02, k) - .85 * low], brow: mix(.1, 1, k) - .6 * low, mood: low > .4 ? 'sad' : undefined, talk: k * (1 - low) * .35, shut: t > at + .75 && t < at + .88, head: [mix(.12, -.06, k) + .22 * low, 0, 0], l: [.28, .8, .14], r: [-.28, .8, .14] });
}
function outside(t) { // no uniform, and a new man at his gate
  only(fAll, GUARD, REG); doors(0); const give = on(t, 73.0, 73.9), up = on(t, 74.3, 74.7), wrote = on(t, 75.62, 77.0), back = on(t, 77.02, 77.2); FR.gate.light(false); FR.gate.open(0); BOOK.redraw(wrote);
  const at = mix3([-.02, .86, -.78], [0, 1.0, -.12], give), G = GUARD; place(REG, at, [.55 * give, 0, 0]); stand(G, [0, 0, -.98]); const L = G.to([at[0] + .2, at[1] - .03, at[2] - .1]), Rr = G.to([at[0] - .2, at[1] - .03, at[2] - .1]);
  G.pose({ at: [0, 0, -.98], look: [0, mix(-.6, .02, up)], brow: .15 + .3 * up, talk: said(t, 74.68, 75.5), shut: wink(t, 1), head: [.14 * (1 - up), 0, .05 * said(t, 74.68, 75.5)], l: L, r: Rr });
  const show = on(t, 71.45, 71.8) * (1 - on(t, 72.6, 72.85)), w = V(-.2 + .22 * wrote + .012 * wave(t * 23), .019, .15); REG.updateWorldMatrix(true, false); const p = REG.localToWorld(w), wr = on(t, 75.4, 75.6) * (1 - back);
  bare({ l: mix3(REST.l, [.13, -.14, .02], show), r: mix3(mix3(REST.r, [-.13, -.14, .02], show), spot(p.x, p.y, p.z), wr) });
}
const LASTAT = v(94.4);
function last(t) { // the first picture again, but the card is his
  only(fAll, GUARD, CARD); const beep = v(91.95), k = ramp(t, v(92.2), v(92.7)), tap = on(t, 91.2, 91.6), away = on(t, 92.1, 92.5), G = GUARD, up = ramp(t, v(96.45), v(97.0)), glad = ramp(t, v(97.28) + .25, v(97.28) + .7); doors(0); FR.gate.light(t > beep); FR.gate.open(k);
  const at = mix3([.5, 1.0, .1], [.49, 1.05, -.16], tap); place(CARD, at, [-.12, 0, .05]); CARD.visible = away < .95; CARD.position.y -= .5 * away; const c = [at[0], at[1] - .11 - .5 * away, at[2] + .02];
  stand(G, [-.62, 0, -1.55], .42); const h = G.to(FR.gate.tip(k, .85)); G.pose({ at: [-.62, 0, -1.55], yaw: .42, look: [mix(.25, .05, up), mix(-.85, .06, up)], brow: mix(.05, .95, up) - .3 * glad, mood: glad > .4 ? 'smile' : undefined, shut: t < v(96.4) && wink(t, 1), head: [mix(.26, -.02, up), 0, .05 * glad], l: k > .02 && V(...h).distanceTo(V(.25, 1.2, 0)) < .57 ? h : [.24, .98, .34], r: [-.28, .8, .12] });
  const keep = ramp(t, v(95.2), v(95.8)); if (keep > 0) { MINE.scale.setScalar(1.15); MINE.position.set(.12, -.315 - .35 * (1 - keep), .02); MINE.rotation.set(-.1, -.12, .05 + .02 * wave(t * 1.4)); use({ ...REST, l: [.135, -.44 - .35 * (1 - keep), .03], thumb: [.03, .06, .05] }, MINE); } // the gold card is in the last picture too
  else bare(away < .95 ? { l: spot(...c), thumb: [-.02, .05, .05] } : {});
}

/* ---------- his cabin: the class on a phone that stands on the table ---------- */
const CA = cabin(), TEL = group(CA); box(TEL, [.47, .31, .018], '#16181f', [0, 0, 0]); quad(TEL, .44, .2816, SCR, [0, 0, .011]); box(TEL, [.3, .2, .1], '#2f4f86', [0, -.055, -.09]); TEL.position.set(0, .81, -.25); TEL.rotation.x = -.12;
const days = n => CA.days.material.map.redraw(n);
function papers(t) { // a degree that nobody asked about, and the days that are left
  days(30); TEL.visible = false; const down = on(t, 13.75, 14.3), up = ramp(t, v(10.8), v(11.2)); DEG.position.set(0, .06, 0); DEG.rotation.set(-.1, 0, .012 * wave(t * 1.3)); use({ l: [.2, -.07, .02], r: [-.2, -.07, .02], thumb: [.05, .03, .05], at: [0, -1 * (1 - up) - 1 * down, 0] }, DEG);
}
const tab = o => { TEL.visible = true; bare(o); };
function learn(t) {
  const step = t < v(24.6) ? 0 : t < v(29.23) ? 1 : t < v(31.9) ? 2 : t < v(37.7) ? 3 : t < v(43.33) ? 4 : t < v(49.6) ? 5 : t < v(60.3) ? 6 : 7, press = clamp((t - v(46.9)) / .5);
  SCR.redraw({ step, now: t, title: on(t, 19.75, 20.1), what: on(t, 21.6, 22), net: step === 1 ? on(t, 27.75, 28.1) : on(t, 30.4, 30.8), ads: on(t, 34.2, 35.5), line: clamp((t - v(39.76)) / (v(41.15) - v(39.76))), calls: 11, mic: t > v(46.95), vid: t > v(48.95), press: press > 0 && press < 1 ? press : 0, talk: step === 5 ? said(t, 44.68, 45.9) : step === 6 ? said(t, 51.46, 53.2) : said(t, 67.4, 68.4) || .3 * Math.abs(wave(t * 8)), hush: step === 6 ? 1 - .9 * on(t, 52.2, 52.7) + .9 * on(t, 57.7, 58.1) : 0, down: step === 6 ? on(t, 57.8, 58.3) : 0, shut: wink(t), blink: t % 1 < .55 });
  const type = step === 4 && t < v(41.2) && t > v(39.7) ? 1 : 0, k = .02 * wave(t * 21) * type, tapm = step === 5 ? on(t, 46.3, 46.8) * (1 - on(t, 47.1, 47.4)) + on(t, 48.4, 48.85) * (1 - on(t, 49.0, 49.1)) : 0, cx = t < v(48) ? -.031 : .031;
  const L = spot(.14, .69 + .01 * wave(t), .17), Rr = spot(-.14, .69, .17); tab(type ? { l: spot(.09, .69 + k, .13), r: spot(-.09, .69 - k, .13), thumb: [.03, .05, .02] } : { l: L, r: mix3(Rr, spot(cx - .01, .675, -.06), tapm), thumb: [mix(.05, .0, tapm), .035, mix(.05, -.04, tapm)] });
}
function group10(t) { days(9); TEL.visible = false; const up = on(t, 60.9, 61.4), size = 1.75; GROUP.redraw({ a: on(t, 62.0, 62.3), b: on(t, 64.6, 64.9), d: on(t, 65.5, 65.8) }); use({ l: [.088 * size, -.19, -.02], r: [-.088 * size, -.19 + .008 * wave(t * 2), -.02], thumb: [.055, .05, .06], at: [0, -1.1 * (1 - up), 0] }, FONE); FONE.scale.setScalar(size); FONE.position.set(.006 * wave(t * 70) * [62, 64.6, 65.5].reduce((s, a) => s + on(t, a - .1, a) * (1 - on(t, a + .25, a + .35)), 0), .03, 0); FONE.rotation.set(-.08, 0, 0); }
function resume(t) { days(9); TEL.visible = false; use({ l: [.145, -.085, -.02], r: [-.145, -.085, -.02], thumb: [.05, .03, .05], at: [0, -.8 * (1 - on(t, 66.35, 66.65)), 0] }, CV); CV.scale.setScalar(.94); CV.position.set(0, .13, 0); CV.rotation.set(-.1, 0, .01 * wave(t * 1.3)); }

/* ---------- the cycle shop ---------- */
const SH = shop(), bell = phone(SH, null), tally = quad(SH, .62, .266, COUNT, [.0, 1.93, 0]); bell.scale.setScalar(.8);
function silent(t) { tally.visible = false; place(bell, [.2, .8, .08], [-Math.PI / 2, 0, .2]); SH.s.owner.pose({ at: [0, 0, -.42], look: [.35, -.75], brow: -.1, mood: 'sad', shut: wink(t), head: [.18, .12, .14], l: [.2, 1.12, .3], r: [-.2, .88, .34] }); }
function ringing(t) {
  const n = Math.min(11, 1 + Math.floor(11 * clamp((t - v(41.55)) / (v(42.7) - v(41.55))))), o = SH.s.owner, k = on(t, 41.45, 41.75); COUNT.redraw(n); tally.visible = true; tally.scale.setScalar(1 + .1 * Math.abs(wave(t * 18)) * (n < 11)); stand(o, [0, -.14, -.42]); const at = o.near(.24, 1.36, .1), hop = Math.abs(wave(t * 17)); place(bell, mix3([.2, .8 + .06 * hop, .08], at, k), k > .5 ? [0, .6, .1] : [-Math.PI / 2, 0, .2 + .2 * wave(t * 40)]);
  o.pose({ at: [0, -.14, -.42], look: [0, .1], brow: 1, mood: 'smile', shut: wink(t), head: [-.04, 0, .1 * wave(t * 7)], l: k > .3 ? [.26, 1.3, .12] : [.2, .9, .34], r: [-.36, 1.28 + .07 * wave(t * 12), .3] });
}

/* ---------- the office, at last ---------- */
const O = office(), SIR = boss(O, '#4b5b8a', '#77747a', { moustache: true, glasses: true, tie: '#8a5a3c' }), two = staff(O), paperO = box(O, [.24, .005, .33], flat('#fffdf6'), [.0, .66, .05]), pen = box(O, [.012, .012, .15], '#22262f', [0, 0, 0]), LAP = laptop(O), oAll = [SIR, ...two, paperO, pen, LAP]; O.desk.position.set(0, 0, .05); LAP.show(1); LAP.children.at(-1).children[2].material = flat('#fff', { map: SCR, transparent: true }); quad(paperO, .24, .33, CVS, [0, .004, 0], { rot: [-Math.PI / 2, 0, Math.PI] });
function ask(t) { // he puts the pen down
  only(oAll, SIR, paperO, pen); const down = on(t, 84.15, 84.5), up = on(t, 77.5, 78.4), glad = ramp(t, v(84.6) + .0, v(84.6) + .4); stand(SIR, [0, -.3, -.5]); const w = mix3([-.12, .76, .06], [-.3, .672, .12], down); place(pen, w, [mix(.7, 0, down), .3, 0]); const h = SIR.to([w[0], w[1] + .03, w[2] - .03]);
  SIR.pose({ sit: 1, at: [0, 0, -.5], look: [0, mix(-.75, .02, up)], brow: .2 + .6 * down, mood: glad > .4 ? 'smile' : undefined, talk: said(t, 77.28, 79.7), shut: wink(t, 1), head: [.14 * (1 - up), 0, .06 * glad], l: [.2, 1, .4], r: h }); bare();
}
function badge(t) { // his own card, then the smallest desk in the team
  only(oAll, two[0], two[2], LAP); place(LAP, [0, .665, .05]); LAP.visible = t > v(87.2); SCR.redraw({ step: 4, line: 1 }); two.forEach((p, i) => p.fone && (p.fone.visible = false)); const low = on(t, 87.3, 87.9), nod = on(t, 87.9, 88.3); [two[0], two[2]].forEach((p, i) => { const s = i ? 1 : -1; p.pose({ at: [s * .42, 0, -.85], yaw: -s * .2, look: [0, .02], brow: .5, mood: 'smile', shut: wink(t, i), head: [.1 * nod * Math.abs(wave(t * 3 + i)), 0, 0], l: i && nod ? [.36, 1.28 + .05 * wave(t * 9), .3] : [.29, .8, .1], r: [-.29, .8, .1] }); });
  const up = on(t, 84.85, 85.3); MINE.scale.setScalar(1.75); MINE.position.set(0, .085, 0); MINE.rotation.set(-.06, .28 * wave(t * 1.5) * (1 - low), 0); use({ l: [.15, -.075, -.01], r: [-.15, -.075, -.01], thumb: [.045, .04, .05], at: [0, -.9 * (1 - up) - .95 * low, 0] }, MINE);
}

const GATE = [-.32, 1.4, 1.35, .1, 1.18, -.6, 56], TABLE = [0, 1.22, .95, 0, .72, -.25, 47], ROOM = [0, 1.36, 1.12, 0, 1.12, -.5, 56];
const LOOK = gaze(v, [[16.8, .05, 1.5, 1.5, .05, 1.22, -1.2, 62], [18.2, .05, 1.48, 1.35, .05, 1.16, -1.1, 60], [19.5, ...TABLE], [24.6, 0, 1.2, .9, 0, .72, -.25, 47.5], [25.7, 0, 1.2, .9, 0, .69, -.25, 27], [27.3, 0, 1.2, .9, 0, .69, -.25, 25], [27.9, 0, 1.2, .9, .1, .69, -.25, 31], [29.1, 0, 1.2, .9, .1, .69, -.25, 30], [29.3, 0, 1.2, .9, 0, .72, -.25, 47.5], [34.3, ...TABLE], [41, 0, 1.2, .9, 0, .72, -.25, 47], [43.3, ...TABLE], [49.6, ...TABLE], [53.3, 0, 1.2, .88, 0, .73, -.25, 47.5], [68.6, 0, 1.2, .9, 0, .73, -.25, 47]]);
const SHOTS = [
  [0, ST, first, gaze(x => x, [[-.3, .4, 1.22, .8, .5, 1.0, -.2, 46], [.6, .38, 1.24, .8, .5, 1.0, -.2, 46], [1.5, -.32, 1.4, 1.3, .1, 1.18, -.5, 56], [4.2, ...GATE]]), 0, MORNING],
  [v(3.35), FR, inside, gaze(v, [[3.3, .0, 1.5, -.7, 0, 1.3, -4.4, 64], [6.1, .0, 1.5, -.95, 0, 1.45, -4.4, 60]]), 0, MORNING],
  [v(6.1), ST, crowd, gaze(v, [[6.1, ...GATE], [11.2, -.32, 1.4, 1.3, .1, 1.2, -.6, 54]]), 0, DAY],
  [v(11.08), CA, papers, gaze(v, [[11, 0, 1.4, .95, 0, 1.05, -.9, 56], [13.7, 0, 1.4, .95, 0, 1.05, -.9, 56], [14.4, .2, 1.45, .6, .52, 1.56, -1.3, 44], [16.9, .3, 1.5, .3, .54, 1.59, -1.3, 40]]), 0, HOME],
  [v(16.85), CA, learn, LOOK, 0, HOME],
  [v(31.86), ST, choose, gaze(v, [[31.8, .1, 1.5, .5, .5, 1.3, -5, 60], [34.4, .3, 1.5, .05, .75, 1.3, -5, 52]]), 0, DAY],
  [v(34.38), CA, learn, LOOK, 0, HOME],
  [v(36.18), SH, silent, gaze(v, [[36.1, 0, 1.5, 1.85, .02, 1.14, -.2, 56], [37.75, 0, 1.5, 1.65, .06, 1.12, -.2, 52]]), 0, DAY],
  [v(37.7), CA, learn, LOOK, 0, HOME],
  [v(41.48), SH, ringing, gaze(v, [[41.4, 0, 1.5, 1.85, 0, 1.36, -.2, 60], [43.4, 0, 1.5, 1.7, 0, 1.36, -.2, 60]]), 0, MORNING],
  [v(43.33), CA, learn, LOOK, 0, HOME],
  [v(49.12), FR, seen, gaze(v, [[49.1, .0, 1.6, 2.7, .04, 1.36, .5, 52], [49.7, .0, 1.6, 2.45, .08, 1.38, .5, 51]]), 0, DAY],
  [v(49.66), CA, learn, LOOK, 0, HOME],
  [v(53.15), ST, hers, gaze(v, [[53.1, ...GATE], [55.3, -.32, 1.45, 1.35, .1, 1.24, -.5, 54], [56.1, -.1, 1.36, 1.1, .13, .97, -.3, 34], [57.1, -.1, 1.36, 1.1, .13, .97, -.3, 34], [57.9, -.32, 1.5, 1.3, .3, 1.3, .1, 56]]), 0, MORNING],
  [v(57.7), CA, learn, LOOK, 0, HOME],
  [v(60.28), CA, group10, gaze(v, [[60.2, .1, 1.45, .7, .4, 1.55, -1.3, 48], [61, 0, 1.4, .95, 0, 1.1, -.9, 54], [66.5, 0, 1.4, .9, 0, 1.12, -.9, 52]]), 0, HOME],
  [v(66.42), CA, resume, gaze(v, [[66.4, 0, 1.4, .9, 0, 1.1, -.9, 52], [67.5, 0, 1.4, .86, 0, 1.1, -.9, 50]]), 0, HOME],
  [v(67.42), CA, learn, LOOK, 0, HOME],
  [v(68.6), FR, outside, gaze(v, [[68.6, 0, 1.4, 3.2, 0, 1.3, -1, 54], [71.3, 0, 1.55, .95, 0, 1.32, -1, 58], [71.7, 0, 1.55, .9, 0, 1.12, -.6, 62], [72.5, 0, 1.55, .9, 0, 1.12, -.6, 62], [73.2, 0, 1.6, .85, 0, 1.33, -.9, 60], [75.3, 0, 1.6, .85, 0, 1.35, -.9, 59], [75.75, 0, 1.6, .6, 0, .82, -.2, 58], [77.05, 0, 1.6, .58, 0, .82, -.2, 56]], t => clamp((v(71.3) - t) * 2)), 0, MORNING],
  [v(77.1), O, ask, gaze(v, [[77.1, ...ROOM], [79.7, 0, 1.36, 1.08, 0, 1.14, -.5, 53], [82.2, 0, 1.36, 1.0, 0, 1.16, -.5, 50], [84.1, 0, 1.36, 1.0, 0, 1.08, -.4, 54], [84.9, 0, 1.36, 1.0, 0, 1.1, -.4, 54]]), 0, OFFICE],
  [v(82.2), ST, way, gaze(v, [[82.2, 0, 1.55, .85, .05, 1.34, -.9, 56], [83.9, 0, 1.55, .8, .05, 1.35, -.9, 54]]), 0, DAY],
  [v(83.88), O, ask, gaze(v, [[83.8, 0, 1.36, 1.02, 0, .98, -.35, 54], [84.9, 0, 1.36, 1.0, 0, 1.08, -.4, 54]]), 0, OFFICE],
  [v(84.72), O, badge, gaze(v, [[84.7, 0, 1.4, 1.35, 0, 1.0, -.4, 56], [87.2, 0, 1.4, 1.35, 0, 1.0, -.4, 54], [88, 0, 1.5, 1.45, 0, 1.22, -.6, 58], [89.7, 0, 1.5, 1.4, 0, 1.22, -.6, 56]]), 0, DAY],
  [v(89.76), FR, last, gaze(v, [[89.7, 0, 1.42, 1.9, .1, 1.2, -.6, 54], [91, .4, 1.24, .85, .5, 1.02, -.2, 47], [92.1, .4, 1.24, .83, .5, 1.02, -.2, 46], [92.8, .16, 1.5, .8, -.12, 1.3, -1, 58], [93.4, .14, 1.55, .3, -.15, 1.32, -2, 58], [94.3, .14, 1.58, -.05, -.42, 1.34, -1.8, 58], [95.1, .1, 1.58, -.12, -.58, 1.38, -1.55, 54], [97.3, .08, 1.58, -.16, -.6, 1.4, -1.55, 50]], t => clamp((t - v(92.5)) * 3) * clamp((v(94.2) - t) * 3)), 0, MORNING],
];
const SUBS = [
  [.1, 1.72, '<b>Deepak</b> teen saal se'], [1.74, 3.5, 'ek hi <b>office</b> jaata tha.'], [3.7, 4.76, 'Andar...'], [4.78, 6.05, '<b>kabhi nahi</b> gaya.'], [6.15, 8.05, 'Woh <b>gate pe</b><br>khada hota tha.'], [8.14, 11.0, 'Roz <b>sau logon</b> ke liye<br>darwaza kholta tha.'], [11.22, 12.5, '<b>B.Com</b> pass tha.'], [12.52, 14.27, 'Par kisi ne kabhi<br><b>poochha nahi.</b>'], [14.31, 16.8, 'Aur contract ke bas<br><b>tees din</b> bache the.'],
  [17.05, 18.7, 'Weekend pe,<br><b>usi cabin mein,</b>'], [18.71, 19.82, 'woh <b>seekhta tha.</b>'], [19.9, 21.5, '<b>Jiti AI Academy</b> mein,'], [21.56, 22.86, 'jahan <b>digital marketing</b>'], [22.87, 24.55, '<b>AI ke saath</b><br>sikhayi jaati hai.'], [24.65, 27.15, 'Bas, <b>camera</b> kabhi<br>on nahi karta tha.'], [27.2, 29.1, 'Kehta tha,<br><b>"Net slow hai."</b>'],
  [29.28, 31.82, 'Pehla kaam tha,<br><b>ek dukaan ka ad.</b>'], [31.92, 34.35, 'Deepak ne saamne wali<br><b>cycle ki dukaan</b> chuni.'], [34.4, 36.1, 'AI ne <b>teen ad</b> likhe.'], [36.22, 37.6, '<b>Ek bhi phone</b><br>nahi aaya.'], [37.72, 39.66, 'Phir Deepak ne<br><b>ek line</b> jodi.'], [39.74, 41.42, '<b>"Gate number do</b><br>ke saamne."'], [41.5, 43.28, 'Us din <b>gyaarah</b><br>phone aaye.'],
  [43.36, 44.65, 'Class mein<br>sabne poochha,'], [44.67, 46, '"Yeh line <b>kahan se</b> aayi?"'], [46.08, 47.68, 'Deepak ne <b>mic</b> on kiya.'], [47.75, 48.85, 'Galti se,'], [48.87, 49.65, '<b>camera bhi.</b>'], [49.68, 51.42, 'Ek ladki<br>dheere se boli,'], [51.46, 53.1, '"Yeh toh <b>mere office</b><br>ka gate hai."'],
  [53.43, 54.12, '<b>Neha.</b>'], [54.15, 55.87, 'Roz subah, <b>nau baje.</b>'], [55.92, 57.65, 'Deepak uska <b>naam</b><br>jaanta tha.'], [57.75, 60.2, 'Usne kabhi <b>Deepak ka</b><br><b>naam</b> nahi poochha tha.'],
  [60.3, 61.18, '<b>Do din</b> baad,'], [61.2, 62.76, '<b>job group</b> mein<br>message aaya.'], [62.86, 64.13, 'Bheja tha <b>Neha</b> ne.'], [64.16, 66.35, 'Usi office mein<br><b>ek jagah khaali</b> thi.'], [66.5, 67.4, '<b>CV</b> bani.'], [67.42, 68.55, '<b>Mock interview</b> hua.'],
  [68.62, 71.44, 'Interview ke din, Deepak<br><b>usi gate pe</b> pahuncha.'], [71.47, 72.68, '<b>Bina uniform</b> ke.'], [72.71, 74.65, 'Naye guard ne<br><b>register</b> aage kiya.'], [74.67, 75.55, '<b>"Kahan jaana hai?"</b>'], [75.64, 76.5, 'Deepak ne kaha,'], [76.52, 77.1, '<b>"Andar."</b>'],
  [77.26, 78.58, 'Interviewer ne poochha,'], [78.6, 79.85, '"Yeh line <b>kyun likhi?"</b>'], [79.9, 82.2, '"Sir, <b>teen saal</b><br>gate pe khada tha.'], [82.23, 83.88, 'Log pehle <b>raasta</b><br>poochhte hain.'], [83.91, 84.7, 'Phir <b>daam."</b>'],
  [84.79, 87.54, 'Do hafte baad, <b>Deepak ke</b><br><b>gale mein</b> bhi card tha.'], [87.67, 89.75, 'Ad team ki sabse<br><b>chhoti post.</b>'], [89.83, 91.17, 'Subah, <b>nau baje.</b>'], [91.19, 92.13, '<b>Card</b> lagaya.'], [92.15, 92.97, '<b>Gate khula.</b>'], [93.03, 94.36, 'Par Deepak <b>ruk gaya.</b>'], [94.39, 95.45, 'Guard se poochha,'], [95.5, 97.6, '"Bhaiya, <b>aapka naam</b><br>kya hai?"'],
].map(([a, b, s]) => [a < .2 ? 0 : v(a), v(b), s]);
const inner = SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { owner(t); plain = r !== ST && t >= v(68.5); view.visible = false; act(t, k); }, ...x]);
film({ shots: inner, subs: SUBS, rooms: [ST, FR, CA, SH, O], end: END, lens: .42 });
