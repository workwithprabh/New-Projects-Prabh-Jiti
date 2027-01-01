// "Paanch Sau Ka Note". The camera stands beside Vikas; only screens are seen through his eyes.
// x = seconds in audio/paanch-sau-voice.mp3 (see paanch-sau-map.json); v(x) = seconds in the film.
// The point of the film: a hand puts a 500 rupee note into his purse. The last picture is the same purse from the same side, with 600 in it.
import LIPS from './lips.js';
import { THREE, add, flat, box, ball, clamp, ramp, ease } from '../kit.js';
import { film, V, P2, me, mine, gaze, group, mix, mix3, wave, quad, MORNING, DAY, HOME, OFFICE } from '../look.js';
import { phone, laptop } from '../do-tiffin/world.js';
import { pill } from '../biodata/world.js';
import { vikas, tanu, uncle, owner, crowd, kids, boss, arm, note, purse, tin, envelope, opened, bag, slipper, plate, SLIP, CAL, MONTHS, LETTER, ASK, COUNT, SCR, office, home, close, wedding, shop, bus, road, INDIGO, PINK, SKIN, TSKIN, TEAL, GOLD } from './world.js';
const v = x => x + .3, END = 133.9;
const NIGHT = [1.04, 1.05, 1.07, '#c3ceff', 1.3, 1.2], LAMP = [1.03, 1.05, 1.03, '#ffd9a6', 1.5, 1.2], DULL = [.86, 1.04, 1, '#e3e6ff', 1.5, 1.5], PARTY = [1.08, 1.05, 1.03, '#ffcf9a', 1.9, 1.5];
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13, hop = (t, k = 0, h = .03) => h * Math.abs(wave(t * 6 + k));
const place = (m, pos, rot = [0, 0, 0], s = 1) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); m.scale.setScalar(s); };
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const IDLE = { l: [.29, .74, .1], r: [-.29, .74, .1] }, LAP = { l: [.14, .95, .32], r: [-.14, .95, .32] };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; };
const memo = (tex, st = {}) => s => { const k = JSON.stringify(s); if (st.k !== k) { st.k = k; tex.redraw(s); } }, cal = memo(CAL), months = memo(MONTHS), count = memo(COUNT), slip = memo(SLIP);
const pop = (t, a) => clamp((t - v(a)) * 6, .01, 1);

/* ---------- his phone ---------- */
const HG = mine({ skin: SKIN, sleeve: INDIGO, cuff: '#6d84c9' }), TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]); quad(TALL, .468, .749, SCR, [0, 0, .012]);
function cell(t, s) { room(t, false); H.table.visible = false; SCR.redraw(s); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)], .96); HG({ l: [.226, -.2, .02], r: [-.226, -.2, .02], thumb: [.05, .03, .04] }); }
const EYE = [0, 1.45, .9, 0, 1.4, -.5, 44];

