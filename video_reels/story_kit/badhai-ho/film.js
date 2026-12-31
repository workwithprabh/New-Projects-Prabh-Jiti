// "Badhai Ho Sonu". The camera stands beside Sonu; only the class, the calendar, the AI and the photo are seen through his eyes.
// x = seconds in audio/badhai-ho-voice.mp3 (see badhai-ho-map.json); v(x) = seconds in the film. The lane keeps one angle; the last picture is the first one with more written on it.
// The point of the film: from "Subah" on, Sonu's small line is on the banner in every picture and nobody mentions it.
import LIPS from './lips.js';
import LATER from './later.js'; // 31 Dec 2026: the academy is named later. Old lines keep their old times; new lines live at 200 and later
import { THREE, add, clamp, ramp, flat, box, ball, cyl, limb } from '../kit.js';
import { film, retime, V, me, mine, gaze, mix, mix3, wave, quad, HOME, OFFICE, MORNING, DAY } from '../look.js';
import { phone } from '../do-tiffin/world.js';
import { sweets } from '../dadi/world.js';
import { boss, office, sonu, papa, aunty, uncle, milkman, can, lane, home, road, press, ladder, laddoo, sheet, write, CV, BILL, CAL, SCR, SAYS, SKIN, GREEN } from './world.js';
import { sign } from '../dadi/world.js';
const RT = retime(LATER), v = x => x + .3, END = 133.4, NIGHT2 = [.9, 1.07, .95, '#9fb6ff', 1.1, .95], EVE = [1.02, 1.04, 1, '#ffc98c', 1.9, 1.5];
const lips = t => { const i = Math.max(0, (RT.now(t) - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13, in_ = (t, a, b) => t >= v(a) && t < v(b);
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); }), place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const IDLE = { l: [.29, .74, .1], r: [-.29, .74, .1] }, CLAP = t => { const k = .06 + .07 * Math.abs(wave(t * 11)); return { l: [k, 1.18, .36], r: [-k, 1.18, .36] }; };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; };
const SAID0 = {}, SAID1 = { a: 1, b: 1, s: 1 }, SAID2 = { ...SAID1, p: 1 };

/* ---------- through his eyes. Two pairs of sleeves: green at home, white on Friday ---------- */
const pair = o => { const n = me.children.length, f = mine(o), parts = me.children.slice(n); return [f, parts]; };
const [HG, G1] = pair({ skin: SKIN, sleeve: GREEN, cuff: '#417349' }), [HW, G2] = pair({ skin: SKIN, sleeve: '#f1f1ea', cuff: '#ffffff' });
const TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]), PLAN = box(me, [.5, .775, .006], '#fffdf6', [0, 0, 0]), RED_PEN = limb(me, [0, 0, 0], [.035, -.15, .05], .009, '#b3261e'), NIB = limb(me, [0, 0, 0], [0, .16, 0], .008, '#23409a'), props = [TALL, PLAN, RED_PEN, NIB];
quad(TALL, .468, .749, SCR, [0, 0, .012]); quad(PLAN, .5, .775, CAL, [0, 0, .004]);
const FRAME = []; for (const [w, h, x, y] of [[.09, 1.3, -.285, 0], [.09, 1.3, .285, 0], [.7, .12, 0, .47], [.7, .16, 0, -.47]]) FRAME.push(box(me, [w, h, .02], flat('#16181f'), [x, y, 0], { noInk: true })); FRAME.push(ball(me, .011, flat('#2d3340'), [0, .425, .012], { noInk: true })); // the photo on his phone: the lane itself, seen through this frame
const FLASH = add(me, new THREE.PlaneGeometry(2, 2), flat('#fff', { transparent: true, opacity: 0 }), [0, 0, .05], { noInk: true });
const use = (...show) => { props.forEach(p => { p.visible = show.includes(p); }); FRAME.forEach(p => { p.visible = show.includes('photo'); }); FLASH.visible = show.includes('flash'); const w = show.includes('white'); G1.forEach(m => { m.visible = !w; }); G2.forEach(m => { m.visible = w; }); };
const AWAY = { l: [.5, -.9, 0], r: [-.5, -.9, 0] };
const holds = t => { TALL.scale.setScalar(.96); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)]); return { l: [.226, -.2, .02], r: [-.226, -.2, .02], thumb: [.05, .03, .04] }; };

/* ---------- the lane ---------- */
const L = lane(), S = sonu(L), F = sonu(L, true), P1 = papa(L), P2 = papa(L, true), A = aunty(L), U = uncle(L), M = milkman(L), CANS = [can(L), can(L)], CELL = phone(L), LADDER = ladder(L), CVP = sheet(L, .24, .32, CV), ROLL = sheet(L, .24, .69, BILL), BOX = sweets(L), PILE = [0, 1, 2, 3].map(() => sweets(L)), BALLS = [0, 1, 2].map(() => laddoo(L));
const PETALS = Array.from({ length: 36 }, (_, i) => box(L, [.035, .035, .006], flat(['#ff8a1f', '#e8512e', '#ffe08a', '#ffffff'][i % 4]), [0, 0, 0], { noInk: true }));
const all = [S, F, P1, P2, A, U, M, ...CANS, CELL, LADDER, CVP, ROLL, BOX, ...PILE, ...BALLS, ...PETALS];
const lane0 = (t, lines, ...show) => { only(all, ...show); write(lines); L.night(false); L.banner.rotation.set(.012 * wave(t * 1.1), 0, .004 * wave(t * .8)); };
const rnd = i => { const x = Math.sin(i * 91.7 + 1.3) * 4375.85; return x - Math.floor(x); };
const throws = (t, from) => PETALS.forEach((m, i) => { const k = t - from - .5 * rnd(i); m.visible = k > 0; m.position.set(-1.1 + 2.2 * rnd(i + 50) + .08 * wave(t * 3 + i), 2.95 - .9 * k - .3 * rnd(i + 9), .35 + .5 * rnd(i + 20)); m.rotation.set(t * 3 + i, t * 2 + i * 2, 0); });
const FROZEN = { at: [0, 0, .1], look: [0, .05], brow: 1.1, shut: false, ...IDLE };
const cans = p => CANS.forEach((c, i) => place(c, [p[0] + (i ? .42 : -.42), 0, p[2] + .05]));
function crowd(t, clap) { // the whole lane is happy for him
  const j = k => .03 * Math.abs(wave(t * 6 + k)); A.pose({ at: [-.82, j(1), -.05], yaw: .5, look: [.5, 0], brow: .5, mood: 'smile', shut: wink(t, 2), ...(clap ? CLAP(t) : IDLE) }); U.pose({ at: [.82, j(2), -.05], yaw: -.5, look: [-.5, 0], brow: .5, mood: 'smile', shut: wink(t, 1), ...(clap ? CLAP(t + .1) : IDLE) }); M.pose({ at: [1.25, j(3), -1.0], yaw: -.5, look: [-.5, 0], brow: .5, mood: 'smile', ...CLAP(t + .2) }); P1.pose({ at: [-1.2, j(4), -1.0], yaw: .5, look: [.5, 0], brow: .6, mood: 'smile', ...CLAP(t + .15) });
}
function hook(t) { // the banner falls open over his head
  const c = t > v(2.6) && t < v(5.2), drop = t < 1.4 ? Math.exp(-t * 3.4) * Math.cos(t * 10) : 0; lane0(t, SAID0, S, ...(c ? [A, U, M, P1] : [])); L.banner.rotation.x += Math.max(-.12, 1.0 * drop); if (c) { crowd(t, true); throws(t, v(2.55)); } S.pose({ ...FROZEN, look: [c ? .5 * wave(t * 3) : 0, .05], shut: !c && t > 1.4 && wink(t), head: [0, c ? .15 * wave(t * 3) : 0, 0] }); if (t < 1.9) { const up = ramp(t, .1, .3) * (1 - ramp(t, 1.45, 1.75)); S.pose({ ...FROZEN, at: [0, -.05 * Math.exp(-t * 5) * Math.sin(t * 12), .1], look: [0, mix(.05, .75, up)], head: [-.22 * up, 0, 0], shut: false, l: mix3(IDLE.l, [.32, 1.0, .2], up), r: mix3(IDLE.r, [-.32, 1.0, .2], up) }); }
  if (t >= v(5.2)) S.pose({ ...FROZEN, look: [0, mix(.6, 0, on(t, 5.9, 6.4))], head: [mix(-.18, 0, on(t, 5.9, 6.4)), 0, 0], mood: t > v(7.0) ? 'sad' : undefined }); }
