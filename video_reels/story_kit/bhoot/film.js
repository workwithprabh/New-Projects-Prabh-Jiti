// "Bhoot". The camera stands beside Ritik; only screens and the view through the mask are seen through his eyes.
// x = seconds in audio/bhoot-voice.mp3 (see bhoot-map.json); v(x) = seconds in the film.
// The point of the film: two hands, three times from the same side: in the ghost house, at the door, in the power cut.
import LIPS from './lips.js';
import { THREE, box, ball, clamp, ramp, limb, flat } from '../kit.js';
import { film, V, P2, me, mine, cam, gaze, mix, mix3, wave, quad, MORNING, DAY, HOME, OFFICE } from '../look.js';
import { laptop } from '../do-tiffin/world.js';
import { pill } from '../biodata/world.js';
import { boss, office, crowd, kids, stairs, thread, ritik, papa, mummy, malik, boy, samosa, phone, grip, near, HOLES, ghosthouse, back, facade, queue, home, lane, SCR, SHEET, SKIN } from './world.js';
const v = x => x + .3, END = 143.6;
const DARK = [1.1, 1.05, 1.06, '#cdbcff', .75, 1.15], SPOT = [1, 1.04, 1.03, '#fff0d0', 1.6, 1.45], MALL = [1.08, 1.04, 1.02, '#fff4e2', 2, 1.75], MOON = [1, 1.05, 1.1, '#b4c8ff', 1.3, 1.1], DIM = [1.05, 1.08, 1, '#7fa2ff', .95, .62], GOLDEN = [1.05, 1.0, 1.05, '#ffdca0', 2.2, 1.9];
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13, hop = (t, k = 0, h = .03) => h * Math.abs(wave(t * 6 + k));
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const IDLE = { l: [.29, .74, .1], r: [-.29, .74, .1] }, LAPS = { l: [.13, .98, .3], r: [-.13, .98, .3] };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; };
const both = (p, l, r) => { if (l) p.hand('l', reach(p, 'l', l)); if (r) p.hand('r', reach(p, 'r', r)); };

/* ---------- screens, and the view through the mask ---------- */
const HG = mine({ skin: SKIN, sleeve: '#6f93c4', cuff: '#8fb0dc' }), HS = mine({ skin: SKIN, sleeve: SHEET, cuff: '#dcd8ea' }), TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]), TIE = thread(me, .062), EYES = quad(me, .72, 1.28, HOLES, [0, 0, 0]); quad(TALL, .468, .749, SCR, [0, 0, .012]); EYES.renderOrder = 20; EYES.material.depthTest = false; TIE.position.set(-.262, -.27, .075); TIE.rotation.set(-.35, 0, -.4);
const meAll = me.children.filter(m => m !== TALL && m !== TIE && m !== EYES), nG = meAll.length / 2;
function cell_(t, s, ghost = false) { SCR.redraw(s); EYES.visible = false; meAll.forEach((m, i) => m.visible = (i >= nG) === ghost); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)]); TALL.scale.setScalar(.96); TIE.visible = true; (ghost ? HS : HG)({ l: [.226, -.2, .02], r: [-.226, -.2, .02], thumb: [.05, .03, .04] }); }
function holes(t) { me.visible = true; me.position.set(.004 * wave(t * 2.1), .006 * wave(t * 1.7), -.5 / Math.tan(cam.fov * Math.PI / 360)); me.scale.setScalar(1); me.rotation.z = .01 * wave(t * 1.3); me.children.forEach(m => m.visible = m === EYES); EYES.scale.y = 1; }

/* ---------- two hands ---------- */
const C = near(), GS = grip(C, SHEET), GW = grip(C, '#f7f7f2'), GB = grip(C, '#6f93c4');
const hands_ = (t, n, k, shake, rub = 0) => { C.mode(n); [GS, GW, GB].forEach((m, i) => m.visible = i === n); return [GS, GW, GB][n].pose(k, shake, rub, t); };
function grabs(t) { hands_(t, 0, on(t, 79.3, 80.25), t < v(82) ? .0012 + .0012 * on(t, 80.2) : .0036, clamp((t - v(81.2)) / 1.6)); }
function grabs2(t) { const k = t > v(119); hands_(t, 1, k ? 1 : on(t, 115.55, 116.1), k ? .0012 : .0036 * (1 - .5 * on(t, 116.1)), k ? clamp((t - v(119.25)) / 1.3) : 0); }
function flash(t) { hands_(t, 0, 1, .003, clamp((t - v(120)) / .9)); }
function last(t) { const a = on(t, 139.5, 140.5); hands_(t, 2, 1, 0, 0); GB.a.position.x += .34 * (1 - a); GB.a.position.y += -.05 * (1 - a); GB.b.position.set(-.012, .034 + .035 * (1 - a), 0); GB.f.forEach(f => f.rotation.x = -.75 * (1 - a)); GB.th.rotation.z = .28 * (1 - on(t, 140.5, 140.9)) + .1 * wave(Math.max(0, t - v(141)) * 5); }

