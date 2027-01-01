// "Do Saal, Do Hazaar". The camera stands beside Mohit; only screens are seen through his eyes.
// x = seconds in audio/do-saal-voice.mp3 (see do-saal-map.json); v(x) = seconds in the film.
// The point of the film: one rubber stamp. It comes down in the first picture and stops in the air in the last.
import LIPS from './lips.js';
import { THREE, box, ball, clamp, ramp, limb, flat } from '../kit.js';
import { film, V, P2, me, mine, gaze, mix, mix3, wave, quad, lay, MORNING, DAY, HOME, OFFICE, DULL } from '../look.js';
import { pill } from '../biodata/world.js';
import { boss, office, laptop, note, crowd, room, mohit, pappu, ravi, madam, chacha, stamp, fist, handset, telephone, mobile, tea, glass, carton, motorbike, LETTER, sheet, halves, PAGE1, PAGE2, BUBBLE, CLOCK, NAMETAG, den, lobby, street, juice, top, plug, wire, SCR, SKIN, PSKIN, TEE, PINK, JUICE } from './world.js';
const v = x => x + .3, END = 135.2;
const DEN = [1, 1.05, 1.02, '#fff0cf', 1.7, 1.6], EVE = [1.1, 1.05, 1, '#ffb877', 1.9, 1.35], WARM = [1.08, 1.04, 1.02, '#ffe9c4', 2, 1.7];
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13, hop = (t, k = 0, h = .03) => h * Math.abs(wave(t * 6 + k));
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const IDLE = { l: [.29, .74, .1], r: [-.29, .74, .1] }, LAPS = { l: [.13, .98, .3], r: [-.13, .98, .3] };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; };
const both = (p, l, r) => { if (l) p.hand('l', reach(p, 'l', l)); if (r) p.hand('r', reach(p, 'r', r)); };
const face_ = (s, rest) => ({ talk: s, mood: s > .05 ? undefined : rest });

/* ---------- screens ---------- */
const H_ = mine({ skin: SKIN, sleeve: TEE, cuff: '#5fb3ac' }), TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]); quad(TALL, .468, .749, SCR, [0, 0, .012]);
const cell_ = (t, s) => { SCR.redraw(s); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)]); TALL.scale.setScalar(.96); H_({ l: [.226, -.2, .02], r: [-.226, -.2, .02], thumb: [.05, .03, .04] }); };
const jobs = t => cell_(t, { step: 'jobs', k: .167 + 2 * ramp(t, v(9.0), v(10.6)) + ramp(t, v(11.5), v(11.95)) });
const klass = t => cell_(t, { step: 'class', now: t, a: on(t, 66.3, 66.7) }), two2 = t => cell_(t, { step: 'two', a: on(t, 71.1, 71.35), b: on(t, 71.6, 71.85) });
const tally = t => cell_(t, { step: 'tally', k: t < v(75) ? .35 + .3 * clamp((t - v(73.9)) / 1) : mix(.65, 1, clamp((t - v(76.3)) / 1.1)), a: on(t, 75.35, 75.65), b: on(t, 77.3, 77.5) });
const cv = t => cell_(t, { step: 'cv', a: on(t, 111.5, 111.8), b: on(t, 114.1, 114.4) }), invite = t => cell_(t, { step: 'invite', a: on(t, 116.3, 116.6), b: on(t, 117.0, 117.3) }), rings = t => cell_(t, { step: 'ring', now: t });