function sweet(t) { // every door has had its laddoo. Lips stay closed: the storyteller is speaking
  lane0(t, SAID0, P1, A, U, M, BOX, ...PILE, ...BALLS); BALLS.forEach((b, i) => { const p = [A, U, M][i], at = [[-.72, 0, -.05], [.74, 0, -.05], [1.15, 0, -1.1]][i]; p.pose({ at, yaw: [.35, -.35, -.3][i], look: [0, .1], brow: .5, mood: 'smile', shut: wink(t, i), l: IDLE.l, r: [-.12, 1.42, .32] }); place(b, p.near(-.11, 1.49, .36)); });
  P1.pose({ at: [.02, .02 * Math.abs(wave(t * 6)), .2], look: [.3 * wave(t * 2), .1], brow: .7, mood: 'smile', l: [.13, 1.02, .4], r: [-.13, 1.02, .4] }); place(BOX, P1.near(0, .98, .46)); BOX.lid(1); PILE.forEach((b, i) => { place(b, [-.42 + .3 * i, .01, .75 + .1 * (i % 2)], [0, .4 * i, 0]); b.lid(1); b.children.forEach(c => { if (c.geometry?.type === 'SphereGeometry') c.visible = false; }); });
}
function nothas(t) { lane0(t, SAID0, S, CELL); const up = on(t, 45.4, 45.8); S.pose({ at: [0, 0, .1], look: [0, mix(-.8, .1, up)], brow: .8, mood: 'sad', shut: wink(t) && up < .2, head: [mix(.16, 0, up), 0, .08 * up], l: [.1, 1.12, .4], r: up > .1 ? mix3([-.1, 1.12, .4], [-.24, 1.78, .1], up).map((x, i) => x + (i === 0 ? .02 * wave(t * 12) * up : 0)) : [-.1, 1.12, .4] }); place(CELL, S.near(.06, 1.2, .42), [-.5, 0, 0]); CELL.scale.setScalar(.7); }
function climbs(t) { // up the ladder in the dark. What for?
  lane0(t, SAID0, S, LADDER); L.night(true); const walk = on(t, 47.7, 49.3), up = on(t, 49.4, 50.9), hold = t > v(50.9); if (t < v(49.35)) { const z = mix(1.9, .3, walk), b = Math.abs(wave(t * 7)); S.pose({ at: [mix(.5, .1, walk), .03 * b, z], yaw: Math.PI + .1, step: .35 * wave(t * 7), look: [0, .2], brow: .5, l: [.29, .9, .12], r: [-.3, 1.25, .1] }); const h = S.near(-.3, 1.25, .1); place(LADDER, [h[0] - .1, h[1] - 1.05, h[2]], [-.12, .1, -.12]); }
  else { place(LADDER, [.0, 0, .12], [-.2, 0, 0]); const y = .55 * up, s = wave(t * 9) * (hold ? 0 : 1); S.pose({ at: [0, y, .42 - .2 * y], yaw: Math.PI, step: .3 * s, look: [0, .6], brow: .5, head: [-.35, 0, 0], l: hold ? [.24, 1.45, .3] : [.2, 1.4 + .15 * s, .34], r: hold ? [-.16 + .03 * wave(t * 8), 1.72, .3] : [-.2, 1.4 - .15 * s, .34] }); }
}
function morning(t) { lane0(t, SAID1, S); const k = on(t, 51.9, 53.4), look = on(t, 53.2, 53.6); S.pose({ at: [mix(1.0, .55, k), 0, -.1], yaw: mix(-1.1, -.25, on(t, 53.0, 53.5)), step: .3 * wave(t * 7) * (1 - look), look: [mix(-.2, 0, look), .1], brow: .4, mood: look > .5 ? 'sad' : undefined, shut: false, ...IDLE }); }
const PAIR = [-.42, 0, .1], GUEST = [.42, 0, .1], him = (t, o) => S.pose({ at: PAIR, yaw: .45, look: [.5, 0], brow: .8, shut: wink(t), ...IDLE, ...o });
function days(t) { // the same place, three mornings running. The line hangs above every head
  if (t < v(57.95)) { lane0(t, SAID1, S, A, CVP); const k = on(t, 55.3, 55.8), take = on(t, 56.7, 57.0); A.pose({ at: mix3([1.2, 0, .1], GUEST, k), yaw: -.5, look: [-.5, 0], brow: .6, mood: 'smile', shut: wink(t, 2), l: IDLE.l, r: mix3([-.1, 1.05, .32], [-.17, 1.36, .47], on(t, 55.9, 56.3)) }); him(t, { mood: take > .5 ? 'sad' : undefined, look: [.5, -.5 * take], l: mix3(IDLE.l, [.2, 1.14, .42], take), r: mix3(IDLE.r, [.02, 1.1, .42], take) }); place(CVP, A.near(-.17, 1.52, .5), [-.1, -.1, .05 * wave(t * 5)]); return; }
  if (t < v(60.55)) { lane0(t, SAID1, S, U); const k = on(t, 58.6, 59.0), beg = on(t, 59.3, 59.6); U.pose({ at: mix3([1.2, 0, .1], GUEST, k), yaw: -.5, look: [-.5, 0], brow: 1, mood: beg > .5 ? 'smile' : undefined, shut: false, head: [0, 0, .06 * beg * wave(t * 5)], l: mix3(IDLE.l, [.1, 1.08, .44], beg), r: mix3(IDLE.r, [-.12, 1.06, .48], beg) }); him(t, { mood: beg > .6 ? 'sad' : undefined, r: mix3(IDLE.r, [-.3, .78, -.02], beg), brow: 1 }); return; }
  lane0(t, SAID1, S, M, ROLL, ...CANS); const k = on(t, 61.0, 61.4), drop = on(t, 62.6, 63.3); M.pose({ at: mix3([1.2, 0, .1], GUEST, k), yaw: -.42, look: [-.5, -.1], brow: .2, shut: wink(t, 1), l: IDLE.l, r: [-.17, 1.56, .4] }); CANS.forEach((c, i) => place(c, [M.g.position.x + .1 + .3 * i, 0, i ? -.25 : .55])); const h = mix(.05, 1, drop); ROLL.scale.set(1, h, 1); const w = M.near(-.18, 1.62, .53); place(ROLL, [w[0], w[1] - .345 * h, w[2]], [0, -.1, .02 * wave(t * 4)]); him(t, { look: [.5, mix(0, -.8, drop)], brow: 1.1, shut: false, mood: drop > .6 ? 'sad' : undefined });
}
const POSE = { at: [0, 0, .1], look: [0, .05], brow: .6, mood: 'smile', head: [-.08, 0, 0], l: [.36, .98, -.02], r: [-.36, .98, -.02] };
function snaps(t) { // chest out, for the photo
  const cam = t > v(66.3); lane0(t, SAID1, P2, ...(cam ? [] : [S, CELL])); P2.pose({ ...POSE, at: [0, .02 * on(t, 65.6, 65.9), .1], shut: !cam && wink(t, 1), l: mix3(IDLE.l, POSE.l, on(t, 65.3, 65.8)), r: mix3(IDLE.r, POSE.r, on(t, 65.3, 65.8)) }); if (!cam) { S.pose({ at: [.55, 0, 1.75], yaw: Math.PI + .3, look: [0, 0], l: [.12, 1.42, .44], r: [-.12, 1.42, .44] }); place(CELL, S.near(0, 1.5, .5), [0, Math.PI + .3, 0]); CELL.scale.setScalar(.8); return; }
  use('photo', 'flash'); FLASH.material.opacity = t > v(67.0) ? 1 - ramp(t, v(67.0), v(67.5)) : 0; HG({ l: [.31, -.33, .06], r: [-.31, -.33, .06], thumb: [.05, .03, .05] });
}
function proud(t) { lane0(t, SAID1, P2, S); P2.pose({ at: [-.42, 0, .1], yaw: .45, look: [.35, .1], brow: .8, mood: 'smile', shut: wink(t, 1), head: [-.05, 0, .03 * wave(t * 2)], l: [.3, 1.0, .3], r: [-.36, .98, -.02] }); S.pose({ at: [.42, 0, .1], yaw: -.45, look: [-.5, .05], brow: .6, shut: wink(t), ...IDLE }); }
function almost(t) { // "Papa, woh naukri..."
  lane0(t, SAID1, P2, S); const turn = on(t, 73.0, 73.35), low = on(t, 74.5, 74.8), gone = on(t, 75.2, 75.7); P2.pose({ at: [-.42, 0, .1], yaw: .5, look: [mix(-.2, .5, turn), .05], brow: mix(.4, .9, turn), mood: said(t, 73.3, 74.1) > .1 ? undefined : 'smile', talk: said(t, 73.3, 74.1), shut: wink(t, 1), l: [.3, 1.0, .3], r: IDLE.r }); S.pose({ at: [.42, 0, .1], yaw: -.45, look: [mix(-.5, -.1, low), mix(.05, -.7, low)], brow: 1, mood: t > v(75.1) ? 'sad' : undefined, talk: said(t, 71.3, 73.2) + said(t, 74.6, 75.15), shut: gone > .3 && gone < .6, head: [.12 * low, 0, 0], ...IDLE });
}
function photo(t) { // the picture he took on Thursday. Two fingers go to its lowest part
  lane0(0, SAID1, P2); P2.pose({ ...POSE, at: [0, .02, .1], shut: false }); use('photo', 'white'); if (t > v(88.55)) FRAME.forEach(m => { m.visible = false; }); if (t > v(88.55)) P2.g.visible = false; const p = on(t, 87.3, 87.6), z = on(t, 87.75, 88.6), s = .035 + .13 * z, out = on(t, 88.35, 88.6); HW({ l: t > v(88.55) ? AWAY.l : [.31, -.33, .06], r: t > v(87.0) ? [mix(-.5, .02 - s, p), mix(-.6, -.1 - .1 * z, p) - .9 * out, .07] : [-.31, -.33, .06], thumb: t > v(87.0) ? [.02 + 1.2 * s, .06, .02] : [.05, .03, .05] });
}
function writes(t) { // now through his eyes: the pen on the cloth
  const q = (a, b) => Math.round(clamp((t - v(a)) / (b - a)) * 40) / 40, st = { a: q(95.25, 95.95), b: q(96.05, 96.85), s: q(96.95, 97.2) }; lane0(t, st); L.night(true); const [x0, w, y, k] = st.s > 0 ? [.28, .2, 2.35, st.s] : st.b > 0 ? [-.47, .94, 2.415, st.b] : [-.37, .74, 2.485, st.a], f = .295 / .548, h = [(x0 + w * k) * f, (y - 2.36) * f + .005 * wave(t * 40), .02]; use(NIB); place(NIB, [h[0] + .037, h[1] - .058, h[2] + .041]); NIB.quaternion.setFromUnitVectors(V(0, 1, 0), V(.45, -.7, .5).normalize()); HG({ l: AWAY.l, r: [h[0] + .055, h[1] - .085, .08], thumb: [-.03, .03, .02] });
}
const HOT = { ...SAID1, hot: 1 };
function blind(t) { // the same pictures again. This time we read
  const q = t < v(99.05) ? 0 : t < v(99.6) ? 1 : t < v(100.2) ? 2 : 3, f = v([56.9, 60.2, 63.6, 67][q]); if (q < 3) days(f + .2 * wave(t * 5)); else { lane0(t, SAID1, P2); P2.pose({ ...POSE, shut: false }); } write(HOT);
}
function small(t) { lane0(t, SAID1, ...[]); } // how big the good news is, how small the truth
function reads(t) { // his back, and nothing else
  lane0(t, SAID1, P2); P2.specs(true); P2.on.position.y = .025; P2.pose({ at: [0, 0, .25], yaw: Math.PI, look: [0, .5], brow: .5, head: [-.28, 0, .02 * wave(t)], shut: false, ...IDLE });
}
function glasses(t) { // his face. The eyes go along the line, once
  lane0(t, SAID1, P2, F); const w = on(t, 111.7, 112.2), e = clamp((t - v(112.3)) / 2.2), sad = on(t, 114.6, 115.0); P2.specs(true); P2.on.position.y = mix(-.2, .025, w); P2.pose({ at: [.08, 0, .25], yaw: Math.PI, look: [mix(-.5, .5, (e * 2) % 1.0001) * (e < 1 ? 1 : 0), .55], brow: mix(.4, 1, sad), mood: 'sad', shut: t > v(115.6) && t < v(115.75), head: [-.12, 0, 0], l: w < 1 ? mix3([.17, 1.45, .3], IDLE.l, w) : IDLE.l, r: w < 1 ? mix3([-.17, 1.45, .3], IDLE.r, w) : IDLE.r, cry: 0 }); F.pose({ at: [-.46, 0, 2.0], yaw: Math.PI, look: [.1, .1], brow: 1, mood: 'sad', shut: false, ...IDLE });
}
function passes(t) { // not one word
  lane0(t, SAID1, P2, F); const turn = on(t, 116.75, 117.1), k = on(t, 117.2, 118.5), pat = on(t, 117.3, 117.6) * (1 - on(t, 117.85, 118.15)); P2.specs(t < v(116.9)); P2.on.position.y = .025; const z = mix(.15, 1.4, k); P2.pose({ at: [mix(-.38, -.55, k), 0, z], yaw: mix(Math.PI + .3, .15, turn), step: .3 * wave(t * 7) * (k > 0 && k < 1 ? 1 : 0), look: [mix(0, .4, turn) * (1 - k), -.1], brow: .4, shut: false, l: mix3(IDLE.l, [.42, 1.32, .12], pat), r: IDLE.r }); F.pose({ at: [.4, 0, .45], yaw: -.35, look: [mix(-.6, -.1, on(t, 117.9, 118.2)), mix(0, -.6, on(t, 117.9, 118.2))], brow: 1, mood: 'sad', shut: false, ...IDLE });
}
function next(t) { // one more line
  lane0(t, SAID2, S); const k = on(t, 118.3, 119.4), up = on(t, 119.5, 119.9), glad = t > v(124.35); S.pose({ at: [mix(.9, 0, k), 0, .1], yaw: mix(-1.1, 0, on(t, 119.0, 119.4)), step: .3 * wave(t * 7) * (k < 1 ? 1 : 0), look: glad ? [0, .1] : [0, .1], brow: glad ? .8 : .5, mood: glad ? 'smile' : undefined, shut: glad && t > v(125.1) && t < v(125.25), head: [0, 0, 0], cry: glad ? .3 : 0, ...IDLE }); if (up > .1 && !glad) S.pose({ at: [0, 0, .1], yaw: Math.PI, look: [0, .6], head: [-.3 * up, 0, 0], ...IDLE });
}
function passer(t) { // he does not look up either
  lane0(t, SAID2, S, U); const k = on(t, 125.4, 127.2), shake = on(t, 127.3, 127.6) * (1 - on(t, 129.3, 129.6)), go = on(t, 129.5, 131.5), pt = on(t, 129.0, 129.4) * (1 - on(t, 131.0, 131.4)), end = t > v(131.0), x = mix(mix(1.5, .45, k), -1.6, go), z = mix(.1, .75, on(t, 129.4, 130.1)), walk = (k > 0 && k < 1) || (go > 0 && go < 1); U.pose({ at: [x, 0, z], yaw: mix(mix(-1.4, -.5, on(t, 126.9, 127.3)), -1.5, on(t, 129.4, 129.8)), step: walk ? .32 * wave(t * 7) : 0, look: [go > 0 ? 0 : -.5, 0], brow: .7, mood: said(t, 127.1, 129.5) > .08 ? undefined : 'smile', talk: said(t, 127.1, 129.5), shut: false, l: go > .05 ? [.5, 1.6 + .05 * wave(t * 12), .1] : IDLE.l, r: mix3(IDLE.r, [-.2, 1.3 + .05 * wave(t * 13), .5], shake) });
  S.pose({ at: [-.25 * (1 - on(t, 130.3, 131.0)), 0, .1], yaw: mix(.4, 0, on(t, 130.3, 131.0)), look: end ? [0, .05] : go > 0 ? [mix(.6, -.8, go), -.05] : [.5, 0], brow: end ? .6 : 1, mood: end || t < v(127.2) ? 'smile' : undefined, talk: .5 * on(t, 129.35, 129.45) * (1 - on(t, 129.75, 129.85)), shut: end && t > v(132.0) && t < v(132.15), head: [0, 0, end ? .06 : 0], l: mix3(IDLE.l, [.3, 1.66, .16], pt), r: IDLE.r });
}