/* ---------- inside the ghost house ---------- */
const B = ghosthouse(), G = ritik(B, { ghost: true }), P = papa(B), M = mummy(B), VS = crowd(B), VK = kids(B), NAME = pill(B, 'RITIK', .5), SAM = samosa(B), bAll = [G, P, M, ...VS, ...VK, NAME, SAM];
const ghost = (t, o = {}, peep = [0, 0], up = 0, boo = 0) => { G.mask(up); G.peep(peep[0], peep[1], o.shut ?? wink(t, 2), o.wide); G.boo(boo); G.tip.visible = true; return G.pose({ look: [0, 0], ...IDLE, ...o }); };
const BOO = { l: [.4, 1.62, .22], r: [-.4, 1.62, .22] };
function jump(t) { only(bAll, G, NAME); B.exit(false); const k = clamp(t / .5), up = on(t, .75, 1.2), j = Math.max(0, 1 - Math.abs(t - .3) / .32); ghost(t, { at: [0, .1 * j, mix(-1.3, 0, 1 - (1 - k) ** 3)], lean: .12 * (1 - up), l: mix3([.42, 1.66, .25 + .04 * wave(t * 30)], [.3, .9, .2], up), r: mix3([-.42, 1.66, .25 + .04 * wave(t * 27)], [-.34, 1.56, .28], up), look: [0, 0], brow: .6, mood: 'smile', shut: false, wide: 1.2 }, [0, 0], up, 1 - up); G.tip.visible = false; place(NAME, [0, 2.13, -.2]); NAME.visible = t > .2; }
function bite(t) { only(bAll, G, NAME, SAM); B.exit(false); const c = on(t, 1.72, 1.95) * (1 - on(t, 2.15, 2.35)), ch = t > v(1.95) ? .3 * Math.abs(wave(t * 11)) : 0; ghost(t, { at: [0, 0, 0], look: [.35 * (1 - c), .1], brow: .5, mood: ch || c > .3 ? undefined : 'smile', talk: c > .3 && t < v(2) ? .9 : ch, l: [.3, .9, .2], r: mix3([-.26, 1.3, .36], [-.07, 1.35, .33], c), shut: false, head: [.04 * c, 0, 0] }, [0, 0], 1); place(SAM, G.near(...mix3([-.25, 1.4, .37], [-.04, 1.45, .33], c)), [-.1, .4, -.12 * c]); G.tip.visible = false; place(NAME, [0, 2.13, -.2]); SAM.bit.visible = t > v(2.1); }
const chat = t => cell_(t, { step: 'chat', k: clamp((t - v(2.9)) / 1.1) }, true);
const bored = (t, i, x, z, yaw, o) => VS[i].pose({ at: [x, 0, z], yaw, look: [0, -.5], brow: 0, shut: wink(t, i), ...IDLE, ...o });
function boo0(t) { only(bAll, G, VS[0], VS[2]); B.exit(false); const k = on(t, 9.8, 9.95) * (1 - on(t, 10.5, 10.9)); ghost(t, { at: [.27, hop(t, 0, .05 * k), -.35], yaw: -.25, lean: .08 * k, l: mix3(IDLE.l, [.38, 1.6, .2], k), r: mix3(IDLE.r, [-.3, 1.62, -.12], k) }, [-.6, 0], 0, k); bored(t, 0, -.4, -.15, .9, { look: [.6 * k, 0], brow: -.2, l: [.1, 1.15, .32], r: [-.1, 1.15, .32] }); bored(t, 2, -.5, -1.2, .7, { look: [.6, 0], mood: k > .3 ? 'smile' : undefined, r: [-.05, 1.44, .3] }); }
function daily(t) { only(bAll, G, VS[1], VS[3]); B.exit(false); const k = on(t, 26.7, 26.95), y = .06 * Math.max(0, wave((t - v(26.7)) * 9)) * (1 - on(t, 27.6)); ghost(t, { at: [-.28, y, mix(-1.1, -.35, k)], yaw: .35, lean: .1, ...BOO, wide: 1.2, shut: false }, [.4, 0], 0, 1); [[1, .36, -.2], [3, .62, -1.0]].forEach(([i, x, z]) => bored(t, i, x + .1 * k, z, -.5, { lean: -.16 * k, look: [-.5, .2], brow: 1.3, talk: .8 * k, shut: false, l: mix3(IDLE.l, [.26, 1.5, .2], k), r: mix3(IDLE.r, [-.26, 1.5, .2], k) })); }
function watch(t) { only(bAll, G); B.exit(false); const a = wave((t - v(48.2)) * 2.4); ghost(t, { at: [0, 0, -.5], yaw: .25 * a, head: [0, .25 * a, .05 * a], l: [.1, 1.2, .3], r: [-.05, 1.3, .32], shut: wink(t, 1) }, [a, 0]); }
function walkers(t) { only(bAll, VS[0], VS[2], VS[1]); B.exit(false); holes(t); [[0, -.35, 0], [2, .32, .5], [1, 0, 1.5]].forEach(([i, x, d]) => { const k = (t - v(50.8)) / 2.1, s = t * 6 + i; VS[i].pose({ at: [x, hop(t, i, .015), mix(-2.7, -.9, k) - d], yaw: 0, step: .3 * wave(s), look: [.7 * wave(t * 2 + i), .1], brow: .9, mood: undefined, shut: wink(t, i), l: [.3, .85, .15 * wave(s)], r: [-.3, .85, -.15 * wave(s)] }); }); }
function yelps(t) { only(bAll, VS[0], VS[1]); B.exit(false); const k = on(t, 53.5, 53.65) * (1 - on(t, 53.9, 54.2)); [[0, -.3, .3], [1, .32, -.3]].forEach(([i, x, yaw]) => VS[i].pose({ at: [x, 0, -.4], yaw, look: [.3 * wave(t * 3), .1], brow: .7, talk: i ? 0 : .45 * k, mood: undefined, shut: false, ...IDLE })); }
// three pairs, each finds a hand
const PAIRS = [[VS[0], VS[3], 1], [VS[2], VS[1], 1], [VK[0], VK[2], .66]];
function pairs(t) { const n = clamp(Math.floor((t - v(54.55)) / .72), 0, 2), x = t - v(54.55) - .72 * n, [a, b, s] = PAIRS[n], k = ramp(x, .1, .34); only(bAll, a, b); B.exit(false); a.pose({ at: [-.36 * s - .02, 0, -.3], yaw: .15, look: [.5 * wave(t * 4), .2], brow: 1.2, shut: false, mood: 'sad', ...IDLE }); b.pose({ at: [.36 * s + .02, 0, -.3], yaw: -.15, look: [-.5 * wave(t * 4), .2], brow: 1.2, shut: false, mood: 'sad', ...IDLE }); const y = .98 * s; both(a, mix3([-.1 * s, y - .1, -.15], [-.01, y, -.08], k)); both(b, null, mix3([.1 * s, y - .1, -.15], [.03, y + .01, -.06], k)); }
function hides(t) { // no place to hide: thin air, then behind his own hands
  only(bAll, G); B.exit(false); const x = t - v(71.05), a = x < .45 ? -1 : x < .9 ? 1 : 0, k = x < .45 ? ramp(x, 0, .2) : x < .9 ? ramp(x, .45, .65) : ramp(x, .95, 1.15); ghost(t, { at: [a * .26 * k, hop(t * 2, 0, .05), -.5], yaw: a * .6 * k, shut: false, wide: 1.25, step: .2 * wave(t * 20), l: a ? [.36, 1.35, .25] : mix3([.36, 1.35, .25], [.09, 1.64, .33], k), r: a ? [-.36, 1.35, .25] : mix3([-.36, 1.35, .25], [-.09, 1.64, .33], k) }, [a, .2], 0, .4); }
