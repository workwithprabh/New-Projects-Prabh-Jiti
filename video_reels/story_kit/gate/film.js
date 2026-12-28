// "Gate Number Do", the full film. The viewer has to see Deepak, so the camera stands beside him; only screens and papers are seen through his eyes.
// (v1, 25 Dec 2026, was all through his eyes: the voice said "Deepak" over pictures of other people, and the user could not follow it.)
// x = seconds in the take; v(x) = seconds in the film, with the silences of audio/join-gate.py.
import LIPS from './lips.js';
import { THREE, add, clamp, ramp, flat, box } from '../kit.js';
import { film, cam, V, me, mine, gaze, mix, mix3, wave, quad, put, HOME, OFFICE, MORNING, DAY } from '../look.js';
import { boss, phone, laptop } from '../do-tiffin/world.js';
import { office } from '../achaar/world.js';
import { deepak, himself, newGuard, neha, staff, pass, street, front, shop, cabin, DEGREE, BOOK, CV as CVS, SCR, GROUP, COUNT, LABEL, nest } from './world.js';
const GAPS = [[3.3, .5], [5.8, .4], [10.77, .3], [14.05, .2], [16.6, .4], [24.37, .3], [29, .5], [35.92, .3], [37.46, .8], [41.2, .3], [43.1, .4], [47.47, .4], [49.42, 1.6], [53.1, .8], [57.54, .3], [60, .8], [63.95, .3], [68.41, .4], [75.38, .5], [77.07, .7], [79.62, .4], [83.68, .3], [84.47, .5], [87.4, .3], [89.59, .6], [92.84, .4], [94.14, .9], [95.32, .3]];
const v = x => GAPS.reduce((s, [at, g]) => s + (at < x ? g : 0), x + .3), END = 113.2;
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.1 < .13;
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const stand = (p, at, yaw = 0) => { p.g.position.set(...at); p.g.rotation.set(0, yaw, 0, 'YXZ'); p.g.updateWorldMatrix(true, true); }; // before p.to(): on the first frame of a shot the person is still where the last shot left them
const reach = (p, k, at, rest) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; }; // an arm is .58 long
const name = room => { const g = add(room, new THREE.PlaneGeometry(.4, .148).translate(0, .027, -.002), flat('#141414'), [0, 0, 0], { noInk: true }), q = quad(g, .5, .226, LABEL, [0, 0, 0]); q.renderOrder = 9; return (k, x, z, y = 2.02) => { g.visible = k > .01; g.scale.setScalar(Math.max(.01, k)); g.position.set(x, y, z); }; }; // g: solid plate, keeps the wall's ink lines off the letters
const swinging = (t, w = 7.4, a = .2) => ({ l: [.29, .8, .06 + a * wave(t * w)], r: [-.29, .8, .06 - a * wave(t * w)] });

/* ---------- his hands: in uniform, and later in his own white shirt ---------- */
let plain = false; const dress = o => { const n = me.children.length, h = mine({ skin: '#b97f52', ...o }); return [h, me.children.slice(n)]; };
const UNI = dress({ sleeve: '#6f86a6', cuff: '#2c3a55' }), OWN = dress({ sleeve: '#f1efe8', cuff: '#ffffff' });
const FONE = phone(me, GROUP), CV = box(me, [.3, .411, .006], flat('#fffdf6'), [0, 0, 0]), TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]), props = [FONE, CV, TALL]; quad(CV, .3, .411, CVS, [0, 0, .005]); quad(TALL, .468, .749, SCR, [0, 0, .012]);
const use = (o, ...show) => { props.forEach(p => p.visible = show.includes(p)); UNI[1].forEach(m => m.visible = !plain); OWN[1].forEach(m => m.visible = plain); (plain ? OWN : UNI)[0](o); };
const spot = (x, y, z) => cam.worldToLocal(V(x, y, z)).sub(V(0, .03, -.5 / Math.tan(cam.fov * Math.PI / 360))).toArray(); // a place in the room, for a hand
const REST = { l: [.2, -.6, 0], r: [-.2, -.6, 0] }, bare = o => use({ ...REST, ...o });