/* ---------- home: one room ---------- */
const H = home(), A = vikas(H), T = tanu(H), P = purse(H), ARM = arm(H, PINK, TSKIN), NV = pill(H, 'Vikas', .36), NT = pill(H, 'Tanu', .36), LET = box(H, [.34, .44, .006], '#fffdf6', [0, 0, 0]), NUM = quad(H, .62, .168, COUNT, [0, 0, 0]), MOB = phone(H), BOX = tin(H), KID = kids(H), SAY = quad(H, .74, .311, ASK, [0, 0, 0]), LAPT = laptop(H), BG = bag(H), LN = note(H);
quad(LET, .33, .424, LETTER, [0, 0, .005]); NUM.renderOrder = SAY.renderOrder = 8; MOB.scale.setScalar(.62);
const hAll = [A, T, P, ARM, NV, NT, LET, NUM, MOB, BOX, ...KID, SAY, LAPT, BG, LN];
function room(t, night, ...show) { only(hAll, ...show); WHITES.forEach(m => m.visible = true); LIDS.forEach(m => m.visible = false); H.time(night); H.table.position.x = 0; H.table.visible = true; H.adoor.rotation.y = 0; }
const WHITES = A.head.children.filter(m => Math.abs(m.position.z - .135) < .001), LIDS = [-1, 1].map(q => add(A.head, new THREE.TorusGeometry(.05, .008, 8, 20, Math.PI), flat('#15151d'), [q * .08, .035, .165], { rot: [0, q * .3, Math.PI], noInk: true }));
const asleep = (t, x = 0) => { WHITES.forEach(m => m.visible = false); LIDS.forEach(m => m.visible = true); H.table.position.x = x; A.g.visible = true; A.pose({ at: [x, .012 * wave(t * 2), -.42], sit: 1, lean: .2, shut: true, brow: .7, head: [.16, 0, .1 + .02 * wave(t * 2)], l: [.2, 1.02, .34], r: [-.2, 1.02, .34] }); }; // at the table, over his papers
function hand(k, gone, p = P) { const y = .075 + .3 * (1 - k) + .055 + .06 + .25 * gone; place(ARM, [p.position.x + .03, p.position.y + y * p.scale.x, p.position.z + .012], [0, 0, 0], .9 * p.scale.x); }
function hook(t) { room(t, true, P, ARM, NV); asleep(t); place(P, [0, .702, .24], [-.1, 0, 0], 1.25); const k = ease(clamp((t + .15) / 1.75)), g = ease(clamp((t - 2.0) / .7)); P.slip(P.a, k); hand(k, g); const dx = .24 * (1 - clamp(k * 1.6)); P.a.position.x = dx; ARM.position.x += dx * 1.25; place(NV, [-.32, 1.02, -.3]); }
function silent(t) { room(t, false, A, MOB, NUM); place(NUM, [0, 1.76, -.5], [0, 0, 0], pop(t, 9.6)); count({ s: '11 mahine' }); const s = t > v(10.9); A.pose({ at: [0, 0, -.5], sit: 1, look: [.05, s ? .1 : -.6], brow: .9, mood: 'sad', shut: wink(t, 1), head: [s ? 0 : .12, 0, s ? .1 : 0], l: [.1, 1.16, .36], r: s ? [-.1, 1.5, .24] : [-.1, 1.14, .36] }); place(MOB, A.near(.02, 1.17, .41), [-.5, Math.PI, 0]); }
function tiptoe(t) { room(t, true, T, NT); asleep(t, -.3); const k = clamp((t - v(11.7)) / 2.3), stop = t > v(14.0); place(NT, [.3, 1.93, .75], [0, 0, 0], t > v(14.1) ? pop(t, 14.1) : .01); T.pose({ at: [mix(-.25, .3, ease(k)), .05 * Math.abs(wave(k * 11)) * (stop ? 0 : 1), .8], yaw: stop ? -.1 : .9, look: stop ? [0, 0] : [-.7, .1], step: stop ? 0 : .35 * wave(k * 11), brow: 1, mood: 'smile', shut: false, head: [0, stop ? 0 : -.4, 0], l: stop ? [.06, 1.5, .24] : [.24, 1.3, .2], r: [-.28, 1.0, .2] }); }
function acting(t) { // she "finds" his purse
  room(t, false, A, T, P); const s = said(t, 15.1, 18.6), kan = t > v(17.5); T.pose({ at: [-.24, 0, .12], yaw: .32, look: kan ? [.7, .15] : [.1 + .6 * (t % 1.6 > 1.1), .1], brow: 1.3, talk: s, mood: t > v(18.56) ? 'smile' : undefined, shut: false, head: [0, .12, .09 * wave(t * 6)], l: kan ? [.2, 1.18 + .05 * wave(t * 11), .38] : [.12, 1.16, .36], r: [-.1, 1.12, .36] });
  place(P, T.near(-.03, 1.15, .42), [-.15, .2, .06 * wave(t * 6)], .95); P.slip(P.a, .72); A.pose({ at: [.36, 0, -.28], yaw: -.35, look: [-.6, -.05], brow: .5, mood: t > v(17.6) ? 'smile' : undefined, shut: wink(t, 2), head: [0, -.15, 0], ...IDLE });
}
function knows(t) { room(t, false, A, P); const m = t > v(19.9), s = clamp((t - v(20.7)) * 3); A.pose({ at: [0, 0, -.1], look: [m ? 0 : .6, m ? -.5 * (1 - s) : .1], brow: .4, mood: 'smile', shut: t > v(20.5) && t < v(20.66), head: [0, m ? 0 : .2, .06 * s], l: [.09, .98, .36], r: [-.09, .98, .36] }); place(P, A.near(0, .97, .42), [-.35, 0, 0], .85); P.slip(P.a, .8); }
function college(t) { room(t, false, A, T, LET); T.pose({ at: [-.2, hop(t, 0, .1), .1], yaw: .12, look: [0, .1], brow: 1.2, mood: 'smile', shut: false, head: [0, 0, .08 * wave(t * 7)], l: [.14, 1.72, .2], r: [-.14, 1.72, .2] }); place(LET, T.near(0, 1.98, .2), [0, 0, .05 * wave(t * 7)], .8); A.pose({ at: [.34, 0, -.25], yaw: -.25, look: [-.5, 0], brow: .7, mood: 'smile', shut: wink(t, 2), head: [0, -.1, 0], l: [.13, 1.3 + .05 * wave(t * 14), .32], r: [-.03, 1.3 - .05 * wave(t * 14), .34] }); }
function farcity(t) { room(t, false, A); const k = on(t, 31.6, 32.0); A.pose({ at: [0, 0, -.1], look: [-.5 * (1 - k), -.3 * k], brow: mix(.6, 1, k), mood: k > .5 ? 'sad' : 'smile', shut: false, head: [.06 * k, 0, 0], ...IDLE }); }
function sees(t) { room(t, true, A, BG); H.table.visible = false; place(BG, [.3, 0, .3], [0, -.3, 0]); const k = on(t, 37.6, 38.3); A.pose({ at: [-.16, 0, -.15], yaw: .25, look: [mix(.1, .45, k), mix(0, -.85, k)], brow: mix(.3, 1, k), mood: k > .5 ? 'sad' : undefined, shut: false, head: [.3 * k, .1 * k, 0], ...IDLE }); }
function sunk(t) { room(t, true, A); H.table.visible = false; const k = on(t, 43.5, 44.1); A.pose({ at: [0, 0, -.1], look: [.2 * (1 - k), -.6 + .5 * k], brow: 1.2, mood: 'sad', shut: t > v(43.2) && t < v(43.38), head: [.14 * (1 - k), 0, 0], l: [.29, .74, .1], r: [-.1, 1.12, .28] }); }
function opens(t) { room(t, true, A, BOX); H.table.visible = false; const k = on(t, 46.5, 47.0), b = on(t, 47.1, 47.9); H.adoor.rotation.y = -1.9 * k; A.pose({ at: [-.58, 0, -.35], yaw: Math.PI + .75 - 3.2 * b, look: [0, -.3], brow: .6, mood: 'sad', shut: false, head: [.1, 0, 0], l: mix3([.2, 1.3, .36], [.18, 1.08, .34], b), r: mix3([-.2, 1.3, .36], [-.18, 1.08, .34], b) }); place(BOX, b > .05 ? A.near(0, 1.02, .44) : [-1.22, 1.15, -1.05], [0, b > .05 ? A.g.rotation.y : 0, 0], b > .05 ? .9 : 1.25); BOX.lid.rotation.x = 0; }
function vows(t) { room(t, true, A, SAY); H.table.visible = false; place(SAY, [.02, 2.08, -.2], [0, 0, .01 * wave(t * 3)], t > v(54.1) ? pop(t, 54.1) : .01); const k = on(t, 54.0, 54.4); A.pose({ at: [0, 0, -.1], look: [.25 * k, .7 * k], brow: mix(.3, -.5, on(t, 54.8, 55.2)), shut: t > v(53.9) && t < v(54.05), head: [-.06 * k, 0, 0], ...IDLE }); }
function tuition(t) { room(t, false, A, ...KID, LN); A.pose({ at: [0, 0, -.55], sit: 1, look: [.5 * wave(t * 2), -.3], brow: .6, mood: 'smile', shut: wink(t, 1), head: [.06, .2 * wave(t * 2), 0], l: [.2, 1.0, .44], r: [-.14, 1.16 + .03 * wave(t * 9), .46] }); KID.forEach((k, i) => k.pose({ at: [[-.66, -.34, .62][i], .05, [.1, .72, .3][i]], yaw: [1.2, 2.5, -1.7][i], look: [0, .1], brow: .5, head: [0, 0, .08 * wave(t * 4 + i)], l: [.2, 1.1, .4], r: i === 2 && t > v(57.2) ? [-.3, 1.75, .1] : [-.16, 1.1, .42] })); place(LN, [.3, .715, .28], [-P2, 0, .3], .8); }
function joins(t) { room(t, true, A, MOB); A.pose({ at: [0, 0, -.5], sit: 1, look: [.1, -.35], brow: .6, mood: 'smile', shut: wink(t, 2), head: [.07, 0, .04 * wave(t * 2.4)], l: [.08, 1.18, .36], r: [-.24, 1.02 + .02 * wave(t * 12), .42] }); place(MOB, A.near(.05, 1.2, .41), [-.5, Math.PI, 0]); }
const ROUND = [[85.6, 0], [90.2, 1], [91.05, 2]];
function mock(t) { // the same question, three evenings
  const i = ROUND.findLastIndex(r => t >= v(r[0])), t0 = ROUND[i][0]; room(t, i !== 1, A, LAPT, SAY); LAPT.position.set(.02, .71, .3); LAPT.rotation.y = Math.PI; const s = said(t, 87.95, 89.72), down = i === 0 && t > v(88.0); place(SAY, [0, 1.87, -.45], [0, 0, .012 * wave(t * 4)], t > v(t0 + .1) ? pop(t, t0 + .1) : .01);
  A.pose({ at: [0, 0, -.52], sit: 1, look: down ? [.5, -.4] : [0, -.1], brow: [1.1, .5, .1][i], mood: s > .05 || i === 1 ? undefined : i === 2 ? 'smile' : 'sad', talk: s || (i && t > v(t0 + .25) ? .35 + .3 * wave(t * 17) : 0) * (i === 2 ? 0 : 1), shut: wink(t, 1), head: [down ? .1 : 0, 0, [.08, .02, 0][i]], l: [.24, 1.0, .4], r: i === 2 ? [-.28, 1.2 + .03 * wave(t * 5), .36] : [-.24, 1.0, .4] });
}
function waiting(t) { room(t, true, A, MOB); A.pose({ at: [0, 0, -.5], sit: 1, look: [0, -.6], brow: .9, mood: 'sad', shut: t > v(112.3) && t < v(112.45), head: [.13, 0, 0], l: [.1, 1.16, .36], r: [-.1, 1.14, .36] }); place(MOB, A.near(0, 1.17, .41), [-.5, Math.PI, 0]); }