/* ---------- at home, the road, the print shop ---------- */
const H = home(), SH = sonu(H), PH = papa(H), CH = phone(H), LD = laddoo(H), BX = sweets(H), hAll = [SH, PH, CH, LD, BX]; CH.scale.setScalar(.62); // a phone at the ear
function calls(t) { only(hAll, SH, CH); const s = said(t, 10.6, 12.5); SH.pose({ at: [0, 0, -.4], yaw: -.2, look: [.1, .1], brow: .8, mood: s > .08 ? undefined : 'smile', talk: s, shut: wink(t), head: [0, 0, -.05], l: IDLE.l, r: [-.27, 1.56, .08] }); place(CH, SH.near(-.24, 1.6, .06), [0, -1.35, .12]); }
function mouthful(t) { // the truth, and a laddoo
  only(hAll, SH, PH, LD, BX); const open = on(t, 16.5, 16.8), put = on(t, 16.75, 17.15), full = t > v(17.15); PH.pose({ at: [.36, 0, -.45], yaw: -.8, look: [-.4, 0], brow: .7, mood: 'smile', shut: false, l: [.24, 1.0, .36], r: AWAY.r }); SH.pose({ at: [-.3, 0, -.35], yaw: .5, look: [.5, full ? .1 : 0], brow: full ? 1.2 : .8, talk: full ? .2 : .8 * open, shut: false, head: [0, 0, 0], ...IDLE }); place(BX, PH.near(.2, .97, .46), [0, -.6, 0]); BX.lid(1); const m = SH.near(.0, 1.505, .2), h = reach(PH, 'r', mix3(PH.near(-.3, 1.3, .45), SH.near(.02, 1.47, .34), put)); PH.hand('r', h); place(LD, full ? m : PH.near(h[0] + .02, h[1] + .07, h[2] + .03)); }
