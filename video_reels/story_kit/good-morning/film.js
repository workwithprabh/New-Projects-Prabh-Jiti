// "Good Morning". One wall, two rooms: Mummy on the left, Aman on the right. Only screens are seen through somebody's eyes.
// x = seconds in audio/good-morning-voice.mp3 (see good-morning-map.json); v(x) = seconds in the film.
// The point of the film: a yellow rose she sends every morning. In the last picture he answers it.
import LIPS from './lips.js';
import { THREE, box, ball, clamp, ramp, limb, flat } from '../kit.js';
import { film, V, P2, me, mine, gaze, mix, mix3, wave, quad, lay, MORNING, DAY, HOME, OFFICE, DULL, NIGHT } from '../look.js';
import { pill } from '../biodata/world.js';
import { light, glow } from '../raat-do-baje/world.js';
import { aman, mummy, kamla, rao, milkman, teacher, gift, mob, home, kirana, sack, can, stick, slipper, chime, window_, PHONES, wall111, SCR, laptop, crowd, arm, stairs, SKIN, TEE, SARI, ROSE } from './world.js';
const v = x => x + .3, END = 142.9;
const DAWN = [1.1, 1.04, 1.02, '#ffe0a8', 2, 1.7], DARK = [.9, 1.05, .98, '#dfe6ff', 1.3, 1.35], WARM = [1.06, 1.04, 1.02, '#ffe9c4', 2, 1.7], FLASH = [.72, 1.02, 1.05, '#ffe7c0', 2, 1.75];
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13, hop = (t, k = 0, h = .03) => h * Math.abs(wave(t * 6 + k));
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const IDLE = { l: [.29, .74, .1], r: [-.29, .74, .1] }, LAPS = { l: [.13, .98, .3], r: [-.13, .98, .3] };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; };
const both = (p, l, r) => { if (l) p.hand('l', reach(p, 'l', l)); if (r) p.hand('r', reach(p, 'r', r)); };
const face_ = (s, rest) => ({ talk: s, mood: s > .05 ? undefined : rest });

/* ---------- screens ---------- */
const HA = mine({ skin: SKIN, sleeve: TEE, cuff: '#e9e4d6' }), HM = mine({ skin: '#c48a5c', sleeve: SARI, cuff: '#f0e2c4' }), TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]); quad(TALL, .468, .749, SCR, [0, 0, .012]);
const cell_ = (t, s, H = HA) => { only(kAll); SCR.redraw(s); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)]); TALL.scale.setScalar(.96); H({ l: [.226, -.2, .02], r: [-.226, -.2, .02], thumb: [.05, .03, .04] }); };
const sent = t => cell_(t, { step: 'sent', k: on(t, 15.5, 15.85) + on(t, 17.75, 18.05) }), dear = t => cell_(t, { step: 'dear', a: clamp((t - v(29.9)) / 1.3) + .15, b: clamp((t - v(31.3)) / 1.3) }), kaun = t => cell_(t, { step: 'kaun', a: on(t, 37.25, 37.4) });
const klass = t => cell_(t, { step: 'class', now: t, a: on(t, 41.6, 42.0) }), ask = t => cell_(t, { step: 'class', now: t, b: clamp((t - v(45.9)) / 1.5) + .05, n: t > v(49.0) });
const list_ = t => cell_(t, { step: 'ticks', now: t, k: 2.2 * ramp(t, v(87.9), v(89.7)), n: t < v(87.9) ? 1 : Math.min(4, 1 + Math.floor((t - v(87.9)) / .55)) }, HM), grey = t => cell_(t, { step: 'grey', now: t }, HM), haazri = t => cell_(t, { step: 'ticks', a: 1, now: t, k: 2 * ramp(t, v(97.2), v(99.1)), n: 1 + Math.floor((t - v(97.1)) / .5) }, HM);
const roses = t => { const k = clamp((t - v(101.0)) / 1.9); cell_(t, { step: 'roses', now: t, k: 1 - (1 - k) ** 2, n: 240 * (1 - (1 - k) ** 2) }); }, names = t => cell_(t, { step: 'names', a: on(t, 110.3, 111.3), b: t < v(111.9) ? 0 : clamp((t - v(111.9)) / 1.0) }), orders = t => cell_(t, { step: 'list', k: clamp((t - v(112.7)) / 1.7) + .15 });
const cv = t => cell_(t, { step: 'cv', a: on(t, 122.4, 122.7) }), linked = t => cell_(t, { step: 'linkedin' }), invite = t => cell_(t, { step: 'invite', a: on(t, 129.2, 129.5) }), reply = t => cell_(t, { step: 'reply', now: t, a: clamp((t - v(135.45)) / 1.0), b: on(t, 136.75, 136.9) }), rings = t => cell_(t, { step: 'ring', now: t });

/* ---------- 111 phones ---------- */
const G = wall111(); const all111 = t => PHONES.redraw({ n: 111 * clamp((t - v(1.4)) / 1.7) }), all200 = t => PHONES.redraw({ n: 200 * clamp((t - v(33.0)) / 1.9), max: 200, kind: 'dear' });