/* ---------- the gate from inside: he holds it, people walk towards us ---------- */
const ST = street(), crew = staff(ST), nehaS = neha(ST), asker = put(ST, { skin: '#c98e62', top: '#8fb8e8', legs: '#3a4a63', hair: '#2a2526' }), DS = deepak(ST), ME = himself(ST), GS = newGuard(ST), file = box(ST, [.24, .32, .025], '#a63d2f', [0, 0, 0]), CARD = pass(ST, 'Deepak', 'Ad team'), walkers = [crew[0], crew[1], nehaS, crew[2]], sAll = [...crew, nehaS, asker, DS, ME, GS, file, CARD], nameS = name(ST);
walkers.forEach(p => { p.fone = box(p.g, [.085, .15, .012], '#16181f', [-.2, 1.13, .37], { rot: [-.5, 0, 0] }); });
const HOLD = [-.8, 0, .05], pathx = z => mix(.14, 1.7, clamp((z + .1) / 2.1));
const holder = (p, t, k, o = {}) => { const { yaw = .55 } = o; stand(p, HOLD, yaw); p.pose({ at: HOLD, yaw, look: [.3, -.05], brow: .2, shut: wink(t), l: reach(p, 'l', ST.gate.tip(k, mix(.3, .55, k))), r: [-.29, .78, .08], ...o }); };
const walk = (p, t, z, o = {}) => { const s = t * 7.4; p.pose({ at: [pathx(z), .02 * Math.abs(wave(s)), z], yaw: z > -.1 ? .5 : .04, step: .42 * wave(s), look: [-.15, -.85], brow: .05, mood: 'smile', shut: wink(t, z), head: [.2, 0, .03 * wave(s)], r: [-.2, 1.04, .35], l: [.29, .78, .12 + .2 * wave(s)], ...o }); p.g.visible = z < 2.2 && z > -4; };
const gateS = (k, lit = true) => { ST.gate.open(k); ST.gate.light(lit); };
function crowd(t) { // everybody has a phone in the hand. Nobody looks at him
  only(sAll, DS); gateS(1); walkers.forEach((p, i) => { p.pass.visible = true; p.g.visible = true; walk(p, t, -1.7 + (t - v(6.1) - i * 1.25) * 1.45); }); const nod = Math.max(0, wave((t - v(6.1)) * 5.03 - 1.2));
  holder(DS, t, 1, { look: [.45, .0], mood: 'smile', head: [.16 * nod, .15, 0] });
}
function choose(t) { // the shop is right opposite his gate
  only(sAll, DS); gateS(0, false); const k = on(t, 32.2, 32.7); stand(DS, [-.5, 0, .35], 2.75); DS.pose({ at: [-.5, 0, .35], yaw: 2.75, look: [0, 0], l: [.29, .78, .06], r: mix3([-.29, .78, .06], [-.2, 1.3, .5], k) });
}
function hers(t) { // the same morning, the same angle; now we look at one person
  const z = mix(-2.6, -.15, clamp((t - v(53.1)) / 2.2)), out = Math.max(0, t - v(57.3)) * 1.35, go = z < -.16 || out > 0, after = on(t, 57.9, 58.5), sad = on(t, 58.8, 59.4); only(sAll, DS, nehaS); gateS(1); nehaS.pass.visible = nehaS.fone.visible = true; walk(nehaS, t, z + out, { step: go ? .42 * wave(t * 7.4) : 0, r: [-.24, 1.02, .33] });
  holder(DS, t, 1, { yaw: .55 + .35 * after, look: [mix(.5, .7, after), mix(-.35 * on(t, 55.6, 56), -.5, sad)], mood: sad > .5 ? 'sad' : 'smile', brow: .2 + .4 * sad, head: [.14 * sad, .15, 0] });
}
function way(t) { // what people ask first at a gate
  only(sAll, DS, asker); gateS(0, false); const k = on(t, 82.7, 83.05), at = [.16, 0, -.85]; asker.pose({ at, yaw: -.35, look: [mix(-.4, .7, k), .0], brow: .7, talk: said(t, 82.24, 83.0), shut: wink(t), head: [0, .5 * k, 0], ...swinging(0) }); stand(DS, HOLD, .9); DS.pose({ at: HOLD, yaw: .9, look: [.4, .0], brow: .3, mood: 'smile', shut: wink(t, 1), r: [-.29, .8, .06], l: mix3([.29, .8, .06], [.3, 1.33, .5], k) });
}
function back(t) { // interview day: he comes from the other side, and a new man stands in his place
  only(sAll, GS, ME, file); gateS(0, false); const z = mix(-3.6, -.95, clamp((t - v(68.6)) / 2.5)), go = z < -.96, look = on(t, 71.5, 71.9), s = t * 7.4; nameS(on(t, 68.75, 69.0) * (1 - on(t, 72.3, 72.6)), .12, z, 2.08); ME.pass.visible = false; ME.cords.forEach(c => c.visible = false);
  const at = [.12, go ? .02 * Math.abs(wave(s)) : 0, z]; stand(ME, at, -.12); ME.pose({ at, yaw: -.12, step: go ? .42 * wave(s) : 0, look: [0, mix(.02, -.8, look * (1 - on(t, 72.3, 72.6)))], brow: .5, mood: 'smile', shut: wink(t), head: [.2 * look * (1 - on(t, 72.3, 72.6)), 0, 0], r: [-.13, 1.02, .3], l: go ? [.29, .8, .06 + .2 * wave(s)] : mix3([.29, .8, .06], [.1, 1.12, .24], look) }); const f = ME.near(-.05, 1.06, .27); place(file, f, [0, -.12, .06]);
  holder(GS, t, 0, { yaw: .75, look: [.4, mix(-.7, .0, on(t, 71.2, 71.6))], r: [-.29, .78, .08] });
}
const STOP = v(93.75);
function last(t) { // the same angle again. Now the card is his, and he is the one who looks
  const tap = on(t, 91.1, 91.5), beep = v(91.95), open = ramp(t, v(92.15), v(92.65)), near = mix(-3.0, -.88, clamp((t - v(89.76)) / 1.75)), z = near + .68 * ramp(t, v(92.7), STOP), go = near < -.89 || (t > v(92.7) && t < STOP - .08), s = t * 7.4, turn = ramp(t, STOP - .05, STOP + .55), up = ramp(t, v(96.35), v(96.95)), glad = ramp(t, v(97.28) + .1, v(97.28) + .55);
  only(sAll, GS, ME, CARD); gateS(open, t > beep); const held = tap * (1 - on(t, 92.1, 92.5)), at = [mix(.12, .18, turn), go ? .02 * Math.abs(wave(s)) : 0, z], yaw = -1.0 * turn; ME.cords.forEach(c => c.visible = true); stand(ME, at, yaw); const c0 = ME.near(0, 1.0, .235), c = mix3(c0, [.53, 1.1, -.17], held); ME.pass.visible = held < .02; CARD.visible = held >= .02; if (CARD.visible) place(CARD, c, [-.1, 0, 0]);
  ME.pose({ at, yaw, step: go ? .42 * wave(s) : 0, look: [mix(0, -.1, turn), mix(.02, .0, turn)], brow: .3 + .4 * turn, mood: said(t, 95.5, 97.3) ? undefined : 'smile', talk: said(t, 95.5, 97.3), shut: wink(t), head: [0, 0, 0], r: [-.29, .8, .06 - .2 * wave(s) * go], l: held > .02 ? reach(ME, 'l', [c[0], c[1] - .1, c[2] - .02]) : [.29, .8, .06 + .2 * wave(s) * go] });
  holder(GS, t, open, { yaw: mix(.55, .85, up), look: [mix(.1, .25, up), mix(-.85, .05, up)], brow: .1 + .8 * up, mood: glad > .4 ? 'smile' : undefined, shut: t < v(96.3) && wink(t, 1), head: [mix(.28, -.03, up), .1 * up, .05 * glad] });
}