/* ---------- the one-room company ---------- */
const B = den(), M = mohit(B), P = pappu(B), R = ravi(B), ST = stamp(B), TEL = telephone(B), HS = handset(B), CORD = wire(B, .008, '#7a2c28'), LET = sheet(B), PAPER = quad(B, .3, .38, LETTER, [0, 0, 0], { rot: [-P2, 0, 0] }), HALVES = halves(B), TEA = tea(B), KEY = box(B, [.09, .012, .035], '#aeb4bf', [0, 0, 0]), MOB = mobile(B), CART = carton(B), NAME = pill(B, 'MOHIT', .5), NRAVI = pill(B, 'RAVI', .42);
const CASH = Array.from({ length: 4 }, () => note(B, 500, .2)), DROPS = Array.from({ length: 12 }, () => ball(B, .02, '#a8612f', [0, 0, 0])), CORDS = B.children.filter(m => m.userData.id === .58), bAll = [M, P, R, ST, TEL, HS, LET, PAPER, ...HALVES, TEA, KEY, MOB, CART, NAME, NRAVI, ...CASH, ...DROPS, ...CORDS];
ball(KEY, .03, '#c9ccd2', [.055, 0, 0]);
const TOP = .69, AT = [.42, TOP, .2];
const start = (t, ...who) => { only(bAll, ...who); B.L.forEach((q, i) => { q.visible = true; q.position.copy(q.at); q.rotation.set(0, 0, 0); q.scale.setScalar(1); }); B.L[6].visible = t < v(83.9); B.fan.rotation.y = t * 5; if (who.includes(TEL)) { place(TEL, AT, [0, -.3, 0]); TEL.rest.visible = !who.includes(HS); } };
// the receiver at somebody's ear (k: 0 on the phone .. 1 at the ear), with its cord
const call = (p, side, k = 1, lift = [.37, .84, .16]) => { const s = side === 'l' ? 1 : -1, ear = p.near(s * .215, 1.58, .07), at = mix3(lift, ear, k); HS.visible = true; HS.position.set(...at); HS.rotation.set(0, p.g.rotation.y + (s > 0 ? Math.PI : 0), (1 - k) * 1.3); p.hand(side, reach(p, side, [at[0], at[1] - .01, at[2] + .03])); CORD([at[0], at[1] - .1, at[2]], [AT[0] - .1, TOP + .03, AT[2]], .06); };
function deal(t) { // the first picture, and (waiting) the last
  const last = t > v(120), s = last ? said(t, 124.7, 131.9) : 0; start(t, P, ST, PAPER, ...(last ? [MOB] : [M, NAME, ...CASH])); const y = last ? .2 + .012 * wave(t * 3) : t < .3 ? .34 * (1 - (t / .3) ** 2) : .34 * on(t, .75, 1.1);
  const s0 = [-.06, TOP + .005 + y, .17]; place(ST, s0, [0, .1, last ? 0 : .25 * clamp(y * 3)]); place(PAPER, [-.02, TOP + .003, .19], [-P2, 0, .08]); LETTER.redraw({ mark: !last && t > .3 }); const hit = !last && t > .3 && t < .5 ? -.02 : 0;
  B.L[6].visible = false; if (last) { place(TEL, AT, [0, -.3, 0]); TEL.rest.visible = true; }
  P.pose({ at: [-.34, hit, -.3], yaw: .3, sit: 1, look: last ? [.1, .1] : [.5, -.5], brow: last ? .9 : .3, mood: 'smile', shut: last && wink(t, 1), r: [-.16, 1.08, .36], head: [.05, 0, 0] }); both(P, [s0[0], s0[1] + .12, s0[2]]);
  if (last) { P.hand('r', [-.2, 1.5, .1]); place(MOB, P.near(-.2, 1.56, .09), [0, .3 - P2, .1]); return s; }
  M.pose({ at: [.34, hit, -.3], yaw: -.3, sit: 1, look: [-.5, -.5], brow: .9, mood: 'smile', shut: wink(t, 2), ...LAPS }); place(NAME, [.34, 1.0, .0]); CASH.forEach((m, i) => place(m, [.2 + .03 * i, TOP + .006 + .006 * i, .46 + .01 * i], [-P2, 0, .35 - .2 * i]));
}
const PF = { at: [-.34, 0, -.3], yaw: .3, sit: 1 };
function badhai(t) { start(t, P, M, LET, ST); B.L[6].visible = false; place(ST, [-.25, TOP, .3]); const s = said(t, 4.2, 7.2), k = on(t, 5.4, 5.9); M.pose({ at: [.5, 0, -.3], yaw: -.3, sit: 1, look: [-.5, 0], brow: .8, mood: 'smile', shut: wink(t), ...LAPS }); P.pose({ ...PF, look: [.45, 0], brow: .9, ...face_(s, 'smile'), shut: wink(t, 2), head: [0, .1, .05 * wave(t * 4)], r: [-.3, 1.2 + .03 * wave(t * 5), .32] }); const h = mix3([-.18, 1.0, .06], [-.13, 1.03, .1], k); both(P, h); place(LET, [h[0] + .14, h[1] + .12, h[2] + .03], [-.1, .1, -.05]); }
function best(t) { start(t, M, LET); B.L[6].visible = false; M.pose({ at: [.34, 0, -.3], yaw: -.1, sit: 1, look: [mix(-.1, .45, on(t, 7.35, 7.55)), mix(-.8, .2, on(t, 7.35, 7.55))], brow: 1, mood: 'smile', shut: false, l: [.16, 1.05, .36], r: [-.16, 1.05, .36] }); place(LET, M.near(0, 1.16, .38), [-.35, -.1, 0]); }
function whole(t) { const k = on(t, 24.9, 25.3); start(t, P, M, TEL, ST, TEA); place(ST, [-.1, TOP, .25]); place(TEA, [-.52, TOP + .045, .3]); P.pose({ at: [-.22, 0, -.35], sit: 1, look: [.5 * k, 0], brow: mix(-.2, .6, k), mood: k > .5 ? 'smile' : undefined, shut: k < .5, head: [mix(.3, 0, k), 0, mix(.15, 0, k)], l: [.2, 1.07, .36], r: [-.2, 1.07, .36] }); M.pose({ at: [.5, 0, -.8], yaw: -.7, look: [-.5 * wave(t * 2.4), .3], brow: 1, mood: 'sad', shut: wink(t, 1), ...IDLE }); }
function refund(t) { start(t, P, M, TEL, ST); place(ST, [-.1, TOP, .25]); const a = said(t, 28.3, 30.85), k = on(t, 29.75, 30.1); M.pose({ at: [.95, 0, -.55], yaw: -.8, look: [-.5, -.1], brow: -.3, mood: 'sad', shut: wink(t, 1), ...IDLE }); P.pose({ at: [-.1, 0, -.35], sit: 1, yaw: .15, lean: .08 * k, look: [.5, .2], brow: mix(-.3, 1.2, k), ...face_(a, k > .5 ? 'smile' : undefined), shut: false, head: [0, .2, k ? .08 : .14 * wave(t * 7) * (1 - k)], r: [-.2, 1.07, .36], l: mix3([.25, 1.2, .3], [.42, 1.15, .42], k) }); }
const DESK = { at: [0, 0, -.35], sit: 1 };
function work(t) { const k = on(t, 32.85, 33.25), q = t > v(33.6); start(t, M, P, TEL, HS, ST); place(ST, [-.35, TOP, .28]); P.pose({ at: [-.5, 0, -.8], yaw: .5, look: [.6, 0], brow: .6, mood: 'smile', shut: wink(t, 2), l: [.2, 1.1, .3], r: [-.2, 1.1, .3] }); M.pose({ ...DESK, look: [q ? -.5 : .6 * (1 - k), q ? .1 : -.5 * (1 - k)], brow: q ? 1.3 : .5, mood: q ? 'sad' : undefined, shut: wink(t, 1), r: [-.16, 1.07, .36] }); call(M, 'l', k); if (k < .05) { HS.visible = false; TEL.rest.visible = true; CORDS.forEach(m => m.visible = false); M.hand('l', reach(M, 'l', [.3, .78, .1])); } }
function ji(t) { start(t, M, TEL, HS); const s = said(t, 36.05, 37.95), k = t > v(36.9); M.pose({ ...DESK, look: [k ? .0 : .6 * wave((t - v(35.9)) * 6), .1], brow: k ? .5 : 1.3, ...face_(s, k ? 'smile' : 'sad'), shut: k ? wink(t, 1) : false, r: [-.16, 1.07, .36], head: [0, 0, k ? .06 : 0] }); call(M, 'l'); }
function calls(t) { // letters keep landing on the wall while he talks
  start(t, M, TEL, HS, ST); place(ST, [-.35, TOP + .2 * Math.max(0, wave((t - v(38.3)) * 11)), .28]); B.L.forEach((q, i) => { const k = clamp((t - v(38.35 + i * .2)) / .16); q.visible = i === 0 || i === 6 || k > 0; if (i && i !== 6) { q.scale.setScalar(mix(1.5, 1, k)); } }); M.pose({ ...DESK, look: [.5 * wave(t * 3), .1], brow: .6, mood: undefined, talk: .5 * Math.abs(wave(t * 9)), shut: wink(t, 1), head: [.06 * wave(t * 9), .1 * wave(t * 3), 0] }); M.hand('r', reach(M, 'r', [ST.position.x, ST.position.y + .12, ST.position.z])); call(M, 'l'); M.talk(0); M.mood('smile'); }