function enter(t) { only(bAll, P, M); B.exit(false); const k = (t - v(72.8)) / 1.7, s = t * 6; M.pose({ at: [.22, hop(t, 0, .012), mix(-1.7, -.5, k)], step: .25 * wave(s), look: [.5 * wave(t * 2), .1], brow: .9, mood: 'smile', shut: wink(t), l: [.3, .9, .1], r: [-.14, 1.15, .34] }); P.pose({ at: [-.36, hop(t, 1, .012), mix(-2.2, -1.05, k)], step: .22 * wave(s + 1), look: [-.6 * wave(t * 2.6), .2], brow: 1.2, mood: 'sad', shut: false, head: [0, .25 * wave(t * 1.7), 0], l: [.22, 1.1, .32], r: [-.22, 1.1, .32] }); }
function ahead(t) { only(bAll, P, M); B.exit(false); const k = on(t, 74.35, 75.5); M.pose({ at: [mix(.25, .6, k), 0, mix(-.5, .9, k)], step: .3 * wave(t * 7), look: [.2, 0], brow: .6, mood: 'smile', shut: false, ...IDLE }); P.pose({ at: [-.2, 0, -.75], look: [mix(.6, -.4, on(t, 75.3)), 0], brow: 1.3, mood: 'sad', shut: false, head: [0, .2, 0], l: mix3([.22, 1.1, .32], [.3, 1.2, .42], k), r: [-.22, 1.1, .32] }); }
function soft(t) { only(bAll, G, P); B.exit(false); const s = said(t, 75.95, 76.6); ghost(t, { at: [.3, 0, -.62], yaw: -.45, shut: false, head: [.08, 0, .06], l: [.3, 1.05, .28], r: [-.28, 1.1, .3] }, [-.8, .1], 0, s); P.pose({ at: [-.32, 0, -.55], yaw: .25, look: [mix(0, .6, on(t, 76.1, 76.3)), 0], brow: 1.4, mood: 'sad', shut: false, lean: -.07 * on(t, 76.1, 76.3), head: [0, .1, 0], l: [.24, 1.15, .32], r: [-.22, 1.1, .32] }); }
function shuts(t) { only(bAll, P); B.exit(false); const k = on(t, 77.5, 77.7); P.pose({ at: [0, 0, -.5], look: [.2, 0], brow: mix(1.3, -.5, k), mood: 'sad', shut: k > .5, head: [.1 * k, 0, 0], l: [.2, 1.24, .34], r: [-.2, 1.24, .34] }); }
function gropes(t) { only(bAll, P, G); B.exit(false); const k = on(t, 78.6, 79.6); ghost(t, { at: [.42, 0, -.62], yaw: -.35, shut: false, r: [-.27, .92, .2] }, [-.6, -1]); P.pose({ at: [-.42, 0, -.55], yaw: .2, look: [0, 0], brow: -.4, mood: 'sad', shut: true, head: [.06, -.15, 0], r: [-.2, 1.2, .3] }); both(P, mix3([-.12, 1.1, -.2], G.near(-.33 + .07 * wave(t * 5), .98, .24), k)); }
const HOLD = (t, o = {}, peep = [-.7, -.3], q = {}) => { only(bAll, P, G); const at = [0, 1.08, -.28], j = .006; ghost(t, { at: [.36, 0, -.55], yaw: -.25, shut: false, ...o }, peep); P.pose({ at: [-.36, 0, -.55], yaw: .2, look: [0, 0], brow: -.3, mood: 'sad', shut: true, r: [-.2, 1.1, .3], ...q }); const h = [at[0] + j * wave(t * 47), at[1] + j * wave(t * 61), at[2]]; both(G, null, h); both(P, [h[0] - .03, h[1] + .035, h[2] + .02]); };
const trembles = t => HOLD(t, {}, [-.5, -1]);
function daro(t) { const s = said(t, 84.65, 87.05); HOLD(t, {}, [-1, .2], { talk: s, mood: s > .05 ? undefined : 'smile', brow: .3, head: [0, .25, .03 * wave(t * 2)] }); }
const gazes = t => HOLD(t, { head: [0, -.2, .05] }, [-1, 0], { mood: 'smile', brow: .2 });
function away(t) { // from behind, towards the light. The same picture with a small boy comes next
  only(bAll, P, G); B.exit(true); const k = (t - v(87.85)) / 4, z = mix(-.9, -2.3, k), s = t * 5; ghost(t, { at: [.3, hop(t, 0, .01), z], yaw: Math.PI, step: .16 * wave(s), head: [0, .5, 0] }, [1, 0]); P.pose({ at: [-.3, hop(t, 1, .01), z], yaw: Math.PI, step: .16 * wave(s + .6), shut: true, mood: 'smile', ...IDLE }); const h = [0, .98, z - .03]; both(G, h); both(P, null, [-.03, 1.0, z - .05]); }
function thanks(t) { only(bAll, P, G); B.exit(true); const s = said(t, 92.6, 93.85), k = on(t, 92.1, 92.35); ghost(t, { at: [.4, 0, -2.3], yaw: -.6, shut: false, head: [0, -.1, 0], r: [-.2, 1.2, .25] }, [-.9, .1]); P.pose({ at: [-.29, 0, -2.25], yaw: .55, look: [.5 * k, 0], brow: .8, talk: s, mood: s > .05 ? undefined : 'smile', shut: k < .5, head: [.22 * on(t, 93.1, 93.4) * (1 - on(t, 93.6, 93.9)), 0, 0], r: mix3([-.2, 1.0, .3], [-.44, 1.5 + .03 * wave(t * 9), .25], on(t, 92.5, 92.9)) }); }

/* ---------- long ago ---------- */
const L = lane(), LP = papa(L), KID = boy(L); function school(t) { const k = (t - v(89.55)) / 2.3, z = mix(-.8, -1.8, k), s = t * 5; KID.pose({ at: [.28, hop(t * 1.3, 0, .05), z], yaw: Math.PI, step: .3 * wave(s * 1.4), head: [-.1, .5, 0], ...IDLE }); LP.pose({ at: [-.22, 0, z], yaw: Math.PI, step: .18 * wave(s), head: [.05, -.5, 0], mood: 'smile', ...IDLE }); const h = [.06, .74, z - .02]; both(LP, null, h); both(KID, null, null); KID.hand('l', KID.to([.1, .71, z - .02])); }

/* ---------- behind the scenes ---------- */
const K = back(), KG = ritik(K, { ghost: true }), KR = ritik(K), LAP = laptop(K), KF = phone(K), HUNG = ritik(K, { ghost: true }), kAll = [KG, KR, LAP, KF]; HUNG.g.visible = false; const MASK = HUNG.face.clone(); K.add(MASK); MASK.scale.setScalar(1.05); const KSAM = samosa(K);
const hang = (...w) => { only([...kAll, KSAM], ...w); K.table.visible = w.includes(LAP); place(MASK, [-.3, 2.02, -1.3], [0, 0, 0]); MASK.visible = !w.includes(KG); };
function nail(t) { hang(); }
function year(t) { hang(KG, KF); KG.mask(1); KG.pose({ at: [0, -.05, -.45], sit: 1, look: [0, -.6], brow: .9, mood: 'sad', shut: wink(t, 1), head: [.1, 0, 0], l: [.12, 1.2, .36], r: [-.06, 1.16, .36] }); place(KF, KG.near(.03, 1.26, .4), [-.5, Math.PI, 0]); }
const jobs = t => cell_(t, { step: 'jobs', k: 1 + Math.floor(clamp((t - v(11.0)) / 1.3) * 8.99) }, true);
function joins(t) { hang(KR, LAP); place(LAP, [0, .7, .12], [0, Math.PI, 0]); KR.pose({ at: [0, 0, -.5], sit: 1, look: [0, -.4], brow: .8, mood: 'smile', shut: wink(t, 2), head: [.05, 0, 0], l: [.18, 1.06, .5], r: [-.18, 1.06 + .012 * wave(t * 15), .5] }); }
const klass = t => cell_(t, { step: 'class', now: t, a: on(t, 42.3, 42.7) }), task = t => cell_(t, { step: 'task', a: on(t, 46.3, 46.6) });
const ai = t => cell_(t, { step: 'ai', k: clamp((t - v(56.65)) / 1.2), a: on(t, 57.95, 58.1) }), ten = t => cell_(t, { step: 'ten', k: clamp((t - v(58.5)) / 1.1) * 10.5, a: clamp((t - v(60.15)) / .8), b: on(t, 60.9, 61.1) }), cv = t => cell_(t, { step: 'cv', a: clamp((t - v(98.75)) / 1.1) });
const mock = t => cell_(t, { step: 'mock', now: t, b: t > v(104.8) ? 1 : 0 }), invite = t => cell_(t, { step: 'invite', a: on(t, 108.3, 108.6), b: on(t, 109.3, 109.6) });
function scared(t) { hang(KG, LAP); place(LAP, [0, .7, .12], [0, Math.PI, 0]); const j = .004 * wave(t * 50); KG.mask(1); KG.peep(); KG.pose({ at: [0, 0, -.5], sit: 1, look: [.5 * wave(t * 5), -.2], brow: 1.4, mood: 'sad', shut: false, head: [j * 4, 0, j * 4], l: [.14, 1.2 + j, .36], r: [-.14, 1.2 - j, .36] }); }
function wears(t) { hang(KG, LAP); place(LAP, [0, .7, .12], [0, Math.PI, 0]); const k = on(t, 103.5, 104.0); KG.mask(1 - k); KG.peep(0, -.2, wink(t, 2)); KG.boo(0); KG.pose({ at: [0, 0, -.5], sit: 1, look: [0, -.2], brow: .8, mood: 'sad', shut: false, l: mix3([.16, 1.78, .18], [.2, 1.08, .46], on(t, 104.1, 104.4)), r: mix3([-.16, 1.78, .18], [-.2, 1.08, .46], on(t, 104.1, 104.4)) }); }
function bare(t) { hang(KG, LAP); place(LAP, [0, .7, .12], [0, Math.PI, 0]); const k = on(t, 106.15, 106.6); KG.mask(k); KG.peep(0, 0, false); KG.pose({ at: [0, 0, -.5], sit: 1, look: [0, 0], brow: .5, mood: 'smile', shut: false, head: [0, 0, .04 * wave(t * 3)], l: mix3([.18, 1.68, .28], [.3, 1.2, .36], on(t, 106.6, 106.9)), r: mix3([-.18, 1.68, .28], [-.24, 1.3 + .04 * wave(t * 5), .36], on(t, 106.6, 106.9)) }); }