/* ---------- one wall, two rooms ---------- */
const F = home(), M = mummy(F), A = aman(F), AB = aman(F, true), PM = mob(F, '#c77f8c'), PA = mob(F, '#39435c'), LAP = laptop(F), FLY = Array.from({ length: 7 }, () => gift(F, .26)), NM = pill(F, 'MUMMY', .5), NA = pill(F, 'AMAN', .42), MUTE = pill(F, 'Mute', .34), NIL = pill(F, 'Reply: 0', .46), N240 = pill(F, '240', .5), GL = glow(F, ROSE, 1.1), LT = light(F, '#ffcf5a', [.45, 1.3, .2], 2.2, 2), fAll = [M, A, AB, PM, PA, LAP, ...FLY, NM, NA, MUTE, NIL, N240, GL];
const flat_ = (l, r, cloth, ...who) => { only(fAll, ...who); F.lit(l, r); F.cloth(cloth); F.stool.visible = true; LT.intensity = 0; }, LX = -.46, RX = .46, Z = -.5;
const scr = (m, k) => { m.on.visible = !!k; m.off.visible = !k; };
// somebody sits with a phone in the right hand; out = the screen is turned to us
const hold = (p, m, out, k, at = [-.1, 1.12, .36]) => { place(m, p.near(at[0] - .02 * Math.sign(at[0]), at[1] + .1, at[2] + .03), [out ? -.15 : -.5, p.g.rotation.y + (out ? 0 : Math.PI), 0]); scr(m, k); p.hand(at[0] > 0 ? 'l' : 'r', at); };
const sitM = (t, o = {}) => M.pose({ at: [LX, 0, Z], sit: 1, yaw: 0, look: [0, -.4], brow: .5, mood: 'smile', shut: wink(t, 1), ...LAPS, ...o }), sitA = (t, o = {}, p = A) => p.pose({ at: [RX, 0, Z], sit: 1, yaw: 0, look: [0, -.4], brow: .2, mood: 'sad', shut: wink(t, 2), ...LAPS, ...o });
const through = (m, t, a, b, from = [LX + .2, 1.0, .05], to = [RX - .1, .98, .05]) => { const k = clamp((t - a) / (b - a)); m.visible = k > 0 && k < 1; const q = mix3(from, to, k); m.position.set(q[0], q[1] + .2 * wave(Math.PI * k), q[2] + .5); m.rotation.set(0, 0, .2 * wave(k * 5)); m.scale.setScalar(.5 + .9 * wave(Math.PI * k)); return k; };
function sends(t) { flat_(1, .15, 1, M, A, PM, NM); const k = clamp((t + .15) / .5); sitM(t, { look: [.1, k < 1 ? -.5 : .5], brow: 1, shut: false }); hold(M, PM, 1, 1, [.16, 1.14, .36]); M.hand('r', mix3([.06, 1.2, .43], [-.14, 1.08, .34], k)); sitA(t, { at: [RX, -.06, Z], look: [0, -.6], head: [.15, 0, .1], shut: true }); place(NM, [LX - .17, 1.8, -.3]); FLY.forEach((m, i) => { const q = clamp((t + .5 - i * .16) / .95), a = [.3, .05, .62, .16, .48, 0, .38][i]; m.visible = q > 0 && q < 1; m.position.set(LX + .27 + Math.sin(a) * 1.1 * q, 1.0 + 1.35 * q * Math.cos(a), .1 + .9 * q); m.rotation.set(0, 0, -.25 * wave(a * 9) * q); m.scale.setScalar(.35 + 1.5 * q); }); }
const waits = (t, who) => { const mm = who === M; flat_(1, .15, 1, who, mm ? PM : PA, NIL); (mm ? sitM : sitA)(t, { look: [.1 * wave(t * 1.5), (t % 2.2) < 1.4 ? -.5 : .1], brow: 1, mood: mm ? 'smile' : 'sad', head: [.07, 0, .03] }); hold(who, mm ? PM : PA, 0, 1, [-.02, 1.1, .36]); who.hand('l', [.1, 1.06, .36]); if (!mm) PA.on.visible = false; place(NIL, [mm ? LX : RX, 1.74, -.45]); };
const noReply = t => waits(t, M), his = t => waits(t, A);
function wallAt(t) { const g0 = t > v(8.55); flat_(1, .2, 1, M, A, PM, PA, NA); sitM(t, { look: [.5, .1], brow: .8 }); hold(M, PM, 1, 1, [.16, 1.12, .36]); M.hand('r', mix3([.06, 1.18, .43], [-.14, 1.06, .36], on(t, 7.6, 7.9))); sitA(t, { look: [g0 ? -.3 : .1, -.6], brow: g0 ? -.2 : .3, mood: 'sad' }); hold(A, PA, 1, g0); place(NA, [RX, 1.8, -.3]); FLY[0].visible = true; through(FLY[0], t, v(7.7), v(8.55)); if (g0) glowAt(PA, .6); }
const glowAt = (m, s, k = 1) => { GL.visible = true; GL.position.copy(m.position).add(V(0, 0, .02)); GL.scale.setScalar(s); GL.material.opacity = .5 * k; GL.material.transparent = true; };
function mutes(t) { const k = on(t, 11.3, 11.6), d = on(t, 11.9, 12.3); flat_(1, .2, 1, A, PA, MUTE); sitA(t, { look: [0, mix(-.6, .1, d)], brow: -.3, head: [.06, 0, 0] }); hold(A, PA, 1, 1, [-.08, 1.12 - .1 * d, .38]); PA.rotation.y += Math.PI * d; A.hand('l', mix3([.16, 1.06, .36], [.02, 1.2, .44], on(t, 10.9, 11.2) * (1 - on(t, 11.5, 11.8)))); place(MUTE, [RX, 1.74, -.4]); MUTE.visible = k > .3; }
function jobless(t) { flat_(1, .08, 1, A); sitA(t, { look: [.15, -.5], brow: .9, head: [.12, 0, .05], lean: .04, l: [.16, 1.02, .34], r: [-.12, 1.02, .34] }); }
function oneReply(t) { const k = on(t, 36.05, 36.3); flat_(1, .5, .6, A, PA); sitA(t, { at: [RX, .04 * k, Z], look: [0, mix(-.5, -.35, k)], brow: mix(.3, 1.6, k), mood: k > .5 ? 'smile' : 'sad', shut: false }); hold(A, PA, 0, 1, [-.05, 1.14, .36]); A.hand('l', [.12, 1.12, .36]); PA.on.visible = false; }
const atLap = (t, o) => { flat_(1, .35, 1, A, LAP); sitA(t, { at: [RX, 0, Z], ...o }); place(LAP, [RX, .88, -.1], [0, Math.PI, 0]); both(A, [RX + .17, 1.02, .0], [RX - .17, 1.02, .0]); };
const joins = t => atLap(t, { look: [0, -.4], brow: .8, mood: 'smile' }), leans = t => atLap(t, { look: [0, -.35], brow: 1.1, mood: undefined, lean: .08, shut: false }), shuts = t => atLap(t, { look: [-.2, -.9], brow: 1, mood: 'sad', head: [.18, 0, 0] });
function band(t) { const s = said(t, 50.9, 53.4); flat_(1, .2, 1, M, A, PM); sitM(t, { at: [-1.2, 0, Z], yaw: .3, look: [.5, .5], brow: 1, mood: t > v(51.9) ? undefined : 'smile', shut: false }); hold(M, PM, 1, 1); A.pose({ at: [-.46, 0, -.55], yaw: -.5, look: [-.5, -.5], brow: -1, ...face_(s, undefined), shut: wink(t, 1), lean: .04, l: [.3, .8, .1], r: mix3([-.28, .9, .2], [-.28, 1.2 + .03 * wave(t * 9), .38], on(t, 50.9, 51.3)) }); }
function koi(t) { const s = said(t, 53.4, 54.3); flat_(1, .2, 1, A); A.pose({ at: [-.46, 0, -.55], yaw: -.25, look: [-.35, mix(-.35, -.8, on(t, 54.5, 54.9))], brow: mix(-1, .6, on(t, 54.4, 54.9)), ...face_(s, undefined), shut: false, ...IDLE }); }
function theek(t) { const s = said(t, 55.75, 56.95), d = on(t, 57.0, 57.6); flat_(1, .2, 1, M, PM); sitM(t, { at: [-.95, 0, Z], look: [mix(.3, 0, on(t, 54.8, 55.2)), mix(.4, -.7, on(t, 54.8, 55.2))], brow: 1.2, ...face_(s, 'sad'), shut: t > v(55.2) && t < v(55.35), head: [.08, 0, 0] }); hold(M, PM, 1, 1, mix3([-.1, 1.12, .36], [-.14, .98, .36], d)); PM.rotation.y += Math.PI * d; }
function noRose(t) { const two_ = t > v(60.5); flat_(.35, .08, 1, M, A, PM, PA); sitM(t, { look: [two_ ? .6 : 0, two_ ? .1 : -.5], brow: 1, mood: 'sad' }); M.hand('r', LAPS.r); place(PM, [LX - .33, .43, -.42], [-P2, 0, .2]); scr(PM, 0); sitA(t, { look: [two_ ? .3 : 0, -.6], brow: two_ ? 1 : .2 }); hold(A, PA, 1, 0); }
function asks(t) { const s = said(t, 82.95, 85.1); flat_(.9, .3, 1, M, A, PM); sitM(t, { at: [-1.22, 0, Z], yaw: .25, look: [.4, .2], brow: .6, mood: 'sad' }); hold(M, PM, 0, 1); A.pose({ at: [-.66, 0, Z], sit: 1, yaw: -.3, look: [-.5, 0], brow: 1.1, ...face_(s, undefined), shut: wink(t, 1), ...LAPS }); }
function tick_(t) { const s = said(t, 86.2, 87.45); flat_(.9, .3, 1, M, PM); sitM(t, { at: [-.95, 0, Z], look: [mix(0, .2, on(t, 86.0, 86.3)), mix(-.7, .1, on(t, 86.0, 86.3))], brow: .7, ...face_(s, 'smile'), head: [.03, 0, .04] }); hold(M, PM, 0, 1, [-.04, 1.1, .36]); M.hand('l', [.12, 1.08, .36]); }
function knows(t) { flat_(.9, .3, 1, M, A, PM); sitM(t, { at: [-1.22, 0, Z], yaw: .25, look: [.1, -.6], brow: .4, mood: 'smile' }); hold(M, PM, 0, 1); A.pose({ at: [-.66, 0, Z], sit: 1, yaw: -.3, look: [-.5, -.5], brow: 1.5, mood: undefined, talk: .08, shut: false, ...LAPS }); }
function unmutes(t) { const k = on(t, 100.0, 100.3); flat_(.9, .08, 1, A, PA, MUTE); sitA(t, { look: [0, -.55], brow: 1, mood: 'sad', shut: false }); hold(A, PA, 0, 1, [-.05, 1.12, .36]); PA.on.visible = false; A.hand('l', mix3([.14, 1.08, .36], [.03, 1.2, .44], on(t, 99.6, 99.9))); place(MUTE, [RX, 1.74, -.4]); MUTE.visible = k < .5; if (k > .5) { glowAt(PA, .9, k); GL.position.z -= .1; LT.intensity = 2.2 * k; } }
function nextRoom(t) { flat_(.9, .08, 1, M, A, PM, PA, N240); sitM(t, { look: [0, -.5], brow: .6, mood: 'smile' }); hold(M, PM, 0, 1); sitA(t, { look: [mix(0, -.9, on(t, 103.9, 104.3)), mix(-.6, .1, on(t, 103.9, 104.3))], brow: 1.3, head: [0, -.35 * on(t, 103.9, 104.3), 0], shut: false }); hold(A, PA, 1, 1); glowAt(PA, 1.1); LT.intensity = 2.4; place(N240, [RX, 1.9, -.4]); }
function tuBhi(t) { const s = said(t, 106.0, 108.4); flat_(.9, .25, 1, M); M.pose({ at: [RX - .05, 0, -.75], yaw: .1, look: [.25, -.35], brow: 1, ...face_(s, 'sad'), shut: wink(t, 1), head: [.05, 0, .06], l: [.14, 1.02, .3], r: [-.14, 1.02, .3] }); }
function curtain(t) { const k = on(t, 108.75, 109.3); flat_(.9, mix(.25, 1, k), 1 - k, A); A.pose({ at: [.6, 0, -.85], yaw: .1, look: [0, -.1], brow: 1, mood: k > .8 ? 'smile' : 'sad', shut: false, l: [mix(.3, .46, k), 1.5, -.15], r: IDLE.r }); }
function sees(t) { const k = on(t, 126.1, 126.5); flat_(1, 1, 0, A, PA); sitA(t, { at: [RX, .03 * k, Z], look: [0, -.45], brow: mix(.4, 1.5, k), mood: k > .5 ? 'smile' : undefined, shut: false }); hold(A, PA, 0, 1, [-.05, 1.14, .36]); PA.on.visible = false; A.hand('l', [.12, 1.12, .36]); }
function roseBack(t) { const g0 = t > v(133.4); flat_(1, 1, 0, M, AB, PM, PA); sitM(t, { look: [.5, .1], brow: 1 }); hold(M, PM, 1, 1, [.16, 1.14, .36]); M.hand('r', mix3([.06, 1.2, .43], [-.14, 1.08, .36], on(t, 132.3, 132.6))); sitA(t, { look: [g0 ? 0 : -.1, g0 ? -.5 : 0], brow: .9, mood: 'smile' }, AB); hold(AB, PA, 1, g0); FLY[0].visible = true; through(FLY[0], t, v(132.45), v(133.4)); if (g0) glowAt(PA, .6); }
const types = t => { flat_(1, 1, 0, AB, PA); sitA(t, { look: [0, -.5], brow: .7, mood: 'smile' }, AB); hold(AB, PA, 0, 1, [-.05, 1.14, .36]); PA.on.visible = false; AB.hand('l', [.08 + .03 * wave(t * 13), 1.2 + .01 * wave(t * 17), .44]); };
function gm(t) { const s = said(t, 137.0, 138.2); flat_(1, 1, 0, AB, PA); sitA(t, { look: [mix(0, -.6, on(t, 138.1, 138.4)), mix(-.45, 0, on(t, 136.9, 137.2))], brow: .8, ...face_(s, 'smile'), head: [0, 0, .05] }, AB); hold(AB, PA, 0, 1, [-.05, 1.12, .36]); PA.on.visible = false; AB.hand('l', [.12, 1.1, .36]); }
function reads(t) { const k = on(t, 138.7, 138.85), s = said(t, 139.15, 139.9), u = on(t, 139.1, 139.25); flat_(1, 1, 0, M, PM); sitM(t, { at: [LX - .1, .07 * u, Z], look: [0, mix(-.5, .2, u)], brow: mix(.5, 1.8, k), ...face_(s, k > .5 ? undefined : 'smile'), shut: false }); hold(M, PM, 0, 1, [-.05, 1.08, .36]); M.hand('l', mix3([.1, 1.08, .36], [.3, 1.35, .3], u)); }
const fuss = (t, s) => { const k = on(t, 139.6, 139.95), j = .012 * wave(t * 22) * (t < v(141.2)); M.pose({ at: [.16 + .05 * k, hop(t, 0, .02) * (t < v(140.9)), -.3], yaw: .55, look: [.45, -.25], brow: 1.7, ...face_(s, undefined), shut: false, lean: .06, l: [.3, 1.1, .3], r: [-.2, 1.2, .3] }); AB.pose({ at: [.68, 0, Z], sit: 1, yaw: -.25, look: [-.5, .5], brow: 1.2, mood: 'smile', shut: t > v(141.2) && wink(t, 2), ...LAPS, head: [0, j, j] }); both(M, AB.near(-.19 + j, 1.76, .1), null); hold(AB, PA, 1, 1, [-.06, 1.0, .38]); };
function tabiyat(t) { flat_(1, 1, 0, M, AB, PA); fuss(t, said(t, 139.9, 140.8)); }
function last(t) { flat_(1, 1, 0, M, AB, PA, PM); fuss(t, 0); if (t > v(141.3)) { M.brow(.9); M.mood('smile'); } place(PM, [LX - .06, .44, -.42], [-P2 + .35, 0, .25]); scr(PM, 1); glowAt(PM, .7); }

