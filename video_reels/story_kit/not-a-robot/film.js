// "I Am Not A Robot". Everybody is shown in their own room; the customers' words hang as bubbles. Only screens are seen through her eyes.
// x = seconds in audio/not-a-robot-voice.mp3 (see not-a-robot-map.json); v(x) = seconds in the film.
// The point of the film: a yellow robot face. In the first picture she hides behind it, in the last she comes out.
import LIPS from './lips.js';
import { THREE, box, ball, clamp, ramp, limb, flat } from '../kit.js';
import { film, V, P2, me, mine, gaze, mix, mix3, wave, quad, lay, MORNING, DAY, HOME, OFFICE, DULL, NIGHT } from '../look.js';
import { pill } from '../biodata/world.js';
import { arm } from '../raat-do-baje/world.js';
import { nidhi, girl, sahab, ladka, dadu, maa, beti, grahak, godam, FACE, disc, bubble, RULE, office, bus, bed, kitchen, sofa, dress, godown, home, lid, CAKE, idcard, mob, keys, parcel, light, SCR, SKIN, CORAL } from './world.js';
const v = x => x + .3, END = 131.7;
const LATE = [.95, 1.05, 1.02, '#dfe8ff', 1.6, 1.5], LAMP = [.95, 1.05, 1, '#ffe2c2', 1.5, 1.25], WARM = [1.08, 1.04, 1.02, '#ffe9c4', 2, 1.7];
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13, hop = (t, k = 0, h = .03) => h * Math.abs(wave(t * 6 + k));
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const IDLE = { l: [.29, .74, .1], r: [-.29, .74, .1] }, LAPS = { l: [.13, .98, .3], r: [-.13, .98, .3] };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; };
const both = (p, l, r) => { if (l) p.hand('l', reach(p, 'l', l)); if (r) p.hand('r', reach(p, 'r', r)); };
const face_ = (s, rest) => ({ talk: s, mood: s > .05 ? undefined : rest });

/* ---------- screens ---------- */
const H_ = mine({ skin: SKIN, sleeve: CORAL, cuff: '#f3e6d0' }), TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]), TAP = arm(me, CORAL, SKIN); quad(TALL, .468, .749, SCR, [0, 0, .012]); TAP.scale.setScalar(.62);
const cell_ = (t, s) => { only(rAll); SCR.redraw(s); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)]); TALL.scale.setScalar(.96); H_({ l: [.226, -.2, .02], r: [-.226, -.2, .02], thumb: [.05, .03, .04] }); };
const spell = t => cell_(t, { step: 'spell', k: clamp((t - v(20.3)) / 1.0) }), types = t => cell_(t, t < v(29.35) ? { step: 'type', k: t < v(28.75) ? .1 + clamp((t - v(27.9)) / .7) : 1 - clamp((t - v(28.8)) / .5) * .95 } : { step: 'type', n: 1, k: clamp((t - v(29.35)) / 1.5), a: on(t, 31.1, 31.25) });
const klass = t => cell_(t, { step: 'class', now: t, a: on(t, 42.5, 42.9) }), week = t => cell_(t, { step: 'week', a: on(t, 45.2, 45.5), b: on(t, 46.55, 46.85) }), ask = t => cell_(t, { step: 'class', n: 1, now: t, b: .08 + clamp((t - v(48.4)) / 1.5) }), laughs = t => cell_(t, { step: 'class', n: 2, now: t }), word = t => cell_(t, { step: 'word', a: on(t, 56.3, 56.9), b: on(t, 57.0, 57.3) });
const kal = t => cell_(t, { step: 'kal', a: on(t, 71.55, 72.05) }), photo = t => cell_(t, { step: 'photo' }), msgs = t => cell_(t, { step: 'msgs', k: .15 + clamp((t - v(88.9)) / 2.0) }), linked = t => cell_(t, { step: 'linkedin', a: on(t, 115.0, 115.3) }), invite = t => cell_(t, { step: 'invite', a: on(t, 118.1, 118.4) });
const form = t => cell_(t, { step: 'form', k: clamp((t - v(121.9)) / .6) }), box_ = t => cell_(t, { step: 'tick' });
function tick(t) { cell_(t, { step: 'tick', b: on(t, 127.75, 128.0) }); const k = on(t, 126.95, 127.5), u = on(t, 128.15, 128.6); place(TAP, [mix(mix(.3, -.125, k), .4, u), mix(mix(-.3, .1, k), -.35, u), .05 + .03 * (1 - on(t, 127.55, 127.7)) + .05 * u]); }

