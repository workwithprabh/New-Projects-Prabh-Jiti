// "Dadi Ko Sunai Nahi Deta". The camera stands beside Kavya; only the phone, the planner, the order book and the machine are seen through her eyes.
// x = seconds in audio/dadi-voice.mp3 (see dadi-map.json); v(x) = seconds in the film. The sofa keeps one angle; the last picture is the first one again.
import LIPS from './lips.js';
import LATER from './later.js'; // 31 Dec 2026: the academy is named later. Old lines keep their old times; new lines live at 200 and later
import { THREE, add, clamp, ramp, flat, box, ball, cyl, limb } from '../kit.js';
import { film, retime, V, P2, me, mine, gaze, mix, mix3, wave, quad, HOME, OFFICE, MORNING, DAY } from '../look.js';
import { boss, mummy, phone } from '../do-tiffin/world.js';
import { lady } from '../achaar/world.js';
import { dadi, kavya, bud, sign, RINGS, WEEK, ORDERS, TELLY, SCR, living, sweets, tvwall, outside, corridor, reception, office, SKIN, BLUE } from './world.js';
const RT = retime(LATER), v = x => x + .3, END = 133.4, NIGHT2 = [.88, 1.07, .93, '#ffc078', 1.5, 1.0], EVE = [1, 1.05, .99, '#ffc98c', 1.6, 1.35], GOLDEN = [1.08, 1.04, 1.02, '#ffdca0', 2.0, 1.6];
const lips = t => { const i = Math.max(0, (RT.now(t) - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13;
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); }), place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const stand = (p, at, yaw = 0, sit = 0) => { p.g.position.set(at[0], at[1] - .3 * sit, at[2]); p.g.rotation.set(0, yaw, 0, 'YXZ'); p.g.updateWorldMatrix(true, true); };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; };
const LAP = { l: [.17, .98, .34], r: [-.17, .98, .34] }, EAR = [.27, 1.6, .05], EAR0 = [.33, 1.64, .12], WIDE = { l: [.62, 1.5, .12], r: [-.62, 1.5, .12] }, CUP = [-.26, 1.5, .2];
const tag = (g, s, w = .56) => { const tex = sign(s), a = w * tex.wide / 2 - .004, b = w * .121 - .004, c = w * .06, pill = new THREE.Shape([[a - c, b - c, 0], [c - a, b - c, 1], [c - a, c - b, 2], [a - c, c - b, 3]].flatMap(([x, y, q]) => [0, 1, 2, 3, 4].map(i => new THREE.Vector2(x + c * Math.cos((q + i / 4) * P2), y + c * Math.sin((q + i / 4) * P2))))), m = add(g, new THREE.ShapeGeometry(pill).translate(0, w * .013, -.006), flat('#141414'), [0, 0, 0], { noInk: true }), q = quad(m, w, w * .3065, tex, [0, 0, 0]); q.renderOrder = 9; m.visible = false; return (k, x = 0, y = 2.02, z = 0) => { m.visible = k > .01; m.scale.setScalar(Math.max(.01, k)); m.position.set(x, y, z); }; };
const ring = g => { const q = quad(g, .5, .5, RINGS, [0, 0, 0]); q.visible = false; q.renderOrder = 8; return (k, at, turn = 0, size = 1) => { q.visible = k > .02 && k < .98; q.position.set(...at); q.rotation.z = turn; q.scale.setScalar(size * (.45 + .75 * k)); q.material.opacity = Math.min(1, 2.6 * (1 - k)); }; };

/* ---------- through her eyes ---------- */
const HANDS = mine({ skin: SKIN, sleeve: BLUE, cuff: '#3c659c' }), TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]), PLAN = box(me, [.5, .775, .006], '#fffdf6', [0, 0, 0]), BOOK = box(me, [.46, .46, .02], '#8f4654', [0, 0, 0]), PEN = limb(me, [0, 0, 0], [.035, -.15, .05], .009, '#b3261e'), BIG = bud(me, 3.1), props = [TALL, PLAN, BOOK, PEN, BIG];
quad(TALL, .468, .749, SCR, [0, 0, .012]); quad(PLAN, .5, .775, WEEK, [0, 0, .004]); quad(BOOK, .44, .44, ORDERS, [0, 0, .011]);
const use = (...show) => props.forEach(p => { p.visible = show.includes(p); });
const holds = (t, zoom = 1) => { const k = .96 * zoom, e = .235 * k; TALL.scale.setScalar(k); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)]); return { l: [e, -.2, .02], r: [-e, -.2, .02], thumb: [.05, .03, .04] }; };