/* ---------- the stairs of the building ---------- */
const K = stairs(), KK = kamla(K), KA = aman(K), KM = mummy(K), DW = milkman(K), TC = teacher(K), KC = crowd(K), STK = stick(K), CAN = can(K), SL = [slipper(K), slipper(K)], MILK = sack(K), NK = pill(K, 'KAMLA AUNTY', .74), N24 = pill(K, '24', .7), kAll = [KK, KA, KM, DW, TC, ...KC, STK, CAN, ...SL, MILK, NK, N24];
const stepY = z => Math.max(0, Math.min(12, Math.floor((.77 - z) / .3) + 0)) * .18, on_ = i => [.18 * (i + 1), .6 - .3 * i]; // height and depth of step i
const climb = (k, i0, i1, x) => { const i = mix(i0, i1, k), f = i % 1; return [x, .18 * (i + 1) + .03 * Math.abs(wave(f * Math.PI)), .6 - .3 * i]; };
function comes(t) { only(kAll, KK, STK, NK); const k = clamp((t - v(64.2)) / 3.3); const at = climb(k, 8.5, 1.5, 0); KK.pose({ at, step: .22 * wave(k * 22), look: [0, -.4], brow: 1, mood: 'sad', talk: .15 + .15 * Math.abs(wave(t * 5)), shut: wink(t), head: [.1, 0, .04 * wave(k * 22)], l: [.3, .95, .1], r: [-.3, .9, .22] }); place(STK, KK.near(-.3, .06, .24)); place(NK, [0, at[1] + 1.02, at[2] + .35]); }
const aunty = (t, x, s, o = {}) => { KK.pose({ at: [x, 0, 1.15], yaw: x < 0 ? .25 : 0, look: [.3, .1], brow: 1.4, ...face_(s, 'sad'), shut: wink(t, 1), head: [0, 0, .05 * wave(t * 2)], l: [.2, 1.1, .32], r: [-.3, .9, .22], ...o }); place(STK, KK.near(-.3, .06, .24)); };
function theekHai(t) { const s = said(t, 68.15, 73.6); only(kAll, KK, STK); aunty(t, -.06, s, { lean: .03, look: [.25, .15] }); }
function puzzled(t) { only(kAll, KK, KA, STK); aunty(t, -.34, said(t, 68.15, 73.6)); KA.pose({ at: [.34, 0, 1.0], yaw: -.35, look: [-.5, -.1], brow: 1.4, mood: undefined, shut: wink(t, 2), head: [0, -.1, .1], ...IDLE }); }
function doodh(t) { const k = on(t, 74.1, 74.6); only(kAll, KK, STK, DW, CAN); aunty(t, -.38, 0, { look: [.5, 0] }); DW.pose({ at: [.34, hop(t, 0, .02) * (1 - k), mix(.6, 1.1, k)], yaw: -.15, look: [-.1, .1], brow: 1.3, mood: 'sad', shut: wink(t, 1), l: [.28, .9, .2], r: [-.14, 1.15, .36] }); place(CAN, DW.near(.28, .56, .2)); }
function tchr(t) { const k = on(t, 77.3, 77.8); only(kAll, KK, STK, DW, CAN, TC); aunty(t, -.5, 0, { look: [.4, 0], at: [-.5, 0, .7] }); DW.pose({ at: [.5, 0, .7], yaw: -.15, look: [-.5, .1], brow: 1, mood: 'sad', shut: wink(t, 1), l: [.28, .9, .2], r: IDLE.r }); place(CAN, DW.near(.28, .56, .2)); TC.pose({ at: [0, hop(t, 1, .02) * (1 - k), mix(.7, 1.3, k)], look: [0, .1], brow: 1.3, mood: 'sad', shut: wink(t, 2), l: [.13, 1.1, .34], r: [-.13, 1.1, .34] }); }
function queue(t) { only(kAll, KK, STK, DW, CAN, TC, ...KC, N24); aunty(t, -.42, 0, { look: [.2, .1] }); const Q = [[DW, .42, 0, 1.0], [TC, -.02, ...on_(1)], [KC[0], -.5, ...on_(3)], [KC[2], .42, ...on_(3)], [KC[1], -.05, ...on_(5)], [KC[3], .5, ...on_(7)]]; Q.forEach(([p, x, y, z], i) => p.pose({ at: [x, y + hop(t, i, .01), z], look: [.25 * wave(t * 1.6 + i), -.1], brow: 1.3, mood: 'sad', shut: wink(t, i), head: [0, .12 * wave(t * 1.3 + i * 2), 0], l: [.14, 1.06, .33], r: [-.14, 1.06, .33] })); place(CAN, [.72, 0, 1.2]); DW.hand('l', IDLE.l); place(N24, [-.5, 2.95, .4]); N24.visible = t > v(80.6); }
function runs(t) { only(kAll, KM, ...SL); const k = clamp((t - v(92.75)) / 1.15); KM.pose({ at: climb(k, -.4, 7, .0), yaw: Math.PI, step: .6 * wave(k * 20), look: [0, .3], brow: 1, l: [.32, 1.05, .25 * wave(k * 20)], r: [-.32, 1.05, -.25 * wave(k * 20)], lean: .1 }); SL.forEach((m, i) => { const q = clamp((t - v(92.9 + .25 * i)) / .7), s = i ? 1 : -1; m.visible = q > 0; m.position.set(s * (.1 + .45 * q), .3 + 1.5 * q - 1.6 * q * q, .5 + 1.1 * q); m.rotation.set(7 * q, 2 * q, 5 * q * s); }); }
function foot(t) { only(kAll, KK, KM); const [y, z] = on_(2); KK.pose({ at: [-.28, y - .36, z + .05], sit: 1, yaw: .25, look: [.5, .1], brow: 1, mood: 'smile', shut: wink(t, 1), head: [0, .1, .05], l: [.16, .92, .36], r: [-.1, .86, .4] }); KM.pose({ at: [.3, y - .36, z + .05], sit: 1, yaw: -.4, look: [-.5, 0], brow: .9, mood: 'smile', talk: .1, shut: wink(t, 2), l: LAPS.l, r: [-.3, 1.22, .2] }); }
function carries(t) { only(kAll, KA, MILK); const k = clamp((t - v(118.9)) / 1.7); KA.pose({ at: climb(k, 0, 7, -.05), yaw: Math.PI - .25, step: .35 * wave(k * 22), look: [0, .3], brow: .8, mood: 'smile', l: [.3, .85, -.1 * wave(k * 22)], r: [-.34, .95, .16] }); place(MILK, KA.near(-.35, .6, .18), [0, 1, .1 * wave(k * 22)]); }
function gives(t) { only(kAll, KA, KK, MILK, STK); KA.pose({ at: [-.36, .36, .0], yaw: .55, look: [.5, 0], brow: .8, mood: 'smile', shut: wink(t, 1), l: [.2, 1.14, .36], r: IDLE.r }); KK.pose({ at: [.34, .36, .0], yaw: -.5, look: [-.4, -.2], brow: 1, mood: 'smile', shut: wink(t, 2), l: [.3, .9, .22], r: [-.2, 1.12, .36] }); place(STK, KK.near(.3, .06, .24)); place(MILK, [0, 1.12, .38], [0, 0, .05 * wave(t * 5)]); }