/* ---------- the gate from the road: the office he only sees from outside ---------- */
const FR = front(), Amit = staff(FR), DF = deepak(FR), MF = himself(FR), GF = newGuard(FR), REG = box(FR, [.46, .025, .315], '#2f4f86', [0, 0, 0]), tapped = pass(FR, 'Amit', 'Staff'), fAll = [...Amit, DF, MF, GF, REG, tapped], nameF = name(FR); quad(REG, .44, .3, BOOK, [0, .014, 0], { rot: [-Math.PI / 2, 0, 0] });
const doors = k => FR.doors.forEach((d, i) => d.position.x = (i ? 1 : -1) * (.52 + .92 * k)), goesIn = (p, t, z, x) => { const s = t * 7.4; p.pose({ at: [x, .02 * Math.abs(wave(s)), z], yaw: Math.PI, step: .42 * wave(s), look: [0, 0], ...swinging(t) }); p.g.visible = z > -4.55; };
function first(t) { // he opens the gate for somebody else, and stays outside
  const A = Amit[0], beep = .55, k = ramp(t, .7, 1.2) * (1 - ramp(t, 2.9, 3.5)), z = mix(.12, -4.7, clamp((t - 1.05) / 3.5)), go = t > 1.05, turn = ramp(t, 3.3, 3.9) * (1 - ramp(t, v(4.9), v(5.4))), sad = ramp(t, v(5.0), v(5.5)); only(fAll, DF, A, tapped); FR.gate.light(t > beep && t < 3.4); FR.gate.open(k); doors(ramp(t, 3.2, 3.7) * (1 - ramp(t, 4.6, 5.1))); nameF(1 - ramp(t, 3.0, 3.3), -.56, -.1, 2.06);
  stand(A, [.24, 0, z], Math.PI); const off = ramp(t, .9, 1.2), c = [.5, 1.2, -.18]; if (go) goesIn(A, t, z, mix(.24, 0, clamp((t - 1.05) / 1.2))); else A.pose({ at: [.24, 0, z], yaw: Math.PI, l: [.29, .8, .06], r: mix3(A.to([c[0], c[1] - .11, c[2] + .03]), [-.29, .8, .06], off) }); place(tapped, mix3(c, [.52, .9, .1], off), [-.1, 0, 0]); tapped.visible = off < .95;
  const yaw = mix(.2, 2.5, turn), at = [-.56, 0, -.1]; stand(DF, at, yaw); DF.pose({ at, yaw, look: [mix(.35 * (1 - ramp(t, 2.4, 2.9)), 0, turn), mix(.0, -.45, sad)], brow: .3 + .3 * sad, mood: sad > .4 ? 'sad' : 'smile', shut: wink(t + .8), head: [.12 * sad, 0, 0], r: [-.29, .8, .06], l: turn > .02 ? [.29, .8, .06] : mix3([.29, .8, .06], reach(DF, 'l', FR.gate.tip(k, .12)), ramp(t, .3, .6) * (1 - ramp(t, 3.1, 3.3))) });
}
function outside(t) { // through his eyes: he has to write his name in the register he used to hold
  only(fAll, GF, REG); doors(0); const give = on(t, 72.7, 73.4), up = on(t, 74.3, 74.7), wrote = on(t, 75.55, 76.4), G = GF; FR.gate.light(false); FR.gate.open(0); BOOK.redraw(wrote);
  const at = mix3([-.02, .86, -.78], [0, 1.0, -.12], give); place(REG, at, [.55 * give, 0, 0]); stand(G, [0, 0, -.98]); const L = G.to([at[0] + .2, at[1] - .03, at[2] - .1]), Rr = G.to([at[0] - .2, at[1] - .03, at[2] - .1]);
  G.pose({ at: [0, 0, -.98], look: [0, mix(-.6, .02, up)], brow: .15 + .3 * up, talk: said(t, 74.68, 75.5), shut: wink(t, 1), head: [.14 * (1 - up), 0, 0], l: L, r: Rr });
  const w = V(-.2 + .22 * wrote + .012 * wave(t * 23), .019, .15); REG.updateWorldMatrix(true, false); const p = REG.localToWorld(w); bare({ r: mix3(REST.r, spot(p.x, p.y, p.z), on(t, 75.4, 75.55)) });
}
function enters(t) { // the door he had never gone through
  only(fAll, MF, GF); MF.pass.visible = false; MF.cords.forEach(c => c.visible = false); FR.gate.light(true); FR.gate.open(1); const k = clamp((t - v(76.45)) / 1.45); doors(ramp(k, 0, .4)); goesIn(MF, t, mix(-1.9, -4.3, k), 0); stand(GF, [-.86, 0, -.95], .5); GF.pose({ at: [-.86, 0, -.95], yaw: .5, look: [.3, 0], brow: .3, shut: false, ...swinging(0) });
}