/* ---------- the sofa ---------- */
const C = corridor(), L = living(), D = dadi(L), K = kavya(L), M = mummy(L), CELL = phone(L), GLOW = quad(CELL, .145, .29, paintGlow(), [0, 0, .0112]), BUD = bud(L), BOX = sweets(L), all = [D, K, M, CELL, BUD, BOX, L.table], R1 = ring(L), R2 = ring(L), tagD = tag(L, 'Dadi', .42), tagK = tag(L, 'Kavya', .42), tagM = tag(L, 'Sunne ki machine', .4), ARROW = limb(L, [0, 0, 0], [0, -.11, 0], .007, '#141414', { noInk: true }), TIMES = ['Subah', 'Dopahar', 'Raat'].map((s, i) => tag(i === 1 ? C : L, s, .62)), COUNT = ['1', '2', '3'].map(s => tag(L, s, .34)), DIN = ['Din 1', 'Din 2', 'Din 3', 'Guruvaar, raat'].map(s => tag(L, s, .62)); CELL.scale.setScalar(.62);
function paintGlow() { const c = document.createElement('canvas'); c.width = 8; c.height = 16; const g = c.getContext('2d'); g.fillStyle = '#eaf6ff'; g.fillRect(0, 0, 8, 16); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; return x; }
const DP = [-.36, 0, -.42], KP = [.36, 0, -.42];
const scene0 = ({ night = false, show = [], day = -1 }) => { only(all, ...show); L.win.material.color.set(night ? '#1d2a47' : '#bfe2ee'); D.bud.visible = true; BUD.flag.visible = false; R1(0, [0, 0, 0]); R2(0, [0, 0, 0]); tagD(0); tagK(0); tagM(0); ARROW.visible = false; TIMES.forEach(x => x(0)); COUNT.forEach(c => c(0)); K.side(false); DIN.forEach((d, i) => d(i === day ? 1 : 0, 0, 2.2, -.9)); };
const old = (t, o = {}) => D.pose({ at: DP, yaw: -.05, sit: 1, look: [.2, 0], brow: .2, shut: wink(t, 1), ...LAP, ...o }), girl = (t, o = {}) => K.pose({ at: KP, yaw: -.25, sit: 1, look: [-.4, 0], brow: .2, shut: wink(t), ...LAP, ...o });
const leanEar = (t, a) => mix3(LAP.l, [EAR[0], EAR[1] + .012 * wave(t * 5), EAR[2]], a);
function ear(t, a) { // the first picture and the last one: her ear, the machine, and Kavya beside it. a: 0 = she does not hear, 1 = she winks
  D.pose({ at: [-.21, 0, -.38], yaw: -.34, sit: 1, look: a ? [.7, .1] : [-.1, .05], brow: a ? .7 : .1, mood: a === 2 ? 'smile' : undefined, talk: a ? said(t, 130, 130.95) : 0, shut: !a && wink(t, 1) && t > 1, head: [0, a ? .12 : 0, a ? 0 : .03 * wave(t * .9)], ...LAP });
}
function hook(t) { // three times, straight into the ear
  scene0({ show: [D, K] }); K.side(true); ear(t, 0); const p = (t * 1.12 + .35) % 1, n = [4.09, 4.45, 4.85].filter(x => t > v(x)).length, loud = p > .85 ? ramp(p, .85, 1) : 1 - ramp(p, 0, .85); K.pose({ at: [.4, 0, -.4], yaw: -1.0, sit: 1, lean: .1 + .04 * loud, look: [-.35, .0], brow: .25, talk: Math.sin(t * 3.3) > -.2 ? .9 : 0, shut: false, head: [-.05 * loud, 0, 0], r: CUP, l: LAP.l });
  R1(p, [.045, 1.235, -.04], Math.PI, .24); { const w = ramp(t, .2, 1.9); tagD(1, -.23, mix(1.66, 1.76, w), -.25); tagK(1, mix(.2, .27, w), mix(1.72, 1.84, w), -.25); } COUNT.forEach((c, i) => c(i < n ? 1 : 0, -.22 + i * .22, 2.02, -.22 + i * .012)); const m = on(t, .5, .75) * (1 - on(t, 3.75, 3.95)); tagM(m, .02, 1.5, .05); ARROW.visible = m > .5; ARROW.position.set(.0, 1.47, .03);
}
function works(t) { // the weekend class, on her phone
  scene0({ show: [K, CELL] }); stand(K, [0, 0, -.42], 0, 1); const w = K.near(.0, 1.12, .4); place(CELL, w, [-.65, 0, 0]); GLOW.visible = true; const mock = t > v(29) && t < v(200); K.pose({ at: [0, 0, -.42], sit: 1, look: [0, mock ? -.45 : -.7], brow: mock ? .9 : .4, mood: mock ? undefined : 'smile', talk: mock ? .14 : 0, shut: wink(t), head: [.12, 0, 0], l: [.06, 1.06, .4], r: [-.06, 1.06, .4] });
}
function shows(t) { // "Dadi, main Jiti AI Academy mein seekhti hoon": the long answer, shy, with the phone held out to her
  if (t > v(215)) { // close: both hands explain, nothing covers the caption
    scene0({ show: [D, K] }); old(t, { look: [.5, 0], brow: .7, shut: false, head: [.03, .26, 0] }); girl(t, { look: [-.45, 0], brow: .8, talk: .8 * said(t, 210.15, 217.2), head: [0, -.15, 0], l: [.3 + .05 * wave(t * 8), 1.13 + .06 * wave(t * 6), .36], r: [-.22 - .05 * wave(t * 7), 1.13 + .06 * wave(t * 6 + 2), .38] }); R1((t * 1.6) % 1, [.17, 1.24, -.1], Math.PI, .34); return;
  }
  const k = on(t, 210.0, 210.5), h = mix3([-.1, 1.02, .38], [-.27, 1.33, .4], k); scene0({ show: [D, K, CELL], day: 0 }); old(t, { look: [.5, -.15], brow: .7, shut: wink(t, 1), head: [.03, .26, 0] }); girl(t, { look: [-.5, -.05], brow: .7, talk: .8 * said(t, 210.15, 217.2), shut: wink(t), head: [.04 + .03 * wave(t * 3), -.2, 0], r: h, l: [.2, 1.0 + .03 * wave(t * 4), .36] }); const w = K.near(h[0] + .02, h[1] + .1, h[2] + .02); place(CELL, w, [-.12, -.35, 0]); GLOW.visible = true;
}
function quits(t) { // her turn to speak. The mouth opens, and the phone goes dark
  scene0({ night: true, show: [K, CELL] }); L.win.material.color.set('#1d2a47'); stand(K, [0, 0, -.42], 0, 1); const off = t > v(44.62), low = on(t, 44.7, 45.2), w = K.near(0, mix(1.2, 1.0, low), .4); place(CELL, w, [mix(-.5, -1.1, low), 0, 0]); GLOW.visible = !off; const try1 = on(t, 43.45, 43.7) * (1 - on(t, 44.15, 44.35)); K.pose({ at: [0, 0, -.42], sit: 1, look: [0, mix(-.45, -.85, low)], brow: .9, mood: off ? 'sad' : undefined, talk: .5 * try1, shut: false, head: [.1 + .1 * low, 0, 0], l: [.07, mix(1.14, .95, low), .4], r: [-.07, mix(1.14, .95, low), .4] });
}
function meets(t) { // "Kiski shaadi?"
  scene0({ show: [D, K, CELL] }); const h = on(t, 51.0, 51.35), k = on(t, 52.3, 52.6); old(t, { yaw: -.05, look: [.55, 0], brow: .6, talk: said(t, 47.8, 49) + said(t, 51.3, 52.45), l: leanEar(t, h), head: [0, .22, 0] }); girl(t, { look: [-.45, mix(-.35, .05, k)], brow: mix(.2, 1, k), mood: k > .5 ? 'sad' : undefined, talk: .7 * said(t, 49.4, 50.8), head: [.08 * (1 - k), -.15, 0], shut: wink(t) && k < .1, l: [.12, 1.0, .36], r: [-.03, 1.0, .37] }); place(CELL, K.near(.05, 1.05, .38), [-.8, -.2, 0]); GLOW.visible = false;
}
function daily(t) { // the same sofa, day after day
  const day = t < v(60.33) ? 0 : 1; scene0({ show: [D, K], day }); const e = day ? on(t, 61.5, 61.75) : on(t, 59.3, 59.55), tell = (t > v(58.35) && t < v(59.4)) || (t > v(60.45) && t < v(61.5)), q = on(t, 55.0, 55.4), go = day ? 1.3 : .7;
  old(t, { look: [.55, 0], brow: .5, mood: day && !tell && t > v(62.85) ? 'smile' : undefined, talk: said(t, 56.45, 58) + said(t, 59.55, 60.1) + said(t, 61.65, 62.85), l: leanEar(t, e), head: [0, .22 * Math.max(q, day), -.1 * e] });
  girl(t, { talk: tell ? .5 : 0, look: [-.45, 0], brow: tell ? .8 : .3, mood: tell || t < v(55.4) ? undefined : t > v(59.4) && t < v(60.33) || t > v(61.5) ? 'sad' : undefined, head: [0, -.15, 0], l: tell ? [.3 + .06 * go * wave(t * 9), 1.15 + .1 * go * wave(t * 7), .36] : LAP.l, r: tell ? [-.22 - .06 * go * wave(t * 8), 1.15 + .1 * go * wave(t * 7 + 2), .38] : LAP.r }); if (tell) { const p = (t * 2.2) % 1; R1(p, [.17, 1.24, -.1], Math.PI, .4 + .2 * day); }
}
function roz(t) { // morning on the sofa, noon in the corridor, night from behind the sofa
  const i = t < v(54.5) ? 0 : t < v(55.4) ? 1 : 2, k = on(t, [53.7, 54.6, 55.5][i], [53.95, 54.85, 55.75][i]);
  if (i === 1) { far(t); wool.forEach(w => { w.visible = false; }); KC.side(false); MC.g.visible = false; TIMES[1](1, .0, 2.16, 0); DC.bud.visible = true; DC.pose({ at: [mix(-.75, -.33, k), 0, .1], yaw: .35, look: [.6, .1], brow: .8, talk: .5 * k, shut: false, head: [0, .15, -.1 * k], l: mix3([.29, .8, .06], EAR, k), r: [-.29, .8, .06] }); KC.pose({ at: [.2, 0, .45], yaw: -.1, step: Math.sin(t * 7), look: [mix(0, -.6, k), 0], brow: .8, shut: false, l: [.27, .84, .1 + .1 * wave(t * 7)], r: [-.27, .84, .1 - .1 * wave(t * 7)] }); return; }
  scene0({ night: i === 2, show: [D, K, CELL] }); TIMES[i](1, 0, 2.2, -.9); GLOW.visible = true; const at = i ? [.12, 0, -.42] : KP; stand(K, at, i ? 0 : -.25, 1); K.pose({ at, yaw: i ? 0 : -.25, sit: 1, look: [mix(0, -.6, k), mix(-.6, .1, k)], brow: .8 * k, shut: false, head: [.1 * (1 - k), 0, 0], l: [.06, 1.04, .38], r: [-.06, 1.04, .38] }); place(CELL, K.near(0, 1.08, .4), [-.7, 0, 0]);
  if (i) D.pose({ at: [-.3, mix(-.5, .0, k), -1.2], yaw: .25, look: [.6, -.3], brow: .8, talk: .5 * k, shut: false, head: [.12, .1, -.12 * k], l: mix3([.29, .8, .06], EAR, k), r: [-.29, .8, .06] }); else old(t, { at: [mix(-.42, -.26, k), 0, -.42], yaw: .15, look: [.6, 0], brow: .8, talk: .5 * k, shut: false, l: leanEar(t, k), head: [0, .25, -.12 * k] });
}
function sweet(t) { // day three. Nobody says a word about sweets, and she turns
  scene0({ show: [D, K, M, BOX], day: 2 }); const o = on(t, 64.5, 64.9), hears = on(t, 64.72, 64.86); place(BOX, [-.44, .93, .52], [0, .5, 0]); BOX.lid(o); M.pose({ at: [-.86, 0, .28], yaw: 1.0, look: [.1, -.6], brow: .1, l: [.12, 1.0, .4], r: [-.12, 1.0, .4] }); old(t, { yaw: -.05, look: [mix(.2, -.6, hears), mix(0, -.6, hears)], brow: mix(.1, 1, hears), mood: hears > .5 ? 'smile' : undefined, shut: false, head: [.05 * hears, mix(.15, -.35, hears), 0] }); const br = on(t, 65.2, 66.3); girl(t, { look: [-.2, .05], brow: .3 + .5 * br, head: [-.1 * br, 0, 0], l: mix3(LAP.l, [.28, 1.05, .3], br), r: mix3(LAP.r, [-.28, 1.05, .3], br) });
}
function yells(t) { // short, clear and loud
  const nau = t > v(70.45), mem = t > v(90); scene0({ show: [K] }); const up = nau || mem ? 1 : 0, s = mem ? 1 : said(t, 66.5, 71.3), p = (t * 2.4) % 1; K.pose({ at: [0, up ? .42 : 0, -.46], sit: up ? 0 : 1, look: [-.1, .1], brow: 1, talk: mem ? 1 : s, shut: false, head: [-.12 * (up ? 1 : s), 0, .03 * wave(t * 12)], ...(up ? WIDE : { l: [.3, 1.2 + .05 * wave(t * 10), .32], r: [-.3, 1.2 + .05 * wave(t * 10 + 1), .32] }) }); if (up || s > .15) { const y = up ? 1.95 : 1.24; R1(p, [.24, y, -.1], 0, .55); R2(p, [-.24, y, -.1], Math.PI, .55); }
}
function eve(t) { // the night before. The worst sentence in the film
  const up = on(t, 79.3, 79.7), say = on(t, 77.9, 78.15), end = on(t, 82.3, 82.6), hurt = on(t, 81.6, 82.2); scene0({ night: true, show: [D, K], day: t < v(75.9) ? 3 : -1 }); const p = [mix(.36, .46, up), 0, mix(-.42, -.02, up)], sh = said(t, 80.65, 82.4);
  D.pose({ at: DP, yaw: mix(-.05, .1, up), sit: 1, look: [.6, .25 * up], brow: mix(.5, .9, hurt), mood: hurt > .5 ? 'sad' : undefined, talk: said(t, 78.3, 78.85), shut: wink(t, 1) && t < v(77.5), l: mix3(LAP.l, leanEar(t, 1), say * (1 - on(t, 80.8, 81.2))), r: LAP.r, head: [-.1 * up * (1 - .5 * hurt), .25, 0] });
  K.pose({ at: p, yaw: mix(-.25, -.65, up), sit: 1 - up, lean: .12 * up * (1 - end), look: [-.35, mix(0, -.6, up)], brow: up > .5 ? mix(-.9, .8, end) : .2, mood: end > .5 ? 'sad' : t > v(75) && up < .5 ? 'sad' : undefined, talk: Math.min(1, sh * 1.15), shut: false, head: [.1 * up, -.1, 0], l: mix3(LAP.l, mix3([.4, 1.25 + .05 * wave(t * 15), .3], [.29, .8, .08], end), up), r: mix3(LAP.r, mix3([-.2, 1.0 + .05 * wave(t * 15), .34], [-.29, .8, .08], end), up) }); if (sh > .2) R1((t * 2.6) % 1, [.12, 1.42, .1], Math.PI + .35, .5);
}
function hush(t) { // nobody speaks. First Dadi's face, then what she has done
  scene0({ night: true, show: [D] }); D.pose({ at: DP, yaw: .08, sit: 1, look: [.35, mix(.25, -.7, on(t, 83.2, 83.7))], brow: .9, mood: 'sad', shut: false, head: [.12 * on(t, 83.2, 83.7), .1, 0], ...LAP });
}
function takesOff(t) {
  scene0({ night: true, show: [D, BUD, L.table] }); const g = on(t, 84.3, 84.75), off = on(t, 85.05, 85.6), out = t > v(85.05); D.pose({ at: DP, yaw: .05, sit: 1, look: [mix(.4, .3, off), mix(-.1, -.8, off)], brow: .7, mood: 'sad', shut: t > v(84.8) && t < v(84.95), head: [.14 * off, 0, 0], l: mix3(LAP.l, mix3([.25, 1.6, .1], [.14, 1.18, .36], off), g), r: LAP.r }); D.bud.visible = !out; if (out) place(BUD, D.near(...mix3([.25, 1.66, .12], [.14, 1.28, .4], off)), [0, .2, 0]); else BUD.visible = false;
}
function aside(t) { // the machine on the table, and her back
  const down = on(t, 86.1, 86.5), k = on(t, 86.6, 87.0), turn = on(t, 86.8, 87.5); scene0({ night: true, show: [D, BUD, L.table] }); D.bud.visible = false; const at = [.06, mix(.75, .455, down), mix(.2, .42, down)]; place(BUD, at, [mix(0, -1.45, down), 0, .5 * down]); stand(D, DP, .3, 1); D.pose({ at: DP, yaw: mix(.25, -2.2, turn), sit: 1, look: [.2, -.7], brow: .7, mood: 'sad', shut: false, head: [.2, 0, 0], lean: .1 * (1 - k), l: k < .98 ? mix3(reach(D, 'l', [at[0], at[1] + .05, at[2]]), LAP.l, k) : LAP.l, r: LAP.r });
}
function lies(t) { scene0({ show: [BUD, L.table] }); place(BUD, [.06, .455, .42], [-1.45, 0, .5]); } // nobody on the sofa: the machine is here, she is not
function picks(t) { // the machine has lain there since that night
  scene0({ show: [K, BUD, L.table] }); const r = on(t, 117.0, 117.5), up = on(t, 117.9, 118.5), at = [.05, 0, mix(-.32, -.42, up)], w = mix3([-.03, .455, .32], [.0, .98, .1], up); K.pose({ at, sit: 1, lean: .42 * r * (1 - up), look: [0, mix(-.9, -.6, up)], brow: .5, shut: false, head: [.18 - .2 * r * (1 - up), 0, 0], ...LAP }); K.g.updateWorldMatrix(true, true); const h = reach(K, 'r', [w[0] - .02, w[1] + .07, w[2] - .03]), n = K.near(...h), held = r === 1; K.hand('r', mix3(LAP.r, h, r)); place(BUD, held ? [n[0] + .02, n[1] - .07 + .11 * up, n[2] + mix(.03, .06, up)] : w, [mix(-1.45, -.2, up), .3 * up, .5 * (1 - up)]);
}
const near2 = (t, o) => girl(t, { look: [-.5, -.05], brow: .5, head: [0, -.2, 0], ...o });
function asksHer(t) { // now both of them know
  scene0({ show: [D, K, BUD] }); D.bud.visible = false; const caught = on(t, 125.2, 125.5); stand(K, KP, -.25, 1); const w = K.near(-.27, 1.44, .34); near2(t, { talk: said(t, 122.8, 125.7), mood: t > v(125.75) ? 'smile' : undefined, r: [-.26, 1.37, .33], brow: .7 }); place(BUD, [w[0], w[1] + .06, w[2]], [0, -.2, 0]); old(t, { yaw: -.02, look: [mix(.7, -.75, caught), mix(-.25, .15, caught)], brow: .9, shut: false, head: [0, mix(.2, -.12, caught), 0] });
}
function putsOn(t) { // slowly, as if nothing had happened
  scene0({ show: [D, K, BUD] }); const take = on(t, 126.6, 127.0), lift = on(t, 127.5, 128.5), done = t > v(128.75), fall = on(t, 128.95, 129.4); stand(K, KP, -.25, 1); const a = K.near(-.27, 1.5, .34); D.pose({ at: DP, yaw: -.02, sit: 1, look: [mix(.6, .1, lift), mix(-.2, .1, lift)], brow: .3, shut: false, head: [0, .12 * (1 - lift), 0], ...LAP }); const e = D.near(.25, 1.62, .1), w = mix3(a, e, lift), l0 = reach(D, 'l', [w[0] + .015, w[1] - .05, w[2]]);
  D.hand('l', mix3(mix3(LAP.l, l0, take), LAP.l, fall)); D.bud.visible = done; place(BUD, w, [0, -.2, 0]); BUD.visible = !done; near2(t, { look: [mix(-.5, -.6, lift), .05], brow: 1, mood: undefined, talk: .25 * lift, shut: false, r: mix3([-.26, 1.37, .33], LAP.r, on(t, 127.4, 127.8)) });
}
function last(t) { scene0({ show: [D, K] }); const w = on(t, 131.15, 131.3), l = on(t, 131.5, 131.9); ear(t, w > .5 ? 2 : 1); if (w > .5 && t < v(132.1)) D.wink(true); K.pose({ at: [.4, 0, -.42], yaw: -.7, sit: 1, look: [-.4, .0], brow: .4, mood: l > .3 ? 'smile' : undefined, talk: .3 * (1 - l), shut: l > .4 && t < v(132.3), head: [-.1 * l, 0, .05 * l * wave(t * 13)], ...LAP }); }