/* ---------- the mall ---------- */
const F = facade(), FM = malik(F), FG = ritik(F, { ghost: true }), FC = crowd(F), FK = kids(F), fAll = [FM, FG, ...FC, ...FK];
const pass = (t, p, i, d, z) => { const k = ((t * .45 + i * .37) % 1), s = t * 6 + i; p.pose({ at: [mix(-1.5, 1.5, k) * d, hop(t, i, .012), z], yaw: d * P2, step: .35 * wave(s), look: [0, 0], brow: .1, shut: wink(t, i), l: [.28, .85, .18 * wave(s)], r: [-.28, .85, -.18 * wave(s)] }); };
function mall(t) { only(fAll, FC[0], FC[2]); F.ad(0); F.say(''); pass(t, FC[0], 0, 1, .9); pass(t, FC[2], 1, -1, 1.5); }
function laugh(t) { only(fAll, FM, FG, FK[0]); F.ad(0); F.say(''); const s = said(t, 33.6, 34.75), pat = Math.abs(wave(t * 7)); FG.mask(0); FG.boo(.5); FG.peep(.3, -1, wink(t, 2)); FG.pose({ at: [.34, -.42, -.5], yaw: -.15, head: [.1, 0, .06 * pat], l: [.34, .95, .25], r: [-.3, .9, .28] }); FK[0].pose({ at: [-.1, hop(t, 0, .03), -.22], yaw: .3, look: [.5, .2], brow: .9, mood: undefined, talk: .75, shut: pat > .8, head: [-.12, .3, 0], l: [.48, 1.5 + .1 * pat, .1], r: [-.2, 1.0, .25] }); FM.pose({ at: [-.5, 0, -1.0], yaw: .35, look: [.6, -.4], brow: -1, talk: s, mood: s > .05 ? undefined : 'sad', shut: false, l: [.45, 1.25, .3], r: [-.45, 1.45 + .04 * wave(t * 8), .22] }); }
function empty(t) { only(fAll, FM); F.ad(0); F.say(''); const s = said(t, 34.95, 37.0); FM.pose({ at: [-.42, 0, -.55], look: [wave(t * 2.2), -.1], brow: -.8, talk: s, mood: s > .05 ? undefined : 'sad', shut: false, head: [0, .3 * wave(t * 2.2), 0], l: [.5, 1.2, .25], r: [-.5, 1.2, .25] }); }
function band(t) { only(fAll, FM); F.ad(0); F.say('BAND?'); const s = said(t, 37.05, 38.2); FM.pose({ at: [.28, 0, -.8], yaw: -.3, look: [.1, 0], brow: -1, talk: s, mood: s > .05 ? undefined : 'sad', shut: false, l: [.3, .9, .2], r: [-.45, 1.58, -.02] }); }
function poster(t) { only(fAll, FC[0], FC[2]); F.ad(1); F.say(''); const k = on(t, 61.9, 62.4); FC[0].pose({ at: [.2, 0, -.95], yaw: 2.5, look: [0, .2], brow: .8, mood: 'smile', shut: false, head: [0, -.5 * k, 0], ...IDLE }); FC[2].pose({ at: [1.36, 0, -.95], yaw: -2.5, look: [0, .2], brow: .8, mood: 'smile', shut: false, head: [0, .5 * k, 0], ...IDLE }); const y = .86; both(FC[0], null, mix3([.5, .74, -.9], [.75, y, -.95], k)); both(FC[2], mix3([1.06, .74, -.9], [.81, y, -.93], k)); }
function saved(t) { const Q = [FC[0], FC[2], FC[1], FC[3]]; Q.pop(); only(fAll, FM, ...Q); F.ad(1); F.say('FULL'); Q.forEach((p, i) => p.pose({ at: [-.55 + .3 * (i % 2), hop(t, i, .015), -.5 + .46 * i], yaw: Math.PI, look: [0, 0], head: [0, .4 * wave(t * 1.5 + i), 0], ...IDLE })); FM.pose({ at: [.55, hop(t * 1.4, 0, .05), -.5], yaw: -.2, look: [-.3, 0], brow: .9, mood: 'smile', shut: wink(t, 1), l: [.42, 1.66, .2], r: [-.42, 1.66, .2] }); }

/* ---------- the queue, back to the escalator ---------- */
const Q = queue(), QA = [...crowd(Q), ...crowd(Q), ...crowd(Q)], QK = kids(Q), QP = papa(Q), QM = mummy(Q), QF = phone(Q), QG = ritik(Q, { ghost: true }), TIP = ['#6f93c4', '#a86f9a', '#c9b48a', '#6c9a72', '#c77f8c', '#8a93b5', '#d98a6a', '#7cb5b8'];
QA.forEach((p, i) => i > 3 && p.g.traverse(m => m.isMesh && m.material.color && m.userData.id > .1 && ['c7653a', '7a9cc4', 'd2a5c0', '9fae6a'].includes(m.material.color.getHexString()) && (m.material = m.material.clone(), m.material.color.set(TIP[i - 4]))));
function line_(t, skip = 0) { QA.forEach((p, i) => { const z = -.55 - i * .58, x = (i % 2 ? .27 : -.27) + .1 * wave(i * 2.3); p.g.visible = i >= skip; if (i >= skip) p.pose({ at: i < 10 ? [x, hop(t, i, .012), z] : [.55 + .22 * (i % 2 ? 1 : -1), .55 + .25 * (i - 10) - .0 * t, -8.9 - .35 * (i - 10)], yaw: .1 * wave(i), look: [.4 * wave(t * 1.3 + i), 0], brow: .6, mood: 'smile', shut: wink(t, i), head: [0, .3 * wave(t * .9 + i * 2), 0], ...IDLE }); }); QK.forEach((p, i) => p.pose({ at: [[-.62, .66, -.7][i], hop(t * 1.3, i, .05), [-1.1, -2.2, -3.6][i]], look: [0, .3], brow: .8, mood: 'smile', shut: wink(t, i), ...IDLE })); }
function long(t) { Q.curtain.visible = QP.g.visible = QM.g.visible = QF.visible = QG.g.visible = false; line_(t); }
function parents(t) { line_(t, 2); QK[0].g.visible = false; QG.g.visible = Q.curtain.visible = false; const z = -.62; QM.pose({ at: [-.27, hop(t, 0, .01), z], yaw: .12, look: [.1, t < v(68.8) ? -.5 : 0], brow: .8, mood: 'smile', shut: wink(t, 1), head: [.06, .1, 0], l: [.14, 1.14, .36], r: [-.05, 1.1, .36] }); place(QF, QM.near(.05, 1.22, .42), [-.5, Math.PI, 0]); QP.pose({ at: [.3, 0, z - .05], yaw: -.15, look: [.3 * wave(t * 2.2), .5], brow: 1.1, mood: 'sad', shut: wink(t, 2), head: [-.08, .2 * wave(t * 1.3), 0], l: [.06, 1.1, .3], r: [-.06, 1.1, .3] }); }
const mad = t => cell_(t, { step: 'ad' });
function peeks(t) { parents(t); QA.slice(0, 6).forEach(p => p.g.visible = false); Q.curtain.visible = true; QM.g.position.x = -.42; QP.g.position.x = .08; QM.g.updateWorldMatrix(true, true); place(QF, QM.near(.05, 1.22, .42), [-.5, Math.PI, 0]); const k = on(t, 69.85, 70.15); QG.mask(0); QG.peep(-.9, .1, t > v(70.35) && t < v(70.5), 1.3); QG.boo(.8 * k); QG.pose({ at: [mix(1.0, .53, k), 0, .28], yaw: -.75, lean: 0, head: [0, -.1, -.1], l: [.1, 1.3, .3], r: [-.1, 1.35, .3] }); }