function first(t) { start(t, M, P, TEL, TEA); const k = on(t, 40.4, 40.9); P.pose({ at: [-.36, 0, -.55], yaw: .5, look: [.5, -.4], brow: .7, mood: 'smile', shut: wink(t, 2), r: [-.25, 1.0, .25] }); M.pose({ ...DESK, at: [.25, 0, -.35], look: [-.5 * (1 - on(t, 41.2, 41.4)), 0], brow: 1.1, mood: 'smile', shut: wink(t, 1), l: [.16, 1.07, .36] }); const h = [mix(-.1, .06, k), .95, mix(-.15, .03, k)]; place(TEA, h); both(P, [h[0] - .03, h[1] - .01, h[2] - .02]); both(M, null, [h[0] + .05, h[1] - .01, h[2]]); }
function back(t) { const k = on(t, 53.7, 54.4); start(t, R, CART, M); R.pose({ at: [-.82, hop(t, 0, .02) * (1 - k), -.95], yaw: .15, look: [.2, -.4], brow: 1, mood: 'sad', shut: wink(t, 1), l: [.2, 1.0, .33], r: [-.2, 1.0, .33], head: [.08, 0, 0] }); place(CART, R.near(0, 1.02, .36), [0, .15, 0]); M.pose({ at: [-.1, 0, -.75], yaw: -.7, look: [-.5, 0], brow: 1.2, mood: undefined, shut: false, ...IDLE }); }
function letterTha(t) { start(t, R, CART); const s = said(t, 56.85, 59.6); R.pose({ at: [-.82, 0, -.95], yaw: .3, look: [.35, t > v(58.45) ? -.5 : 0], brow: 1.1, ...face_(s, 'sad'), shut: wink(t, 1), l: [.2, 1.0, .33], r: [-.2, 1.0, .33], head: [t > v(58.45) ? .1 : 0, 0, 0] }); place(CART, R.near(0, 1.02, .36), [0, .3, 0]); }
function hears(t) { start(t, M); M.pose({ at: [.2, 0, -.7], look: [mix(-.5, .1, on(t, 60.1, 60.4)), mix(0, .8, on(t, 60.1, 60.4))], brow: 1.2, mood: 'sad', shut: false, head: [-.08 * on(t, 60.1, 60.4), 0, 0], ...IDLE }); }
function quits(t) { start(t, M, P, TEL, KEY, TEA); const k = on(t, 61.1, 61.6), w = on(t, 62.0, 63.2); P.pose({ at: [-.34, 0, -.35], yaw: .3, sit: 1, look: [.5, 0], brow: 1.3, mood: undefined, talk: .2, shut: false, l: [.2, 1.07, .34], r: [-.14, 1.12, .36] }); place(TEA, P.near(-.14, 1.16, .39)); const kp = mix3([.25, .9, .0], [.08, TOP + .006, .16], k); M.pose({ at: [mix(.36, 1.1, w), hop(t, 0, .02) * (w > 0 && w < 1 ? 1 : 0), -.35 + .1 * w], yaw: mix(-.5, 1.3, w), look: [-.3 * (1 - w), -.3 * (1 - w)], brow: -.3, mood: undefined, shut: wink(t, 1), step: .3 * wave(t * 8) * (w > 0 && w < 1 ? 1 : 0), ...IDLE }); if (!w) both(M, null, [kp[0] + .03, kp[1] + .05, kp[2] - .03]); place(KEY, kp, [0, .5, 0]); }
// a month later: he comes for his letter
function takes(t) { const k = on(t, 82.9, 83.5), d = t > v(83.9), a = on(t, 83.9, 84.6); start(t, M, P, TEL, TEA, ...(d ? [LET] : [])); P.pose({ at: [-.45, 0, -.45], yaw: .6, sit: 1, look: [.6, .2], brow: .4, mood: 'smile', shut: wink(t, 2), l: [.2, 1.07, .34], r: [-.14, 1.14, .36] }); place(TEA, P.near(-.14, 1.18, .39)); M.pose({ at: [mix(-.1, .2, a), 0, -.95], yaw: mix(3.0, .1, a), look: [0, d ? -.5 : .4], brow: .2, mood: undefined, shut: wink(t, 1), head: [d ? .1 : -.15, 0, 0], ...IDLE, ...(d ? { r: [-.24, 1.14, .34] } : {}) }); if (d) { place(LET, M.near(-.1, 1.28, .36), [-.2, M.g.rotation.y, 0]); } else both(M, null, mix3([.4, 1.0, -1.2], [.22, 1.62, -1.4], k)); }
const MID = { at: [.16, 0, -.5], yaw: 0 }; // he stands at the desk, the phone beside him
function habit(t) { const k = on(t, 87.0, 87.6); start(t, M, TEL, HS, LET); M.pose({ ...MID, look: [mix(.7, 0, k), mix(-.5, .1, k)], brow: mix(.4, 1.5, on(t, 87.5, 87.8)), mood: k > .9 ? 'sad' : undefined, shut: false, r: [-.33, 1.15, .3] }); place(LET, M.near(-.19, 1.28, .35), [-.1, 0, .06]); call(M, 'l', k); if (k < .03) { HS.visible = false; TEL.rest.visible = true; TEL.rest.rotation.z = P2 + .05 * wave(t * 60); CORDS.forEach(m => m.visible = false); M.hand('l', reach(M, 'l', mix3([.45, .9, -.3], [.36, .9, .05], on(t, 86.3, 87.0)))); } else TEL.rest.rotation.z = P2; }
const hold = (t, o = {}, pap) => { start(t, M, TEL, HS, LET, ...(pap ? [P, TEA] : [])); M.pose({ ...MID, look: [0, 0], brow: 1.2, mood: 'sad', shut: wink(t, 1), r: [-.33, 1.15, .3], ...o }); place(LET, M.near(-.19, 1.28, .35), [-.1, 0, .06]); call(M, 'l'); if (pap) { P.pose({ at: [-.5, 0, -.8], yaw: .45, look: [.5, 0], brow: .8, mood: 'smile', shut: wink(t, 2), l: [.2, 1.15, .32], r: [-.2, 1.1, .3], ...pap }); place(TEA, P.near(...(pap.tea || [-.2, 1.14, .33]))); } };
const sunn = t => hold(t, { look: [.0, .1], brow: 1.6, mood: undefined, talk: .12, shut: false, head: [-.04, 0, 0] });
function thumbs(t) { const k = on(t, 93.7, 94.0), q = t > v(94.7); hold(t, { look: q ? [-.3, -.9] : [-.7 * k, 0], brow: 1.1, shut: q && t < v(94.85), head: [q ? .1 : 0, q ? 0 : -.3 * k, 0], at: [.3, 0, -.5] }, { l: mix3([.2, 1.1, .32], [.3, 1.42, .34], k), lean: .05 * wave(t * 6) * k, brow: 1.2, shut: false }); const h = P.near(.3, 1.42, .34); THUMB.forEach((m, i) => { m.visible = k > .5; m.position.set(h[0], h[1] + .075, h[2] + .01); }); }
const THUMB = [limb(B, [0, -.03, 0], [0, .03, 0], .02, PSKIN)]; bAll.push(...THUMB);
function nahi(t) { const s = said(t, 96.0, 98.0); hold(t, { look: [0, 0], brow: t > v(97.05) ? .3 : .8, ...face_(s, undefined), head: [0, .12 * wave((t - v(96)) * 7) * on(t, 96.0, 96.2) * (1 - on(t, 97.6, 97.9)), 0] }); }
function main(t) { const s = said(t, 100.8, 102.8), k = on(t, 99.9, 100.4) * (1 - on(t, 100.5, 100.8)); hold(t, { look: [0, 0], brow: .5, ...face_(s, t > v(102.5) ? 'smile' : undefined), shut: t > v(100.0) && t < v(100.55), head: [-.06 * k, 0, 0], at: [.16, .015 * k, -.5] }); }
function spray(t) { const k = clamp((t - v(103.15)) / .55); start(t, P, TEA, M, TEL, HS, LET); M.pose({ ...MID, at: [.4, 0, -.6], look: [-.6, 0], brow: .8, mood: 'smile', shut: false, r: [-.33, 1.15, .3] }); place(LET, M.near(-.19, 1.28, .35), [-.1, 0, .06]); call(M, 'l'); const dr = 1 - on(t, 103.0, 103.15); P.pose({ at: [-.25, 0, -.5], yaw: .2, look: [.3, 0], brow: mix(1.5, .5, dr), mood: undefined, talk: k > 0 ? .8 : 0, shut: k > 0 && k < .5, lean: k > 0 ? .1 * (1 - k) : 0, r: mix3([-.2, 1.18, .36], [-.04, 1.41, .29], dr), l: [.28, 1.2, .3] }); place(TEA, P.near(...mix3([-.19, 1.24, .39], [-.02, 1.47, .3], dr)), [0, 0, 0]); DROPS.forEach((m, i) => { m.visible = k > .1 && k < 1; const a = (i % 6 - 2.5) * .22, s = .5 + .4 * ((i * 7) % 5) / 5, o = P.near(a * s * k * 1.6, 1.53 + (.22 * s + .05 * (i % 3) - .04) * k - .5 * k * k, .22 + .7 * s * k); m.position.set(...o); }); }
function downs(t) { const k = 1 - on(t, 104.35, 104.9); start(t, M, TEL, HS, LET); M.pose({ ...MID, look: [.5, -.6], brow: .5, mood: k < .1 ? 'smile' : undefined, shut: wink(t, 2), r: [-.33, 1.15, .3], head: [.06, 0, 0] }); place(LET, M.near(-.19, 1.28, .35), [-.1, 0, .06]); call(M, 'l', k); if (k < .03) { HS.visible = false; TEL.rest.visible = true; CORDS.forEach(m => m.visible = false); M.hand('l', reach(M, 'l', [.38, .86, .15])); } }
function tears(t) { const k = on(t, 107.85, 108.2), f = clamp((t - v(108.3)) / .7); start(t, M, ...HALVES); const d = .03 + .17 * k; M.pose({ ...MID, at: [0, 0, -.4], look: [0, -.5], brow: -.3, mood: undefined, shut: false, l: [.06 + d, 1.2, .36], r: [-.06 - d, 1.2 + .03 * k, .36] }); HALVES.forEach((m, i) => { const s = i ? 1 : -1; place(m, M.near(s * (.075 + .17 * k), 1.32 - (i ? 1 : .97) * .5 * f * f, .38), [-.1, 0, -s * .22 * k - s * .6 * f]); }); }