/* ---------- the television ---------- */
const TV = tvwall(), DT = dadi(TV);
function telly(t) { // volume one, and she laughs at the right time
  TELLY.redraw({ now: t }); const turn = on(t, 46.75, 47.2), ha = (1 - turn) * Math.max(0, wave(t * 22)); DT.pose({ at: [.24, .02 * ha, .5], yaw: mix(Math.PI + .12, Math.PI + 1.75, turn), sit: 1, look: [mix(.2, .4, turn), .05], brow: .6, mood: 'smile', shut: turn < .1 && Math.floor(t * 2.5) % 2 > 0, head: [-.06 * ha, 0, .05 * ha], l: LAP.l, r: LAP.r });
}

/* ---------- the neighbour ---------- */
const X = outside(), NB = boss(X, '#e2ddcf', '#8b868d', { moustache: true, balding: true, tie: '#e2ddcf' }), KX = kavya(X), XR = ring(X);
function shuts(t) { const k = on(t, 72.7, 73.15); X.close(k); NB.pose({ at: [-.42, 0, -.84], look: [.9, .0], brow: -.8, mood: 'sad', shut: false, l: [.24, 1.45, .3], r: [-.24, 1.45, .3] }); NB.g.visible = k < .97; KX.pose({ at: [.42, 0, -.86], yaw: -.3, look: [-.2, .1], brow: 1, talk: .95, shut: false, head: [-.12, 0, .03 * wave(t * 12)], l: [.3, 1.3, .15], r: [-.3, 1.3, .15] }); XR((t * 2.2) % 1, [.04, 1.56, -.25], Math.PI, .5); }