/* ---------- the night shift ---------- */
const R_ = office(), N = nidhi(R_), B = sahab(R_), CK = CAKE(R_), ID = idcard(R_), KB = keys(R_), PH = mob(R_), BX = [parcel(R_), parcel(R_)], P1 = girl(R_, 0), P2_ = girl(R_, 1), P3 = girl(R_, 2), NMN = pill(R_, 'NIDHI', .5), C1 = pill(R_, '1', .42), C2 = pill(R_, '2', .42), C3 = pill(R_, '3', .42);
const say = { ai: bubble(R_, 'Main AI hoon.', 'z', .98), track: bubble(R_, ['Main aapka order', 'track kar sakti hoon.'], 'z', 1.0), q1: bubble(R_, 'Bore ho raha hoon.', 'c', .9), q2: bubble(R_, 'Mummy yaad aa rahi hai.', 'c', 1.0), q3: bubble(R_, 'Koi hai?', 'c', .7), som: bubble(R_, 'Somvaar ko aayega.', 'z', .98), madad: bubble(R_, 'Aur koi madad?', 'z', .98), ek: bubble(R_, 'Ek minute.', 'z', .95), baje: bubble(R_, 'Kal, kitne baje?', 'z', .98), insaan: bubble(R_, 'Main insaan hoon.', 'c', .84), bhi: bubble(R_, 'Mujhe bhi.', 'c', .9) };
const rAll = [N, B, CK, ID, KB, PH, ...BX, P1, P2_, P3, NMN, C1, C2, C3, ...Object.values(say), ...R_.pair], GR = light(R_, '#bcdcff', [0, 1.1, -.1], .5, 1.8);
const TOPS = [NMN, C1, C2, C3, ...Object.values(say)], pop = (m, t, a, pos) => { const k = clamp((t - v(a)) / .18); m.visible = k > 0; m.position.set(...pos); m.scale.setScalar(.6 + .4 * k + .08 * wave(Math.PI * k)); };
const night = (t, o = {}, ...who) => { only(rAll, ...who); R_.desk.visible = !o.bare; R_.noodle.visible = !o.clean; R_.mon.visible = !o.nomon; R_.mon.position.set(...(o.mon || [0, .9, .1])); R_.mon.rotation.y = o.monYaw || 0; R_.sign.position.y = o.bare || o.high ? 2.72 : 2.42; R_.sign.visible = !o.nosign && !who.some(w => TOPS.includes(w)); R_.chair.visible = !o.bare; RULE.redraw({ mode: o.mode || 0, n: o.n ?? 30, k: o.k ?? 1 }); FACE.redraw({ blink: (t % 2.3) < .12 ? 1 : 0, talk: o.talk || 0, on: o.on ?? 1 }); GR.intensity = .45; R_.pair.forEach((p, i) => { if (who.includes(p)) p.pose({ at: p.seat, sit: 1, look: [.1 * wave(t + i), -.4], brow: .2, shut: wink(t, i + 1), ...LAPS }); }); };
const PAIR = R_.pair, TYPE = t => ({ l: [.14, 1.02 + .012 * wave(t * 17), .36], r: [-.14, 1.02 + .012 * wave(t * 15 + 1), .36] });
const sitN = (t, o = {}) => N.pose({ at: [0, 0, -.62], sit: 1, yaw: 0, look: [0, -.35], brow: .2, mood: undefined, shut: wink(t, 1), ...TYPE(t), ...o });
const TOP = [0, 1.92, -.45];
function hook(t) { const k = on(t, 1.3, 1.9), d = on(t, 2.9, 3.1); night(t, {}, N, ...PAIR); GR.intensity = .06; N.tired(1); N.pose({ at: [0, mix(-.2, -.15, k) - .03 * d, -.34], sit: 1, yaw: 0, look: [mix(-.5, .5, on(t, .5, .9)) * (1 - k), .1], brow: 1, shut: false, head: [.05, 0, 0] }); both(N, [.24, 1.1, .1], [-.24, 1.1, .1]); }
function who(t) { night(t, {}, N, NMN, ...PAIR); sitN(t, { look: [0, -.45], brow: .8, mood: 'sad', shut: (t % 1.7) < .4, head: [.08, 0, .04 * wave(t * 1.3)] }); place(NMN, [0, 1.93, -.5]); }
function ai(t) { const s = said(t, 7.9, 9.7); night(t, {}, N, say.ai, ...PAIR); sitN(t, { look: [0, t < v(8.5) ? .1 : -.35], ...face_(s, 'sad') }); pop(say.ai, t, 8.5, TOP); }
function company(t) { night(t, { clean: 1, high: 1 }, ...PAIR, ...BX); BX.forEach((b, i) => place(b, [i ? .62 : -.62, .76, .02], [0, .3 * i - .1, 0])); }
function thirty(t) { night(t, { bare: 1 }); R_.desk.visible = false; }
function bites(t) { const s = said(t, 16.7, 18.8); night(t, {}, N, say.track, ...PAIR); sitN(t, { look: [.1, -.2], brow: .9, ...face_(s, t > v(18.66) ? 'smile' : undefined), head: [.03, 0, .05] }); pop(say.track, t, 16.9, [0, 1.97, -.45]); }
function walks(t) { const k = clamp((t - v(18.75)) / .9); night(t, { nosign: 1 }, N, B); B.pose({ at: [mix(-1.1, -.42, k), 0, -1.35], yaw: .35, step: .3 * wave(k * 9) * (1 - k), look: [.4, -.4], brow: -.6, l: [.16, .95, -.16], r: [-.16, .95, -.16] }); sitN(t, { look: [.5 * wave(t * 2), -.2], brow: 1.2, mood: undefined, shut: false, head: [.06 + .015 * wave(t * 24), 0, 0] }); }
function many(t) { night(t, {}, N, say.q1, say.q2, say.q3, ...PAIR); sitN(t, { look: [0, .45], brow: .7, mood: 'sad' }); const q = t < v(22.95) ? 0 : t < v(23.85) ? 1 : 2; [say.q1, say.q2, say.q3].forEach((m, i) => { if (i === q) pop(m, t, [21.75, 22.95, 23.85][i], TOP); else m.visible = false; }); }
function wants(t) { night(t, { nosign: 1 }, N); sitN(t, { look: [0, .05], brow: 1, mood: 'sad', shut: false, l: LAPS.l, r: LAPS.r }); }
function cake(t) { const s = said(t, 31.9, 35.75); night(t, { nosign: 1, bare: 1, clean: 1 }, B, CK); B.pose({ at: [0, 0, -1.0], look: [.1, 0], brow: 1, ...face_(s, 'smile'), shut: wink(t, 1), head: [0, 0, .05 * wave(t * 4)], l: [.18, .94, .36], r: [-.18, .94, .36] }); place(CK, [0, .9, -.56 + 0], [.0, 0, 0]); }
function noClap(t) { night(t, { clean: 1 }, N, CK, ...PAIR); sitN(t, { look: [0, -.3], brow: 1, mood: 'sad', shut: false, ...LAPS }); PAIR.forEach((p, i) => { p.pose({ at: p.seat, sit: 1, yaw: i ? -.3 : .3, look: [i ? -.5 : .5, -.1], brow: 1, mood: 'sad', shut: wink(t, i), ...LAPS }); }); R_.mon.visible = false; place(CK, [0, .69, .12]); }
function saved(t) { night(t, {}, N, ...PAIR); const k = on(t, 37.0, 37.5); GR.intensity = .06; N.pose({ at: [0, -.17 - .05 * k, -.34], sit: 1, look: [0, mix(0, -.5, k)], brow: 1, mood: 'sad', shut: false, head: [.05, 0, .05 * k] }); both(N, [.24, 1.1, .1], [-.24, 1.1, .1]); }
const board = t => { night(t, { mode: 1, n: Math.round(30 - 9 * clamp((t - v(38.3)) / 1.3)), bare: 1 }); R_.desk.visible = false; }, today = t => { night(t, { mode: 1, n: 0, bare: 1 }); R_.desk.visible = false; };
function starts(t) { const k = on(t, 59.45, 59.7); night(t, { nosign: 1, on: k > .5, talk: t > v(60.1) ? .5 * Math.abs(wave(t * 9)) : 0, clean: 1 }, N, ...PAIR); GR.intensity = .2 + .9 * k; N.pose({ at: [0, 0, -.75], sit: 1, look: [0, -.45], brow: 1.3, mood: undefined, shut: false, ...LAPS }); }
function watches(t) { night(t, { clean: 1, talk: .4 * Math.abs(wave(t * 8)) }, N); const q = on(t, 62.7, 63.1); N.pose({ at: [0, 0, -.85], sit: 1, yaw: .1, look: [0, mix(-.3, -.8, q)], brow: 1, mood: 'sad', shut: wink(t, 1), head: [.08 * q, 0, 0], l: [.05, .84, .4], r: [-.05, .84, .4] }); }
function zara(t) { const s = said(t, 66.85, 70.0), two_ = t > v(69.15); night(t, { talk: s, clean: 1 }, N, two_ ? say.madad : say.som); N.pose({ at: [0, .0, -.95], sit: 1, look: [0, -.4], brow: 1.3, mood: 'sad', shut: false, ...LAPS }); pop(two_ ? say.madad : say.som, t, two_ ? 69.15 : 68.0, TOP); }
function grabs(t) { const k = on(t, 72.95, 73.5); night(t, { nosign: 1, clean: 1, mon: [mix(.16, .5, k), .9, mix(.1, .02, k)], monYaw: -.35 * k }, N, KB); place(KB, mix3([.2, .685, .2], [0, .685, -.1], k), [.12, -.3 * (1 - k), 0]); N.pose({ at: [0, 0, mix(-.7, -.6, k)], sit: 1, look: [0, mix(-.2, -.5, k)], brow: -.9, mood: undefined, shut: false, lean: .05 * k }); both(N, KB.localToWorld(V(.16, .05, 0)).toArray(), KB.localToWorld(V(-.16, .05, 0)).toArray()); }
function asks(t) { const s = said(t, 74.5, 76.4), b = t > v(75.15); night(t, { clean: 1, mon: [.5, .9, .02], monYaw: -.35 }, N, KB, b ? say.baje : say.ek); place(KB, [0, .685, -.1], [.12, 0, 0]); sitN(t, { look: [0, -.3], brow: .6, ...face_(s, undefined), l: [.14, .97 + .015 * wave(t * 17), .42], r: [-.14, .97 + .015 * wave(t * 15 + 1), .42] }); pop(b ? say.baje : say.ek, t, b ? 75.15 : 74.5, TOP); }
function calls(t) { const q = t < v(79.55) ? 0 : t < v(80.05) ? 1 : 2, c = [C1, C2, C3][q]; night(t, { clean: 1, mon: [.5, .9, .02], monYaw: -.35 }, N, KB, PH, c); place(KB, [0, .685, -.1], [.12, 0, 0]); sitN(t, { look: [[.4, -.4, .1][q], .1], brow: 1, mood: q === 2 ? 'smile' : undefined, shut: false, head: [0, [.15, -.15, 0][q], .08], l: [.16, 1.02, .36], r: [-.24, 1.5, .1] }); place(PH, N.near(-.225, 1.58, .08), [0, -1.1, .1]); pop(c, t, [79.1, 79.55, 80.05][q], [0, 1.93, -.45]); }
function pause(t) { const k = on(t, 83.05, 83.6); night(t, { clean: 1, mon: [.5, .9, .02], monYaw: -.35 }, N, KB, B); place(KB, [0, .685, -.1], [.12, 0, 0]); B.pose({ at: [mix(-1.1, -.42, k), 0, -1.35], yaw: .3, step: .2 * wave(k * 9), look: [.4, -.4], brow: -1, l: [.16, 1.1, .2], r: [-.16, 1.1, .2] }); sitN(t, { look: [0, -.35], brow: 1, mood: undefined, shut: t > v(82.9) && t < v(83.05), l: [.14, 1.05, .38], r: [-.14, 1.05, .38] }); }
function human(t) { const s = said(t, 83.85, 85.6); night(t, { clean: 1, mon: [.5, .9, .02], monYaw: -.35 }, N, KB, B, say.insaan); place(KB, [0, .685, -.1], [.12, 0, 0]); B.pose({ at: [-.42, 0, -1.35], yaw: .3, look: [.4, -.4], brow: -1, l: [.16, 1.1, .2], r: [-.16, 1.1, .2] }); sitN(t, { look: [0, .05], brow: .5, ...face_(s, t > v(85.5) ? 'smile' : undefined), shut: false, l: [.14, .97, .42], r: [-.14, .97, .42] }); pop(say.insaan, t, 84.5, [-.05, 2.05, -.45]); }
function fired(t) { const s = said(t, 86.1, 87.6); night(t, { nosign: 1, clean: 1, bare: 1 }, B); B.pose({ at: [0, 0, -1.35], look: [0, -.35], brow: -1, ...face_(s, undefined), shut: false, l: [.2, 1.1, .2], r: mix3([-.2, 1.1, .2], [-.2, 1.35, .35], on(t, 86.1, 86.4)) }); }
function cardDown(t) { night(t, { clean: 1, nomon: 1 }, ID, KB); R_.chair.visible = false; const k = on(t, 86.95, 87.2); place(ID, [0, .9 - .01 * (1 - k) + .25 * (1 - k), .12], [-.25, .06, .05]); place(KB, [0, .685, -.14], [.12, 0, 0]); }
const newRule = t => { night(t, { mode: 2, k: .1 + clamp((t - v(102.75)) / 2.0), bare: 1 }); R_.desk.visible = false; };
function writes(t) { night(t, { mode: 2, clean: 1 }, N, ...PAIR); N.tired(0); sitN(t, { look: [0, -.35], brow: .8, mood: 'smile' }); }