/* ---------- close things ---------- */
const T = top(), TS = stamp(T), TP = quad(T, .52, .66, LETTER, [0, 0, 0], { rot: [-P2, 0, 0] }), TF = fist(T, PINK, PSKIN), TM = fist(T, TEE, SKIN), TT = telephone(T), TN = Array.from({ length: 4 }, () => note(T, 500, .3)), PL = plug(T), PW = wire(T, .012), tAll = [TS, TP, TF, TM, TT, ...TN, PL, ...T.children.filter(m => m.userData.id === .58)]; TS.scale.setScalar(1.5); TT.scale.setScalar(1.6);
function mark(t) { T.mode(0); only(tAll, TS, TP, TF); const k = on(t, 1.5, 1.85); LETTER.redraw({ mark: true }); place(TP, [0, .002, 0], [-P2, 0, .04]); const s = [.03 + .25 * k, .005 + .26 * k, .22 + .02 * k]; place(TS, s, [0, 0, -.25 * k]); place(TF, [s[0] + .03 + .05 * k, s[1] + .19, s[2] + .01]); }
function notes(t) { T.mode(0); only(tAll, TM, ...TN); const k = on(t, 2.45, 2.85), x = mix(.14, -.05, k); TN.forEach((m, i) => place(m, [x + .012 * i, .01 + .007 * i, .02 + .035 * i], [-P2, 0, .5 - .26 * i])); place(TM, [x + .2 + .5 * on(t, 3.3, 3.8), .06, .1]); }
function ekphone(t) { T.mode(0); only(tAll, TT); place(TT, [0, 0, 0], [0, -.25, 0]); TT.rest.rotation.z = P2; }
function ekstamp(t) { T.mode(0); only(tAll, TS); place(TS, [0, 0, 0], [0, .3 + .25 * (t - v(27.2)), 0]); }
function trring(t) { T.mode(0); only(tAll, TT); const on_ = (t - v(85.2)) % .62 < .42 ? 1 : 0; place(TT, [.004 * wave(t * 90) * on_, .006 * Math.abs(wave(t * 70)) * on_, 0], [0, -.25 + .015 * wave(t * 80) * on_, 0]); TT.rest.rotation.z = P2 + .09 * wave(t * 75) * on_; TT.rest.position.y = .155 + .012 * on_; }
function unplug(t) { T.mode(1); only(tAll, PL, TM); const k = on(t, 109.1, 109.5), f = clamp((t - v(109.75)) / .35), p = f > 0 ? [.15, mix(.16, -.33, f * f), .12] : [.05 + .1 * k, .17 - .01 * k, -.18 + .3 * k]; place(PL, p, [0, -.3 * k, -1.2 * f]); PW([p[0], p[1] - .05, p[2] + .02], [-.9, -.36, .25], .05 + .06 * (1 - f)); if (t < v(110.3)) place(TM, [p[0] + .05 + 1.2 * on(t, 109.75, 110.3), f > 0 ? .16 : p[1], p[2] + .05]); }

/* ---------- outside the small door ---------- */
const D = lobby(), DM = mohit(D), DR = ravi(D), DC = carton(D), DN = pill(D, 'RAVI', .42), dAll = [DM, DR, DC, DN];
const walk = (t, p, x0, x1, a, b, o = {}) => { const k = clamp((t - v(a)) / (b - a)), s = t * 7; p.pose({ at: [mix(x0, x1, k), hop(t, 0, .012) * (k < 1), -.45], yaw: k < 1 ? .9 : 0, step: k < 1 ? .3 * wave(s) : 0, shut: wink(t, 1), l: [.29, .8, .12 * wave(s) * (k < 1)], r: [-.29, .8, -.12 * wave(s) * (k < 1)], ...o }); return k; };
function outside(t) { only(dAll, DM); D.leaf.rotation.y = 0; const k = walk(t, DM, -1.2, -.42, 22.45, 23.4, { brow: -.4, mood: 'sad' }); if (k >= 1) { const u = on(t, 23.45, 23.7); DM.pose({ at: [-.42, 0, -.45], yaw: mix(.9, 2.75, u), head: [-.35 * u, 0, 0], look: [0, .8], ...IDLE }); } }
function ravis(t) { only(dAll, DR, DC, DN); D.leaf.rotation.y = -1.3 * on(t, 52.9, 53.4); const k = walk(t, DR, -1.2, -.3, 51.45, 52.9, { look: [.1, -.5], brow: 1, mood: 'sad', l: [.2, 1.0, .33], r: [-.2, 1.0, .33] }); place(DC, DR.near(0, 1.02, .36), [0, DR.g.rotation.y, 0]); place(DN, [DR.g.position.x, 2.0, -.45]); }
function again(t) { only(dAll, DM); D.leaf.rotation.y = -1.5 * on(t, 81.75, 82.2); walk(t, DM, -1.25, .0, 80.7, 82.0, { brow: .2, mood: undefined, look: [.3, 0] }); }