/* ---------- the interviews: always the same desk, the same lean, the same hand ---------- */
const O = office(), IV = [boss(O, '#5a6f8f', '#33302f'), lady(O), boss(O, '#6f5a48', '#8b868d', { moustache: true, balding: true, skin: '#b87c50' }), boss(O, '#4d6a5a', '#2a2526', { glasses: true, skin: '#c08a60' })], SIR = boss(O, '#4a4a66', '#4a474d', { moustache: true, tie: '#8a5a3c' }), KO = kavya(O), DO = dadi(O), PAD = box(O, [.27, .008, .37], flat('#fffdf6'), [0, .66, .1]), oAll = [...IV, SIR, KO, DO, PAD], OR = [ring(O), ring(O)], NO = [1, 2, 3, 4, 5].map(i => tag(O, 'Interview ' + i, .66)); O.desk.position.set(0, 0, .05);
const seat = o => ({ sit: 1, at: [0, 0, -.5], l: [.2, .98, .4], r: [-.2, .98, .4], ...o }), other = { sit: 1, at: [-.44, 0, .85], yaw: Math.PI - .3, look: [0, 0], ...LAP }, desk = n => { NO.forEach((s, i) => s(i === n ? 1 : 0, 0, 1.86, -.6)); OR.forEach(r => r(0, [0, 0, 0])); };
const leans = (p, t, k, o = {}) => p.pose(seat({ lean: .2 * k, look: [-.1, .05], brow: .3 + .5 * k, head: [-.12 * k, -.12 * k, -.1 * k], shut: false, l: mix3([.2, .98, .4], EAR, k), ...o }));
function four(t) { // four desks, one sentence
  const i = t < v(11.3) ? 0 : t < v(12.2) ? 1 : t < v(13.05) ? 2 : 3, from = [10.1, 11.3, 12.2, 13.05][i]; only(oAll, IV[i], KO, PAD); desk(i); KO.pose(other); leans(IV[i], t, on(t, from + .12, from + .42), { talk: said(t, 13.7, 15.3), at: [.06, 0, -.5] });
}
function mute(t, a) { // the mouth opens. Nothing. a: when
  only(oAll, KO, PAD); desk(-1); const k = on(t, a, a + .3), k2 = on(t, a + .6, a + .8) * (1 - on(t, a + 1.0, a + 1.2)), c = on(t, a + .3, a + .55), down = on(t, a + 1.0, a + 1.4); KO.pose(seat({ look: [mix(.1, 0, down), mix(.05, -.75, down)], brow: .9, mood: down > .3 ? 'sad' : undefined, talk: .75 * k * (1 - c) + .45 * k2, shut: false, head: [.16 * down, 0, 0], r: mix3([-.2, .98, .4], [-.03, 1.33, .2], on(t, a + .5, a + .9)) }));
}
function begins(t) { // Friday
  only(oAll, SIR, KO, PAD); desk(t < v(89.6) ? -1 : 4); FRI(t < v(89.6) ? 1 : 0, 0, 1.86, -.6); KO.pose(other); const lean = on(t, 93.9, 94.3); leans(SIR, t, lean, { at: [.06, 0, -.5], look: [-.2, 0], talk: said(t, 89.7, 90.8) + said(t, 94.9, 96.4), shut: wink(t, 1) && !lean });
}
const FRI = tag(O, 'Shukravaar', .74);
function herHand(t) { // for one moment it is Dadi's hand
  only(oAll, DO, KO, PAD); desk(-1); FRI(0); KO.pose(other); leans(DO, t, 1, { at: [.06, 0, -.5], look: [-.25, .05] });
}
function speaks(t) { // the same words, the same arms
  only(oAll, KO, PAD); desk(-1); FRI(0); const see = on(t, 97.35, 97.7), up = on(t, 98.3, 98.6), p = (t * 2.4) % 1; KO.pose(seat({ at: [0, 0, -.5], sit: 1 - up, look: [-.1, .08], brow: mix(.7, 1, see), talk: up > .6 ? 1 : .15 * see, shut: false, head: [-.12 * up, 0, .02 * wave(t * 12) * up], l: mix3([.2, .98, .4], WIDE.l, up), r: mix3([-.2, .98, .4], WIDE.r, up) })); PAD.position.y = .66 + .03 * up * Math.abs(wave(t * 19)); if (up > .6) { OR[0](p, [.24, 1.52, -.1], 0, .55); OR[1](p, [-.24, 1.52, -.1], Math.PI, .55); }
}
function heard(t) { // he sits back
  only(oAll, SIR, KO, PAD); desk(-1); FRI(0); const k = on(t, 103.75, 104.1); KO.pose(other); SIR.pose(seat({ lean: -.1, look: [-.2, 0], brow: .9, mood: k > .3 ? 'smile' : undefined, talk: 0, shut: wink(t, 2), head: [.06 * wave(t * 5) * k, 0, 0] }));
}