/* ---------- the customers ---------- */
const U = bus(), L = ladka(U), UP = mob(U), u1 = bubble(U, 'Tum robot ho?', 'c', .88), u2 = bubble(U, 'Shaadi karogi?', 'c', .88), uAll = [L, UP, u1, u2];
const phone_ = (p, m, at = [-.1, 1.12, .36]) => { place(m, p.near(at[0] + .02, at[1] + .1, at[2] + .03), [-.5, p.g.rotation.y + Math.PI, 0]); p.hand('r', at); };
const rides = (t, b, a, o) => { only(uAll, L, UP, b); U.move(t); L.pose({ at: [0, .006 * wave(t * 13), -.42], sit: 1, look: [0, -.35], shut: wink(t, 1), l: [.1, 1.08, .36], ...o }); phone_(L, UP, [-.05, 1.08, .36]); pop(b, t, a, [0, 1.89, -.3]); };
const robotHo = t => rides(t, u1, 6.1, { brow: 1, ...face_(said(t, 6.2, 7.7), undefined) }), shaadi = t => rides(t, u2, 15.4, { brow: 1.2, ...face_(said(t, 15.5, 16.5), 'smile'), head: [0, 0, .1] });
const Q = bed(), D = dadu(Q), QP = mob(Q), q1 = bubble(Q, 'Neend nahi aa rahi.', 'c', .9), q2 = bubble(Q, 'Mujhe bhi. - Nidhi', 'c', .9), qAll = [D, QP, q1, q2];
const lies = (t, b, a, o) => { only(qAll, D, QP, b); D.pose({ at: [0, .0, -.45], sit: 1, look: [0, -.4], brow: .8, shut: wink(t, 1), l: [.1, 1.08, .36], ...o }); phone_(D, QP, [-.05, 1.08, .36]); pop(b, t, a, [0, 1.89, -.3]); };
const neend = t => lies(t, q1, 24.9, face_(said(t, 24.9, 26.4), 'sad')), again = t => lies(t, q1, 107.3, { mood: 'sad' }), reads = t => { const k = on(t, 110.9, 111.3); lies(t, q2, 110.55, { mood: k > .4 ? 'smile' : undefined, look: [0, mix(-.4, .05, on(t, 111.4, 111.8))], brow: mix(.8, 1.3, k), shut: false }); };
const KI = kitchen(), MA = maa(KI), BE = beti(KI), KP = mob(KI), k1 = bubble(KI, 'Frock kab aayegi?', 'c', 1.05), k2 = bubble(KI, ['Kal beti ka', 'birthday hai.'], 'c', 1.05), k3 = bubble(KI, 'Rehne do.', 'c', .85), k4 = bubble(KI, 'Tum wahi robot ho?', 'c', 1.05), kAll = [MA, BE, KP, k1, k2, k3, k4];
const cooks = (t, b, a, o) => { only(kAll, MA, BE, KP, b); MA.pose({ at: [-.26, 0, -.3], yaw: .12, shut: wink(t, 1), l: [.14, 1.1, .36], look: [0, -.35], ...o }); phone_(MA, KP, [-.06, 1.12, .36]); BE.pose({ at: [.62, .3, -.36], sit: 1, yaw: -.25, look: [0, -.5], shut: true, mood: undefined, head: [.02, 0, -.35 + .02 * wave(t * 1.6)], ...LAPS }); pop(b, t, a, [.1, 2.12, -.15]); };
const frock = t => { const two_ = t > v(65.2); cooks(t, two_ ? k2 : k1, two_ ? 65.2 : 64.0, { brow: 1, ...face_(said(t, 64.1, 66.75), 'sad'), look: [two_ ? .5 : 0, two_ ? -.3 : -.35] }); }, rehne = t => cooks(t, k3, 70.3, { brow: 1.1, ...face_(said(t, 70.3, 71.3), 'sad'), look: [0, mix(-.35, -.8, on(t, 71.0, 71.4))], head: [.1 * on(t, 71.0, 71.4), 0, 0] }), wahi = t => cooks(t, k4, 81.0, { brow: 1.4, ...face_(said(t, 81.0, 82.55), undefined), shut: false });
const Y = sofa(), GH = grahak(Y), YP = mob(Y, '#c9566f'), y1 = bubble(Y, 'Purani AI wapas lao!', 'c', .9), y2 = bubble(Y, 'Yeh toh robot hai!', 'c', .9), yAll = [GH, YP, y1, y2];
function angry(t) { const two_ = t > v(93.0), b = two_ ? y2 : y1; only(yAll, GH, YP, b); GH.pose({ at: [0, hop(t, 0, .012), -.45], sit: 1, look: [0, two_ ? .05 : -.3], brow: -1, ...face_(said(t, 91.3, 94.95), undefined), shut: false, head: [0, .06 * wave(t * 7), .05 * wave(t * 5)], l: two_ ? [.3, 1.25 + .05 * wave(t * 9), .3] : [.1, 1.08, .36] }); phone_(GH, YP, [-.07, 1.08, .36]); pop(b, t, two_ ? 93.0 : 91.2, [0, 1.89, -.3]); }
const O = godown(), W = godam(O), DR = dress(O); function shelf(t) { const k = on(t, 77.5, 78.1); only([W, DR], W, DR); W.pose({ at: [-.3, 0, -.72], yaw: mix(.9, .25, k), look: [mix(.5, .25, k), .3], brow: 1, mood: k > .5 ? 'smile' : undefined, shut: wink(t, 1), l: IDLE.l, r: IDLE.r }); place(DR, mix3([.0, 2.0, -1.3], [.2, 1.62, -.45], k), [0, 0, .04 * wave(t * 5)]); both(W, [DR.position.x - .15, DR.position.y + .05, DR.position.z], null); }