/* ---------- interviews ---------- */
const O = office(), OM = mohit(O, true), MA = madam(O, '#8e4a5c', '#2a1f20', { scarf: '#e9cfae' }), MB = madam(O, '#5a7a9a', '#3a2622', { bun: false }), MC = madam(O, '#4f7f63', '#5b3a2a', { bun: false, glasses: true, skin: '#c08a62' }), BO = boss(O, '#46505f', '#77747a', { moustache: true, tie: '#8a5a3c' }), CH = box(O, [.5, .06, .46], '#4b5160', [0, .42, 0]), CB = box(O, [.5, .6, .06], '#59616e', [0, .78, 0]), LG = [-1, 1].map(s => limb(O, [s * .2, 0, 0], [s * .2, .4, 0], .02, '#2f333d')), OH = handset(O), OL = sheet(O), OF = box(O, [.34, .26, .02], '#b98d68', [0, 0, 0]), CK = box(O, [.66, .3, .06], '#2a2d35', [0, 2.3, -1.5]), BUB = quad(O, .66, .308, BUBBLE, [0, 0, 0]), WAIT = pill(O, 'Jawab: baad mein', .8), PILE = Array.from({ length: 7 }, (_, i) => box(O, [.28, .016, .34], i % 2 ? '#f5f0e2' : '#e9e3d2', [0, 0, 0])), PG = box(O, [.3, .38, .006], '#fffdf6', [0, 0, 0]), oAll = [OM, MA, MB, MC, BO, CH, CB, ...LG, OH, OL, OF, CK, BUB, WAIT, ...PILE, PG];
quad(CK, .6, .257, CLOCK, [0, 0, .032]); quad(PG, .3, .38, PAGE2, [0, 0, .005]); quad(PG, .3, .38, PAGE1, [0, 0, -.005], { rot: [0, Math.PI, 0] }); quad(OF, .31, .07, NAMETAG, [0, .05, .012]); O.desk.position.set(0, 0, .25);
function chair(t, o = {}, ...w) { only(oAll, OM, CH, CB, ...LG, ...w); O.desk.visible = false; const z = -.6; CH.position.set(0, .42, z - .02); CB.position.set(0, .76, z - .26); LG.forEach((m, i) => m.position.set((i ? .2 : -.2), .2, z + .15)); OM.pose({ at: [0, 0, z], sit: 1, look: [0, .1], brow: .6, mood: 'smile', shut: wink(t, 1), ...LAPS, ...o }); }
function goes1(t) { chair(t, { brow: .8, head: [0, 0, .03 * wave(t * 2)], l: [.14, 1.08, .34], r: [-.14, 1.08, .34] }, OL); place(OL, OM.near(0, 1.18, .36), [-.3, 0, 0]); }
const behind = (t, p, o, ...w) => { only(oAll, p, ...w); O.desk.visible = true; p.pose({ at: [0, 0, -.45], sit: 1, look: [0, 0], brow: .3, mood: 'smile', shut: wink(t, 2), l: [.14, 1.04, .4], r: [-.14, 1.04, .4], ...o }); };
function lunch(t) { const s = said(t, 15.5, 17.65); behind(t, MA, { ...face_(s, 'smile'), brow: .7, head: [0, 0, .05 * wave(t * 2)] }); }
function darts(t) { const k = Math.floor((t - v(17.75)) / .3) % 4; chair(t, { look: [[.9, -.9, .2, -.5][k], [.1, .2, .9, -.8][k]], brow: 1.7, mood: 'sad', shut: false, head: [0, [.12, -.12, 0, 0][k], 0] }); }
function twomin(t) { only(oAll, OM, OL, CK); O.desk.visible = false; const s = t < v(20.5) ? '10:00' : t < v(20.95) ? '10:01' : '10:02'; if (CK.s !== s) CLOCK.redraw({ s: CK.s = s }); OM.pose({ at: [0, 0, -.75], look: [.1, t > v(21.1) ? -.5 : .5], brow: 1.1, mood: 'sad', shut: wink(t, 1), l: IDLE.l, r: [-.34, 1.0, .28], head: [t > v(21.1) ? .12 : -.1, 0, 0] }); place(OL, OM.near(-.21, 1.1, .31), [-.1, 0, .1]); }
function ravihr(t) { const s = said(t, 34.6, 35.85); behind(t, MB, { ...face_(s, 'smile'), look: [-.3, .1], brow: .6 }, OH); ear(MB); }
const ear = p => { const e = p.near(-.215, 1.57, .07); OH.visible = true; OH.position.set(...e); OH.rotation.set(0, p.g.rotation.y, 0); both(p, null, [e[0], e[1] - .01, e[2] + .03]); };
function sure(t) { chair(t, { look: [0, .05], brow: .4, head: [0, 0, .05], l: [.16, 1.0, .32], r: [-.02, 1.02, .34] }); }
function same(t) { behind(t, MC, { brow: .8, look: [-.1, 0] }, BUB); const k = on(t, 45.1, 45.35); place(BUB, [.14, 1.82 - .04 * (1 - k), -.3]); BUB.visible = k > 0; BUB.scale.setScalar(.7 + .3 * k); }
function aloo(t) { const s = said(t, 46.6, 48.45); chair(t, { ...face_(s, 'smile'), look: [0, .05], brow: .6, shut: wink(t, 2), r: t > v(47.75) ? [-.24, 1.3, .34] : LAPS.r }); }
function later(t) { const k = on(t, 49.2, 49.8); behind(t, MC, { look: [.5, -.4], brow: .4, l: mix3([.14, 1.2, .4], [.45, 1.2, .36], k) }, OL, WAIT, ...PILE); PILE.forEach((m, i) => place(m, [.52, .665 + i * .017, .12], [0, .2 * wave(i * 2), 0])); const h = mix3([.1, .98, -.02], [.5, .8, .1], k); place(OL, h, [-.3 - 1.25 * k, 0, 0]); place(WAIT, [.12, 1.86, -.4]); WAIT.visible = t > v(49.2); }
function asks(t) { const a = t < v(95), s = a ? said(t, 88.3, 94.4) : 0; behind(t, MB, { ...face_(s, 'smile'), look: t > v(89.8) && t < v(91.4) ? [.2, -.8] : [0, .05], brow: .6, l: [.16, 1.14, .36] }, OH, OF); ear(MB); place(OF, [.05, .83, .0], [-.22, 0, .02]); }
function kaise(t) { const s = said(t, 98.5, 99.65); behind(t, MB, { ...face_(s, undefined), look: [0, 0], brow: 1.5, shut: false, head: [0, 0, .1], l: [.16, 1.14, .36] }, OH, OF); ear(MB); place(OF, [.05, .83, .0], [-.22, 0, .02]); }
function closes(t) { const k = on(t, 106.0, 106.5); behind(t, MB, { look: [.1, -.7], brow: .9, mood: k > .5 ? 'smile' : undefined, shut: wink(t, 1), head: [.08, 0, .05 * k], l: [.16, 1.1, .36], r: [-.14, 1.1, .36] }, OF); place(OF, [0, mix(.9, .7, k), .08], [mix(-.25, -1.25, k), 0, 0]); }
function reads(t) { const k = on(t, 120.0, 120.5); behind(t, BO, { look: [0, -.6], brow: mix(.1, 1.1, k), mood: k > .9 ? 'smile' : undefined, shut: wink(t, 2), l: [.17, 1.12, .36], r: [-.17, 1.12, .36], head: [.1, 0, 0] }, PG); place(PG, [0, 1.0, .02], [-.16, Math.PI * (1 - k), 0]); }