const RO = road(), PR = papa(RO), CR = phone(RO), BUB = quad(RO, 1.06, .445, SAYS, [0, 0, 0]); CR.scale.setScalar(.62); BUB.renderOrder = 9;
function hears(t) { SAYS.redraw({ horn: t }); const joy = on(t, 13.75, 14.05), b = on(t, 12.45, 12.75); RO.bus.position.set(mix(4.6, -4.2, clamp((t - v(12.2)) / 2.4)), .02 * Math.abs(wave(t * 14)), -2.7); RO.auto.position.set(mix(-3, 3.4, clamp((t - v(12.6)) / 2.2)), 0, -1.5); PR.pose({ at: [0, .1 + .05 * joy * Math.abs(wave(t * 9)), .2], look: [.1, .1], brow: mix(-.7, 1.1, joy), mood: joy > .5 ? 'smile' : undefined, talk: joy > .5 ? 0 : .15, shut: joy < .3 && t > v(12.6), head: [0, 0, .06], l: [.27, 1.6, .1], r: [-.27, 1.56, .08] }); CR.visible = true; place(CR, PR.near(-.24, 1.6, .06), [0, -1.35, .12]); BUB.visible = b > .02; BUB.scale.setScalar(Math.max(.02, b)); BUB.position.set(0, 2.36, .2); }
const PS = press(), PQ = papa(PS), PW = boss(PS, '#6b7a5c', '#1d1a1c', { skin: '#a06b42', tie: '#6b7a5c' });
function prints(t) { write(SAID0); PS.out(mix(.35, 1, clamp((t - v(14.65)) / .5))); PQ.pose({ at: [-.62, .03 * Math.abs(wave(t * 9)), .5], yaw: .35, look: [.4, .3], brow: 1, mood: 'smile', shut: false, ...CLAP(t) }); PW.g.visible = false; }