/* ---------- her room ---------- */
const J = home(), NJ = nidhi(J), BJ = sahab(J), LD = lid(J), DC = disc(J, .36), NJN = pill(J, 'NIDHI, INSAAN', .56), jAll = [NJ, BJ, LD, DC, NJN]; NJ.set.visible = false; const LID = m => place(m, [0, .84, .08], [-.12, 0, 0]);
const atLap = (t, o = {}, tired = 0) => { only(jAll, NJ, LD); J.desk.visible = true; J.front.visible = false; NJ.tired(tired); NJ.hem.visible = false; LID(LD); NJ.pose({ at: [0, 0, -.62], sit: 1, look: [0, -.35], brow: .6, mood: 'smile', shut: wink(t, 1), ...TYPE(t), ...o }); };
const joins = t => atLap(t, { brow: .9 }, 1), sleepy = t => { const s = said(t, 50.35, 52.95); atLap(t, { look: [0, .05], brow: t > v(51.6) ? 1.1 : .2, ...face_(s, undefined), shut: t < v(51.3) && (t % 1.3) < .35, head: [0, 0, .07] }, 1); }, learns = t => atLap(t, { brow: 1.1, mood: undefined, look: [0, mix(-.35, .15, on(t, 54.0, 54.4))], shut: false }, 1);
function visits(t) { const s = said(t, 95.4, 98.7); only(jAll, NJ, BJ, DC); J.desk.visible = false; NJ.tired(0); BJ.pose({ at: [-.34, 0, -.3], yaw: .3, look: [.5, 0], brow: 1.3, ...face_(s, 'sad'), shut: wink(t, 1), head: [.06, 0, .05], l: [.14, 1.0, .33], r: [-.14, 1.0, .33] }); place(DC, BJ.near(0, .93, .4), [-.05, .3, 0]); NJ.hem.visible = true; NJ.pose({ at: [.38, 0, -.35], yaw: -.35, look: [-.5, .05], brow: 1, mood: undefined, shut: wink(t, 2), l: [.1, 1.12, .24], r: [-.1, 1.06, .26] }); }
function sheSays(t) { const s = said(t, 98.9, 101.65); only(jAll, NJ); J.desk.visible = false; NJ.tired(0); const k = on(t, 100.0, 100.3); NJ.hem.visible = true; NJ.pose({ at: [0, 0, -.35], yaw: -.15, look: [-.35, .05], brow: mix(.8, .3, k), ...face_(s, 'smile'), shut: wink(t, 2), l: [.1, 1.12, .24], r: mix3([-.1, 1.06, .26], [-.15, 1.36, .3], k) }); }
const fills = t => atLap(t, {}), grin = t => { const k = on(t, 125.85, 126.5); atLap(t, { look: [mix(0, .4, on(t, 126.2, 126.4)), mix(-.35, .05, k)], brow: mix(.2, 1.4, k), mood: k > .45 ? 'smile' : undefined, shut: false, ...LAPS }); };
function last(t) { const k = on(t, 129.85, 130.2); only(jAll, NJ, LD, NJN); J.desk.visible = J.front.visible = true; NJ.tired(0); NJ.hem.visible = false; LID(LD); NJ.pose({ at: [0, mix(mix(-.3, -.15, on(t, 128.85, 129.1)), 0, k) + hop(t, 0, .02) * k, -.36], sit: 1, yaw: 0, look: [0, .05], brow: 1.3, mood: 'smile', shut: t > v(130.4) && t < v(130.52), head: [0, 0, .07 * wave(t * 4) * k] }); both(NJ, mix3([.22, 1.02, .08], [.36, 1.62, -.1], k), mix3([-.22, 1.02, .08], [-.36, 1.62, -.1], k)); place(NJN, [0, .58, .33]); NJN.visible = k > .5; }