/* ---------- the bell, the window at night ---------- */
const T = chime(), TA = arm(T, '#8a6fa8', '#b9825a'); function bell(t) { const k = on(t, 62.9, 63.3) * (1 - on(t, 63.95, 64.2)); place(TA, [mix(.5, .01, k), mix(-.25, .03, k), mix(.3, .035, k)]); T.key.position.z = k > .97 ? -.012 : 0; }
const W = window_(), WM = mummy(W); function counts(t) { const n = Math.floor(clamp((t - v(60.5)) / 1.9) * 9.01); W.count(n); WM.pose({ at: [.34, 0, -.3], yaw: 2.3, look: [.5, .4], brow: 1, mood: 'sad', shut: false, head: [-.12, 0, 0], l: IDLE.l, r: [-.28, 1.45 + .05 * wave(t * 8), .36] }); }

/* ---------- Rao uncle's shop ---------- */
const S = kirana(), SR = rao(S), SA = aman(S), SC = crowd(S), SP = mob(S, '#39435c'), NR = pill(S, 'RAO UNCLE', .6), N62 = pill(S, '62 order', .66), sAll = [SR, SA, ...SC, SP, NR, N62]; const bags = n => S.bags.forEach((b, i) => b.visible = i < n);
function khaali(t) { only(sAll, SR, NR); bags(0); const w = t > v(24.0); SR.pose({ at: [.1, 0, -1.0], look: [0, 0], brow: w ? .8 : -.1, mood: 'sad', shut: !w, head: [w ? 0 : .2 + .05 * wave(t * 1.8), 0, w ? 0 : .12], l: [.2, 1.02, .34], r: [-.2, 1.02, .34] }); place(NR, [.1, 1.98, -.6]); }
function deal(t) { const s = said(t, 24.9, 29.35); only(sAll, SR, SA); bags(0); SR.pose({ at: [-.3, 0, -1.0], yaw: .25, look: [.4, 0], brow: .5, ...face_(s, undefined), shut: wink(t, 1), head: [0, .05, .04 * wave(t * 3)], l: [.24, 1.12 + .03 * wave(t * 6), .34], r: [-.2, 1.02, .34] }); SA.pose({ at: [.36, 0, -.98], yaw: -.3, look: [-.5, 0], brow: 1, mood: t > v(27.9) ? 'smile' : undefined, shut: wink(t, 2), ...LAPS }); }
function kaam(t) { const s = said(t, 24.9, 29.35); only(sAll, SR); bags(0); SR.pose({ at: [0, 0, -1.0], look: [.25, .05], brow: t > v(28.5) ? 1 : .3, ...face_(s, 'smile'), shut: wink(t, 1), l: [.2, 1.02, .34], r: [-.16, 1.24, .38], lean: .03 }); }
function calls(t) { const s = said(t, 116.55, 118.5); only(sAll, SA, SP); bags(2); SA.pose({ at: [.02, 0, -1.0], look: [.3, .1], brow: .9, ...face_(s, 'smile'), shut: wink(t, 1), head: [0, 0, .05], l: [.2, 1.04, .34], r: [-.22, 1.5, .1] }); place(SP, SA.near(-.215, 1.58, .08), [0, -P2, .1]); }
function busy(t) { const n = clamp((t - v(120.1)) / 1.0); only(sAll, SR, SA, SC[0], SC[2], N62); bags(1 + Math.floor(5.01 * n)); SR.pose({ at: [-.26, hop(t, 0, .03), -1.0], look: [.3, -.2], brow: 1.3, mood: 'smile', shut: false, l: [.25, 1.1 + .06 * wave(t * 9), .34], r: [-.25, 1.1 - .06 * wave(t * 9), .34] }); SA.pose({ at: [.34, 0, -1.0], yaw: -.1, look: [-.2, -.4], brow: .8, mood: 'smile', shut: wink(t, 2), l: [.2, 1.06, .34], r: [-.2, 1.1, .36] }); SC[0].pose({ at: [-.72, 0, -.1], yaw: 2.4, ...IDLE }); SC[2].pose({ at: [.74, 0, -.1], yaw: -2.4, ...IDLE }); place(N62, [0, 1.95, -.5]); N62.visible = t > v(120.5); }