/* ---------- his cabin ---------- */
const CA = cabin(), DC = deepak(CA), HANDY = box(DC.g, [.3, .16, .018], '#16181f', [0, 1.13, .43], { rot: [-.25, 0, 0] }), DEG = box(DC.g, [.5, .365, .008], flat('#fffdf6'), [0, 1.0, .4], { rot: [-.12, 0, 0] }); quad(DEG, .5, .365, DEGREE, [0, 0, .006]); box(HANDY, [.03, .03, .006], '#3a4050', [.11, .04, -.01]);
const SEAT = [0, 0, -.85], days = n => CA.days.material.map.redraw(n), sits = (t, o) => DC.pose({ at: SEAT, sit: 1, shut: wink(t), l: [.16, 1.1, .42], r: [-.16, 1.1, .42], ...o });
function degree(t) { // a guard with a degree, and the days that are left
  days(30); HANDY.visible = false; const k = on(t, 13.7, 14.3); DEG.visible = true; DEG.position.set(0, 1.03 - .22 * k, .42); const side = on(t, 14.3, 14.7); sits(t, { look: [.75 * side, mix(mix(-.75, .02, on(t, 11.5, 11.9)), .2, side)], brow: .3 + .5 * side, mood: on(t, 12.6, 13) > .5 ? 'sad' : 'smile', head: [.1 * k, .35 * side, 0], l: [.27, 1.02 - .22 * k, .42], r: [-.27, 1.02 - .22 * k, .42] });
}
function studies(t) { days(30); DEG.visible = false; HANDY.visible = true; sits(t, { look: [0, -.6], brow: .3, mood: 'smile', head: [.14 + .05 * wave(t * 2), 0, 0] }); } // the weekend: same cabin, same uniform, a class on the phone
function shy(t) { // why the camera stays off: he looks at his own uniform
  days(30); DEG.visible = false; HANDY.visible = true; const a = on(t, 24.7, 25.1), b = on(t, 25.4, 25.8), c = on(t, 26.4, 26.8); sits(t, { look: [mix(0, .15, b), mix(-.55, -.95, b) + .4 * c], brow: .1 + .5 * b, mood: b > .4 ? 'sad' : undefined, head: [.12 + .2 * b - .1 * c, 0, 0], l: mix3([.16, 1.1, .42], [.1, 1.17, .26], b * (1 - c)) });
}
function idea(t) { days(22); DEG.visible = false; HANDY.visible = true; const k = on(t, 38.1, 38.5); sits(t, { look: [mix(0, .55, k * (1 - on(t, 39.1, 39.4))), mix(-.55, .6, k * (1 - on(t, 39.1, 39.4)))], brow: k, mood: k > .5 ? 'smile' : 'sad', head: [.14 - .18 * k, .12 * k, 0] }); } // he looks up at the board: GATE 2
function caught(t) { // the silence after "camera bhi"
  days(14); DEG.visible = false; HANDY.visible = true; const at = v(49.42), k = ramp(t, at - .3, at), low = ramp(t, at + .95, at + 1.4); sits(t, { look: [0, mix(-.55, .02, k) - .85 * low], brow: 1, mood: low > .4 ? 'sad' : undefined, talk: k * (1 - low) * .7, shut: false, head: [mix(.12, -.05, k) + .2 * low, 0, 0] });
}
function screen(t) { // the class, on the phone in his hands
  const step = t < v(24.6) ? 0 : t < v(29.23) ? 1 : t < v(31.9) ? 2 : t < v(37.7) ? 3 : t < v(43.33) ? 4 : t < v(46.02) ? 5 : t < v(49.6) ? 1 : t < v(60.3) ? 6 : 7, late = t > v(46), mic = t > v(46.95), vid = t > v(48.95); days(t < v(37) ? 30 : 14);
  SCR.redraw({ step, now: t, title: on(t, 19.75, 20.05), what: on(t, 21.6, 22), net: step === 1 && !late ? on(t, 28.3, 28.6) : step === 2 ? on(t, 30.4, 30.8) : 0, chat: late ? 0 : on(t, 27.45, 27.75), ads: on(t, 34.2, 35.5), line: clamp((t - v(39.76)) / (v(41.15) - v(39.76))), calls: 11, mic, vid, press: late ? on(t, vid ? 48.95 : 46.95, vid ? 49.4 : 47.4) : 0, still: late, talk: step === 5 ? said(t, 44.68, 45.9) : step === 7 ? said(t, 67.4, 68.4) || .3 * Math.abs(wave(t * 8)) : 0, hush: step === 6 ? 1 : 0, shut: wink(t), blink: t % 1 < .55 });
  const type = step === 4 && t < v(41.2) && t > v(39.7) ? .015 * wave(t * 21) : 0, near = late && step === 1 ? .25 * on(t, 47.75, 48.4) + .6 * on(t, 48.95, 49.25) : 0, k = .96 * (1 + near); TALL.scale.setScalar(k); TALL.position.set(0, -.02 + .006 * wave(t * 1.4) + .1 * near, 0); TALL.rotation.set(-.03, 0, .006 * wave(t * 1.1)); const e = .235 * k; use({ l: [e, -.2 + type, .02], r: [-e, -.2 - type, .02], thumb: [.05, .03, .04] }, TALL);
}
const NE = nest(), nehaN = neha(NE), LN = laptop(NE); nehaN.pass.visible = false; nehaN.cords.forEach(c => c.visible = false); LN.position.set(0, .665, -.18); LN.rotation.y = Math.PI;
function knows(t) { const k = on(t, 51.42, 51.75); nehaN.pose({ at: [0, 0, -.85], sit: 1, look: [0, mix(-.55, .02, k)], brow: .3 + .6 * k, talk: said(t, 51.46, 53.33), shut: false, head: [.1 * (1 - k), .05 * wave(t * 2), 0], l: [.16, .95, .42], r: [-.16, .95, .42] }); }
function group10(t) { days(9); HANDY.visible = DEG.visible = false; const up = on(t, 60.5, 60.9), size = 1.75; GROUP.redraw({ a: on(t, 61.4, 61.7), b: on(t, 63.2, 63.5), d: on(t, 64.7, 65) }); use({ l: [.088 * size, -.19, -.02], r: [-.088 * size, -.19 + .008 * wave(t * 2), -.02], thumb: [.055, .05, .06], at: [0, -1.1 * (1 - up), 0] }, FONE); FONE.scale.setScalar(size); FONE.position.set(.006 * wave(t * 70) * [61.4, 63.2, 64.7].reduce((s, a) => s + on(t, a - .1, a) * (1 - on(t, a + .25, a + .35)), 0), .03, 0); FONE.rotation.set(-.08, 0, 0); }
function resume(t) { days(9); use({ l: [.145, -.085, -.02], r: [-.145, -.085, -.02], thumb: [.05, .03, .05], at: [0, -.8 * (1 - on(t, 65.8, 66.05)), 0] }, CV); CV.scale.setScalar(.94); CV.position.set(0, .13, 0); CV.rotation.set(-.1, 0, .01 * wave(t * 1.3)); }