/* ---------- outside the glass ---------- */
const RC = reception(), CLERK = boss(RC, '#c4583f', '#1d1a1c', { skin: '#b87c50', tie: '#3b4256' }), KR = kavya(RC), RR = ring(RC), CUPP = cyl(RC, .035, .028, .07, '#f1ece0', [0, 0, 0]);
function clerk(t) { const k = on(t, 102.2, 102.5), z = -.05; KR.pose({ at: [.42, .12, -2.3], look: [0, .1], brow: 1, talk: .95, shut: false, head: [-.12, 0, .03 * wave(t * 12)], ...WIDE }); const p = (t * 2.2) % 1; RR(p, [.02, 1.72, -1.1], Math.PI, .6); CLERK.pose({ at: [-.26, 0, z], yaw: .4 * k, look: [mix(0, .8, k), mix(-.6, .1, k)], brow: mix(.1, .4, k), talk: .5 * k, shut: false, head: [mix(.12, 0, k), .2 * k, 0], l: [.18, 1.12, .36], r: [-.18, 1.12, .36] }); place(CUPP, [.35, 1.03, .4]); }

/* ---------- home: two rooms away ---------- */
const KC = kavya(C), MC = mummy(C), DC = dadi(C), wool = [ball(C, .06, '#c4583f', [0, 0, 0]), limb(C, [-.1, 0, 0], [.1, .05, 0], .006, '#8b95a3')];
const far = t => { DC.bud.visible = false; MC.g.visible = KC.g.visible = true; TIMES[1](0); wool.forEach(w => { w.visible = true; }); const call = said(t, 113.4, 114.95); DC.pose({ at: [0, 0, -6.72], yaw: 0, sit: 1, look: [0, call ? .1 : -.7], brow: .3, talk: call, mood: t > v(114.95) ? 'smile' : undefined, shut: false, head: [t > v(113.3) ? 0 : .15, 0, 0], l: [.12, 1.1 + .015 * wave(t * 8), .34], r: [-.12, 1.1 - .015 * wave(t * 8), .34] }); wool[0].position.set(...DC.near(0, 1.02, .38)); wool[1].position.set(...DC.near(0, 1.13, .4)); };
function whisper(t) { far(t); KC.side(true); const k = on(t, 105.8, 106.5), good = on(t, 109.75, 110.0); MC.pose({ at: [.17, 0, .5], yaw: .0, look: [mix(.6, .3, k), .05], brow: .3 + .5 * good, mood: good > .4 ? 'smile' : undefined, shut: wink(t, 1), head: [0, .05, .1 * k], l: [.12, 1.1, .3], r: [-.12, 1.08, .3] }); KC.pose({ at: [mix(.85, .78, k), -.03, .5], yaw: -1.05, lean: .1 * k, look: [-.2, 0], brow: .15, mood: good > .4 ? 'smile' : undefined, talk: .5 * said(t, 108.85, 109.75), shut: false, head: [0, 0, 0], r: mix3([-.29, .8, .06], [-.13, 1.5, .27], k), l: [.27, .84, .1] }); }
function voice(t) { far(t); KC.side(false); const hear = on(t, 110.9, 111.1); MC.pose({ at: [-.42, 0, .5], yaw: .3, look: [mix(.4, .8, hear), .1], brow: mix(.3, 1, hear), mood: hear < .5 ? 'smile' : undefined, shut: false, l: [.12, 1.1, .3], r: [-.12, 1.08, .3] }); KC.pose({ at: [.42, 0, .46], yaw: -.3, look: [mix(-.4, -.8, hear), .1], brow: mix(.3, 1, hear), mood: hear < .5 ? 'smile' : undefined, shut: false, l: [.2, 1.0, .25], r: [-.2, 1.0, .25] }); }
function stare(t) { far(t); KC.side(false); MC.pose({ at: [-.3, 0, .5], yaw: .15, look: [.45, 0], brow: 1, talk: .5, shut: false, l: [.12, 1.1, .3], r: [-.12, 1.08, .3] }); const k = on(t, 115.6, 115.8); KC.pose({ at: [.3, 0, .5], yaw: -.15, look: [mix(-.05, -.6, k), 0], brow: 1, talk: .4, shut: false, head: [0, -.12 * k, 0], l: [.2, 1.0, .25], r: [-.2, 1.0, .25] }); }