/* ---------- shots ---------- */
const g = (...k) => gaze(v, k), EYE = g([-1, 0, 1.7, 1.6, 0, 1.95, -1.6, 50], [END, 0, 1.7, 1.6, 0, 1.95, -1.6, 50]);
const two = (x, y, z, X, Y, Z, f = 48, dz = .15) => [[x, y, z, X, Y, Z, f], [x, y, z - dz, X, Y, Z, f]];
const WALL = two(0, 1.5, 3.15, 0, 1.12, -.4, 50, .12), SAT = (x, d = .12) => two(x, 1.46, 1.38, x, 1.19, Z, 47, d), G1 = two(0, 0, 3.9, 0, 0, 0, 46, .1);
const SHOTS = [
  [0, F, sends, ...WALL, DAWN],
  [v(1.3), G, all111, ...G1, DAY],
  [v(4.3), F, noReply, ...SAT(LX), DAWN],
  [v(7.25), F, wallAt, ...WALL, DAWN],
  [v(10.7), F, mutes, ...SAT(RX), DARK],
  [v(12.85), F, jobless, [.7, 1.5, 1.7, .68, 1.05, -.5, 50], [.7, 1.5, 1.5, .68, 1.05, -.5, 50], DARK],
  [v(15.55), K, sent, EYE, 0, HOME],
  [v(18.75), F, his, ...SAT(RX), DARK],
  [v(21.3), S, khaali, ...two(0, 1.6, 2.7, 0, 1.5, -.6, 50), DULL],
  [v(24.8), S, deal, ...two(.03, 1.62, 1.75, .03, 1.34, -1, 50), DULL],
  [v(27.0), S, kaam, ...two(0, 1.6, .8, 0, 1.36, -1, 48, .12), DULL],
  [v(29.65), K, dear, EYE, 0, HOME],
  [v(32.8), G, all200, ...G1, DULL],
  [v(35.75), F, oneReply, ...SAT(RX), HOME],
  [v(37.15), K, kaun, EYE, 0, HOME],
  [v(38.55), F, joins, ...two(RX, 1.45, 1.35, RX, 1.14, Z, 48), HOME],
  [v(40.05), K, klass, EYE, 0, HOME],
  [v(44.5), F, leans, ...two(RX, 1.45, 1.35, RX, 1.16, Z, 47, .2), HOME],
  [v(45.8), K, ask, EYE, 0, HOME],
  [v(49.9), F, shuts, ...two(RX, 1.45, 1.35, RX, 1.14, Z, 48), DARK],
  [v(50.7), F, band, ...two(-.84, 1.58, 2.25, -.84, 1.28, -.5, 50), HOME],
  [v(53.38), F, koi, ...two(-.48, 1.6, 1.0, -.48, 1.38, -.55, 48, .1), HOME],
  [v(54.75), F, theek, ...SAT(-.95, .2), HOME],
  [v(57.85), F, noRose, ...WALL, DARK],
  [v(60.35), W, counts, ...two(0, 1.65, 1.55, .02, 1.55, -1, 50), NIGHT],
  [v(62.4), T, bell, ...two(.02, .1, 1.25, .02, -.06, 0, 46, .1), DAY],
  [v(64.2), K, comes, ...two(0, 1.5, 3.1, 0, 1.45, -.4, 50, .25), DAY],
  [v(67.95), K, theekHai, ...two(-.06, 1.5, 2.85, -.06, 1.24, 1.15, 48, .1), DAY],
  [v(70.05), K, puzzled, ...two(0, 1.58, 3.75, 0, 1.26, 1.1, 50, .1), DAY],
  [v(71.75), K, theekHai, ...two(-.06, 1.5, 2.85, -.06, 1.24, 1.15, 48, .1), DAY],
  [v(74.1), K, doodh, ...two(0, 1.58, 3.75, 0, 1.26, 1.1, 50, .1), DAY],
  [v(75.45), K, rings, EYE, 0, HOME],
  [v(77.3), K, tchr, ...two(0, 1.58, 4.0, 0, 1.26, 1.1, 50, .1), DAY],
  [v(79.25), K, queue, ...two(0, 1.9, 4.3, 0, 1.62, .2, 52, .2), DAY],
  [v(82.7), F, asks, ...two(-.94, 1.48, 2.05, -.94, 1.14, Z, 48), HOME],
  [v(85.5), F, tick_, ...SAT(-.95, .15), HOME],
  [v(87.5), K, list_, EYE, 0, HOME],
  [v(90.0), K, grey, EYE, 0, HOME],
  [v(92.7), K, runs, ...two(0, 1.5, 3.2, 0, 1.5, -.4, 50), FLASH],
  [v(93.9), K, foot, ...two(0, 1.7, 2.65, 0, 1.25, 0, 50, .1), FLASH],
  [v(95.1), F, knows, ...two(-.94, 1.48, 1.95, -.92, 1.16, Z, 48, .2), HOME],
  [v(97.05), K, haazri, EYE, 0, HOME],
  [v(99.15), F, unmutes, ...SAT(RX), DARK],
  [v(101.0), K, roses, EYE, 0, HOME],
  [v(103.2), F, nextRoom, ...WALL, DARK],
  [v(105.85), F, tuBhi, ...two(.42, 1.6, 1.0, .42, 1.36, -.75, 48, .1), HOME],
  [v(108.6), F, curtain, ...two(.72, 1.6, 1.3, .72, 1.42, -.8, 50), HOME, DAWN],
  [v(109.6), K, names, EYE, 0, HOME],
  [v(112.75), K, orders, EYE, 0, HOME],
  [v(115.35), S, calls, ...two(0, 1.6, .85, 0, 1.36, -1, 48, .1), WARM],
  [v(118.85), K, gives, ...two(0, 1.75, 2.75, 0, 1.2, 0, 50, .1), DAY],
  [v(120.05), S, busy, ...two(0, 1.6, 2.4, 0, 1.25, -.8, 50), WARM],
  [v(121.95), K, cv, EYE, 0, HOME],
  [v(123.75), K, linked, EYE, 0, HOME],
  [v(125.15), F, sees, ...SAT(RX), DAY],
  [v(127.6), K, invite, EYE, 0, HOME],
  [v(131.35), F, roseBack, ...WALL, DAWN],
  [v(134.15), F, types, ...SAT(RX), DAWN],
  [v(135.4), K, reply, EYE, 0, DAY],
  [v(136.95), F, gm, ...SAT(RX), DAWN],
  [v(138.45), F, reads, ...SAT(LX - .1), DAWN],
  [v(139.9), F, tabiyat, ...two(.46, 1.55, 1.75, .46, 1.24, -.4, 50, .1), DAWN],
  [v(141.05), F, last, ...WALL, DAWN],
];
const SUBS = [
  [0, 2.1, '<b>Mummy</b> roz subah, ek sau<br>gyaarah logon ko'], [2.1, 4.3, '<b>good morning</b> bhejti thi.'], [4.54, 7.0, 'Aaj tak, <b>ek bhi reply</b><br>nahi aaya.'], [7.61, 9.3, 'Ek <b>Aman</b> ko bhi aata tha.'], [9.45, 10.7, '<b>Bagal</b> wale kamre se.'], [10.91, 12.5, 'Usne <b>mute</b> kar rakha tha.'], [13.1, 14.4, 'Aman ki <b>naukri</b> nahi thi.'], [14.58, 15.5, '<b>Aath mahine</b> se.'], [15.86, 17.75, 'Woh bhi <b>roz</b> message<br>bhejta tha.'], [17.91, 18.75, '<b>Companies</b> ko.'], [18.97, 21.1, '<b>Reply,</b> uska bhi<br>nahi aata tha.'],
  [21.7, 23.9, 'Neeche <b>Rao uncle</b> ki<br>kirana dukaan thi.'], [24.08, 24.8, '<b>Khaali.</b>'], [24.98, 27.0, '"Mahine ke <b>aakhir tak,</b>'], [27.07, 28.5, '<b>pachaas order</b> la de.'], [28.69, 29.6, '<b>Kaam tera.</b>"'], [30.01, 31.0, '<b>AI</b> ne likha,'], [31.12, 32.7, '"<b>Dear</b> valued customer."'], [32.91, 35.6, 'Aman ne dukaan ke <b>do sau</b><br>customers ko bhej diya.'], [36.11, 37.2, '<b>Ek</b> reply aaya.'], [37.47, 38.5, '"<b>Kaun?</b>"'],
  [38.88, 41.5, 'Tab Aman ne <b>Jiti AI Academy</b><br>join ki,'], [41.59, 44.45, 'jahan <b>digital marketing</b><br>AI ke saath sikhayi jaati hai.'], [44.86, 45.95, 'Pehla <b>sawaal</b> aaya,'], [46.05, 48.2, '"Jinko bheja,<br>unhe <b>jaante</b> ho?"'], [48.6, 50.5, 'Aman ne <b>camera band</b><br>kar diya.'], [50.95, 53.4, '"Mummy, yeh <b>gulaab</b><br>bhejna <b>band karo.</b>'], [53.49, 54.6, 'Koi <b>nahi</b> padhta!"'], [55.82, 57.2, '"<b>Theek hai,</b> beta."'],
  [58.2, 60.35, 'Agli subah, <b>gulaab</b> nahi aaya.'], [60.57, 62.0, 'Uske <b>agle din</b> bhi nahi.'], [62.66, 64.3, 'Teesre din, <b>ghanti</b> baji.'], [64.54, 65.4, '<b>Kamla aunty.</b>'], [65.53, 67.95, 'Teesri manzil se, <b>seedhiyan</b><br>utar ke aayi thi.'], [68.23, 70.05, '"<b>Mummy</b> theek hai na?'], [70.19, 73.8, '<b>Do din se</b> good morning<br>nahi aaya."'], [74.38, 75.4, 'Phir <b>doodh wala.</b>'], [75.58, 77.35, 'Phir Nagpur wali <b>mausi</b><br>ka phone.'], [77.51, 79.25, 'Phir Aman ki<br>purani <b>teacher.</b>'], [79.49, 82.3, 'Dopahar tak, <b>chaubees</b> log<br>pooch chuke the.'],
  [83.01, 85.3, '"Mummy, aap yeh<br>bhejti <b>kyun</b> ho?"'], [86.26, 87.55, '"<b>Blue tick</b> aa jaata hai.'], [87.74, 89.9, 'Matlab <b>uth gaye,</b><br>theek hain."'], [90.23, 92.75, '"Ek din <b>Kamla</b> ka tick<br>nahi aaya tha.'], [93.02, 94.5, 'Main <b>bhaag ke</b> gayi thi."'], [95.19, 97.1, 'Woh <b>good morning</b> nahi tha.'], [97.28, 98.6, '<b>Haazri</b> thi.'], [99.26, 101.0, 'Aman ne apna <b>mute</b> khola.'], [101.24, 103.15, '<b>Do sau chaalees</b> gulaab.'], [103.34, 104.9, '<b>Bagal</b> wale kamre se.'], [106.05, 106.95, '"<b>Tu bhi</b> toh,'], [107.03, 108.6, '<b>kamre</b> se nahi nikalta tha."'],
  [109.7, 111.9, 'Aman ne "<b>Dear customer</b>"<br>mita diya.'], [112.04, 112.85, '<b>Naam</b> likhe.'], [112.98, 115.35, 'AI ne <b>list</b> banayi,<br>kaun kya leta hai.'], [115.58, 116.5, 'Aman ne <b>poochha,</b>'], [116.62, 118.85, '"Kamla aunty, <b>doodh</b><br>upar bhijwa doon?"'], [119.2, 121.8, 'Mahine ke aakhir tak,<br><b>baasath order.</b>'], [122.14, 123.75, 'Yahi kaam <b>CV</b> mein aaya.'], [123.92, 125.0, '<b>LinkedIn</b> pe bhi.'], [125.32, 126.05, 'Aur <b>ek din,</b>'], [126.13, 127.7, 'calendar mein ek <b>interview.</b>'], [127.85, 129.25, '<b>Hiring partner</b> ke saath.'], [129.35, 131.2, '<b>Academy</b> ne schedule<br>karwaya tha.'],
  [131.69, 133.9, '<b>Interview</b> wali subah,<br>gulaab aaya.'], [134.34, 136.8, '<b>Pehli baar,</b> Aman ne<br>reply kiya.'], [137.08, 138.45, '"<b>Good morning,</b> Mummy."'], [139.22, 139.93, '"<b>Kya hua?!</b>'], [139.95, 141.3, '<b>Tabiyat</b> theek hai?!"'],
].map(([a, b, s]) => [a < .1 ? 0 : v(a), v(b), s]);
film({ shots: SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { me.children.forEach(m => m.visible = false); act(t, k); }, ...x]), subs: SUBS, rooms: [F, G, K, T, W, S], end: END, lens: .3 });