/* ---------- home ---------- */
const H = home(), HP = papa(H), HM = mummy(H), HR = ritik(H), HB = ritik(H, { best: true }), HF = phone(H), STAT = pill(H, 'Jawab: baaki', .62), hAll = [HP, HM, HR, HB, HF, STAT];
const eat = (t, k) => ({ l: [.2, 1.02, .34], r: mix3([-.12, 1.06, .42], [-.06, 1.44, .28], Math.max(0, wave(t * 1.6 + k)) ** 3) });
function table(t, a = {}, b = {}, day = false) { only(hAll, HP, HM, HR); H.table.visible = true; H.time(day, true); H.open(0); HP.pose({ at: [-.46, 0, -.28], yaw: .3, sit: 1, look: [0, -.4], brow: .1, shut: wink(t, 1), ...eat(t, 0), ...a }); HR.pose({ at: [.46, 0, -.28], yaw: -.3, sit: 1, look: [0, -.5], brow: .5, shut: wink(t, 2), ...eat(t, 2), ...b }); HM.pose({ at: [0, 0, -.95], look: [.3, -.2], brow: .5, mood: 'smile', shut: wink(t, 3), l: [.15, 1.1, .3], r: [-.15, 1.1, .3] }); }
const quiet = t => table(t, { look: [0, -.5] }, {});
function asks(t) { const s = said(t, 15.9, 17.45); table(t, { look: [.5, -.1], talk: s, mood: s > .05 ? undefined : 'smile', brow: .6, l: [.2, 1.02, .34], r: [-.12, 1.06, .42] }, { look: [-.3, 0], brow: 1 }); }
function replies(t) { const s = said(t, 17.8, 21.65), k = t > v(19.2) && t < v(20.1); table(t, { look: [.5, 0] }, { look: [k ? .7 * wave((t - v(19.2)) * 5) : -.3, k ? .5 : 0], talk: s, mood: s > .05 ? undefined : 'smile', brow: k ? 1.3 : .7, shut: false, l: [.2, 1.02, .34], r: t > v(19.5) ? [-.2, 1.3, .34] : [-.12, 1.06, .42] }); }
function proud(t) { const n = Math.max(0, wave((t - v(21.6)) * 8)); table(t, { look: [.4, 0], head: [.14 * n, .1, 0], mood: 'smile', brow: .9, l: [.2, 1.02, .34], r: [-.12, 1.06, .42] }, { look: [0, -.6] }); }
function secret(t) { table(t, { look: [.5, 0], brow: .6 }, { look: [.5 * wave(t * 1.4), -.5], brow: 1, mood: 'sad' }); }
const DOOR = (t, a = {}, b = {}) => { only(hAll, HP, HB); H.table.visible = false; H.time(true, false); HB.pose({ at: [.44, 0, -.6], yaw: -.25, look: [-.3, 0], brow: 1, mood: 'sad', shut: wink(t, 2), ...IDLE, ...b }); HP.pose({ at: [-.36, 0, -.6], yaw: .25, look: [.4, 0], brow: .5, mood: 'smile', shut: wink(t, 1), ...IDLE, ...a }); };
function morning(t) { only(hAll, HB); H.table.visible = false; H.time(true, false); H.open(0); const k = on(t, 112.6, 113.0), j = .006; HB.pose({ at: [.55, 0, -.72], yaw: .1, look: [.2, 0], brow: 1.1, mood: 'sad', shut: wink(t, 1), l: mix3(IDLE.l, [.2, 1.1 + j * wave(t * 51), .3], k), r: mix3(IDLE.r, [-.15, 1.12 + j * wave(t * 47), .34], k) }); }
function shaky(t) { only(hAll, HB); H.table.visible = false; H.time(true, false); const j = .009; HB.pose({ at: [.3, 0, -.5], look: [0, -.8], brow: 1.3, mood: 'sad', shut: false, head: [.2, 0, 0], l: [.13 + j * wave(t * 43), 1.29 + j * wave(t * 51), .38], r: [-.13 + j * wave(t * 39), 1.29 + j * wave(t * 47), .38] }); }
const joined = (t, a, b, j = 0) => { DOOR(t, a, b); const h = [.04 + j * wave(t * 47), 1.1 + j * wave(t * 61), -.36]; both(HB, null, h); both(HP, [h[0] - .03, h[1] + .035, h[2] + .02]); };
function daro2(t) { const s = said(t, 117.65, 119.25), q = t > v(119.0); joined(t, { talk: s, mood: s > .05 ? undefined : q ? undefined : 'smile', brow: q ? 1 : .5, look: [.4, q ? -.7 : 0], shut: false, head: [q ? .1 : 0, .1, 0] }, { look: [-.3, 0] }, .004); }
function yeh(t) { const s = said(t, 120.8, 123.5), k = on(t, 121.75, 122.15); joined(t, { talk: s, mood: s > .05 ? undefined : 'smile', brow: 1, look: [.45, mix(-.9, 0, k)], shut: false, head: [mix(.16, 0, k), .1, 0] }, { look: [-.4, 0], brow: 1.3, shut: false }); }
function frozen(t) { joined(t, { look: [.45, 0], brow: .8 }, { look: [-.5, 0], brow: 1.5, mood: undefined, talk: .15, shut: false, head: [-.05, 0, 0] }); }
function woh(t) { const s = said(t, 124.4, 126.85); joined(t, { look: [.45, 0], brow: .8 }, { look: [-.5, t > v(125.6) ? -.7 : 0], talk: s, mood: s > .05 ? undefined : 'sad', brow: 1.2, shut: false, head: [.06, -.1, 0] }); }
function usdin(t) { const s = said(t, 127.35, 129.55); joined(t, { look: [.45, 0], talk: s, mood: s > .05 ? undefined : 'smile', brow: .8, shut: false, head: [0, .1, .03 * wave(t * 2)], cry: t > v(128.3) ? (t - v(128.3)) * .35 : 0 }, { look: [-.5, 0], brow: 1.2, mood: 'sad', cry: t > v(128) ? (t - v(128)) * .4 : 0 }); }
function chal(t) { const s = said(t, 129.85, 132.05); H.open(on(t, 130.1, 130.6)); joined(t, { look: [.45, 0], talk: s, mood: s > .05 ? undefined : 'smile', brow: .7, shut: wink(t, 1), r: [-.3, 1.2, .25] }, { look: [-.5, 0], brow: .8, mood: 'smile', shut: wink(t, 2) }); }
const SR = stairs(), SP = papa(SR), SB = ritik(SR, { best: true });
function down(t) { const k = (t - v(131.9)) / 1.5, z = mix(-1.5, .3, k), s = t * 7, y = z => Math.max(0, .18 + (.6 - z) / .3 * .18), at = (x, i) => [x, y(z) + .03 * Math.abs(wave(s + i)), z]; SP.pose({ at: at(-.34, 0), step: .32 * wave(s), look: [.3, -.2], brow: .5, mood: 'smile', shut: false, head: [0, .15, 0], ...IDLE }); SB.pose({ at: at(.34, 1), step: .32 * wave(s + .8), look: [-.3, -.2], brow: .6, mood: 'smile', shut: false, head: [0, -.15, 0], ...IDLE }); const h = [0, y(z) + .9, z + .14]; both(SP, [h[0] - .03, h[1] + .03, h[2] + .02]); both(SB, null, h); }
function waits(t) { const off = t > v(136.75); only(hAll, HP, HR, ...(off ? [] : [HF, STAT])); H.table.visible = true; H.open(0); H.time(false, !off); const e = t > v(137.3); HP.pose({ at: [-.46, 0, -.28], yaw: .15, sit: 1, look: [e ? .7 * wave(t * 4) : .3, 0], brow: e ? 1.4 : .5, mood: e ? 'sad' : 'smile', shut: wink(t, 1) && !e, l: LAPS.l, r: LAPS.r, talk: said(t, 138.4, 139.1), ...(t > v(138.4) ? { look: [.5, 0], mood: said(t, 138.4, 139.1) > .05 ? undefined : 'sad' } : {}) }); HR.pose({ at: [.46, 0, -.28], yaw: -.15, sit: 1, look: e ? [-.6, 0] : [0, -.5], brow: e ? .8 : .8, mood: e ? 'smile' : undefined, shut: wink(t, 2) && !e, l: [.12, 1.16, .36], r: [-.1, 1.12, .36] }); if (!off) { place(HF, HR.near(.02, 1.22, .42), [-.5, Math.PI, 0]); place(STAT, [.3, 1.8, -.2]); } }
function haath(t) { only(hAll, HP, HR); H.table.visible = true; H.open(0); H.time(false, false); const s = said(t, 139.25, 139.85), k = on(t, 139.3, 139.7); HP.pose({ at: [-.46, 0, -.28], yaw: .15, sit: 1, look: [.5, 0], talk: s, brow: 1.1, mood: s > .05 ? undefined : 'smile', shut: false, r: LAPS.r, l: mix3(LAPS.l, [.45, 1.16, .34], k) }); HR.pose({ at: [.46, 0, -.28], yaw: -.15, sit: 1, look: [-.6, -.2], brow: .8, mood: 'smile', shut: false, ...LAPS }); }