/* ---------- phone, planner, order book, machine ---------- */
function screen(t) {
  scene0({ night: t > v(37) && t < v(200), show: [] }); const step = t > v(210) ? 0 : t > v(200) ? 1 : t < v(28.75) ? 0 : t < v(30.3) ? 1 : t < v(35.5) ? 2 : t < v(37.6) ? 3 : t < v(41.95) ? 4 : 5; SCR.redraw({ step, now: t, title: 1, what: on(t, 213.0, 213.3), likes: on(t, 202.2, 202.9), chat: clamp((t - v(32.3)) / 2.5), green: 1, q: .5 * on(t, 37.45, 37.75) + .5 * on(t, 39.1, 39.45), type: clamp((t - v(40.4)) / 1.35), off: 0 }); use(TALL); const o = holds(t); if (step === 4 && t > v(40.4)) { o.l[1] += .012 * wave(t * 21); o.r[1] -= .012 * wave(t * 21); } HANDS(o);
}
function planner(t) { // Friday, in red
  scene0({ show: [] }); const r = clamp((t - v(19.95)) / .85), n = clamp((t - v(21.4)) / .45), away = on(t, 21.0, 21.3); WEEK.redraw({ ring: r, count: n }); use(PLAN, PEN); place(PLAN, [0, .0, 0], [-.04, 0, .006 * wave(t * 1.1)]); const a = -2.4 + 6.5 * r, x = -.25 + (285 + 262 * Math.cos(a)) / 2000, y = .3875 - (910 + 66 * Math.sin(a)) / 2000; const h = mix3([x, y, .03], [.12, -.6, .1], Math.max(away, 1 - on(t, 19.5, 19.9))); place(PEN, [h[0] + .017, h[1] - .06, h[2] + .03]); PEN.quaternion.setFromUnitVectors(V(0, 1, 0), V(-.25, .92, -.3).normalize()); HANDS({ l: [-.4, -.6, 0], r: [h[0] + .035, h[1] - .125, h[2] + .055], thumb: [-.02, .06, .02] });
}
function orders(t) { scene0({ show: [] }); ORDERS.redraw({ a: on(t, 68.9, 69.1), b: on(t, 69.75, 70.15) }); use(BOOK); place(BOOK, [0, .13, 0], [-.05, 0, .008 * wave(t * 1.3)]); HANDS({ l: [.215, -.09, .02], r: [-.215, -.09, .02], thumb: [.05, .035, .04] }); }
function turned(t) { // it turns over
  scene0({ show: [] }); const k = on(t, 119.45, 119.95), y = mix(-P2 + .35, P2 - .12, k); use(BIG); BIG.flag.visible = y > .1; place(BIG, [.0, .25, 0], [0, y + .05 * wave(t * 1.3), .04 * wave(t * 1.1)]); HANDS({ l: [.3, -.5, .02], r: [-.01, -.1, .0], thumb: [.03, .055, .03] });
}