/* ---------- close: paper, purse, slippers ---------- */
const C = close(), CP = purse(C), CARM = arm(C, PINK, TSKIN), CC = box(C, [.62, .744, .01], '#fffdf6', [0, 0, 0]), CM = box(C, [.9, 1.062, .01], '#fffdf6', [0, 0, 0]), OLDS = [0, 1].map(i => slipper(C, '#3c5f8f', i === 1)), NEWS = [0, 1].map(() => slipper(C, '#e0708a')), CB = bag(C), CT = tin(C), CN = quad(C, .6, .163, COUNT, [0, 0, 0]), EN = envelope(C), HIS = arm(C, '#e9e9e2', SKIN), HID = arm(C, INDIGO, SKIN), TP = purse(C, TEAL, '#1f625f'), PAPER = box(C, [.34, .258, .002], '#fffdf6', [0, 0, 0]), ONE = note(C), TORN = opened(C);
quad(CC, .62, .744, CAL, [0, 0, .006]); quad(CM, .9, 1.062, MONTHS, [0, 0, .006]); quad(PAPER, .34, .258, SLIP, [0, 0, .002]); CN.renderOrder = 8;
const cAll = [CP, CARM, CC, CM, ...OLDS, ...NEWS, CB, CT, CN, EN, HIS, HID, TP, PAPER, ONE, TORN];
const near = (floor, ...show) => { only(cAll, ...show); C.floor.visible = floor; C.table.visible = !floor; }, grip = (m, p, y, s = .9) => place(m, [p[0] + .03, p[1] + y, p[2] + .01], [0, 0, 0], s);
function monthly(t) { // one month after another, the same hand
  const x = (t - v(2.9)) / .92, i = Math.min(3, Math.floor(x)), f = clamp(x - i); near(false, CP, CARM, CC); cal({ m: 'MAHINA ' + (i + 1), n: 1 }); place(CC, [0, .62, -.42], [-.05, 0, .02 * wave(f * 6) * (1 - f)]); place(CP, [0, 0, .1], [-.1, 0, 0]); const k = ease(clamp(f / .5)), g = ease(clamp((f - .6) / .35)); CP.slip(CP.a, k); grip(CARM, [0, 0, .1], .43 - .3 * k + .35 * g); }