/* ---------- the interview ---------- */
const O = office(), OB = [boss(O, '#59637a', '#2a2526', { glasses: true }), boss(O, '#46605a', '#77747a', { moustache: true, tie: '#8a5a3c' }), boss(O, '#7a4b57', '#3a2420', { tie: '#e6ddc8' })], OR = ritik(O, { best: true }), CH = box(O, [.5, .06, .46], '#4b5160', [0, .42, 0]), CB = box(O, [.5, .6, .06], '#59616e', [0, .78, 0]), LG = [-1, 1].map(s => limb(O, [s * .2, 0, 0], [s * .2, .4, 0], .02, '#2f333d')), oAll = [...OB, OR, CH, CB, ...LG]; O.desk.position.set(0, 0, .25);
function three(t) { only(oAll, ...OB); O.desk.visible = true; const q = t > v(32.6); OB.forEach((p, i) => p.pose({ at: [(i - 1) * .56, 0, -.45 - .1 * (i === 1)], sit: 1, yaw: -(i - 1) * .15, look: q ? [[.9, .9, -.9][i] * (t > v(33.0) && i === 1 ? -1 : 1), 0] : [0, -.1], brow: q ? 1.1 : .1, mood: q ? undefined : 'smile', shut: !q && wink(t, i), head: [0, q ? [.5, .5, -.5][i] * (t > v(33.0) && i === 1 ? -1 : 1) : 0, 0], l: [.14, 1.04, .4], r: [-.14, 1.04, .4] })); }
function chair(t, o = {}) { only(oAll, OR, CH, CB, ...LG); O.desk.visible = false; const z = -.6; CH.position.set(0, .42, z - .02); CB.position.set(0, .76, z - .26); LG.forEach((m, i) => m.position.set((i ? .2 : -.2), .2, z + .15)); OR.pose({ at: [0, 0, z], sit: 1, step: .05 * wave(t * 38), look: [0, .1], brow: 1.2, mood: 'sad', shut: wink(t, 1), l: [.12, .98 + .004 * wave(t * 44), .32], r: [-.12, .98 + .004 * wave(t * 40), .32], ...o }); }
function mute(t) { const k = t > v(28.5); chair(t, { look: [.5 * wave(t * 4), .1], talk: k ? .25 + .35 * Math.abs(wave(t * 5)) : 0, mood: k ? undefined : 'sad', brow: 1.5, shut: false, head: [0, .06 * wave(t * 6), 0] }); }
function boo1(t) { const s = said(t, 32.1, 32.75); chair(t, { talk: s * .8, mood: s > .03 ? undefined : 'sad', brow: 1.5, shut: false }); }