const g = (...k) => gaze(v, k), HELD = [0, 1.4, .9, 0, 1.0, -.9, 50], held = gaze(x => x, [[0, ...HELD], [END, ...HELD]]), WALL = gaze(x => x, [[0, 0, 1.7, .4, .3, 1.7, -1.5, 50], [END, 0, 1.7, .4, .3, 1.7, -1.5, 50]]);
const FIRST = [.02, 1.38, 1.76, .01, 1.3, -.38, 47], SOFA = [0, 1.4, 2.55, 0, 1.13, -.4, 53], ONED = [-.33, 1.27, 1.2, -.35, 1.1, -.42, 46], ONEK = [.36, 1.36, 1.2, .35, 1.2, -.42, 47], KMID = [0, 1.4, 1.55, 0, 1.16, -.42, 50], IVS = [.12, 1.46, 1.75, .04, 1.2, -.5, 50], KIV = [0, 1.45, 1.45, 0, 1.16, -.5, 50];
const SHOTS = [
  [0, L, hook, gaze(x => x, [[0, .02, 1.35, 1.45, -.02, 1.3, -.38, 47], [.3, .02, 1.35, 1.45, -.02, 1.3, -.38, 47], [1.9, ...FIRST], [5.6, .02, 1.42, 1.92, .01, 1.36, -.38, 47]]), 0, HOME],
  [v(5.9), O, t => mute(t, 7.6), g([5.8, ...KIV], [9.8, 0, 1.45, 1.25, 0, 1.18, -.5, 49]), 0, OFFICE],
  [v(10.0), O, four, g([10, ...IVS], [13, ...IVS], [15.4, .1, 1.46, 1.55, .04, 1.2, -.5, 49]), 0, OFFICE],
  [v(15.55), O, t => mute(t, 16.4), g([15.5, 0, 1.45, 1.3, 0, 1.18, -.5, 48], [18.6, 0, 1.44, 1.05, 0, 1.2, -.5, 46]), 0, OFFICE],
  [v(18.75), L, planner, WALL, 0, DAY],
  [v(200), L, works, g([200, ...KMID], [201.4, 0, 1.4, 1.4, 0, 1.16, -.42, 49]), 0, DAY],
  [v(201.3), L, screen, held, 0, DAY],
  [v(30.3), L, works, g([30.2, 0, 1.38, 1.4, 0, 1.18, -.42, 48], [32.3, 0, 1.38, 1.15, 0, 1.2, -.42, 47]), 0, DAY],
  [v(32.05), L, screen, held, 0, DAY],
  [v(37.6), L, screen, held, 0, NIGHT2],
  [v(43.3), L, quits, g([43.2, 0, 1.38, 1.35, 0, 1.16, -.42, 48], [45.6, 0, 1.38, 1.2, 0, 1.15, -.42, 48]), 0, NIGHT2],
  [v(45.45), TV, telly, g([45.4, .1, 1.5, 2.65, .1, 1.17, -.4, 52], [47.8, .13, 1.5, 2.5, .13, 1.15, -.4, 52]), 0, EVE],
  [v(47.65), L, meets, g([47.6, ...SOFA], [51.2, 0, 1.4, 2.4, 0, 1.15, -.4, 52]), 0, EVE],
  [v(51.15), L, meets, g([51.1, ...ONED], [52.6, -.33, 1.27, 1.1, -.35, 1.1, -.42, 46]), 0, EVE],
  [v(52.45), L, meets, g([52.4, 0, 1.4, 2.4, 0, 1.15, -.4, 52], [53.8, 0, 1.4, 2.3, 0, 1.15, -.4, 52]), 0, EVE],
  [v(53.6), L, roz, g([53.5, 0, 1.4, 2.1, 0, 1.2, -.4, 53], [54.6, 0, 1.4, 2.0, 0, 1.2, -.4, 53]), 0, MORNING],
  [v(54.5), C, roz, g([54.4, 0, 1.62, 2.5, 0, 1.4, .3, 52], [55.5, 0, 1.62, 2.3, 0, 1.4, .3, 52]), 0, DAY],
  [v(55.4), L, roz, g([55.3, 0, 1.45, 2.0, 0, 1.3, -.4, 53], [56.4, 0, 1.45, 1.9, 0, 1.3, -.4, 53]), 0, NIGHT2],
  [v(56.3), L, daily, g([56.2, ...SOFA], [58.2, 0, 1.4, 2.1, -.02, 1.16, -.4, 52]), 0, EVE],
  [v(210), L, shows, g([210, 0, 1.4, 2.3, 0, 1.16, -.4, 52], [211.6, 0, 1.4, 2.1, 0, 1.17, -.4, 52]), 0, EVE],
  [v(211.5), L, screen, held, 0, EVE],
  [v(215.1), L, shows, g([215, .28, 1.38, 1.6, .24, 1.18, -.42, 49], [217.4, .28, 1.38, 1.45, .24, 1.18, -.42, 49]), 0, EVE],
  [v(59.35), L, daily, g([59.3, ...ONED], [60.4, -.33, 1.27, 1.1, -.35, 1.1, -.42, 46]), 0, EVE],
  [v(60.33), L, daily, g([60.3, 0, 1.4, 2.5, 0, 1.13, -.4, 53], [61.6, 0, 1.4, 2.4, 0, 1.13, -.4, 53]), 0, MORNING],
  [v(61.5), L, daily, g([61.4, ...ONED], [63.5, -.33, 1.27, 1.05, -.35, 1.1, -.42, 46]), 0, MORNING],
  [v(63.4), L, sweet, g([63.3, ...SOFA], [66.4, 0, 1.4, 2.45, 0, 1.13, -.4, 53]), 0, DAY],
  [v(66.35), L, yells, g([66.3, 0, 1.38, 1.6, 0, 1.2, -.42, 50], [68.8, 0, 1.38, 1.3, 0, 1.2, -.42, 49]), 0, DAY],
  [v(68.72), L, orders, held, 0, DAY],
  [v(70.45), L, yells, g([70.4, 0, 1.45, 2.5, 0, 1.68, -.42, 54], [71.8, 0, 1.45, 2.3, 0, 1.7, -.42, 54]), 0, DAY],
  [v(71.72), X, shuts, g([71.7, 0, 1.75, 2.35, 0, 1.6, -.8, 52], [74.6, 0, 1.75, 2.2, 0, 1.6, -.8, 52]), 0, DAY],
  [v(74.55), L, eve, g([74.5, ...SOFA], [76, 0, 1.4, 2.3, 0, 1.13, -.4, 53]), 0, NIGHT2],
  [v(75.9), L, eve, g([75.8, .34, 1.34, 1.35, .33, 1.15, -.42, 47], [76.9, .34, 1.34, 1.2, .33, 1.16, -.42, 47]), 0, NIGHT2],
  [v(76.8), L, eve, g([76.7, -.3, 1.3, 1.6, -.32, 1.1, -.42, 47], [79.1, -.33, 1.27, 1.1, -.35, 1.1, -.42, 46]), 0, NIGHT2],
  [v(79.0), L, eve, g([78.9, .02, 1.5, 2.75, .04, 1.28, -.3, 54], [82.5, .02, 1.5, 2.5, .04, 1.3, -.3, 53]), 0, NIGHT2],
  [v(82.45), L, hush, g([82.4, -.32, 1.34, 1.05, -.35, 1.2, -.42, 45], [84.2, -.32, 1.34, .9, -.35, 1.22, -.42, 44]), 0, NIGHT2],
  [v(84.05), L, takesOff, g([84, -.24, 1.34, 1.15, -.27, 1.19, -.42, 47], [86, -.22, 1.32, 1.1, -.26, 1.17, -.42, 47]), 0, NIGHT2],
  [v(85.85), L, aside, g([85.8, .02, .95, 1.75, -.04, .72, -.1, 48], [88, .04, .82, 1.5, -.03, .68, -.1, 46]), 0, NIGHT2],
  [v(88.0), O, begins, g([87.9, ...IVS], [91, .1, 1.46, 1.6, .04, 1.2, -.5, 49]), 0, OFFICE],
  [v(91.05), O, t => mute(t, 91.35), g([91, ...KIV], [93.4, 0, 1.45, 1.2, 0, 1.18, -.5, 48]), 0, OFFICE],
  [v(93.2), O, begins, g([93.1, ...IVS], [96.3, .1, 1.46, 1.5, .05, 1.2, -.5, 48]), 0, OFFICE],
  [v(96.3), O, herHand, g([96.2, .1, 1.46, 1.5, .05, 1.2, -.5, 48], [97.4, .1, 1.46, 1.42, .05, 1.2, -.5, 48]), 0, GOLDEN],
  [v(97.25), O, speaks, g([97.2, 0, 1.45, 1.35, 0, 1.18, -.5, 48], [98.3, 0, 1.45, 1.25, 0, 1.18, -.5, 48], [98.65, 0, 1.45, 2.5, 0, 1.4, -.5, 54], [99.9, 0, 1.45, 2.42, 0, 1.4, -.5, 54]), 0, OFFICE],
  [v(99.75), L, yells, g([99.7, 0, 1.45, 2.5, 0, 1.68, -.42, 54], [100.7, 0, 1.45, 2.42, 0, 1.68, -.42, 54]), 0, DAY],
  [v(100.55), O, speaks, g([100.5, 0, 1.45, 2.42, 0, 1.4, -.5, 54], [101.6, 0, 1.45, 2.34, 0, 1.4, -.5, 54]), 0, OFFICE],
  [v(101.5), RC, clerk, g([101.4, 0, 1.6, 2.35, 0, 1.36, -.4, 52], [103.7, .02, 1.6, 2.15, .02, 1.38, -.4, 52]), 0, OFFICE],
  [v(103.55), O, heard, g([103.5, ...IVS], [104.8, .1, 1.46, 1.6, .04, 1.2, -.5, 49]), 0, OFFICE],
  [v(104.65), C, whisper, g([104.6, -.1, 1.62, 3.0, .27, 1.42, .4, 48], [110.4, -.1, 1.62, 2.75, .28, 1.43, .4, 48]), 0, EVE],
  [v(110.25), C, voice, g([110.2, 0, 1.62, 3.0, 0, 1.32, -.5, 52], [111.9, 0, 1.62, 2.75, 0, 1.36, -.5, 52]), 0, EVE],
  [v(111.75), L, lies, g([111.7, .1, 1.0, 1.35, .06, .36, .42, 44], [113, .08, .92, 1.15, .06, .36, .42, 42]), 0, EVE],
  [v(112.95), C, far, g([112.9, 0, 1.4, -2.8, 0, 1.12, -6.7, 48], [113.5, 0, 1.4, -4.1, 0, 1.12, -6.7, 46], [115, 0, 1.38, -4.7, 0, 1.13, -6.7, 44]), 0, EVE],
  [v(114.95), C, stare, g([114.9, 0, 1.62, 2.65, 0, 1.44, .4, 48], [116.7, 0, 1.62, 2.4, 0, 1.45, .4, 47]), 0, EVE],
  [v(116.55), L, picks, g([116.5, .03, 1.2, 1.95, .02, .85, -.1, 50], [118.9, .03, 1.25, 1.75, .02, .98, -.1, 49]), 0, EVE],
  [v(118.75), L, turned, held, 0, EVE],
  [v(121.6), TV, telly2, g([121.5, .13, 1.5, 2.55, .13, 1.17, -.4, 52], [122.1, .13, 1.5, 2.45, .13, 1.17, -.4, 52]), 0, EVE],
  [v(122.0), L, sweet2, g([121.9, -.2, 1.4, 1.9, -.24, 1.12, -.2, 50], [122.5, -.2, 1.4, 1.8, -.24, 1.12, -.2, 50]), 0, DAY],
  [v(122.4), C, far, g([122.3, 0, 1.38, -4.9, 0, 1.14, -6.7, 44], [122.9, 0, 1.38, -5.0, 0, 1.14, -6.7, 44]), 0, EVE],
  [v(122.78), L, asksHer, g([122.7, 0, 1.4, 2.4, 0, 1.16, -.4, 52], [126.3, 0, 1.4, 2.2, 0, 1.17, -.4, 51]), 0, HOME],
  [v(126.2), L, putsOn, g([126.1, -.02, 1.38, 2.1, -.02, 1.2, -.42, 50], [129.7, -.04, 1.37, 1.95, -.04, 1.21, -.42, 50]), 0, HOME],
  [v(129.65), L, last, g([129.6, -.03, 1.38, 1.8, -.04, 1.3, -.38, 47], [131, -.03, 1.38, 1.8, -.04, 1.3, -.38, 47], [132.6, -.05, 1.37, 1.7, -.06, 1.3, -.38, 47]), 0, HOME],
];
function telly2(t) { telly(t - 75.7); }
function sweet2(t) { sweet(t - 57.35); DIN[2](0); }
const SUBS = [
  [0, 1.75, '<b>Dadi</b> ko sunai<br>nahi deta tha.'], [2.2, 3.4, 'Isliye <b>Kavya</b> ko'], [3.4, 5.5, 'har baat <b>teen baar</b><br>bolni padti thi.'], [6.3, 9.7, 'Par bahar, Kavya<br><b>ek baar bhi</b> nahi bol paati thi.'], [10.2, 11.4, '<b>Chaar</b> interview hue.'], [11.7, 13.55, 'Chaaron mein <b>ek hi baat</b> suni.'], [13.75, 15.4, '"Thoda <b>zor se</b> boliye."'], [15.95, 18.5, 'Aur phir, uski<br><b>awaaz hi band.</b>'],
  [19.1, 21.1, 'Paanchva interview<br><b>Shukravaar</b> ko tha.'], [21.4, 22.6, '<b>Chhe din</b> baad.'], [200.2, 202.35, 'Class mein, <b>Kavya ke ad</b>'], [202.35, 203.79, 'sabko <b>pasand</b> aate the.'], [30.55, 32.0, 'Par <b>mock interview</b> mein,'], [32.0, 33.55, 'sabne <b>ek hi baat</b> likhi.'], [33.8, 35.2, '"<b>Awaaz</b> nahi aa rahi."'], [35.65, 37.2, '<b>Mic on</b> tha.'],
  [37.95, 40.3, 'Ghar pe, <b>AI</b> ne usse<br>sawaal pooche.'], [40.6, 42.5, 'Kavya ne saare jawab<br><b>likh diye.</b>'], [42.75, 44.25, '<b>Bolne</b> ki baari aayi,'], [44.25, 45.4, 'toh phone <b>band</b> kar diya.'], [46.4, 47.7, 'Tabhi <b>Dadi</b> ne poochha,'], [47.8, 49.1, '"<b>Kya</b> kar rahi hai?"'], [49.4, 50.95, '"<b>Interview</b> ki taiyaari."'], [51.3, 52.8, '"Kiski <b>shaadi?</b>"'],
  [53.75, 56.2, 'Us din se, Dadi<br><b>roz</b> poochhti.'], [56.45, 58.1, '"Tu <b>karti kya hai?</b>"'], [210.2, 211.5, '"Dadi, main'], [211.5, 212.85, '<b>Jiti AI Academy</b>'], [212.85, 213.9, 'mein <b>seekhti hoon,</b>'], [213.9, 215.65, 'jahan <b>digital marketing</b>'], [215.65, 217.35, '<b>AI ke saath</b><br>sikhayi jaati hai."'], [59.55, 60.35, '<b>"Kya?"</b>'], [60.5, 61.5, '<b>Phir se</b> batati.'], [61.65, 63.1, '<b>"Zor se!"</b>'], [63.7, 66.2, 'Teesre din tak, jawab<br><b>chhota</b> ho gaya.'], [66.5, 68.75, '"Silai wali aunty ke<br><b>ad banati hoon!</b>'], [68.85, 70.45, 'Pehle <b>do order</b> aate the!'], [70.5, 71.55, '<b>Ab nau!"</b>'], [71.95, 73.9, 'Padosi ne <b>khidki</b><br>band kar li.'],
  [74.95, 76.8, 'Interview se<br><b>ek raat pehle,</b>'], [76.8, 78.1, 'Dadi ne <b>phir</b> kaha,'], [78.3, 79.05, '<b>"Kya?"</b>'], [79.2, 80.5, 'Kavya <b>chilla padi.</b>'], [80.65, 82.6, '"Aapko toh kuch<br><b>sunai hi nahi deta!"</b>'], [84.15, 85.75, 'Dadi ne <b>machine</b> nikaali,'], [85.95, 87.2, 'aur <b>side mein</b> rakh di.'],
  [88.35, 89.3, '<b>Shukravaar.</b>'], [89.65, 91.0, '"Apne <b>baare mein</b> bataiye."'], [91.65, 93.0, 'Awaaz <b>phir band.</b>'], [93.5, 94.75, 'Interviewer ne kaha,'], [94.9, 96.3, '"Thoda <b>zor se</b> boliye."'], [97.55, 98.85, 'Kavya ne <b>wahi</b> kaha,'], [98.9, 101.1, 'jo teen din se<br><b>Dadi ko</b> bol rahi thi.'], [101.7, 103.9, 'Bahar, <b>reception wale</b> ne<br>bhi suna.'],
  [104.9, 107.4, 'Ghar aake, Kavya ne<br><b>Mummy ke kaan</b> mein'], [107.4, 108.6, '<b>dheere se</b> kaha,'], [108.8, 109.95, '"<b>Achha</b> gaya."'], [110.55, 112.2, '<b>Andar wale</b> kamre se,'], [112.2, 113.2, '<b>awaaz aayi.</b>'], [113.4, 115.1, '"Toh <b>mithai</b> manga lo!"'], [116.85, 118.8, 'Kavya ne Dadi ki<br><b>machine</b> uthayi.'], [119.5, 121.6, 'Woh bhai ka purana<br><b>earphone</b> tha.'],
  [122.8, 125.9, '"Dadi, aapko<br><b>sab sunai deta hai?"</b>'], [126.45, 128.0, 'Dadi ne <b>earphone,</b>'], [128.0, 129.4, 'wapas <b>kaan mein</b> lagaya.'], [130.05, 131.2, '<b>"Kya?"</b>'],
].map(([a, b, s]) => [a < .1 ? 0 : v(a), v(b), s]);
film({ shots: RT.shots(SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { use(); act(t, k); }, ...x])), subs: RT.subs(SUBS), rooms: [L, TV, X, O, RC, C], end: RT.length + .6, lens: .3 });