/* ---------- shots ---------- */
const g = (...k) => gaze(v, k), EYE = g([-1, 0, 2.4, 2.6, 0, 2.4, -2, 50], [END, 0, 2.4, 2.6, 0, 2.4, -2, 50]);
const two = (x, y, z, X, Y, Z, f = 48, dz = .15) => [[x, y, z, X, Y, Z, f], [x, y, z - dz, X, Y, Z, f]];
const FRONT = two(0, 1.5, 1.95, 0, 1.29, -.4, 50, .12), SIT = two(0, 1.5, 1.75, 0, 1.24, -.5, 50, .12), POP = two(0, 1.3, 1.42, 0, .84, 0, 50, .08), SIGN = two(0, 2.1, 1.35, 0, 2.45, -3.2, 50, .15), KIT = two(.12, 1.6, 2.35, .12, 1.6, -.3, 50, .1);
const SHOTS = [
  [0, R_, hook, ...POP, LATE],
  [v(3.15), R_, who, ...two(0, 1.5, 2.1, 0, 1.29, -.4, 50, .2), LATE],
  [v(5.95), U, robotHo, ...SIT, LATE],
  [v(7.75), R_, ai, ...FRONT, LATE],
  [v(9.85), R_, company, ...two(0, 2.2, 3.0, 0, 1.5, -2.5, 50, .3), LATE],
  [v(12.45), R_, thirty, [-.9, 1.95, -.6, -.5, 1.05, -4, 50], [.9, 1.95, -.6, .5, 1.05, -4, 50], LATE],
  [v(15.25), U, shaadi, ...SIT, LATE],
  [v(16.6), R_, bites, ...FRONT, LATE],
  [v(18.85), R_, walks, ...two(-.05, 1.55, 1.85, -.05, 1.3, -.6, 50, .1), LATE],
  [v(20.15), R_, spell, EYE, 0, OFFICE],
  [v(21.85), R_, many, ...FRONT, LATE],
  [v(24.75), Q, neend, ...SIT, LAMP],
  [v(26.5), R_, wants, ...two(0, 1.48, 1.2, 0, 1.17, -.5, 48, .12), LATE],
  [v(27.85), R_, types, EYE, 0, OFFICE],
  [v(31.7), R_, cake, ...two(0, 1.6, 1.25, 0, 1.42, -1, 50, .1), OFFICE],
  [v(34.1), R_, noClap, ...two(0, 1.75, 2.0, 0, 1.18, -.8, 56, .1), OFFICE],
  [v(35.95), R_, saved, ...POP, LATE],
  [v(38.05), R_, board, ...SIGN, LATE],
  [v(39.9), J, joins, ...FRONT, DAY],
  [v(41.15), R_, klass, EYE, 0, HOME],
  [v(45.1), R_, week, EYE, 0, HOME],
  [v(47.55), R_, ask, EYE, 0, HOME],
  [v(50.3), J, sleepy, ...two(0, 1.48, 1.4, 0, 1.12, -.5, 48, .1), DAY],
  [v(51.9), R_, laughs, EYE, 0, HOME],
  [v(53.15), J, learns, ...FRONT, DAY],
  [v(54.8), R_, word, EYE, 0, HOME],
  [v(58.2), R_, today, ...SIGN, LATE],
  [v(59.3), R_, starts, ...two(0, 1.45, 1.6, 0, 1.18, 0, 50, .1), LATE],
  [v(60.85), R_, watches, ...two(.95, 1.75, .75, -.02, 1.0, -.7, 50, .1), LATE],
  [v(63.9), KI, frock, ...KIT, WARM],
  [v(66.8), R_, zara, ...two(0, 1.5, 1.85, 0, 1.29, -.4, 50, .12), LATE],
  [v(70.15), KI, rehne, ...KIT, WARM],
  [v(71.5), R_, kal, EYE, 0, OFFICE],
  [v(72.6), R_, grabs, ...two(0, 1.65, 1.5, 0, 1.05, -.4, 50, .1), LATE],
  [v(74.35), R_, asks, ...FRONT, LATE],
  [v(76.6), O, shelf, ...two(0, 1.7, 2.0, 0, 1.42, -1, 50, .15), DAY],
  [v(79.05), R_, calls, ...FRONT, LATE],
  [v(80.8), KI, wahi, ...KIT, WARM],
  [v(82.65), R_, pause, ...two(-.05, 1.55, 1.8, -.05, 1.34, -.6, 50, .15), LATE],
  [v(83.85), R_, human, ...two(-.05, 1.55, 1.75, -.05, 1.34, -.6, 50, .1), LATE],
  [v(86.0), R_, fired, ...two(0, 1.55, .5, 0, 1.3, -1.35, 48, .1), LATE],
  [v(86.9), R_, cardDown, ...two(0, 1.15, 1.0, 0, .76, 0, 46, .06), LATE],
  [v(87.6), R_, photo, EYE, 0, HOME],
  [v(88.8), R_, msgs, EYE, 0, OFFICE],
  [v(91.15), Y, angry, ...SIT, DAY],
  [v(95.25), J, visits, ...two(.03, 1.6, 2.55, .03, 1.3, -.3, 50, .12), DAY],
  [v(98.85), J, sheSays, ...two(0, 1.6, 1.25, 0, 1.33, -.35, 48, .1), DAY],
  [v(101.9), R_, newRule, ...SIGN, WARM],
  [v(105.25), Q, again, ...SIT, LAMP],
  [v(108.65), R_, writes, ...FRONT, LATE],
  [v(110.45), Q, reads, ...SIT, LAMP],
  [v(112.15), R_, linked, EYE, 0, HOME],
  [v(116.5), R_, invite, EYE, 0, HOME],
  [v(119.65), J, fills, ...FRONT, MORNING],
  [v(121.05), R_, form, EYE, 0, HOME],
  [v(123.75), R_, box_, EYE, 0, HOME],
  [v(125.7), J, grin, ...two(0, 1.48, 1.2, 0, 1.17, -.5, 48, .15), MORNING],
  [v(126.9), R_, tick, EYE, 0, HOME],
  [v(128.85), J, last, g([128.85, ...POP[0]], [129.8, ...POP[1]], [130.45, 0, 1.45, 2.0, 0, .96, -.3, 50], [131.4, 0, 1.45, 1.94, 0, .96, -.3, 50]), 0, MORNING],
];
const SUBS = [
  [0, 1.3, '<b>Sabko</b> darr tha,'], [1.37, 3.15, 'AI unki <b>naukri</b> le lega.'], [3.34, 5.95, '<b>Nidhi,</b> AI ban ke<br>naukri karti thi.'], [6.26, 7.75, '"Tum <b>robot</b> ho?"'], [7.95, 8.5, '"Ji.'], [8.55, 9.85, 'Main <b>AI</b> hoon."'], [10.14, 11.35, '<b>Shopping</b> ki company thi.'], [11.42, 12.5, '<b>Rule</b> ek hi tha.'], [12.57, 15.2, 'Kisi ko pata na chale,<br>ki yeh <b>insaan</b> hai.'], [15.54, 16.6, '"<b>Shaadi</b> karogi?"'], [16.77, 18.85, '"Main aapka <b>order</b><br>track kar sakti hoon."'], [19.14, 20.2, '<b>Hasna</b> mana tha.'], [20.31, 21.85, '<b>Spelling</b> galat karna bhi.'],
  [22.16, 24.75, 'Raat ko log, <b>Zara</b> ko<br>kuch bhi likh dete the.'], [24.97, 26.5, '"<b>Neend</b> nahi aa rahi."'], [26.73, 28.1, 'Nidhi likhna <b>chahti</b> thi,'], [28.16, 29.15, '"<b>Mujhe bhi.</b>"'], [29.22, 29.92, '<b>Likhti</b> thi,'], [29.97, 31.65, '"Kya main aur<br><b>madad</b> kar sakti hoon?"'], [31.98, 33.02, '"<b>Good news!</b>'], [33.07, 34.15, 'Agle <b>mahine</b> se,'], [34.21, 35.9, '<b>asli AI</b> aa raha hai."'], [36.25, 38.1, '<b>Robot</b> ban ke<br>naukri bachayi thi.'], [38.19, 39.85, 'Ab <b>robot hi</b><br>le jaa raha tha.'],
  [40.18, 42.4, 'Nidhi ne <b>Jiti AI Academy</b><br>join ki,'], [42.48, 45.15, 'jahan <b>digital marketing</b><br>AI ke saath sikhayi jaati hai.'], [45.29, 46.45, '<b>Weekend</b> pe duty thi,'], [46.49, 47.6, 'toh <b>weekday</b> class.'], [47.74, 50.3, 'Sawaal aaya, "<b>AI</b><br>kaise kaam karta hai?"'], [50.41, 51.68, '"<b>Neend</b> aati hai.'], [51.73, 53.1, 'Par <b>bolna</b> mana hai."'], [53.42, 54.85, 'Us din <b>ek baat</b> seekhi.'], [54.94, 56.18, 'Customer ke <b>message</b> mein,'], [56.23, 58.1, 'sabse <b>zaroori shabd</b><br>dhoondho.'],
  [58.49, 59.4, '<b>Aakhri</b> din.'], [59.45, 60.95, '<b>Asli Zara</b> chalu hui.'], [61.02, 62.7, 'Nidhi ko bas <b>dekhna</b> tha.'], [62.77, 63.9, '<b>Likhna</b> mana tha.'], [64.17, 65.25, '"<b>Frock</b> kab aayegi?'], [65.3, 66.85, '<b>Kal</b> beti ka birthday hai."'], [66.93, 68.0, '"Aapka <b>parcel,</b>'], [68.04, 69.15, '<b>Somvaar</b> ko aayega.'], [69.19, 70.2, 'Aur koi <b>madad?</b>"'], [70.35, 71.5, '"<b>Rehne do.</b>"'], [72.71, 74.4, 'Nidhi ne <b>keyboard</b><br>kheench liya.'], [74.54, 75.15, '"<b>Ek minute.</b>'], [75.2, 76.6, '<b>Kal,</b> kitne baje?"'], [76.8, 79.1, 'Wahi <b>frock,</b> paas ke<br>godown mein padi thi.'], [79.19, 80.75, 'Usne <b>teen phone</b> kiye.'],
  [81.04, 82.75, '"Tum wahi <b>robot</b> ho?"'], [83.93, 84.55, '"<b>Nahi.</b>'], [84.6, 86.0, 'Main <b>insaan</b> hoon."'], [86.17, 87.65, '"<b>Ek hi</b> rule tha, Nidhi."'], [88.73, 91.25, 'Ek hafte baad,<br><b>shikayatein</b> aane lagi.'], [91.35, 93.03, '"<b>Purani wali</b> AI<br>wapas lao!'], [93.08, 95.1, 'Yeh wali <b>robot jaisi</b><br>baat karti hai!"'], [95.53, 96.2, '"<b>Nidhi...</b>'], [96.25, 97.4, 'Zara ko <b>sikhaogi?</b>'], [97.45, 98.9, '<b>Insaan jaise</b> baat karna?"'], [99.0, 100.0, '"<b>Sikha doongi.</b>'], [100.04, 101.8, 'Par <b>rule</b> main likhungi."'], [102.14, 102.85, '<b>Pehla</b> rule.'], [102.9, 104.05, '"Jahan <b>samajh</b> na aaye,'], [104.1, 105.3, '<b>insaan</b> ko bulao."'],
  [105.55, 107.33, 'Us raat phir kisi ne <b>likha,</b>'], [107.38, 108.75, '"<b>Neend</b> nahi aa rahi."'], [108.85, 109.5, '<b>Is baar,</b>'], [109.54, 110.55, '<b>Nidhi</b> ne likha.'], [110.67, 111.9, '"<b>Mujhe bhi.</b>"'], [112.35, 113.15, 'Yahi <b>kaam,</b>'], [113.2, 115.0, '<b>LinkedIn</b> pe<br>sabse upar gaya.'], [115.08, 116.6, '<b>Academy</b> ne profile dekhi.'], [116.66, 118.05, 'Aur ek <b>hiring partner</b><br>ke saath,'], [118.05, 119.6, '<b>interview</b><br>schedule karwaya.'], [119.9, 121.1, 'Ek <b>form</b> bharna tha.'], [121.16, 123.85, 'Sabse neeche, ek<br><b>chhota sa dabba</b> tha.'], [123.94, 125.8, '"I am <b>not</b> a robot."'], [127.03, 129.85, '<b>Itni khushi se,</b> kisi ne<br>tick nahi lagaya hoga.'],
].map(([a, b, s]) => [a < .1 ? 0 : v(a), v(b), s]);
film({ shots: SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { me.children.forEach(m => m.visible = false); act(t, k); }, ...x]), subs: SUBS, rooms: [R_, U, Q, KI, Y, O, J], end: END, lens: .3 });