function first1(t) { near(false, CC); cal({ m: 'HAR MAHINE', n: 1, ring: +clamp((t - v(7.5)) / .8).toFixed(2) }); place(CC, [0, .5, -.2], [0, 0, 0], 1 + .03 * on(t, 7.5, 8.3)); }
function hostel(t) { near(false, CM); months({ k: +clamp((t - v(32.7)) / 1.5 * 2, 0, 2).toFixed(2), ring: +on(t, 34.2, 34.7).toFixed(2) }); place(CM, [0, .6, -.3]); }
function tape(t, gold) { near(true, ...OLDS, ...(gold ? [ONE] : [])); place(OLDS[0], [-.09, 0, .02], [0, .15, 0]); place(OLDS[1], [.09, 0, .05], [0, -.12, 0]); if (gold) place(ONE, [0, .07 + .14 * (1 - on(t, 44.3, 44.8)), .2], [-1.1, 0, .05], .9); }
function eleven(t) { near(false, CT, CN); const k = on(t, 48.0, 48.5); place(CT, [0, 0, .1]); CT.lid.rotation.x = -1.9 * k; CT.n.forEach((q, i) => { q.visible = true; q.position.y = .03 + i * .008 + .05 * k * Math.max(0, wave((t - v(48.5)) * 5 - i * .4)) * (t < v(49.4) ? 1 : 0); }); place(CN, [0, .47, -.1], [0, 0, 0], t > v(48.35) ? pop(t, 48.35) : .01); count({ s: t > v(49.9) ? '0 kharch' : '11 note' }); }
function shoes(t) { const k = ease(clamp((t - v(51.9)) / .7)); near(true, ...OLDS, ...NEWS, CC); cal({ m: 'BACHE', n: 3, sub: 'mahine', col: TEAL }); place(CC, [0, .47, -.5]); place(OLDS[0], [-.2, 0, .1], [0, .15, 0]); place(OLDS[1], [-.06, 0, .12], [0, -.1, 0]); place(NEWS[0], [mix(.6, .09, k), 0, .12], [0, .05, 0]); place(NEWS[1], [mix(.75, .22, k), 0, .12], [0, -.1, 0]); }
function keeps(t) { near(false, CT, EN, HID); place(CT, [0, 0, .1]); CT.n.forEach(q => q.visible = false); const k = ease(clamp((t - v(78.9)) / .6)), c = on(t, 79.65, 80.05); CT.lid.rotation.x = -1.9 * (1 - c); place(EN, [0, mix(.42, .07, k), .12], [mix(-.2, -P2 + .2, k), 0, 0], 1.1); place(HID, [.1, mix(.5, .14, k) + .5 * on(t, 79.5, 79.8), .16]); }
function day24(t) { near(false, CC); cal({ m: 'INTERVIEW', n: 24, col: TEAL, sub: '' }); place(CC, [0, .5, -.2], [0, 0, 0], 1 + .02 * wave(t * 3)); }
function still1(t) { near(false, CP, HIS); place(CP, [0, 0, .1], [-.1, 0, 0]); CP.slip(CP.a, .8 + .15 * on(t, 99.6, 100.3)); place(HIS, [.03, .25 + .6 * on(t, 100.4, 100.8) - .045 * on(t, 99.6, 100.3), .12], [0, 0, 0], .9); }
function packed(t) { near(true, CB, CC); place(CB, [0, 0, 0], [0, .15, 0], .95); CB.cloth.visible = t < v(113.75); CB.flap.rotation.x = -1.7 * (1 - on(t, 113.4, 113.85)); cal({ m: 'MAHINA 3', n: 1, ring: 1, sub: 'Kal' }); place(CC, [0, .88, -.5]); }
function hers(t) { near(false, TP, ...(t > v(118.9) ? [PAPER] : [])); place(TP, [0, 0, .1], [-.1, 0, 0]); TP.slip(TP.a, .95 - .15 * on(t, 117.9, 118.3)); if (t > v(118.9)) { const k = ease(clamp((t - v(118.9)) / .7)); slip({ k: 0 }); place(PAPER, [.01, mix(0, .29, k), .1 + .012], [-.1, 0, -.05 * k], .8); } }
function parchi(t) { near(false, PAPER, ONE, TORN); slip({ k: +clamp((t - v(120.1)) / 2.7).toFixed(2) }); place(PAPER, [0, .3, .1], [-.25, 0, -.02], 1.3); place(ONE, [.1, .05, .3], [-.9, 0, -.12], .7); place(TORN, [-.13, .05, .28], [-.9, 0, .14], .75); }

/* ---------- the wedding ---------- */
const W = wedding(), WV = vikas(W), U = uncle(W), PL = plate(W), G1 = tanu(W), W2 = boss(W, '#5b4a7a', '#2b2022'), wAll = [WV, U, PL, G1, W2];
function eats(t) { only(wAll, WV, U, PL); W.bulbs.forEach((b, i) => b.scale.setScalar(.8 + .3 * wave(t * 4 + i))); const ask = said(t, 24.55, 26.4), a = said(t, 27.05, 28.8), come = on(t, 22.9, 23.7), brk = on(t, 28.75, 29.2);
  U.pose({ at: [mix(-1.1, -.27, come), hop(t, 0, .02 * (1 - come)), .02], yaw: .5, step: .3 * wave(t * 8) * (1 - come), look: [.25, 0], brow: ask > .05 ? 1 : .5, mood: ask > .05 ? undefined : 'smile', talk: ask, shut: wink(t, 1), head: [0, .15, .05 * wave(t * 3)], l: [.34, 1.12 + .03 * wave(t * 5), .34], r: [-.2, .9, .25] });
  const gulp = t > v(24.5); WV.pose({ at: [.28, 0, -.02], yaw: -.35, look: [gulp ? -.55 : -.1, gulp && t > v(26.4) && t < v(27) ? -.7 : -.1], brow: gulp ? 1.2 : .4, mood: a > .05 ? undefined : gulp && (t < v(26.9) || brk > .5) ? 'sad' : 'smile', talk: a, shut: t > v(26.6) && t < v(26.75), head: [.05, -.1, 0], l: [.06, 1.06, .36], r: gulp ? [-.24, .98, .32] : [-.1, 1.24 + .08 * wave(t * 5), .32] }); place(PL, WV.near(.05, 1.13, .44)); }

/* ---------- the shop ---------- */
const S = shop(), SV = vikas(S), OW = owner(S), Q = crowd(S), SE = envelope(S), sAll = [SV, OW, ...Q, SE];
function first2(t) { only(sAll, SV, OW); S.poster.visible = false; OW.pose({ at: [-.3, 0, -.25], yaw: .3, look: [.4, 0], brow: .6, mood: 'smile', shut: wink(t, 1), head: [0, .1, .06 * wave(t * 3)], l: [.3, 1.2 + .04 * wave(t * 5), .32], r: [-.29, .74, .1] }); SV.pose({ at: [.32, 0, -.1], yaw: -.35, look: [-.4, .2], brow: .6, mood: 'smile', shut: wink(t, 2), head: [0, -.1, 0], l: [.14, 1.12, .34], r: [-.1, 1.12, .34] }); }
function squint(t) { only(sAll, Q[0]); S.poster.visible = true; const x = t - v(74.2); Q[0].pose({ at: [-.04, 0, -.72 - .1 * ramp(x, .2, .9)], yaw: -2.2, lean: .05 + .12 * ramp(x, .2, .9), look: [0, 0], brow: -.9, shut: false, head: [0, 0, .1 * wave(t * 3)], l: IDLE.l, r: [-.1, 1.5, .26] }); }
function line(t) { only(sAll, ...Q, OW); S.poster.visible = true; const x = t - v(75.25); OW.pose({ at: [.66, 0, -1.0], yaw: -.5, look: [-.3, 0], brow: 1.2, mood: 'smile', shut: false, head: [0, 0, .05 * wave(t * 5)], l: IDLE.l, r: [-.36, 1.4 + .06 * wave(t * 9), .25] }); Q.forEach((p, i) => { const k = ramp(x, .1 * i, .1 * i + .5); p.pose({ at: [mix(-1.6, .3 - .34 * i, k), hop(t, i, .02), -.35 + .22 * i], yaw: .75, look: [.3, .05], step: .3 * (1 - k) * wave(t * 9 + i), brow: .7, mood: i % 2 ? undefined : 'smile', shut: wink(t, i), head: [0, 0, .07 * wave(t * 3 + i)], ...IDLE }); }); }
function gives(t) { only(sAll, SV, OW, SE); S.poster.visible = true; const k = on(t, 77.3, 77.9); OW.pose({ at: [-.3, 0, -.1], yaw: .6, look: [.3, 0], brow: .7, mood: 'smile', shut: false, head: [0, .1, 0], l: mix3([.1, 1.1, .3], [.16, 1.2, .44], k), r: IDLE.r }); SV.pose({ at: [.3, 0, -.06], yaw: -.6, look: [-.3, k > .5 ? -.5 : 0], brow: 1, mood: k > .6 ? 'smile' : undefined, shut: false, head: [.06 * k, -.1, 0], r: mix3([-.29, .8, .12], [-.14, 1.2, .42], k), l: [.24, .8, .12] }); place(SE, [0, 1.19, .4], [-.15, 0, .06], .95); }