/* ---------- shots ---------- */
const g = (...k) => gaze(v, k), EYE = g([-1, 0, 1.7, 1.6, 0, 1.95, -1.6, 50], [END, 0, 1.7, 1.6, 0, 1.95, -1.6, 50]);
const two = (x, y, z, X, Y, Z, f = 48, dz = .15) => [[x, y, z, X, Y, Z, f], [x, y, z - dz, X, Y, Z, f]];
const CLOSE = [.03, .34, .8, .02, -.065, 0, 36], CLOSE2 = [.035, .31, .7, .03, -.055, 0, 36], KNOT = [.08, .28, .5, .07, -.035, 0, 36];
const PF = [-.1, 1.4, 1.0, -.46, 1.16, -.28, 46], PF2 = [-.12, 1.4, .88, -.46, 1.17, -.28, 46], RF = [.1, 1.4, 1.0, .46, 1.16, -.28, 46], RF2 = [.12, 1.4, .85, .46, 1.17, -.28, 46];
const DP = [0, 1.62, .55, -.36, 1.5, -.6, 46], DP2 = [-.02, 1.62, .42, -.36, 1.5, -.6, 46], DR = [.08, 1.62, .55, .44, 1.5, -.6, 46], DR2 = [.1, 1.62, .42, .44, 1.5, -.6, 46], DUO = [.04, 1.55, 2.0, .04, 1.15, -.6, 48], DUO2 = [.04, 1.55, 1.85, .04, 1.17, -.6, 48];
const TWO = [0, 1.55, 1.65, 0, 1.2, -.55, 50], TWO2 = [0, 1.55, 1.5, 0, 1.22, -.55, 50];
const SHOTS = [
  [0, B, jump, [0, 1.6, 2.35, 0, 1.42, 0, 50], [0, 1.6, 2.1, 0, 1.44, 0, 50], DARK],
  [v(1.35), B, bite, [0, 1.6, 2.05, 0, 1.47, 0, 50], [0, 1.6, 1.9, 0, 1.47, 0, 50], DARK],
  [v(2.64), K, chat, EYE, 0, HOME],
  [v(5.0), F, mall, [0, 1.6, 4.2, 0, 1.6, -1.6, 50], [0, 1.6, 3.0, 0, 1.75, -1.6, 50], MALL],
  [v(7.45), K, nail, [.08, 1.95, 1.5, .08, 1.72, -1.2, 46], [.08, 1.95, 1.25, .08, 1.75, -1.2, 46], SPOT],
  [v(9.1), B, boo0, ...two(0, 1.6, 2.25, -.05, 1.25, -.4, 50, .12), DARK],
  [v(10.95), K, jobs, EYE, 0, HOME],
  [v(12.5), K, year, ...two(0, 1.4, 1.35, 0, 1.25, -.5, 48), SPOT],
  [v(14.1), H, quiet, ...two(0, 1.6, 2.6, 0, 1.06, -.3, 50), HOME],
  [v(15.85), H, asks, PF, PF2, HOME],
  [v(17.6), H, replies, RF, RF2, HOME],
  [v(21.62), H, proud, PF2, [-.14, 1.4, .8, -.46, 1.18, -.28, 46], HOME],
  [v(22.4), O, chair, ...two(0, 1.4, 2.2, 0, .88, -.6, 48), OFFICE],
  [v(23.65), O, three, ...two(0, 1.55, 2.45, 0, 1.08, -.5, 52), OFFICE],
  [v(26.3), B, daily, ...two(0, 1.6, 2.3, .05, 1.25, -.4, 50, .12), DARK],
  [v(28.35), O, mute, [0, 1.4, 1.5, 0, 1.02, -.6, 48], [0, 1.42, .75, 0, 1.18, -.6, 48], OFFICE],
  [v(31.4), O, boo1, [0, 1.42, .62, 0, 1.2, -.6, 46], [0, 1.42, .5, 0, 1.21, -.6, 46], OFFICE],
  [v(32.65), O, three, ...two(0, 1.55, 2.2, 0, 1.12, -.5, 52, .08), OFFICE],
  [v(33.55), F, laugh, ...two(-.06, 1.5, 2.0, -.06, 1.02, -.5, 52, .12), MALL],
  [v(34.9), F, empty, [0, 1.75, 3.2, -.12, 1.25, -.8, 52], [0, 1.9, 3.8, -.08, 1.25, -.8, 52], MALL],
  [v(37.03), F, band, ...two(-.05, 1.6, 1.55, -.12, 1.42, -1, 50), MALL],
  [v(38.9), K, joins, ...two(0, 1.45, 1.8, 0, 1.25, -.5, 50), SPOT],
  [v(40.2), K, klass, EYE, 0, HOME],
  [v(45.4), K, task, EYE, 0, HOME],
  [v(48.1), B, watch, ...two(0, 1.6, 1.3, 0, 1.36, -.5, 48, .3), DARK],
  [v(50.85), B, walkers, [0, 1.58, 1.3, 0, 1.25, -1.5, 50], [0, 1.58, 1.3, 0, 1.25, -1.5, 50], DARK],
  [v(53.1), B, yelps, ...two(0, 1.58, 1.45, 0, 1.36, -.4, 50, .1), DARK],
  [v(54.55), B, pairs, [0, 1.3, 1.75, 0, 1.02, -.2, 48], [0, 1.3, 1.75, 0, 1.02, -.2, 48], DARK],
  [v(56.6), K, ai, EYE, 0, HOME],
  [v(58.35), K, ten, EYE, 0, HOME],
  [v(61.45), F, poster, [.78, 1.5, 1.3, .78, 1.3, -1.4, 50], [.78, 1.5, 1.05, .78, 1.3, -1.4, 50], MALL],
  [v(63.7), Q, long, [0, 1.55, 1.4, 0, 1.35, -2, 46], [0, 2.9, 2.0, .15, 1.15, -4.5, 50], MALL],
  [v(67.0), Q, parents, [0, 1.6, 1.5, 0, 1.2, -.7, 50], [0, 1.6, 1.3, 0, 1.26, -.7, 50], MALL],
  [v(69.72), Q, peeks, [.22, 1.6, 2.2, .18, 1.28, -.4, 50], [.22, 1.6, 2.1, .18, 1.28, -.4, 50], MALL],
  [v(71.0), B, hides, ...two(0, 1.55, 1.7, 0, 1.2, -.5, 50, .1), DARK],
  [v(72.7), B, enter, ...two(0, 1.5, 1.7, 0, 1.15, -.9, 50), DARK],
  [v(74.3), B, ahead, ...two(0, 1.55, 1.75, 0, 1.22, -.7, 50, .1), DARK],
  [v(75.75), B, soft, ...two(0, 1.58, 1.4, 0, 1.34, -.6, 52, .1), DARK],
  [v(77.1), B, shuts, ...two(0, 1.6, .75, 0, 1.48, -.5, 48, .12), DARK],
  [v(78.55), B, gropes, [0, 1.5, 1.6, 0, 1.18, -.4, 48], [.02, 1.4, 1.2, .03, 1.1, -.4, 46], DARK],
  [v(79.68), C, grabs, CLOSE, CLOSE2, DARK],
  [v(82.9), B, trembles, [0, 1.5, 1.6, 0, 1.12, -.5, 50], [0, 1.5, 1.45, 0, 1.12, -.5, 50], DARK],
  [v(84.55), B, daro, [.06, 1.6, .75, -.28, 1.42, -.5, 48], [.06, 1.6, .6, -.28, 1.43, -.5, 48], DARK],
  [v(87.0), B, gazes, [-.02, 1.6, .75, .28, 1.42, -.5, 50], [-.02, 1.6, .65, .28, 1.43, -.5, 50], DARK],
  [v(87.95), B, away, [0, 1.35, 1.2, 0, 1.0, -3, 50], [0, 1.35, .7, 0, 1.0, -3, 50], DARK],
  [v(89.55), L, school, [0, 1.35, 1.3, 0, .8, -3, 50], [0, 1.35, .8, 0, .8, -3, 50], GOLDEN],
  [v(91.9), B, thanks, ...two(.02, 1.55, -.1, .02, 1.28, -2.3, 54, .12), DARK],
  [v(94.6), F, saved, [0, 2.1, 3.3, 0, 1.6, -1, 50], [0, 2.1, 3.0, 0, 1.6, -1, 50], MALL],
  [v(96.25), H, secret, ...two(0, 1.55, 2.35, 0, 1.02, -.3, 50), HOME],
  [v(98.5), K, cv, EYE, 0, HOME],
  [v(100.3), K, mock, EYE, 0, HOME],
  [v(101.7), K, scared, ...two(0, 1.4, .95, 0, 1.24, -.5, 48, .12), SPOT],
  [v(103.05), K, wears, ...two(0, 1.5, 1.2, 0, 1.3, -.5, 48, .1), SPOT],
  [v(104.8), K, mock, EYE, 0, HOME],
  [v(106.02), K, bare, ...two(0, 1.5, 1.2, 0, 1.3, -.5, 48), SPOT],
  [v(108.0), K, invite, EYE, 0, HOME],
  [v(111.6), H, morning, ...two(.45, 1.55, 1.7, .5, 1.25, -.8, 48), MORNING],
  [v(113.65), H, shaky, ...two(.3, 1.6, 1.15, .3, 1.27, -.4, 46, .12), MORNING],
  [v(115.4), C, grabs2, CLOSE, CLOSE2, MORNING],
  [v(117.1), H, daro2, DP, DP2, MORNING],
  [v(119.25), C, grabs2, CLOSE2, KNOT, MORNING],
  [v(119.98), C, flash, CLOSE2, KNOT, DARK],
  [v(120.78), H, yeh, DP, DP2, MORNING],
  [v(123.5), H, frozen, DR, DR2, MORNING],
  [v(124.4), H, woh, DR2, [.12, 1.62, .34, .44, 1.5, -.6, 46], MORNING],
  [v(127.2), H, usdin, DUO, DUO2, MORNING],
  [v(129.75), H, chal, ...two(.1, 1.55, 2.0, .1, 1.17, -.7, 50), MORNING],
  [v(132.05), SR, down, [0, 2.0, 2.8, 0, 1.7, -.6, 48], [0, 1.7, 2.9, 0, 1.45, 0, 48], DAY],
  [v(133.35), H, waits, ...two(0, 1.55, 2.7, 0, 1.12, -.3, 48), HOME],
  [v(136.75), H, waits, ...two(0, 1.55, 2.55, 0, 1.12, -.3, 48, .2), DIM],
  [v(139.15), H, haath, ...two(0, 1.55, 2.1, 0, 1.12, -.3, 48, .1), DIM],
  [v(140.0), C, last, CLOSE, CLOSE2, MOON],
];
const SUBS = [
  [0, 2.35, '<b>Ritik</b> roz raat ko<br><b>bhoot</b> banta tha.'], [2.67, 4.8, 'Ghar pe bola tha,<br>"<b>Night shift</b> hai."'], [5.6, 7.3, 'Mall ke <b>bhoot ghar</b> mein.'], [7.6, 9.05, '<b>Degree,</b> B.Com.'], [9.16, 10.5, 'Kaam, "<b>Boo.</b>"'], [11.1, 12.2, '<b>Dhang ki</b> naukri,'], [12.28, 13.75, '<b>ek saal</b> se nahi mili thi.'],
  [14.3, 15.6, '<b>Papa</b> kam bolte the.'], [15.96, 17.5, '"Office mein <b>sab theek?</b>"'], [17.86, 19.3, '"Ji, Papa.'], [19.53, 21.6, 'Sab... <b>darte hain</b> mujhse."'], [22.45, 23.6, 'Ek <b>interview</b> aaya tha.'], [23.76, 25.95, 'Sawaal tha, "<b>Apne baare</b><br>mein bataiye."'], [26.44, 28.4, 'Jo roz logon ko <b>daraata</b> tha,'], [28.52, 30.0, 'uski <b>awaaz hi</b> nahi nikli.'], [30.32, 31.7, 'Bas <b>itna</b> nikla.'], [32.15, 32.75, '"<b>Boo.</b>"'],
  [33.65, 34.8, '"Koi <b>darta hi</b> nahi!'], [35.0, 37.0, 'Mahine ke <b>aakhir</b> tak<br>bheed nahi aayi,'], [37.1, 38.4, 'toh bhoot ghar <b>band.</b>"'], [39.0, 39.85, 'Us hafte,'], [39.92, 42.2, 'Ritik ne <b>Jiti AI Academy</b><br>join ki,'], [42.33, 45.1, 'jahan <b>digital marketing</b><br>AI ke saath sikhayi jaati hai.'], [45.49, 46.35, '<b>Pehla</b> kaam,'], [46.45, 47.8, 'apna hi <b>bhoot ghar.</b>'],
  [48.3, 50.75, 'Ritik ne bhoot ban ke,<br><b>dhyaan se</b> dekha.'], [51.0, 52.75, 'Log andar <b>karte kya</b> hain?'], [53.27, 54.45, '<b>Cheekhte</b> kam the.'], [54.68, 56.2, '<b>Haath</b> zyada pakadte the.'], [56.71, 58.3, 'Usne yahi <b>AI ko</b> bataya.'], [58.54, 60.1, 'AI ne <b>das line</b> likhi.'], [60.35, 61.35, '<b>Ek</b> kaam ki thi.'], [61.58, 63.3, '"Haath pakadne ka<br><b>bahana</b> chahiye?"'], [63.91, 66.5, 'Shukravaar ko, line<br><b>escalator tak</b> thi.'],
  [67.17, 69.75, 'Aur usi line mein,<br><b>Mummy Papa</b> khade the.'], [71.17, 72.4, 'Bhoot kahan <b>chhupta?</b>'], [73.03, 74.2, 'Andar <b>andhera</b> tha.'], [74.42, 75.6, 'Mummy <b>aage</b> nikal gayi.'], [75.98, 76.75, '"<b>Boo.</b>"'], [77.27, 78.55, 'Papa ne <b>aankhein</b> band ki.'], [78.76, 79.95, 'Aur <b>jo haath</b> mila,'], [80.07, 81.0, '<b>pakad liya.</b>'], [82.14, 84.1, 'Bhoot ka haath<br><b>kaanp</b> raha tha.'], [84.7, 85.9, '"<b>Daro mat,</b> beta.'], [85.98, 87.25, 'Bas <b>do minute.</b>"'],
  [88.08, 89.5, 'Ritik ko <b>yaad nahi</b> tha,'], [89.62, 91.85, 'Papa ne <b>aakhri baar</b><br>haath kab pakda tha.'], [92.6, 94.1, '"<b>Thank you,</b> bhoot ji."'], [94.85, 96.15, 'Bhoot ghar <b>bach gaya.</b>'], [96.35, 98.15, 'Ritik ne ghar pe<br><b>kuch nahi</b> bataya.'], [98.66, 100.2, 'Woh ad, <b>CV mein</b> aaya.'], [100.39, 102.95, 'Par <b>mock interview</b> mein,<br>Ritik phir darr gaya.'], [103.19, 104.75, 'Toh usne <b>mask</b> pehen liya.'], [104.92, 105.95, 'Sab <b>theek</b> bola.'], [106.12, 107.6, 'Phir, <b>bina mask</b> ke.'],
  [108.16, 110.15, 'Academy ne, ek<br><b>hiring partner</b> ke saath'], [110.15, 111.5, '<b>interview</b> rakhwaya.'], [111.93, 113.6, 'Us subah, <b>darwaze</b> pe,'], [113.73, 115.45, 'Ritik ke haath<br><b>kaanp</b> rahe the.'], [115.64, 117.2, 'Papa ne haath <b>pakad liya.</b>'], [117.7, 118.7, '"<b>Daro mat,</b> beta.'], [118.8, 119.4, 'Bas..."'], [120.86, 121.95, '"Yeh <b>haath...</b>'], [122.1, 123.6, 'maine <b>pehle bhi</b><br>pakda hai."'], [124.49, 126.9, '"Papa, woh <b>night shift...</b>"'],
  [127.42, 129.65, '"Us din, tune <b>mujhe</b><br>bahar nikaala tha.'], [129.9, 130.6, '<b>Chal.</b>'], [130.74, 132.2, 'Aaj <b>main</b> chhodne aata hoon."'], [133.15, 135.1, 'Interview ka <b>jawab</b><br>aana baaki tha.'], [135.72, 137.6, 'Us raat, <b>light</b> chali gayi.'], [138.45, 139.15, '"<b>Bhoot ji?</b>'], [139.3, 140.1, '<b>Haath.</b>"'], [140.6, 141.9, '"<b>Boo.</b>"'],
].map(([a, b, s]) => [a < .1 ? 0 : v(a), v(b), s]);
film({ shots: SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { me.children.forEach(m => m.visible = true); TALL.visible = EYES.visible = TIE.visible = false; act(t, k); }, ...x]), subs: SUBS, rooms: [B, C, K, F, Q, H, L, SR, O], end: END, lens: .3 });