/* ---------- the cycle shop ---------- */
const SH = shop(), bell = phone(SH, null), tally = quad(SH, 1.02, .437, COUNT, [0, 0, 0]); bell.scale.setScalar(.8); tally.renderOrder = 9;
function silent(t) { COUNT.redraw(0); tally.visible = true; tally.scale.setScalar(1); tally.position.set(0, .4, .27); place(bell, [.2, .8, .08], [-Math.PI / 2, 0, .2]); SH.s.owner.pose({ at: [0, -.12, -.42], look: [.35, -.75], brow: -.1, mood: 'sad', shut: wink(t), head: [.18, .12, .14], l: [.2, 1.12, .3], r: [-.2, .95, .34] }); }
function ringing(t) {
  const n = Math.min(11, 1 + Math.floor(11 * clamp((t - v(41.55)) / (v(42.7) - v(41.55))))), o = SH.s.owner, k = on(t, 41.45, 41.75); COUNT.redraw(n); tally.visible = true; tally.scale.setScalar(1 + .1 * Math.abs(wave(t * 18)) * (n < 11)); tally.position.set(0, .4, .27); stand(o, [0, -.12, -.42]); const at = o.near(.24, 1.36, .1); place(bell, mix3([.2, .8 + .06 * Math.abs(wave(t * 17)), .08], at, k), k > .5 ? [0, .6, .1] : [-Math.PI / 2, 0, .2]);
  o.pose({ at: [0, -.12, -.42], look: [0, .1], brow: 1, mood: 'smile', shut: wink(t), head: [-.04, 0, .1 * wave(t * 7)], l: k > .3 ? [.26, 1.3, .12] : [.2, .9, .34], r: [-.36, 1.28 + .07 * wave(t * 12), .3] });
}