/* ---------- the interview ---------- */
const O = office(), SIR = boss(O, '#3f4a63', '#2b2529', { tie: '#9fb7d9', glasses: true }), KV = vikas(O, true), ON = note(O), PAD = box(O, [.27, .008, .37], '#fffdf6', [0, .66, .1]), BIRO = box(O, [.012, .15, .012], '#23409a', [0, 0, 0]), OARM = arm(O, '#e9e9e2', SKIN), oAll = [SIR, KV, ON, PAD, BIRO, OARM]; O.desk.position.set(0, 0, .05);
const seat = o => ({ sit: 1, at: [0, 0, -.5], l: [.2, .98, .4], r: [-.2, .98, .4], shut: false, ...o });
function asks(t) { only(oAll, SIR, KV, PAD, BIRO, ...(t > v(103.3) ? [ON] : [])); const s = said(t, 101.35, 103.1) + said(t, 104.7, 105.4), k = on(t, 103.3, 103.9), stop = t > v(103.7); KV.pose({ sit: 1, at: [-.44, 0, .85], yaw: Math.PI - .3, look: [0, 0], l: [.17, .98, .34], r: [-.17, .98, .34] }); SIR.pose(seat({ at: [.08, 0, -.5], look: stop ? [-.15, t > v(104.6) ? .05 : -.7] : [-.3, 0], brow: stop ? 1.2 : .2, talk: s, shut: !stop && wink(t, 1), head: [stop && t < v(104.6) ? .12 : 0, -.1, 0], r: [-.17, 1.0 + (stop ? .03 : .012 * wave(t * 15)), .42] })); place(BIRO, SIR.near(-.17, 1.04, .44), [-.5, 0, .3]); if (k > 0) place(ON, [mix(-.34, -.04, k), .668, mix(.5, .3, k)], [-P2, 0, -.15], .95); }
function thinks(t) { only(oAll, SIR, ON, PAD, BIRO, OARM); const k = ease(clamp((t - v(103.25)) / .55)), up = on(t, 103.9, 104.3), stop = t > v(103.75); SIR.pose(seat({ at: [.08, 0, -.5], look: [-.1, -.7], head: [.12, 0, 0], r: [-.2, 1.0 + (stop ? .03 : .012 * wave(t * 15)), .42] })); place(BIRO, SIR.near(-.2, 1.04, .44), [-.5, 0, .3]); const p = [mix(.4, -.02, k), .672, mix(.42, .24, k)]; place(ON, p, [-P2, 0, -.1], 1.15); place(OARM, [p[0] + .08 + .4 * up, p[1] + .03 + .1 * up, p[2] + .04 + .3 * up]); }
function tells(t) { only(oAll, KV, ON); const s = said(t, 105.95, 107.1) + said(t, 107.45, 108.4) + said(t, 108.7, 109.9), end = t > v(109.9); KV.pose(seat({ yaw: -.25, look: [0, .05], brow: end ? .3 : .7, mood: end ? 'smile' : undefined, talk: s, shut: t > v(108.5) && t < v(108.64), head: [0, 0, .03 * wave(t * 2)], r: [-.22, 1.04 + .03 * wave(t * 4), .42] })); place(ON, [.02, .668, .1], [-P2, 0, -.08], 1.1); }
function halts(t) { only(oAll, SIR, KV, PAD, BIRO, ON); KV.pose({ sit: 1, at: [-.44, 0, .85], yaw: Math.PI - .3, l: [.17, .98, .34], r: [-.17, .98, .34] }); SIR.pose(seat({ at: [.08, 0, -.5], look: [-.3, .05], brow: 1, mood: 'smile', head: [0, -.1, 0], r: [-.2, .99, .4] })); place(BIRO, [-.02, .672, .12], [P2, 0, .9]); place(ON, [-.04, .668, .3], [-P2, 0, -.15], .95); }