/* ---------- his room, the bike, the juice shop ---------- */
const K = room(), KM = mohit(K), LAP = laptop(K), KF = mobile(K), KT = box(K, [1, .05, .5], '#7a5a48', [0, .66, .08]), kAll = [KM, LAP, KF, KT]; for (const x of [-.45, .45]) limb(KT, [x, -.64, 0], [x, -.02, 0], .025, '#5e4436'); K.cloth.forEach((q, i) => { q.visible = false; }); K.beam.visible = false;
function nine(t) { only(kAll, KM, KF); KM.pose({ at: [0, -.05, -.45], sit: 1, look: [0, -.6], brow: .9, mood: 'sad', shut: wink(t, 1), head: [.12, 0, .04], l: [.12, 1.16, .36], r: [-.06, 1.14, .36] }); place(KF, KM.near(.03, 1.24, .4), [-.5, Math.PI, 0]); }
function joins(t) { only(kAll, KM, LAP, KT); place(LAP, [0, .7, .12], [0, Math.PI, 0]); KM.pose({ at: [0, 0, -.5], sit: 1, look: [0, -.4], brow: .8, mood: 'smile', shut: wink(t, 2), head: [.05, 0, 0], l: [.18, 1.06, .5], r: [-.18, 1.06 + .012 * wave(t * 15), .5] }); }
const S = street(), SM = mohit(S), BK = motorbike(S); function bike(t) { const k = clamp((t - v(63.15)) / .75); BK.position.set(mix(.15, 2.6, k * k), 0, .1); BK.scale.setScalar(.95); S.mark.visible = k > .3; S.mark.position.x = .15; SM.pose({ at: [-.72, 0, -.1], yaw: .3, look: [.6, -.1], brow: .9, mood: 'sad', shut: false, head: [0, .25 * k, 0], ...IDLE }); }
const J = juice(), JC = chacha(J), JM = mohit(J), JV = crowd(J), JG = glass(J), JF = mobile(J), JP = box(J, [.2, .26, .02], '#fffdf6', [0, 0, 0]), JB = pill(J, '11', .46), JGS = JV.map(() => glass(J)), jAll = [...JGS, JC, JM, ...JV, JG, JF, JP, JB]; quad(JP, .2, .26, PAGE2, [0, 0, .012]);
function dukaan(t) { only(jAll, JC); J.fill(0); JC.pose({ at: [.15, 0, -1.0], look: [.7 * wave(t * 1.6), 0], brow: .8, mood: 'sad', shut: wink(t, 1), l: [.2, 1.05, .34], r: [-.2, 1.05, .34], head: [0, .2 * wave(t * 1.6), 0] }); }
function gina(t) { only(jAll, JC, JM, JV[0], JP); J.fill(2); JC.pose({ at: [.1, 0, -1.0], look: [-.3, 0], brow: .5, mood: 'smile', shut: wink(t, 1), l: [.2, 1.05, .34], r: [-.2, 1.05, .34] }); JV[0].pose({ at: [-.42, 0, .0], yaw: .8, look: [.4, 0], brow: .5, mood: 'smile', shut: wink(t, 2), l: [.1, 1.2, .34], r: IDLE.r }); JM.pose({ at: [.4, 0, .0], yaw: -.45, look: [-.4, -.4], brow: .6, mood: 'smile', shut: wink(t), l: [.14, 1.1, .36], r: [-.1 + .02 * wave(t * 14), 1.2 + .012 * wave(t * 19), .4] }); place(JP, JM.near(.06, 1.14, .38), [-.9, -.45, 0]); }
function gyarah(t) { only(jAll, JC, JM, ...JV, JB); J.fill(Math.floor(clamp((t - v(76.3)) / 1.5) * 11.01)); JC.pose({ at: [.1, hop(t, 0, .02), -1.0], look: [.5 * wave(t * 5), -.3], brow: 1, mood: 'smile', shut: false, l: [.25, 1.1 + .05 * wave(t * 9), .34], r: [-.25, 1.1 - .05 * wave(t * 9), .34] }); const n = clamp((t - v(76.3)) / 1.5) * 4.01; JV.forEach((p, i) => { p.g.visible = JGS[i].visible = i < n; p.pose({ at: [[-.17, .52, -.52, .17][i], hop(t, i, .02), i % 3 ? .0 : .42], yaw: .1 * wave(i * 2), look: [.3 * wave(t * 2 + i), 0], brow: .7, mood: 'smile', shut: wink(t, i), l: IDLE.l, r: [-.1, 1.22 + .02 * wave(t * 4 + i), .32] }); place(JGS[i], p.near(-.07, 1.2, .37)); }); JB.visible = false; JM.g.visible = false; }
function asli(t) { only(jAll, JM, JB); J.fill(11); JM.pose({ at: [.08, 0, -1.0], yaw: 0, look: [.5 * wave(t * 2.2), -.7], brow: .8, mood: 'smile', shut: wink(t), head: [.05, 0, 0], l: [.3, 1.04, .3], r: [-.3, 1.04, .3] }); place(JB, [-.32, 1.5, -.6]); JB.visible = t > v(78.5); }
const eve = (t, o = {}, ph = true) => { only(jAll, JM, JC, JG, ...(ph ? [JF] : [])); J.fill(5); JC.pose({ at: [-.45, 0, -1.0], look: [.3, -.3], brow: .3, mood: 'smile', shut: wink(t, 1), l: [.2, 1.05, .34], r: [-.2, 1.05 + .02 * wave(t * 5), .34] }); JM.pose({ at: [.1, 0, .1], look: [0, 0], brow: .7, mood: 'smile', shut: wink(t, 2), l: [.2, 1.1, .34], r: [-.22, 1.5, .1], ...o }); place(JG, JM.near(.19, 1.12, .38)); if (ph) place(JF, JM.near(-.205, 1.58, .09), [0, -P2, .1]); };
function sips(t) { const k = on(t, 122.5, 122.8); eve(t, { look: [-.3 * k, mix(0, -.6, k)], r: [-.13, 1.2, .36], head: [.08 * k, 0, 0] }); place(JF, JM.near(-.11, 1.27, .39), [-.4, Math.PI, 0]); }
const listens = t => eve(t, { look: [.2, .2], brow: mix(.5, 1.5, on(t, 127.6, 127.9)), mood: undefined, shut: wink(t, 2) });
function laughs(t) { const k = on(t, 132.55, 132.95), h = Math.abs(wave(t * 9)) * (1 - on(t, 132.7, 133)); eve(t, { at: [.1, .015 * h, .1], look: [0, .1], brow: .9, mood: undefined, talk: .9 * h + .1, shut: h > .5, head: [-.1 * h, 0, .04], r: mix3([-.22, 1.5, .1], [-.27, .8, .12], k) }); if (k > 0) place(JF, JM.near(...mix3([-.205, 1.58, .09], [-.27, .86, .15], k)), [0, -P2, .1]); if (k > .6) JM.mood('smile'); }

/* ---------- Pappu on the phone at the end: the first picture once more ---------- */
function arre(t) { const s = deal(t); ST.position.set(-.08, 1.06, .1); P.pose({ at: [-.34, 0, -.3], yaw: .3, sit: 1, look: [.1, .1], brow: 1, ...face_(s, 'smile'), shut: wink(t, 1), head: [0, .05, .05 * wave(t * 3)], r: [-.2, 1.5, .1] }); place(MOB, P.near(-.2, 1.56, .09), [0, .3 - P2, .1]); both(P, [ST.position.x, ST.position.y + .12, ST.position.z]); }