/* ---------- the office, at last ---------- */
const O = office(), SIR = boss(O, '#4b5b8a', '#77747a', { moustache: true, glasses: true, tie: '#8a5a3c' }), two = staff(O), MO = himself(O), paperO = box(O, [.24, .005, .33], flat('#fffdf6'), [.0, .66, .05]), pen = box(O, [.012, .012, .15], '#22262f', [0, 0, 0]), LAP = laptop(O), oAll = [SIR, MO, ...two, paperO, pen, LAP]; O.desk.position.set(0, 0, .05); LAP.rotation.y = Math.PI; quad(paperO, .24, .33, CVS, [0, .004, 0], { rot: [-Math.PI / 2, 0, Math.PI] });
const carded = k => { MO.pass.visible = k; MO.cords.forEach(c => c.visible = k); };
function ask(t) { // over Deepak's shoulder: the question, and the pen that goes down
  only(oAll, SIR, MO, paperO, pen); carded(false); const down = on(t, 84.15, 84.5), up = on(t, 77.5, 78.4), glad = ramp(t, v(84.6), v(84.6) + .4); stand(SIR, [0, -.3, -.5]); const w = mix3([-.12, .76, .06], [-.3, .672, .12], down); place(pen, w, [mix(.7, 0, down), .3, 0]); const h = SIR.to([w[0], w[1] + .03, w[2] - .03]);
  SIR.pose({ sit: 1, at: [0, 0, -.5], look: [-.15, mix(-.75, .02, up)], brow: .2 + .6 * down, mood: glad > .4 ? 'smile' : undefined, talk: said(t, 77.28, 79.7), shut: wink(t, 1), head: [.14 * (1 - up), 0, .06 * glad], l: [.2, 1, .4], r: h }); MO.pose({ sit: 1, at: [-.42, 0, .85], yaw: Math.PI - .3, look: [0, 0], l: [.2, .95, .35], r: [-.2, .95, .35] });
}
function answer(t) { // over the other shoulder: Deepak says it himself
  only(oAll, SIR, MO, paperO); carded(false); MO.pose({ sit: 1, at: [0, 0, -.5], look: [.12, .02], brow: .35, talk: said(t, 79.9, 82.2), shut: wink(t), head: [.03 * wave(t * 2), .06, 0], l: [.2, .98, .4], r: [-.2, .98, .4] }); SIR.pose({ sit: 1, at: [.44, 0, .85], yaw: Math.PI + .3, look: [0, 0], l: [.2, .95, .35], r: [-.2, .95, .35] });
}
function team(t) { // the card on his own neck, then the smallest desk in the team
  const low = on(t, 87.75, 88.3), sit = on(t, 87.45, 88.0), touch = on(t, 85.7, 86.1) * (1 - on(t, 87.2, 87.5)); only(oAll, MO, two[0], two[2], LAP); carded(true); place(LAP, [0, .665, .05], [0, Math.PI, 0]); LAP.visible = sit > .1; two.forEach(p => p.fone && (p.fone.visible = false));
  MO.pose({ sit, at: [0, 0, -.52], look: [0, -.8 * touch], brow: .5, mood: 'smile', shut: wink(t), head: [.16 * touch, 0, 0], l: sit > .5 ? [.15, 1.0, .4] : mix3([.29, .8, .06], [.1, .95, .28], touch), r: sit > .5 ? [-.15, 1.0, .4] : [-.29, .8, .06] }); [two[0], two[2]].forEach((p, i) => { const s = i ? 1 : -1; p.pose({ at: [s * .56, 0, -1.05], yaw: -s * .35, look: [-s * .3, mix(.0, -.4, low)], brow: .5, mood: 'smile', shut: wink(t, i), head: [.1 * low, 0, 0], ...swinging(0) }); });
}