/* ---------- the bus and the road ---------- */
// Tanu leans out of the window: what the bus would hide is not drawn
const B = bus(), BT = tanu(B), BP = purse(B, TEAL, '#1f625f'), BS = box(B, [.2, .152, .002], '#fffdf6', [0, 0, 0]), BN = note(B), bAll = [BT, BP, BS, BN]; quad(BS, .2, .152, SLIP, [0, 0, .002]); quad(BS, .2, .152, SLIP, [0, 0, -.002], { rot: [0, Math.PI, 0] });
function rides(t) { only(bAll, BT, BP); B.view.position.x = -.1 + .004 * wave(t * 30); BT.pose({ at: [.02, .012 * wave(t * 11), -.42], sit: 1, look: [0, -.6], brow: .5, shut: wink(t, 1), head: [.1, 0, 0], l: [.1, 1.05, .36], r: [-.1, 1.05, .36] }); place(BP, BT.near(0, 1.03, .42), [-.35, 0, 0], .85); BP.slip(BP.a, .9 - .3 * on(t, 116.9, 117.5)); }
function weeps(t) { only(bAll, BT, BS, BN); slip({ k: 1 }); const k = on(t, 123.3, 123.9); BT.pose({ at: [.02, .008 * wave(t * 11), -.42], sit: 1, look: [0, mix(-.6, 0, k)], brow: 1, mood: 'smile', shut: false, cry: t - v(122.9) > 0 ? (t - v(122.9)) * .7 + .01 : 0, head: [.08 * (1 - k), 0, .05 * k], l: [.11, 1.06, .36], r: [-.11, 1.06, .36] }); place(BS, BT.near(.08, 1.1, .4), [-.5, 0, .05]); place(BN, BT.near(-.12, 1.08, .4), [-.5, 0, -.1], .8); }
const Y = road(), YV = vikas(Y), YT = tanu(Y), YP = purse(Y), YARM = arm(Y, PINK, TSKIN), YTAB = box(Y, [5, .1, 1.2], '#8a6b4e', [0, .652, .3]), yAll = [YV, YT, YP, YARM, YTAB]; YT.g.children.forEach(m => { if (m.position.y > .7 && m.position.y < .8) m.scale.setScalar(.001); });
function opens2(t) { only(yAll, YV, YP); Y.bus.visible = false; place(Y.stop, [.62, 0, -.6]); const k = on(t, 124.9, 125.4); YV.pose({ at: [-.06, 0, 0], look: [0, mix(.1, -.65, k)], brow: mix(.4, .9, k), mood: k < .5 ? 'sad' : undefined, shut: false, head: [.1 * k, 0, 0], l: [.1, .93, .36], r: [-.1, .93, .36] }); place(YP, YV.near(0, .92, .42), [-.35, 0, 0], .9); YP.slip(YP.a, .97); }
const leans = (t, x, z, o) => YT.pose({ at: [x, .08 + .01 * wave(t * 14), z], look: [-.05, -.05], lean: .08, brow: 1.3, shut: false, head: [0, 0, .07 * wave(t * 7)], l: [.36, 1.62 + .05 * wave(t * 12), .2], r: [-.2, 1.05, .12], ...o });
function window_(t) { only(yAll, YT); place(Y.stop, [-1.5, 0, -2]); place(Y.bus, [.45, .01 * wave(t * 14), -1.1]); const s = said(t, 130.0, 131.3); leans(t, .1, -.48, { talk: s, mood: s > .05 ? undefined : 'smile' }); }
function last(t) { // the first picture again: the same purse, the same side
  only(yAll, YP, YTAB, YT); place(Y.stop, [-1.0, 0, -3.6]); const go = clamp((t - v(131.3)) / 2.3), x = 1.15 * go ** 1.4; place(Y.bus, [-.15 + x, .01 * wave(t * 14), -3.75]); place(YP, [0, .702, .24], [-.1, 0, 0], 1.25); YP.slip(YP.a, .9); YP.slip(YP.b, t < v(127.8) ? .9 : .9 - .3 * on(t, 127.8, 128.3)); leans(t, -.5 + x, -3.13, { mood: 'smile', r: [-.36, 1.6 + .05 * wave(t * 13), .2] });
}

/* ---------- screens ---------- */
const klass = t => cell(t, { step: 'class', now: t, a: on(t, 61.2, 61.6) }), ad = t => cell(t, { step: 'ad', a: on(t, 66.3, 66.9), b: +on(t, 69.3, 70.4).toFixed(2), k: +clamp((t - v(71.3)) / 2.2).toFixed(2) }), cv = t => cell(t, { step: 'cv', a: +clamp((t - v(83.5)) / 1.5).toFixed(2) }), invite = t => cell(t, { step: 'invite', a: on(t, 93.6, 94.0), b: on(t, 95.0, 95.4) });