/* ---------- shots ---------- */
const g = (...k) => gaze(v, k), EYE = g([-1, 0, 1.7, 1.6, 0, 1.95, -1.6, 50], [END, 0, 1.7, 1.6, 0, 1.95, -1.6, 50]);
const two = (x, y, z, X, Y, Z, f = 48, dz = .15) => [[x, y, z, X, Y, Z, f], [x, y, z - dz, X, Y, Z, f]];
const FIRST = two(0, 1.55, 2.42, 0, .85, -.2, 50), PP = two(-.1, 1.4, 1.5, -.15, 1.15, -.3, 46, .1), ASK = two(0, 1.42, 1.3, 0, 1.12, -.45, 46, .1), FACE = two(.1, 1.58, 1.02, .1, 1.33, -.5, 46, .1);
const SHOTS = [
  [0, B, deal, ...FIRST, DEN],
  [v(1.38), T, mark, ...two(0, .95, .85, 0, 0, .25, 46, .08), DEN],
  [v(2.55), T, notes, ...two(0, .9, .85, 0, 0, .12, 42, .06), DEN],
  [v(4.02), B, badhai, ...PP, DEN],
  [v(7.0), B, best, ...two(.34, 1.4, 1.3, .34, .97, -.3, 46, .1), DEN],
  [v(7.85), K, nine, ...two(0, 1.45, 1.5, 0, 1.2, -.5, 48, .12), DULL],
  [v(9.0), K, jobs, EYE, 0, HOME],
  [v(13.1), O, goes1, ...two(0, 1.4, 1.9, 0, .8, -.6, 48), OFFICE],
  [v(15.4), O, lunch, ...ASK, OFFICE],
  [v(17.75), O, darts, ...two(0, 1.42, .9, 0, 1.18, -.6, 48, .2), OFFICE],
  [v(19.0), O, twomin, ...two(0, 1.6, 1.7, 0, 1.52, -.8, 50), OFFICE],
  [v(22.35), D, outside, ...two(0, 1.5, 3.3, 0, 1.45, -1.2, 50), DULL],
  [v(24.35), B, whole, ...two(.1, 1.7, 2.9, .1, 1.35, -.4, 50, .25), DEN],
  [v(26.35), T, ekphone, ...two(.05, .8, 1.1, 0, .1, .05, 42, .06), DEN],
  [v(27.2), T, ekstamp, ...two(.05, .6, 1.0, 0, .15, 0, 42, .06), DEN],
  [v(28.12), B, refund, ...two(.1, 1.45, 1.15, .0, 1.15, -.35, 48, .12), DEN],
  [v(31.3), B, work, ...two(-.06, 1.55, 2.1, -.08, 1.15, -.4, 50), DEN],
  [v(34.45), O, ravihr, ...ASK, OFFICE],
  [v(35.95), B, ji, ...two(.05, 1.42, .95, .05, 1.18, -.35, 46, .12), DEN],
  [v(38.2), B, calls, ...two(0, 1.5, 2.8, 0, 1.28, -.6, 50, .2), DEN],
  [v(40.25), B, first, ...two(-.02, 1.5, 1.95, -.02, 1.04, -.4, 50, .12), DEN],
  [v(42.5), O, sure, ...two(0, 1.4, 1.9, 0, .98, -.6, 48), OFFICE],
  [v(44.4), O, same, ...two(.08, 1.5, 1.5, .08, 1.3, -.45, 48, .1), OFFICE],
  [v(46.5), O, aloo, ...two(0, 1.42, .9, 0, 1.18, -.6, 48, .15), OFFICE],
  [v(48.65), O, later, ...two(.12, 1.5, 1.5, .12, 1.24, -.45, 50, .1), OFFICE],
  [v(51.35), D, ravis, ...two(0, 1.5, 2.9, 0, 1.45, -.8, 50), DULL],
  [v(53.6), B, back, [-.48, 1.5, 1.6, -.5, 1.55, -1, 52], [-.5, 1.5, 1.35, -.54, 1.62, -1, 52], DEN],
  [v(56.75), B, letterTha, ...two(-.7, 1.62, .35, -.82, 1.42, -.95, 48, .12), DEN],
  [v(59.75), B, hears, ...two(.2, 1.6, .65, .2, 1.42, -.7, 48, .12), DEN],
  [v(60.95), B, quits, ...two(.03, 1.6, 2.4, .03, 1.15, -.35, 50), DEN],
  [v(63.05), S, bike, ...two(.03, 1.5, 4.1, .03, .95, 0, 48, .1), DAY],
  [v(64.05), K, joins, ...two(0, 1.45, 1.8, 0, 1.25, -.5, 50), HOME],
  [v(65.2), K, klass, EYE, 0, HOME],
  [v(69.5), J, dukaan, ...two(0, 1.6, 2.9, 0, 1.5, -.6, 50), WARM],
  [v(71.05), K, two2, EYE, 0, HOME],
  [v(72.55), J, gina, ...two(0, 1.6, 2.5, 0, 1.2, -.2, 50), WARM],
  [v(73.9), K, tally, EYE, 0, HOME],
  [v(76.15), J, gyarah, [0, 1.6, 3.2, 0, 1.3, 0, 48], [0, 1.6, 3.0, 0, 1.3, 0, 48], WARM],
  [v(78.25), J, asli, [-.15, 1.55, 1.6, 0, 1.12, -.5, 50], [.1, 1.55, 1.5, .02, 1.12, -.5, 50], WARM],
  [v(80.6), D, again, ...two(0, 1.5, 3.1, 0, 1.45, -1, 50), DULL],
  [v(82.25), B, takes, ...two(.05, 1.6, 1.85, .05, 1.27, -.9, 52, .2), DEN],
  [v(85.15), T, trring, ...two(.05, .8, 1.1, 0, .1, .05, 42, .12), DEN],
  [v(86.15), B, habit, ...two(.12, 1.55, 1.55, .12, 1.22, -.4, 50, .1), DEN],
  [v(88.15), O, asks, ...ASK, OFFICE],
  [v(90.1), B, sunn, ...FACE, DEN],
  [v(91.55), O, asks, ...ASK, OFFICE],
  [v(93.1), B, thumbs, ...two(-.03, 1.58, 1.9, -.03, 1.3, -.5, 50, .2), DEN],
  [v(95.85), B, nahi, ...FACE, DEN],
  [v(98.3), O, kaise, ...two(0, 1.42, 1.2, 0, 1.14, -.45, 46, .1), OFFICE],
  [v(99.75), B, main, ...FACE, DEN],
  [v(102.85), B, spray, ...two(.06, 1.58, 1.6, .04, 1.33, -.5, 52, .08), DEN],
  [v(104.2), B, downs, ...two(.12, 1.55, 1.55, .12, 1.2, -.4, 50, .1), DEN],
  [v(105.2), O, closes, ...ASK, OFFICE],
  [v(107.35), B, tears, ...two(0, 1.58, 1.4, 0, 1.24, -.4, 48, .1), DEN],
  [v(108.85), T, unplug, ...two(0, .25, 1.4, 0, -.1, -.1, 46, .1), DEN],
  [v(111.0), K, cv, EYE, 0, HOME],
  [v(115.95), K, invite, EYE, 0, HOME],
  [v(118.95), O, reads, ...two(0, 1.42, 1.55, 0, .86, -.45, 46, .1), OFFICE],
  [v(121.85), J, sips, ...two(.1, 1.58, 1.7, .05, 1.35, 0, 50), EVE],
  [v(123.0), K, rings, EYE, 0, HOME],
  [v(124.45), B, arre, ...PP, DEN],
  [v(127.35), J, listens, ...two(.1, 1.62, 1.2, .1, 1.45, .1, 48, .1), EVE],
  [v(129.1), B, arre, ...PP, DEN],
  [v(131.8), J, laughs, ...two(.1, 1.6, 1.45, .1, 1.35, .1, 48, .1), EVE],
  [v(133.2), B, deal, ...FIRST, DEN],
];
const SUBS = [
  [0, 2.5, '<b>Mohit</b> ne do saal ka<br><b>experience khareeda.</b>'], [2.7, 3.9, '<b>Do hazaar</b> rupaye mein.'], [4.24, 5.4, '"<b>Badhai ho!</b>'], [5.53, 7.4, 'Tum hamare<br><b>best employee</b> the."'], [8.02, 9.0, '<b>Nau</b> mahine se,'], [9.12, 10.6, 'har jagah <b>ek hi</b> baat.'], [10.8, 11.7, '<b>Fresher</b> chahiye.'], [11.88, 13.0, '<b>Experience</b> ke saath.'],
  [13.52, 15.4, 'Pehle hi <b>interview</b> mein,<br>sawaal aaya.'], [15.62, 17.75, '"Wahan <b>lunch</b><br>kitne baje hota tha?"'], [19.16, 20.3, '<b>Do saal</b> ka experience,'], [20.3, 22.1, '<b>do minute</b> bhi nahi chala.'], [22.77, 24.3, 'Mohit paise <b>wapas</b> lene gaya.'], [24.53, 25.45, 'Poori <b>company,</b>'], [25.55, 26.35, '<b>ek kamra</b> thi.'], [26.51, 27.2, 'Ek <b>phone.</b>'], [27.31, 28.1, 'Ek <b>stamp.</b>'],
  [28.37, 29.85, '"<b>Refund</b> nahi hota.'], [30.02, 31.2, '<b>Naukri</b> chahiye?"'], [31.79, 32.75, 'Kaam <b>aasaan</b> tha.'], [32.88, 33.6, '<b>Phone</b> uthao,'], [33.66, 34.45, '<b>jhooth</b> bolo.'], [34.73, 35.95, '"<b>Ravi</b> aapke yahan tha?"'], [36.16, 36.85, '"<b>Ji.</b>'], [36.95, 38.1, '<b>Best employee.</b>"'], [38.51, 41.95, '<b>Nakli</b> company mein, Mohit ki<br>pehli <b>asli naukri</b> thi.'],
  [42.77, 44.35, 'Ab Mohit ko <b>sab</b> aata tha.'], [44.56, 46.45, 'Agle interview mein,<br><b>wahi sawaal</b> aaya.'], [46.73, 47.75, '"<b>Ek baje,</b> madam.'], [47.84, 48.6, '<b>Aloo gobhi.</b>"'], [49.26, 51.0, '<b>Jawab,</b> baad mein aana tha.'], [51.71, 53.6, 'Phir ek din, <b>Ravi</b> wapas aaya.'], [53.81, 54.85, '<b>Naukri</b> mil gayi thi.'], [54.98, 56.6, '<b>Ek hafte</b> mein, chali bhi gayi.'], [56.94, 58.3, '"<b>Letter</b> tha, bhai.'], [58.56, 59.75, '<b>Kaam</b> nahi aata tha."'],
  [61.09, 63.05, 'Usi din Mohit ne woh<br>naukri <b>chhod di.</b>'], [63.21, 64.05, '<b>Bike</b> bechi.'], [64.18, 66.2, 'Aur <b>Jiti AI Academy</b><br>join ki,'], [66.29, 69.2, 'jahan <b>digital marketing</b><br>AI ke saath sikhayi jaati hai.'], [69.82, 71.0, '<b>Juice</b> ki ek dukaan.'], [71.19, 72.55, 'AI ne <b>do ad</b> likhe.'], [72.72, 73.88, 'Mohit ne <b>roz</b> gina,'], [73.98, 75.15, '<b>kaunsa</b> customer laya.'], [75.4, 76.15, 'Ek <b>band</b> kiya.'], [76.36, 78.25, 'Doosra, <b>gyaarah</b> log le aaya.'], [78.55, 79.45, 'Yeh gyaarah,'], [79.53, 80.5, '<b>asli</b> the.'],
  [81.11, 82.25, '<b>Ek mahine</b> baad,'], [82.25, 84.9, 'Mohit deewar se apna<br><b>jhootha letter</b> utaarne gaya.'], [85.36, 86.15, '<b>Phone</b> baja.'], [86.33, 87.0, '<b>Aadat</b> thi.'], [87.12, 88.0, '<b>Haath</b> uth gaya.'], [88.41, 90.1, '"<b>Mohit Verma</b> ne<br>aapke yahan'], [90.1, 91.55, '<b>do saal</b> marketing ki thi?'], [91.74, 93.1, 'Aap <b>haan</b> bol dein,'], [93.1, 94.5, 'toh <b>kal se</b><br>unki joining hai."'], [96.07, 97.0, '"<b>Nahi,</b> madam.'], [97.14, 98.2, '<b>Ek din</b> bhi nahi."'], [98.62, 99.75, '"Aapko <b>kaise</b> pata?"'], [100.89, 102.85, '"Main <b>Mohit</b><br>bol raha hoon."'],
  [104.33, 105.15, '<b>Naukri</b> gayi.'], [105.32, 107.2, 'Woh bhi, jo <b>mili nahi</b> thi.'], [107.77, 108.85, 'Usne <b>letter</b> phaada.'], [108.98, 110.7, 'Aur phone ki <b>taar</b> nikaal di.'], [111.44, 113.2, 'Academy mein <b>nayi CV</b> bani.'], [113.39, 114.1, '<b>Chhoti</b> thi.'], [114.18, 115.9, 'Do ad, <b>gyaarah juice.</b>'], [116.15, 117.5, 'Phir ek <b>hiring partner</b><br>ke saath'], [117.5, 118.85, '<b>interview</b> schedule hua.'], [119.31, 121.5, '<b>Lunch ka time,</b><br>kisi ne nahi poochha.'],
  [122.25, 124.4, 'Shaam ko, <b>Pappu bhai</b><br>ka phone aaya.'], [124.76, 125.6, '"<b>Arre Mohit!</b>'], [125.69, 127.35, 'Apna <b>experience letter</b><br>toh le ja.'], [127.49, 129.1, '<b>Do mahine</b> kaam kiya tha."'], [129.96, 131.8, '"Yeh wala <b>asli</b> hai!"'],
].map(([a, b, s]) => [a < .1 ? 0 : v(a), v(b), s]);
film({ shots: SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { TALL.visible = false; THUMB[0].visible = false; act(t, k); }, ...x]), subs: SUBS, rooms: [B, T, D, O, K, S, J], end: END, lens: .3 });