/* ---------- Friday ---------- */
const O = office(), SIR = boss(O, '#3f4f6f', '#33302f', { glasses: true, tie: '#7c2f3b' }), SO = sonu(O, true), PAD = box(O, [.27, .008, .37], flat('#fffdf6'), [0, .66, .1]), BIRO = limb(O, [0, 0, 0], [0, .14, 0], .008, '#23409a'), CO = phone(O), oAll = [SIR, SO, PAD, BIRO, CO]; O.desk.position.set(0, 0, .05); CO.scale.setScalar(.8);
const pill = (g, s, w = .74) => { const tex = sign(s), a = w * tex.wide / 2 - .004, b = w * .121 - .004, c = w * .06, sh = new THREE.Shape([[a - c, b - c, 0], [c - a, b - c, 1], [c - a, c - b, 2], [a - c, c - b, 3]].flatMap(([x, y, q]) => [0, 1, 2, 3, 4].map(i => new THREE.Vector2(x + c * Math.cos((q + i / 4) * Math.PI / 2), y + c * Math.sin((q + i / 4) * Math.PI / 2))))), m = add(g, new THREE.ShapeGeometry(sh).translate(0, w * .013, -.006), flat('#141414'), [0, 0, 0], { noInk: true }); quad(m, w, w * .3065, tex, [0, 0, 0]).renderOrder = 9; m.visible = false; return m; };
const FRI = pill(O, 'Shukravaar'), ANS = pill(O, 'Jawab: Somvaar', .86);
const seat = o => ({ sit: 1, at: [0, 0, -.5], l: [.2, .98, .4], r: [-.2, .98, .4], shut: false, ...o }), across = { sit: 1, at: [-.44, 0, .85], yaw: Math.PI - .3, look: [0, 0], l: [.17, .98, .34], r: [-.17, .98, .34] };
const biro = (p, down) => { const n = mix3(p.near(-.17, 1.02, .42), [-.16, .675, .16], down); place(BIRO, n, [mix(-.5, -1.5, down), 0, mix(.3, .9, down)]); };
function asks(t) { // the question from the class, for real
  only(oAll, SIR, SO, PAD, BIRO); place(FRI, [0, 1.92, -.6]); FRI.visible = t < v(78.2); ANS.visible = false; SO.pose(across); SIR.pose(seat({ at: [.08, 0, -.5], look: [-.25, 0], brow: .4, talk: said(t, 78.3, 80.3) + said(t, 210.2, 212.6), shut: wink(t, 1), head: [0, -.1, 0] })); biro(SIR, 0);
}
function tells(t) { // "Jiti AI Academy mein, sir"
  only(oAll, SO, PAD); FRI.visible = ANS.visible = false; SO.pose(seat({ yaw: -.3, look: [0, .05], brow: .7, talk: said(t, 212.8, 215.7) }));
}
function answers(t) { // his face, for every line he says
  only(oAll, SO, PAD, CO); FRI.visible = ANS.visible = false; const idea = on(t, 80.9, 81.3), get = on(t, 81.7, 82.4), show = t > v(83.9) && t < v(88), b = in_(t, 97, 106); SO.pose(seat({ yaw: -.3, look: [0, mix(mix(.05, 0, idea), -.6, get * (show || b ? 0 : 1))], brow: mix(1, .5, idea), mood: undefined, talk: said(t, 84.1, 85.5) + said(t, 87.3, 88.2) + said(t, 97.7, 101.2) + said(t, 102.1, 105.9), shut: b && wink(t), head: [.1 * get * (show || b ? 0 : 1), 0, 0], r: show ? [-.1, 1.12, .52] : b ? [-.2, .98, .4] : mix3([-.2, .98, .4], [-.1, 1.12, .42], get) })); CO.visible = get > .4 && !b; if (CO.visible) place(CO, SO.near(-.1, 1.22, show ? .56 : .46), [show ? -.2 : -.5, (show ? Math.PI : 0) - .3, 0]);
}
function listens(t) { // he looks at the phone, he asks, he stops writing
  only(oAll, SIR, SO, PAD, BIRO, ...(t < v(97) ? [CO] : [])); FRI.visible = false; const down = on(t, 105.75, 106.2), end = t > v(106.5); ANS.visible = end; place(ANS, [0, 1.92, -.6]); ANS.visible = end; SO.pose({ ...across, ...(t < v(97) ? { r: [-.12, 1.22, .48] } : {}) }); if (t < v(97)) place(CO, SO.near(-.1, 1.3, .54), [0, Math.PI - .3, 0]);
  SIR.pose(seat({ at: [.08, 0, -.5], lean: t < v(97) ? .1 : 0, look: [-.3, t < v(97) ? -.15 : 0], brow: t > v(101) ? .9 : .3, mood: end ? 'smile' : undefined, talk: said(t, 85.7, 87.1) + said(t, 101.35, 102), shut: wink(t, 1), head: [end ? .08 * wave(t * 5) : 0, -.1, 0], r: mix3([-.2, .98, .4], [-.2, .94, .42], down) })); biro(SIR, down);
}

/* ---------- phone and calendar ---------- */
function screen(t) { // class, then the AI
  only(hAll); const step = t > v(212) ? 0 : t < v(36.6) || t > v(200) ? 1 : 2; SCR.redraw({ step, now: t, title: 1, what: on(t, 214.6, 214.9), talk: step === 1 ? said(t, 32, 33.8) : 0, q: 1, a: clamp((t - v(40.5)) / 2.6), b: t < v(200) ? on(t, 34.2, 34.7) : 0 }); use(TALL); HG(holds(t));
}
function calendar(t) { only(hAll); const r = clamp((t - v(21.9)) / .7), n = clamp((t - v(22.9)) / .45), away = on(t, 22.65, 22.9); CAL.redraw({ ring: r, count: n }); use(PLAN, RED_PEN); place(PLAN, [0, 0, 0], [-.04, 0, .006 * wave(t * 1.1)]); const a = -2.4 + 6.5 * r, x = -.25 + (310 + 288 * Math.cos(a)) / 2000, y = .3875 - (902 + 76 * Math.sin(a)) / 2000, h = mix3([x, y, .03], [.12, -.6, .1], Math.max(away, 1 - on(t, 21.5, 21.85))); place(RED_PEN, [h[0] + .017, h[1] - .06, h[2] + .03]); RED_PEN.quaternion.setFromUnitVectors(V(0, 1, 0), V(-.25, .92, -.3).normalize()); HG({ l: [-.4, -.6, 0], r: [h[0] + .035, h[1] - .125, h[2] + .055], thumb: [-.02, .06, .02] }); }