const g = (...keys) => gaze(v, keys), TOP = [0, 1.2, 1.86, 0, .79, .24, 44], FACE = [0, 1.56, 1.1, 0, 1.44, -.2, 46], SIT = [0, 1.36, .78, 0, 1.2, -.5, 48];
const SHOTS = [
  [0, H, hook, [0, 1.2, 2.0, 0, .78, .24, 44], TOP, NIGHT],
  [v(2.9), C, monthly, [0, .5, 1.5, 0, .42, 0, 44], [0, .5, 1.42, 0, .42, 0, 44], LAMP],
  [v(6.75), C, first1, [0, .4, 1.5, 0, .32, -.2, 44], [0, .4, 1.3, 0, .32, -.2, 44], LAMP],
  [v(9.35), H, silent, [0, 1.5, 1.45, 0, 1.16, -.5, 48], [0, 1.48, 1.3, 0, 1.16, -.5, 48], DULL],
  [v(11.75), H, tiptoe, [0, 1.45, 3.2, 0, 1.2, 0, 48], [.06, 1.5, 2.7, .06, 1.34, .2, 48], NIGHT],
  [v(14.9), H, acting, [.06, 1.5, 2.3, .06, 1.24, 0, 48], [.06, 1.5, 2.1, .06, 1.25, 0, 48], MORNING],
  [v(18.85), H, knows, [0, 1.56, 1.45, 0, 1.3, 0, 46], [0, 1.56, 1.3, 0, 1.31, 0, 46], HOME],
  [v(22.3), W, eats, [0, 1.5, 2.4, 0, 1.25, 0, 48], [0, 1.5, 2.15, 0, 1.27, 0, 48], PARTY],
  [v(26.75), W, eats, [.12, 1.58, 1.45, .24, 1.38, 0, 46], [.14, 1.58, 1.3, .25, 1.39, 0, 46], PARTY],
  [v(29.45), H, college, [.06, 1.55, 2.5, .06, 1.48, 0, 48], [.06, 1.55, 2.3, .06, 1.5, 0, 48], MORNING],
  [v(31.3), H, farcity, FACE, [0, 1.56, 1.0, 0, 1.43, -.1, 46], HOME],
  [v(32.45), C, hostel, [0, .38, 2.4, 0, .17, -.3, 46], [0, .38, 2.28, 0, .18, -.3, 46], DAY],
  [v(36.45), H, sees, [0, 1.35, 3.0, .05, .88, 0, 50], [.02, 1.35, 2.75, .06, .88, 0, 50], NIGHT],
  [v(39.0), C, t => tape(t, false), [0, .66, .72, 0, 0, .12, 44], [0, .56, .62, .015, 0, .12, 44], LAMP],
  [v(42.35), H, sunk, [0, 1.56, 1.25, 0, 1.36, 0, 46], [0, 1.56, 1.1, 0, 1.37, 0, 46], NIGHT],
  [v(44.25), C, t => tape(t, true), [0, .6, .78, 0, .02, .22, 44], [0, .56, .72, 0, .02, .22, 44], LAMP],
  [v(46.2), H, opens, [-.1, 1.62, 1.45, -.85, 1.22, -.7, 50], [-.1, 1.6, 1.4, -.55, 1.2, -.5, 50], LAMP],
  [v(47.95), C, eleven, [0, .74, 1.45, 0, .08, .05, 44], [0, .7, 1.32, 0, .08, .05, 44], LAMP],
  [v(51.35), C, shoes, [0, .72, 1.75, 0, .27, 0, 44], [0, .7, 1.65, 0, .27, 0, 44], LAMP],
  [v(53.7), H, vows, [0, 1.62, 1.95, 0, 1.5, -.2, 48], [0, 1.62, 1.8, 0, 1.5, -.2, 48], NIGHT, LAMP],
  [v(56.1), H, tuition, [.1, 1.75, 3.2, 0, 1.0, 0, 46], [.05, 1.7, 2.95, 0, 1.0, 0, 46], MORNING],
  [v(58.5), H, klass, EYE, EYE, HOME],
  [v(62.2), H, joins, [0, 1.4, 1.2, 0, 1.12, -.5, 48], [0, 1.4, 1.05, 0, 1.12, -.5, 48], LAMP],
  [v(63.85), S, first2, [0, 1.6, 2.7, 0, 1.6, -.3, 50], [0, 1.55, 2.4, 0, 1.5, -.3, 50], DAY],
  [v(66.15), H, ad, EYE, EYE, HOME],
  [v(74.25), S, squint, [-.5, 1.62, 1.5, -.5, 1.34, -1.0, 48], [-.5, 1.62, 1.35, -.5, 1.35, -1.0, 48], DAY],
  [v(75.3), S, line, [-.05, 1.6, 3.4, -.05, 1.4, -.3, 48], [-.05, 1.6, 3.2, -.05, 1.4, -.3, 48], DAY],
  [v(76.55), S, gives, [0, 1.5, 2.3, 0, 1.2, 0, 48], [0, 1.5, 2.1, 0, 1.2, 0, 48], DAY],
  [v(78.8), C, keeps, [0, .74, 1.45, 0, .08, .05, 44], [0, .7, 1.32, 0, .08, .05, 44], LAMP],
  [v(80.55), H, cv, EYE, EYE, HOME],
  [v(85.6), H, mock, [0, 1.5, 1.6, 0, 1.25, -.5, 48], [0, 1.5, 1.48, 0, 1.25, -.5, 48], LAMP],
  [v(90.15), H, mock, [.4, 1.52, 1.5, .02, 1.25, -.5, 48], [.4, 1.52, 1.46, .02, 1.25, -.5, 48], MORNING],
  [v(91.0), H, mock, [-.35, 1.5, 1.5, -.02, 1.24, -.5, 48], [-.35, 1.5, 1.44, -.02, 1.24, -.5, 48], LAMP],
  [v(92.35), H, invite, EYE, EYE, HOME],
  [v(96.5), C, day24, [0, .4, 1.5, 0, .32, -.2, 44], [0, .4, 1.36, 0, .32, -.2, 44], DAY],
  [v(98.5), C, still1, [0, .5, 1.05, 0, .0, .1, 44], [0, .48, .95, 0, .02, .1, 44], DAY],
  [v(101.1), O, asks, [-.1, 1.5, 1.55, .0, 1.15, -.3, 48], [-.06, 1.48, 1.4, .02, 1.16, -.3, 48], OFFICE],
  [v(103.15), O, thinks, [.04, 1.5, .98, .02, .68, .06, 46], [.04, 1.44, .9, .02, .68, .08, 46], OFFICE],
  [v(104.45), O, asks, [.04, 1.4, .9, .07, 1.2, -.5, 48], [.04, 1.4, .82, .07, 1.2, -.5, 48], OFFICE],
  [v(105.7), O, tells, SIT, [0, 1.36, .68, 0, 1.2, -.5, 48], OFFICE],
  [v(107.25), C, t => monthly(v(2.9) + (t - v(107.25)) * 1.3), [0, .5, 1.5, 0, .42, 0, 44], [0, .5, 1.42, 0, .42, 0, 44], LAMP],
  [v(108.6), O, tells, [0, 1.36, .66, 0, 1.22, -.5, 48], [0, 1.36, .58, 0, 1.22, -.5, 48], OFFICE],
  [v(110.1), O, halts, [.02, 1.4, 1.0, .05, 1.12, -.4, 48], [.02, 1.4, .92, .05, 1.12, -.4, 48], OFFICE],
  [v(111.1), H, waiting, [0, 1.44, 1.3, 0, 1.16, -.5, 48], [0, 1.44, 1.15, 0, 1.16, -.5, 48], NIGHT],
  [v(113.1), C, packed, [0, .8, 2.75, 0, .22, -.2, 44], [0, .8, 2.55, 0, .22, -.2, 44], LAMP],
  [v(115.4), B, rides, [0, 1.48, 1.35, 0, 1.1, -.4, 50], [0, 1.46, 1.2, 0, 1.1, -.4, 50], DAY],
  [v(117.75), C, hers, [0, .54, 1.15, 0, .02, .1, 44], [0, .52, 1.08, 0, .03, .1, 44], DAY],
  [v(119.9), C, parchi, [0, .4, 1.3, 0, .17, .1, 44], [0, .4, 1.2, 0, .18, .1, 44], DAY],
  [v(123.1), B, weeps, [0, 1.4, .95, 0, 1.17, -.4, 48], [0, 1.4, .8, 0, 1.18, -.4, 48], MORNING],
  [v(124.3), Y, opens2, [0, 1.58, 1.75, -.03, 1.22, 0, 48], [0, 1.58, 1.6, -.03, 1.22, 0, 48], DAY],
  [v(126.15), C, t => { near(false, CC); cal({ m: 'AAJ', n: 1, ring: +on(t, 126.3, 126.8).toFixed(2) }); place(CC, [0, .5, -.2]); }, [0, .48, 1.4, 0, .42, -.2, 44], [0, .48, 1.28, 0, .42, -.2, 44], DAY],
  [v(127.4), Y, last, [0, 1.2, 2.0, 0, .78, .24, 44], TOP, MORNING],
  [v(129.75), Y, window_, [.18, 1.7, 1.55, .18, 1.42, -.5, 48], [.18, 1.7, 1.4, .18, 1.43, -.5, 48], MORNING],
  [v(131.4), Y, last, TOP, [0, 1.2, 2.0, 0, .78, .24, 44], MORNING],
];
const SUBS = [
  [0, 1.75, 'Vikas ki <b>naukri</b> nahi thi.'], [1.85, 3.1, 'Phir bhi, <b>har mahine,</b>'], [3.1, 5.0, 'uske purse mein<br><b>paanch sau rupaye,</b>'], [5.0, 6.75, '<b>apne aap</b> aa jaate the.'], [6.9, 9.2, 'Hamesha, <b>pehli taareekh</b> ko.'],
  [9.5, 11.7, '<b>Gyaarah mahine</b> se,<br>yahi chal raha tha.'], [11.9, 14.05, 'Note, uski <b>chhoti behen</b><br>rakhti thi.'], [14.2, 14.9, '<b>Tanu.</b>'], [15.15, 17.45, '"Bhaiya! Tumhare purse<br>mein toh <b>paise hain.</b>'], [17.55, 18.8, '<b>Kanjoos!</b>"'],
  [19.1, 20.4, 'Vikas <b>sab jaanta</b> tha.'], [20.58, 22.2, 'Bas, <b>bolta nahi</b> tha.'], [22.55, 24.5, 'Ek shaadi mein,<br><b>uncle</b> ne poochha.'], [24.6, 26.7, '"Itne mahine, <b>kya kiya?</b>"'], [27.1, 29.3, '"Bas... <b>chal raha hai.</b>"'],
  [29.7, 31.3, 'Phir Tanu ka <b>college</b> lag gaya.'], [31.4, 32.45, '<b>Doosre sheher</b> mein.'], [32.65, 34.3, '<b>Teen mahine</b> baad,'], [34.3, 36.3, 'pehli taareekh ko, woh<br><b>hostel</b> ja rahi thi.'],
  [36.7, 38.6, 'Us raat, <b>bag ke paas,</b>'], [38.6, 40.5, 'Vikas ne Tanu ki<br><b>chappal</b> dekhi.'], [40.65, 42.0, '<b>Tape</b> se chipki hui.'], [42.8, 44.3, '<b>Paanch sau</b> kahan se'], [44.3, 46.1, 'bachte the, us raat<br><b>samajh aaya.</b>'],
  [46.45, 48.1, 'Almaari mein <b>ek dabba</b> tha.'], [48.2, 49.3, '<b>Gyaarah note.</b>'], [49.4, 51.2, '<b>Ek bhi</b> kharch nahi kiya tha.'], [51.55, 52.7, '<b>Teen mahine</b> the.'], [52.75, 54.1, 'Tanu ke <b>jaane se pehle,</b>'], [54.1, 56.0, 'us sawaal ka <b>jawab</b><br>dhoondhna tha.'],
  [56.35, 58.5, 'Vikas ne <b>tuition</b> padhakar<br>fees jodi.'], [58.62, 61.0, 'Aur <b>Jiti AI Academy</b> join ki,'], [61.0, 63.7, 'jahan <b>digital marketing</b><br>AI ke saath sikhayi jaati hai.'],
  [64.05, 66.1, 'Pehla kaam, <b>chashme</b><br>ki ek dukaan.'], [66.3, 67.7, '<b>AI</b> ne ad banaya.'], [67.77, 69.0, 'Ekdum <b>saaf.</b>'], [69.12, 71.0, 'Vikas ne use<br><b>dhundhla</b> kar diya.'], [71.2, 72.0, 'Neeche <b>likha,</b>'], [72.03, 74.2, '"<b>Saaf nahi dikha?</b><br>Andar aaiye."'],
  [74.5, 76.5, 'Us hafte, dukaan pe <b>line lagi.</b>'], [76.7, 78.85, 'Dukaan wale ne ek<br><b>band lifaafa</b> diya.'], [79.0, 80.5, 'Vikas ne <b>khola nahi.</b>'], [80.8, 83.4, 'CV mein, <b>gyaarah mahine</b><br>khaali the.'], [83.5, 85.5, 'Ab wahan, <b>ek dukaan</b> thi.'],
  [85.75, 86.8, 'Phir <b>mock interview.</b>'], [86.9, 87.9, '<b>Sawaal wahi.</b>'], [87.95, 90.0, '"Bas... <b>chal raha tha.</b>"'], [90.25, 91.0, '<b>Phir se.</b>'], [91.1, 92.3, '<b>Aur phir se.</b>'], [92.6, 94.5, 'Phir academy ne,<br>ek <b>hiring partner</b> ke saath'], [94.5, 96.5, '<b>interview schedule</b> karwaya.'],
  [96.7, 98.5, 'Us din <b>pehli taareekh</b><br>nahi thi.'], [98.65, 100.95, 'Phir bhi, purse mein<br><b>ek note</b> tha.'], [101.35, 103.15, '"Itne mahine, <b>kya kiya?</b>"'], [104.7, 105.7, '"Yeh <b>kya hai?</b>"'], [105.95, 107.3, '"Meri <b>salary,</b> sir.'], [107.4, 108.6, '<b>Behen</b> deti thi.'], [108.7, 110.1, '<b>Haar nahi</b> maanne ki."'],
  [111.15, 113.0, 'Jawab <b>agle hafte</b> aana tha.'], [113.2, 115.2, 'Tanu ki bus, <b>kal</b> thi.'], [115.55, 117.75, 'Bus mein, Tanu ne<br><b>apna purse</b> khola.'], [117.9, 118.85, '<b>Paanch sau</b> rupaye.'], [118.93, 120.1, 'Aur <b>ek parchi.</b>'], [120.25, 122.0, '"Naye kaam ki<br><b>pehli kamai.</b>'], [122.1, 123.1, 'Tumhari <b>salary.</b>"'],
  [124.35, 126.0, 'Vikas ne bhi<br><b>apna purse</b> khola.'], [126.17, 127.4, '<b>Pehli taareekh</b> thi.'], [127.6, 129.7, 'Is baar,<br><b>chhe sau rupaye</b> the.'], [130.0, 131.6, '<b>"Increment!"</b>'],
].map(([a, b, s]) => [a < .1 ? 0 : v(a), v(b), s]);
film({ shots: SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { TALL.visible = false; act(t, k); }, ...x]), subs: SUBS, rooms: [H, C, W, S, O, B, Y], end: END, lens: .3 });