const GATE = [-.22, 1.5, 2.75, -.24, 1.24, -.4, 60], TABLE = [0, 1.45, 1.35, 0, 1.12, -.85, 50], HELD = [0, 1.4, .3, 0, 1.0, -.9, 50];
const SHOTS = [
  [0, FR, first, gaze(x => x, [[-.3, -.14, 1.5, 2.1, -.13, 1.42, -.4, 62], [1.3, -.14, 1.5, 2.1, -.13, 1.42, -.4, 62], [3.4, -.2, 1.52, 2.05, -.2, 1.42, -.5, 59], [6.4, -.32, 1.52, 1.9, -.34, 1.42, -.6, 54]]), 0, MORNING],
  [v(6.1), ST, crowd, gaze(v, [[6.1, ...GATE], [11.2, -.26, 1.5, 2.6, -.28, 1.26, -.4, 58]]), 0, DAY],
  [v(11.08), CA, degree, gaze(v, [[11, ...TABLE], [14.1, 0, 1.45, 1.2, 0, 1.12, -.85, 50], [15.2, .2, 1.5, .5, .47, 1.42, -1.2, 40], [16.9, .24, 1.5, .4, .47, 1.42, -1.2, 38]]), 0, HOME],
  [v(16.85), CA, studies, gaze(v, [[16.8, .0, 1.5, 1.6, .0, 1.2, -.9, 56], [19.8, 0, 1.45, 1.3, 0, 1.14, -.85, 50]]), 0, HOME],
  [v(19.75), CA, screen, gaze(v, [[19, ...HELD], [70, ...HELD]]), 0, HOME],
  [v(24.6), CA, shy, gaze(v, [[24.5, ...TABLE], [27.2, 0, 1.45, 1.05, 0, 1.18, -.85, 48]]), 0, HOME],
  [v(27.15), CA, screen, gaze(v, [[19, ...HELD], [70, ...HELD]]), 0, HOME],
  [v(31.86), ST, choose, gaze(v, [[31.8, -.2, 1.55, 2.7, -.05, 1.3, -2, 54], [34.4, -.14, 1.55, 2.5, .05, 1.3, -3, 50]]), 0, DAY],
  [v(34.38), CA, screen, gaze(v, [[19, ...HELD], [70, ...HELD]]), 0, HOME],
  [v(36.18), SH, silent, gaze(v, [[36.1, 0, 1.6, 3.6, 0, 1.3, -.2, 58], [37.75, 0, 1.6, 3.45, 0, 1.3, -.2, 58]]), 0, DAY],
  [v(37.7), CA, idea, gaze(v, [[37.6, ...TABLE], [39.7, .06, 1.5, 1.25, .08, 1.24, -.85, 54]]), 0, HOME],
  [v(39.66), CA, screen, gaze(v, [[19, ...HELD], [70, ...HELD]]), 0, HOME],
  [v(41.48), SH, ringing, gaze(v, [[41.4, 0, 1.6, 3.6, 0, 1.3, -.2, 58], [43.4, 0, 1.6, 3.5, 0, 1.3, -.2, 58]]), 0, MORNING],
  [v(43.33), CA, screen, gaze(v, [[19, ...HELD], [70, ...HELD]]), 0, HOME],
  [v(49.42) + .12, CA, caught, gaze(v, [[49.41, 0, 1.45, 1.25, .02, 1.22, -.85, 50], [49.66, 0, 1.45, .92, .02, 1.24, -.85, 48]]), 0, HOME],
  [v(49.66), CA, screen, gaze(v, [[19, ...HELD], [70, ...HELD]]), 0, HOME],
  [v(51.42), NE, knows, gaze(v, [[51.4, .04, 1.45, 1.15, .06, 1.24, -.85, 50], [53.2, .03, 1.45, .9, .05, 1.26, -.85, 48]]), 0, MORNING],
  [v(53.15), ST, hers, gaze(v, [[53.1, ...GATE], [55.4, -.26, 1.5, 2.6, -.28, 1.28, -.3, 58], [57.6, -.28, 1.5, 2.45, -.3, 1.3, -.1, 57], [59.2, -.4, 1.52, 2.0, -.62, 1.36, 0, 50], [60.3, -.4, 1.52, 1.9, -.64, 1.38, 0, 48]]), 0, MORNING],
  [v(60.28), CA, group10, gaze(v, [[60.2, 0, 1.4, .95, 0, 1.1, -.9, 54], [66.5, 0, 1.4, .9, 0, 1.12, -.9, 52]]), 0, HOME],
  [v(65.85), CA, resume, gaze(v, [[65.8, 0, 1.4, .9, 0, 1.1, -.9, 52], [67.5, 0, 1.4, .86, 0, 1.1, -.9, 50]]), 0, HOME],
  [v(67.42), CA, screen, gaze(v, [[19, ...HELD], [70, ...HELD]]), 0, HOME],
  [v(68.6), ST, back, gaze(v, [[68.6, ...GATE], [71.2, -.18, 1.5, 2.3, -.18, 1.28, -.5, 56], [72.7, -.08, 1.5, 1.9, -.06, 1.3, -.6, 50]]), 0, MORNING],
  [v(72.66), FR, outside, gaze(v, [[72.6, 0, 1.6, .9, 0, 1.35, -.9, 60], [75.3, 0, 1.6, .85, 0, 1.35, -.9, 59], [75.65, 0, 1.6, .6, 0, .82, -.2, 58], [77.05, 0, 1.6, .58, 0, .82, -.2, 56]]), 0, MORNING],
  [v(76.45), FR, enters, gaze(v, [[76.4, 0, 1.5, 1.0, 0, 1.4, -3, 56], [77.1, 0, 1.5, .6, 0, 1.4, -3, 54]]), 0, MORNING],
  [v(77.1), O, ask, gaze(v, [[77.1, .1, 1.45, 1.75, .02, 1.12, -.5, 52], [79.9, .08, 1.45, 1.6, .02, 1.14, -.5, 50]]), 0, OFFICE],
  [v(79.8), O, answer, gaze(v, [[79.7, -.1, 1.45, 1.7, -.02, 1.12, -.5, 51], [82.2, -.08, 1.45, 1.5, -.01, 1.15, -.5, 48]]), 0, DAY],
  [v(82.2), ST, way, gaze(v, [[82.2, -.2, 1.5, 2.2, -.2, 1.28, -.4, 57], [83.9, -.2, 1.5, 2.05, -.2, 1.28, -.4, 56]]), 0, DAY],
  [v(83.88), O, ask, gaze(v, [[83.8, .08, 1.45, 1.55, .02, 1.04, -.4, 50], [84.9, .08, 1.45, 1.5, .02, 1.1, -.4, 50]]), 0, OFFICE],
  [v(84.72), O, team, gaze(v, [[84.7, 0, 1.55, 1.45, 0, 1.36, -.6, 58], [86.4, 0, 1.52, 1.4, 0, 1.36, -.52, 50], [87.3, 0, 1.52, 1.4, 0, 1.36, -.52, 50], [88.2, 0, 1.6, 1.7, 0, 1.2, -.6, 56], [89.8, 0, 1.6, 1.6, 0, 1.2, -.6, 56]]), 0, DAY],
  [v(89.76), ST, last, gaze(v, [[89.7, ...GATE], [91.1, .02, 1.5, 2.2, .1, 1.28, -.4, 57], [92.1, .02, 1.5, 2.15, .1, 1.28, -.4, 57], [93.2, -.26, 1.5, 2.6, -.28, 1.3, -.2, 58], [96.2, -.28, 1.52, 2.45, -.3, 1.34, -.1, 57], [97.8, -.3, 1.53, 2.3, -.33, 1.36, -.1, 57]]), 0, MORNING],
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
const inner = SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { ST.shop.owner.pose({ at: [0, 0, -.42], look: [.3 * wave(t), -.6], brow: .2, shut: wink(t), head: [.1, 0, 0], l: [.2, .9, .3 + .06 * wave(t * 6)], r: [-.2, .9, .3 - .06 * wave(t * 6)] }); plain = t >= v(68.5); DC.g.visible = [degree, studies, shy, idea, caught].includes(act); nameS(0, 0, 0); nameF(0, 0, 0); act(t, k); }, ...x]);
film({ shots: inner, subs: SUBS, rooms: [ST, FR, CA, SH, O, NE], end: END, lens: .3 });