/* ---------- shots ---------- */
const g = (...k) => gaze(v, k), still = (...k) => gaze(v, [[-1, ...k], [END, ...k]]);
const WIDE = [0, 1.0, 4.3, 0, 1.86, -.6, 53], WIDE2 = [0, 1.0, 4.05, 0, 1.88, -.6, 53], NEAR = [0, 1.2, 3.3, 0, 1.6, -.6, 53], NEAR2 = [0, 1.2, 3.15, 0, 1.6, -.6, 53], WALL = still(0, 1.7, .4, .3, 1.7, -1.5, 50);
const IVS = [.12, 1.46, 1.75, .04, 1.2, -.5, 50], KIV = [-.5, 1.45, 1.4, .02, 1.16, -.5, 50], KIV2 = [-.42, 1.45, 1.15, .02, 1.18, -.5, 48];
const PHOTO = t => { const path = zoom(t); return path; }, zoom = (() => { const K = [[82, 0, 1.0, 4.9, 0, 1.92, -.6, 53], [87.7, 0, 1.0, 4.9, 0, 1.92, -.6, 53], [88.6, 0, 2.42, 1.7, 0, 2.45, -.6, 50], [91.7, 0, 2.4, 1.52, 0, 2.43, -.6, 50], [92.0, .3, 2.36, .75, .32, 2.38, -.6, 48], [93.6, .3, 2.36, .65, .32, 2.38, -.6, 48]]; return t => { const x = t - .3; let i = 0; while (i < K.length - 2 && x >= K[i + 1][0]) i++; const k = clamp((x - K[i][0]) / (K[i + 1][0] - K[i][0])); return mix3(K[i], K[i + 1], k * k * (3 - 2 * k)).slice(1); }; })();
const SHOTS = [
  [0, L, hook, g([-.3, ...WIDE], [2.5, 0, 1.0, 4.15, 0, 1.87, -.6, 53]), 0, DAY],
  [v(2.6), L, hook, g([2.5, 0, 1.0, 4.4, 0, 1.86, -.6, 54], [5.3, 0, 1.0, 4.2, 0, 1.86, -.6, 54]), 0, DAY],
  [v(5.2), L, hook, g([5.1, 0, 1.25, 2.6, 0, 1.66, -.6, 52], [7.0, 0, 1.35, 1.75, 0, 1.62, -.6, 50], [8.2, 0, 1.36, 1.7, 0, 1.62, -.6, 50]), 0, DAY],
  [v(8.0), H, calls, g([7.9, .05, 1.5, 1.5, 0, 1.38, -.4, 50], [10.5, .03, 1.5, 1.3, 0, 1.4, -.4, 49], [12.5, .02, 1.5, 1.15, 0, 1.42, -.4, 48]), 0, HOME],
  [v(12.4), RO, hears, g([12.3, 0, 1.55, 2.6, 0, 1.72, .2, 52], [14.7, 0, 1.55, 2.4, 0, 1.74, .2, 52]), 0, DAY],
  [v(14.62), PS, prints, g([14.5, 0, 1.45, 4.6, 0, 1.55, -.6, 53], [15.6, 0, 1.45, 4.4, 0, 1.55, -.6, 53]), 0, OFFICE],
  [v(15.5), H, mouthful, g([15.4, .04, 1.52, 2.1, .02, 1.4, -.4, 52], [17.6, .02, 1.52, 1.9, .01, 1.42, -.4, 52]), 0, HOME],
  [v(17.5), L, sweet, g([17.4, ...WIDE], [20.9, ...WIDE2]), 0, DAY],
  [v(20.9), H, calendar, WALL, 0, DAY],
  [v(200), H, prepares, g([200, 0, 1.5, 1.85, 0, 1.4, -.4, 52], [203.1, 0, 1.5, 1.7, 0, 1.4, -.4, 52]), 0, HOME],
  [v(203.05), H, screen, WALL, 0, HOME],
  [v(31.95), H, screen, WALL, 0, HOME],
  [v(33.75), H, blank, g([33.7, 0, 1.5, 1.5, 0, 1.4, -.4, 50], [36.4, 0, 1.5, 1.2, 0, 1.42, -.4, 48]), 0, HOME],
  [v(36.45), H, asksAI, g([36.4, -.1, 1.5, 1.7, 0, 1.36, -.4, 50], [39.0, -.06, 1.5, 1.45, 0, 1.38, -.4, 50]), 0, EVE],
  [v(38.95), H, screen, WALL, 0, EVE],
  [v(44.4), L, nothas, g([44.3, ...WIDE], [47.6, 0, 1.0, 4.0, 0, 1.88, -.6, 53]), 0, EVE],
  [v(47.5), L, climbs, g([47.4, 0, 1.1, 4.5, 0, 1.7, -.6, 53], [49.3, 0, 1.1, 4.4, 0, 1.75, -.6, 53], [51.9, 0, 1.2, 4.0, 0, 2.05, -.6, 53]), 0, NIGHT2],
  [v(51.85), L, morning, g([51.8, ...WIDE], [54.3, ...WIDE2]), 0, MORNING],
  [v(54.3), L, days, g([54.2, ...NEAR], [57.9, ...NEAR2]), 0, MORNING],
  [v(57.95), L, days, g([57.9, ...NEAR], [60.5, ...NEAR2]), 0, DAY],
  [v(60.55), L, days, g([60.5, ...NEAR], [64.4, ...NEAR2]), 0, MORNING],
  [v(64.4), L, snaps, g([64.3, -.1, 1.45, 4.1, .05, 1.85, -.6, 53], [66.4, -.1, 1.45, 4.0, .05, 1.85, -.6, 53]), 0, DAY],
  [v(66.3), L, snaps, still(0, 1.0, 4.9, 0, 1.92, -.6, 53), 0, DAY],
  [v(67.75), L, proud, g([67.7, -.3, 1.4, 1.75, -.36, 1.62, -.4, 49], [69.6, -.32, 1.4, 1.55, -.38, 1.62, -.4, 48]), 0, DAY],
  [v(69.5), L, proud, g([69.4, .36, 1.4, 1.7, .4, 1.6, -.4, 49], [71.2, .36, 1.4, 1.55, .4, 1.6, -.4, 48]), 0, DAY],
  [v(71.1), L, almost, g([71, ...NEAR], [73.3, 0, 1.2, 3.05, 0, 1.6, -.6, 52]), 0, DAY],
  [v(73.25), L, almost, g([73.2, -.32, 1.4, 1.65, -.38, 1.62, -.4, 49], [74.4, -.32, 1.4, 1.6, -.38, 1.62, -.4, 49]), 0, DAY],
  [v(74.35), L, almost, g([74.3, .36, 1.4, 1.55, .4, 1.6, -.4, 48], [76, .36, 1.4, 1.3, .4, 1.6, -.4, 47]), 0, DAY],
  [v(75.95), O, asks, g([75.9, ...IVS], [80.2, .1, 1.46, 1.55, .05, 1.2, -.5, 49]), 0, OFFICE],
  [v(210), O, asks, g([210, .1, 1.46, 1.35, .05, 1.2, -.5, 48], [212.7, .1, 1.46, 1.2, .05, 1.21, -.5, 47]), 0, OFFICE],
  [v(212.65), O, tells, g([212.6, ...KIV], [213.6, ...KIV2]), 0, OFFICE],
  [v(213.35), H, screen, WALL, 0, HOME],
  [v(78.26), O, asks, g([75.9, ...IVS], [80.2, .1, 1.46, 1.55, .05, 1.2, -.5, 49]), 0, OFFICE],
  [v(80.15), O, answers, g([80.1, ...KIV], [81.5, ...KIV2], [83, ...KIV2]), 0, OFFICE],
  [v(82.85), L, photo, PHOTO, 0, DAY],
  [v(84.1), O, answers, g([84, -.52, 1.45, 1.5, .02, 1.18, -.4, 50], [85.6, -.5, 1.45, 1.4, .02, 1.18, -.4, 50]), 0, OFFICE],
  [v(85.55), O, listens, g([85.5, ...IVS], [87.2, .1, 1.46, 1.6, .04, 1.2, -.5, 49]), 0, OFFICE],
  [v(87.15), L, photo, PHOTO, 0, DAY],
  [v(93.5), L, almost2, g([93.4, 0, 1.2, 3.2, 0, 1.6, -.6, 53], [95.2, 0, 1.2, 3.0, 0, 1.62, -.6, 53]), 0, DAY],
  [v(95.15), L, writes, g([95, 0, 2.36, 1.75, 0, 2.36, -.6, 45], [97.4, 0, 2.36, 1.75, 0, 2.36, -.6, 45]), 0, NIGHT2],
  [v(97.45), O, answers, g([97.4, ...KIV], [99, ...KIV2]), 0, OFFICE],
  [v(98.5), L, blind, g([98.4, 0, 1.2, 3.0, 0, 1.68, -.6, 53], [101.3, 0, 1.2, 2.9, 0, 1.7, -.6, 53]), 0, DAY],
  [v(101.2), O, listens, g([101.1, ...IVS], [102.1, .1, 1.46, 1.6, .04, 1.2, -.5, 49]), 0, OFFICE],
  [v(102.05), O, answers, g([102, ...KIV], [103.3, ...KIV2]), 0, OFFICE],
  [v(103.1), L, small, g([103, 0, 1.5, 3.7, 0, 2.2, -.6, 53], [103.9, 0, 1.5, 3.6, 0, 2.2, -.6, 53], [105.5, 0, 2.2, 1.55, 0, 2.38, -.6, 50]), 0, DAY],
  [v(105.65), O, listens, g([105.6, ...IVS], [108.8, .1, 1.46, 1.6, .04, 1.24, -.5, 50]), 0, OFFICE],
  [v(108.75), L, reads, g([108.7, 0, 1.0, 4.4, 0, 1.86, -.6, 53], [111.6, 0, 1.0, 3.9, 0, 1.9, -.6, 53]), 0, EVE],
  [v(111.45), L, glasses, g([111.4, -.02, 1.66, -1.5, 0, 1.53, .25, 47], [116.7, -.02, 1.66, -1.2, .02, 1.54, .25, 46]), 0, EVE],
  [v(116.7), L, passes, g([116.6, ...NEAR], [118.3, ...NEAR2]), 0, EVE],
  [v(118.2), L, next, g([118.1, ...WIDE], [120.6, ...NEAR]), 0, MORNING],
  [v(120.6), L, small2, g([120.5, 0, 2.2, 1.7, 0, 2.4, -.6, 50], [121.8, 0, 2.2, 1.6, 0, 2.38, -.6, 50], [122.6, 0, 2.2, 1.55, 0, 2.36, -.6, 50], [124.6, 0, 2.2, 1.48, 0, 2.36, -.6, 50]), 0, MORNING],
  [v(124.45), L, next, g([124.4, 0, 1.4, 1.6, 0, 1.64, -.4, 49], [126, 0, 1.4, 1.45, 0, 1.64, -.4, 49]), 0, MORNING],
  [v(125.95), L, passer, g([125.3, ...NEAR], [129.4, ...NEAR2], [131.4, ...WIDE], [133.4, 0, 1.0, 4.2, 0, 1.86, -.6, 53]), 0, MORNING],
];
function almost2(t) { const k = clamp((t - v(93.5)) / 1.6); almost(v(71.6) + 4.0 * 0 + mix(3.4, 4.0, k)); lane0(t, HOT, P2, S); }
function small2(t) { lane0(t, SAID2); }
function blank(t) { only(hAll, SH, CH); const low = on(t, 35.0, 35.5); SH.pose({ at: [0, 0, -.4], look: [0, mix(-.4, -.7, low)], brow: 1, mood: low > .4 ? 'sad' : undefined, talk: .4 * on(t, 33.8, 33.9) * (1 - on(t, 34.2, 34.3)), shut: false, head: [.08 + .08 * low, 0, 0], l: [.08, 1.2, .4], r: [-.08, 1.2, .4] }); place(CH, SH.near(0, 1.24, .42), [-.5, 0, 0]); }
const SUN = pill(H, 'Ravivaar'); hAll.push(SUN);
function prepares(t) { ready(t - 170.25); place(SUN, [0, 2.12, -.7]); } // Sunday, just before the class
function ready(t) { // his turn: hair, back straight, a deep breath
  only(hAll, SH, CH); const hair = on(t, 29.75, 30.05) * (1 - on(t, 30.75, 31.05)), up = on(t, 31.0, 31.4); SH.pose({ at: [0, .03 * up, -.4], look: [0, mix(-.35, -.1, up)], brow: mix(.5, .9, up), mood: 'smile', shut: wink(t), head: [mix(.1, -.03, up), 0, .08 * hair], l: [.09, 1.14, .4], r: mix3([-.09, 1.14, .4], [-.2 + .06 * wave(t * 9), 1.78, .12], hair) }); place(CH, SH.near(.05, 1.18, .42), [-.5, 0, 0]);
}
function asksAI(t) { // typing, then waiting for the answer
  only(hAll, SH, CH); const tap = t < v(38.5) ? wave(t * 21) : 0; SH.pose({ at: [0, 0, -.4], look: [0, -.55], brow: .5, shut: wink(t), head: [.12, 0, 0], l: [.09, 1.14, .4], r: [-.07 + .02 * tap, 1.17 + .025 * tap, .43] }); place(CH, SH.near(.03, 1.18, .4), [-.5, 0, 0]);
}
const SUBS = [
  [0, 1.5, 'Poori gali mein,<br><b>Sonu</b> ka'], [1.5, 2.65, '<b>banner</b> laga tha.'], [2.75, 4.0, '"<b>Badhai ho Sonu!</b>'], [4.0, 5.1, '<b>Naukri</b> lag gayi."'], [5.4, 6.8, 'Sonu ki naukri...'], [6.8, 7.9, '<b>lagi nahi thi.</b>'],
  [8.25, 9.4, 'Usne phone pe,'], [9.4, 10.6, 'bas <b>itna</b> kaha tha.'], [10.75, 12.4, '"Papa, <b>interview</b><br>lag gaya."'], [12.8, 13.8, 'Papa ne sirf,'], [13.8, 15.3, '"<b>lag gaya</b>" suna.'], [15.65, 17.4, 'Sonu <b>sach</b> bolne<br>hi wala tha.'], [17.6, 18.7, 'Tab tak Papa,'], [18.7, 20.9, 'poori gali mein<br><b>mithai</b> baant chuke the.'], [21.1, 21.9, 'Aur <b>interview?</b>'], [22.0, 22.8, '<b>Shukravaar</b> ko.'], [22.95, 23.9, '<b>Paanch din</b> baad.'],
  [200.3, 201.35, '<b>Ravivaar</b> ko,'], [201.35, 203.1, '<b>digital marketing</b><br>ki class mein,'], [203.1, 204.28, '<b>mock interview</b> hua.'], [32.1, 33.75, '"Aapka kaunsa<br><b>ad fail</b> hua?"'], [34.4, 36.4, 'Sonu ke paas<br><b>jawab nahi</b> tha.'],
  [36.95, 39.0, 'Ghar pe, usne<br><b>AI se</b> poochha.'], [39.15, 40.2, '"<b>Fail ad</b> matlab?"'], [40.4, 41.35, 'AI ne likha,'], [41.5, 42.85, '"Jise <b>sab dekhein,</b>'], [42.85, 44.4, 'par <b>samjhe koi nahi."</b>'], [44.8, 45.95, 'Aisa ad, Sonu ke paas'], [45.95, 47.4, '<b>tha hi nahi.</b>'],
  [47.8, 48.95, '<b>Raat do baje,</b>'], [48.95, 50.2, 'Sonu <b>seedhi</b> leke,'], [50.2, 51.5, 'banner tak gaya.'], [52.1, 54.1, 'Subah, banner<br><b>wahin tha.</b>'],
  [54.5, 55.3, '<b>Somvaar.</b>'], [55.35, 57.85, 'Ek aunty ne, apne bete ki<br><b>CV</b> pakda di.'], [58.1, 58.8, '<b>Mangalvaar.</b>'], [58.85, 60.45, 'Ek uncle ne<br><b>udhaar</b> maanga.'], [60.7, 61.3, '<b>Budhvaar.</b>'], [61.35, 62.9, 'Doodh wale ne, <b>teen saal</b>'], [62.9, 64.3, 'purana <b>hisaab</b><br>nikaal liya.'],
  [64.8, 66.2, '<b>Guruvaar</b> ko, Papa ne'], [66.2, 67.8, 'banner ke neeche<br><b>photo</b> khichwayi.'], [67.95, 69.9, 'Sonu ne unhe<br><b>itna khush,</b>'], [69.9, 71.1, 'kabhi nahi dekha tha.'], [71.35, 73.2, '"Papa, woh <b>naukri...</b>"'], [73.4, 74.3, '"<b>Haan beta?</b>"'], [74.65, 75.6, '"<b>Kuch nahi.</b>"'],
  [76.2, 77.0, '<b>Shukravaar.</b>'], [210.2, 212.65, '"<b>Digital marketing</b><br>kahan seekh rahe hain?"'], [212.8, 214.55, '"<b>Jiti AI Academy</b><br>mein, sir.'], [214.65, 215.95, '<b>AI ke saath."</b>'], [78.35, 80.4, '"Aapka kaunsa<br><b>ad fail</b> hua?"'], [81.6, 82.8, 'Sonu ne <b>phone</b> nikaala.'], [83.05, 84.1, '<b>Papa wali</b> photo.'], [84.2, 85.5, '"Sir, <b>yeh."</b>'], [85.75, 87.15, '"Ismein <b>fail</b> kya hai?"'], [87.4, 88.4, '"<b>Neeche</b> padhiye."'],
  [88.8, 90.05, '"Naukri abhi<br><b>lagi nahi.</b>'], [90.2, 91.75, 'Interview <b>Shukravaar</b><br>ko hai.'], [91.88, 93.0, '<b>Sonu."</b>'], [93.65, 95.1, 'Jo woh <b>Papa se</b><br>bol nahi paaya,'], [95.2, 97.4, 'us raat <b>banner pe</b><br>likh aaya tha.'],
  [97.75, 99.0, '"<b>Chaar din</b> se<br>likha hai, sir.'], [99.15, 100.2, '<b>Poori gali</b> ne dekha.'], [100.3, 101.25, '<b>Kisi ne padha nahi."</b>'], [101.4, 102.0, '"<b>Kyun?</b>"'], [102.15, 104.35, '"<b>Badhai</b> itni<br><b>badi</b> likhi thi,'], [104.45, 106.0, 'ki <b>sach</b><br>chhota pad gaya."'],
  [106.8, 108.8, 'Jawab, <b>Somvaar</b><br>ko aana tha.'], [108.95, 110.0, 'Par ghar pe, <b>Papa</b>'], [110.0, 111.5, 'banner ke neeche<br>khade the.'], [111.65, 112.8, '<b>Chashma</b> pehen ke.'], [113.75, 115.0, '<b>Pehli baar,</b>'], [115.0, 116.5, 'kisi ne <b>poora padha</b> tha.'], [116.85, 118.1, 'Papa <b>kuch nahi</b> bole.'],
  [118.35, 119.4, '<b>Agli subah,</b>'], [119.4, 120.6, 'Sonu ki line ke neeche,'], [120.6, 121.75, '<b>ek aur line</b> thi.'], [121.9, 123.8, '"<b>Phir bhi,</b><br>badhai ho.'], [123.9, 124.8, '<b>Papa."</b>'], [125.6, 127.0, 'Tabhi ek uncle guzre.'], [127.2, 128.55, '"<b>Badhai ho Sonu!</b>'], [128.55, 129.6, '<b>Party kab?"</b>'], [129.9, 130.9, 'Unhone,'], [130.9, 132.2, '<b>woh bhi</b> nahi padha.'],
].map(([a, b, s]) => [a < .1 ? 0 : v(a), v(b), s]);
export { SHOTS };
film({ shots: RT.shots(SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { use(); act(t, k); }, ...x])), subs: RT.subs(SUBS), rooms: [L, H, RO, PS, O], end: RT.length + .13, lens: .3 });
