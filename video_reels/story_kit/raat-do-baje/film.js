// "Raat Do Baje". The camera stands beside Arif and beside Mehta ji; only screens are seen through Arif's eyes.
// x = seconds in audio/raat-do-baje-voice.mp3 (see raat-do-baje-map.json); v(x) = seconds in the film.
// The point of the film: the gold light goes out in the first picture and we do not see why. The last picture is the same one, lower by half a metre.
import LIPS from './lips.js';
import { box, ball, clamp, ramp, limb } from '../kit.js';
import { film, V, P2, me, mine, gaze, mix, mix3, wave, quad, MORNING, DAY, HOME } from '../look.js';
import { phone, laptop } from '../do-tiffin/world.js';
import { pill, cup } from '../biodata/world.js';
import { arif, mehta, sir, pota, family, sleeper, arm, glow, light, deskphone, PHONE, NOTE, PAGE, BOARD, CITY, GAME, IDEA, SCR, hall, office, close, lane, shop, bedroom, city, room, CORAL, SKIN, OLD } from './world.js';
const v = x => x + .3, END = 139.4;
const DARK = [1, 1.05, 1.02, '#8fa6ff', .35, .5], LAMP = [1, 1.05, 1.02, '#ffe2c6', .25, .5], FLOOR = [.96, 1.05, 1.04, '#a9bcff', .75, .85], LANE = [1.06, 1.03, 1.03, '#fff0d6', 2, 1.7], PALE = [.9, 1.04, 1, '#cfd8ff', .9, 1];
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13, hop = (t, k = 0, h = .03) => h * Math.abs(wave(t * 6 + k));
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); });
const IDLE = { l: [.29, .74, .1], r: [-.29, .74, .1] }, LAPS = { l: [.13, .98, .3], r: [-.13, .98, .3] };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; };
const memo = (tex, st = {}) => s => { const k = JSON.stringify(s); if (st.k !== k) { st.k = k; tex.redraw(s); } }, board = memo(BOARD), dial = memo(PHONE), game = memo(GAME), slip = memo(NOTE);

/* ---------- his phone and his monitor ---------- */
const HG = mine({ skin: SKIN, sleeve: CORAL, cuff: '#e98a72' }), TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]); quad(TALL, .468, .749, SCR, [0, 0, .012]);
function cell_(t, s, hands = true) { only(oAll, DP); DP.led.scale.setScalar(1); SCR.redraw(s); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)]); TALL.scale.setScalar(.96); HG(hands ? { l: [.226, -.2, .02], r: [-.226, -.2, .02], thumb: [.05, .03, .04] } : { l: [.5, -1.2, 0], r: [-.5, -1.2, 0] }); }

/* ---------- the call floor at night ---------- */
const O = office(), A = arif(O, true), B = sir(O), DP = deskphone(O), PG = quad(O, .24, .32, PAGE, [0, .662, .06], { rot: [-P2, 0, 0] }), NAME = pill(O, 'Arif', .46), ID = IDEA.map(x => quad(O, .42, .357, x, [0, 0, 0])), MOB = phone(O);
MOB.scale.setScalar(.62); ID.forEach(m => m.renderOrder = 8); const oAll = [A, B, DP, NAME, ...ID, MOB];
const SEAT = { at: [0, .03, -.55], sit: 1 }, DESK = { l: [.2, 1.0, .42], r: [-.2, 1.0, .42] }, TYPE = t => ({ l: [.24, 1.0 + .012 * wave(t * 17), .44], r: [-.1, 1.0 + .012 * wave(t * 19), .44] });
function floor_(t, { n = '19:00', ok = 0, hot = 0, ring = 0, tubes = 1, off = 1 } = {}, ...show) { only(oAll, A, DP, ...show); board(off ? { off } : { n, ok, hot }); O.lights(tubes); const r = ring && t % .5 < .3 ? 1 : 0; place(DP, [-.46, .655 + .006 * r, .02], [0, -.35, .035 * r * wave(t * 90)]); DP.led.material.color.set(r ? '#ff4b3a' : '#4a2a30'); DP.led.scale.setScalar(r ? 1.9 : 1); }
function hook(t) { floor_(t, { ring: 1, off: 0 }, NAME); place(NAME, [.44, 1.42, -.45]); const k = on(t, 2.0, 2.4); A.pose({ ...SEAT, look: [mix(0, -.6, k), mix(0, -.3, k)], brow: mix(.2, 1, k), shut: false, head: [0, -.25 * k, 0], ...DESK }); }
const line = t => cell_(t, { step: 'line', k: clamp((t - v(6.4)) / 1.9) * 9.9 }, false);
function works(t) { floor_(t); A.pose({ ...SEAT, look: [.25 * wave(t * .9), .05], brow: .3, shut: wink(t, 1), head: [0, .06 * wave(t * 1.1), .03 * wave(t * 2)], ...TYPE(t) }); }
function alone(t) { const k = clamp((t - v(10.9)) / 1.2); floor_(t, { off: 0, tubes: Math.max(1, 6 - Math.floor(k * 6)) }); A.pose({ ...SEAT, look: [.8 * wave((t - v(10.9)) * 2.6), .2], brow: .9, shut: false, head: [0, .3 * wave((t - v(10.9)) * 2.6), 0], ...DESK }); }
function first(t) { floor_(t); const s = said(t, 13.7, 15.95); A.pose({ ...SEAT, look: [mix(.1, 0, on(t, 13.6)), mix(-.5, 0, on(t, 13.6))], brow: .6, mood: s > .06 || t < v(13.7) ? undefined : 'smile', talk: s, shut: false, head: [0, 0, .05 * wave(t * 3)], l: [.2, 1.0, .42], r: t > v(13.5) ? [-.3, 1.14 + .03 * wave(t * 5), .38] : DESK.r }); }
function stuck(t) { floor_(t); A.pose({ ...SEAT, look: [.4 * wave(t * 5), .1], brow: 1.2, talk: .18, shut: t > v(19.2) && t < v(19.35), ...DESK }); }
function chats(t) { const rain = t > v(24.05), i = rain ? 1 : 0, t0 = v(rain ? 24.05 : 23.25); floor_(t, {}, ...(t > v(23.25) ? [ID[i]] : [])); if (t > v(23.25)) { place(ID[i], [.27, 1.83, -.45], [0, 0, .04 * wave(t * 4)]); ID[i].scale.setScalar(Math.min(1, (t - t0) * 6 + .01)); } A.pose({ ...SEAT, look: [.1, .1], brow: .8, mood: 'smile', shut: wink(t, 2), head: [0, 0, .09 * wave(t * 4)], l: [.16, 1.0, .42], r: t > v(23.25) ? [-.36, 1.32 + .08 * wave(t * 6), .3] : DESK.r }); }
function tv(t) { floor_(t, {}, ID[2]); place(ID[2], [.27, 1.83, -.45], [0, 0, .03 * wave(t * 4)]); ID[2].scale.setScalar(clamp((t - v(30.4)) * 6, .01, 1)); const k = on(t, 30.3, 30.7); A.pose({ ...SEAT, look: [0, .2], brow: 1, shut: false, head: [0, 0, .12 * k], l: mix3(DESK.l, [.46, 1.16, .26], k), r: mix3(DESK.r, [-.46, 1.16, .26], k) }); }
const behind = o => ({ at: [.47, 0, -1.02], yaw: -.3, l: [.3, .8, .05], r: [-.14, 1.12, .28], ...o });
function rule(t) { floor_(t, {}, B); const s = said(t, 33.7, 38.8), w = t > v(36.55); B.pose(behind({ look: [-.35, -.6], head: [.16, -.1, 0], brow: -.9, talk: s, shut: false, l: w ? [.34, 1.34 + .05 * wave(t * 9), .34] : [.24, 1.4, .34] })); A.pose({ ...SEAT, look: [.3, .4], brow: 1.2, mood: 'sad', shut: wink(t, 1), head: [0, 0, 0], l: [.1, 1.0, .42], r: [-.1, 1.0, .42] }); }
function red(t) { floor_(t, { off: 0, hot: .5 + .5 * wave(t * 9) }); A.g.visible = false; }
function talks(t) { floor_(t); const a = said(t, 40.8, 42.35), s = a + said(t, 46.6, 50.2), out = on(t, 48.2, 48.7); A.pose({ ...SEAT, yaw: mix(0, .25, out), look: [mix(0, .7, out), mix(0, .4, out)], brow: mix(.6, 1, out), mood: s > .05 ? undefined : t < v(43) ? 'smile' : 'sad', talk: s, shut: t < v(42) && wink(t, 1), head: [-.1 * out, .25 * out, .04 * wave(t * 3)], l: [.18, 1.0, .42], r: [-.28, 1.1 + .03 * wave(t * 4), .4] }); }
function press(t) { // the boss stands right behind him
  floor_(t, {}, B); const near = on(t, 54.9, 55.6), s = said(t, 58.2, 60.3); B.pose(behind({ at: [mix(.9, .47, near), 0, -1.02], look: [-.35, -.6], head: [.16, -.1, 0], brow: -.8, mood: 'sad', shut: false, l: [.2, 1.5, .25], r: mix3([-.29, .8, .1], [-.14, 1.12, .28], near) })); A.pose({ ...SEAT, look: [s > .05 ? 0 : .7 * near, .1], brow: 1.2, mood: s > .05 ? undefined : 'sad', talk: s, shut: false, head: [0, 0, 0], ...DESK, ...(t > v(61.1) ? { r: mix3(DESK.r, [-.3, 1.04, .44], on(t, 61.15, 61.5)) } : {}) });
}
function green(t) { const k = t > v(63.95); floor_(t, { off: 0, n: k ? '0:14' : '19:00', ok: +k, hot: k ? 1 - on(t, 64, 64.5) : 0 }); A.g.visible = false; }
function nosmile(t) { floor_(t, { n: '0:14', ok: 1 }); A.pose({ ...SEAT, look: [-.5, -.5], brow: 1, mood: 'sad', shut: t > v(65.05) && t < v(65.2), head: [.12, -.2, 0], ...DESK }); }
function waits(t) { const q = t > v(68.3), k = q ? on(t, 69.9, 70.4) : 0; floor_(t, { n: '3:10', ok: 1 }); A.pose({ ...SEAT, lean: q ? .12 : 0, look: [-.75, -.55], brow: 1, mood: 'sad', shut: wink(t, q ? 2 : 1) && !q, head: [.1, -.35 + .1 * k, q ? .14 : 0], l: q ? [.07, 1.28, .3] : DESK.l, r: [-.2, 1.0, .42] }); }
function silent(t) { floor_(t, { off: 0 }); A.pose({ ...SEAT, look: [0, -.5], brow: 1, mood: 'sad', shut: wink(t, 2), head: [.14, 0, 0], ...DESK }); }
function again(t) { const k = on(t, 130.5, 130.8), up = on(t, 131.1, 131.5); floor_(t, { off: 0, n: '3:10', ok: 1, ring: t < v(131.2) }); A.pose({ ...SEAT, look: [mix(0, -.7, k) * (1 - up), mix(0, -.3, k)], brow: mix(.3, 1.1, k), mood: k > .5 ? 'smile' : undefined, shut: false, head: [0, -.3 * k * (1 - up), 0], l: DESK.l, r: mix3(DESK.r, [-.3, 1.5, .1], up) }); }

/* ---------- things on his desk ---------- */
const C = close(), CP = deskphone(C), PAPER = quad(C, .9, 1.2, PAGE, [0, .004, 0], { rot: [-P2, 0, 0] }), FING = arm(C, CORAL, SKIN), ST = quad(C, .6, .42, NOTE, [0, .006, 0], { rot: [-P2, 0, .04] }), cAll = [CP, PAPER, FING, ST];
const page = t => { only(cAll, PAPER, FING); const k = clamp((t - v(19.8)) / 1.25), y = mix(-.36, .36, Math.min(3, Math.floor(k * 4) + Math.min(1, (k * 4 % 1) * 2.2)) / 3); place(FING, [.16 + .02 * wave(t * 9), .03, y], [0, .5, 0]); if (k >= 1) FING.position.x += .05 * wave(t * 11); };
const note = t => { only(cAll, ST, FING); const k = clamp((t - v(51.55)) / 1.5); slip({ k: Math.round(k * 24) / 24 }); place(FING, [mix(-.2, .22, k < .28 ? k / .28 : (k - .28) / .72), .03, k < .28 ? -.06 : .09], [0, .5, 0]); };
const cut = t => { only(cAll, CP, FING); const s = Math.min(14, 9 + Math.floor((t - v(60.4)) * 3.4)); dial({ s: 'MEHTA JI', n: '0:' + String(s).padStart(2, '0') }); place(CP, [0, 0, 0]); CP.led.material.color.set(t < v(61.75) ? '#ff4b3a' : '#4a2a30'); const k = on(t, 61.3, 61.65) * (1 - on(t, 62.1, 62.5)); place(FING, [mix(.3, .05, k), mix(.3, .1, k), mix(.3, .11, k)], [0, .4, 0]); };
const quiet = t => { only(cAll, CP); dial({ s: t < v(68) ? 'SHUKRAVAAR' : 'SHANIVAAR', n: '2:0' + (t < v(68) ? t > v(66.3) ? 1 : 0 : t > v(69.1) ? 1 : 0), col: '#9fb0d8' }); place(CP, [0, 0, 0]); CP.led.material.color.set('#4a2a30'); };

/* ---------- Mehta ji's hall ---------- */
const G = hall(), M = mehta(G), AG = arif(G), PO = pota(G), F = family(G), S = F.map((_, i) => sleeper(G, i)), CELL = phone(G), TAB = box(G, [.34, .24, .016], '#16181f', [0, 0, 0]), ARM = arm(G, '#efe6d2', OLD), KID = arm(G, '#4f9a5b', '#c98e62'), CUPS = [cup(G), cup(G)], NIGHT = ['Raat 1', 'Raat 2', 'Raat 3', 'Raat 4'].map(s => pill(G, s, .5)), BLUE = glow(G, '#8fc6ff', .9), BL = light(G, '#9fd0ff', [0, 0, 0], 1.6, 1.4);
quad(TAB, .32, .218, GAME, [0, 0, .009]); CELL.scale.setScalar(.72); CELL.material.color.set('#c9d2e4'); const CH2 = G.chair.clone(); G.add(CH2); const TOWEL = F.map((_, i) => box(G, [.13, .36, .05], ['#fff8e6', '#9fdcff', '#f4b8c4', '#d5f3c4'][i % 4], [0, 0, 0]));
const gAll = [M, AG, PO, ...F, ...S, CELL, TAB, ARM, KID, ...CUPS, ...NIGHT, CH2, BLUE, G.chair, G.lamp, ...TOWEL];
function hall_(t, { led = 1, dark = false, lamp = false, day = false }, ...show) { only(gAll, ...show); G.on(led); G.time(day ? 11 : 2, day ? 20 : 0, t); G.dark.forEach(m => m.visible = dark); G.lamp.visible = lamp; G.warm.visible = lamp; BL.visible = false; G.line.visible = G.kit.visible = !dark; G.steam.forEach((m, i) => { const k = (t * .6 + i / 3) % 1; m.visible = day; m.position.set(1.22 + .05 * wave(t * 2 + i), .8 + .5 * k, -.46); m.scale.setScalar(.5 + k); m.material.opacity = .5 * (1 - k); }); }
const LED = (t, off) => +(t < v(off)), EAR = [-.26, 1.56, .08], ear = p => place(CELL, p.near(-.23, 1.6, .06), [0, -.75 + p.g.rotation.y, .12]);
function light_(t) { hall_(t, { led: LED(t, .42) }); } // the first picture: the cause is out of sight
const MSEAT = { at: [0, 0, -.35], sit: 1 };
function whisper(t, { dark = true, look = [0, 0], head = [.05, 0, 0], brow = .5, mood, cup = true, s = 0, low = 0, ...o } = {}, ...show) { // one small lamp, everything behind him black
  hall_(t, { led: 0, dark, lamp: true }, M, CELL, G.chair, G.lamp, ...show); place(G.chair, [0, 0, -.35]); place(G.lamp, [.56, 0, -.3]); M.pose({ ...MSEAT, look, brow, mood: s > .05 ? undefined : mood, talk: s, shut: wink(t, 1), head, l: cup ? [.15, 1.47, .3] : LAPS.l, r: mix3(EAR, [-.06, 1.16, .36], low), ...o }); place(CELL, M.near(...mix3([-.23, 1.6, .06], [-.02, 1.2, .4], low)), mix3([0, -.75, .12], [-.5, 0, 0], low));
}
const net = t => whisper(t, { s: said(t, 3.85, 6.05), look: [.3 * wave(t * 2), .05], brow: .8 });
const asks = t => whisper(t, { s: said(t, 16.2, 18.7), look: [0, 0], brow: t > v(17.5) ? 1 : .6, mood: 'smile', cup: t < v(17.3), l: undefined, ...(t < v(17.3) ? {} : { l: [.2, 1.08, .36] }) });
const slow = t => whisper(t, { look: [.5 * wave(t * 2.4), .1], brow: .9, head: [.08, .2 * wave(t * 1.2), 0], lean: .06 });
function voice(t) { // a blue glow in the dark goes out with the shout
  whisper(t, { look: [t > v(28.2) ? -.7 : 0, .2], brow: t > v(28.2) ? 1.3 : .6, cup: true }, BLUE); BLUE.visible = t < v(28.55) || t > v(29.1); BLUE.position.set(-.64, 1.28, -.9); BLUE.scale.setScalar(.9 + .12 * wave(t * 13)); }
const small = t => whisper(t, { look: [0, -.1], brow: .9, mood: 'sad', cup: false });
const sleeps = t => whisper(t, { s: said(t, 39.3, 40.6), look: [0, .05], brow: .9, mood: 'smile', cup: false, l: [.24, 1.16, .36] });
const invites = t => whisper(t, { s: said(t, 50.5, 53.4), look: [0, 0], brow: .7, mood: 'smile', cup: false, l: [.3, 1.2 + .04 * wave(t * 5), .36] });
const beta = t => whisper(t, { s: said(t, 56.85, 58.15), look: [.3 * wave(t * 2), .05], brow: .8 });
const ekbaat = t => whisper(t, { s: said(t, 60.4, 61.6), look: [0, .05], brow: 1, mood: 'sad', cup: false, l: [.24, 1.16, .36], lean: .08 });
const BED = [[-.9, 1.42], [-.3, 1.5], [.3, 1.46], [.9, 1.42], [-1.2, -.75], [1.22, -.7], [-.62, -.95], [.62, -1.05]];
function lit(t) { // the same picture. Then the light comes on
  const k = t > v(84.75), d = !k; whisper(t, { dark: d, s: 0, look: k ? [.5 * wave(t * 3), -.4] : [.3 * wave(t * 2), .05], brow: k ? 1.3 : .8, mood: k ? 'smile' : undefined, cup: true }, ...(k ? [...S, PO, TAB] : [])); if (!k) return; G.on(1); S.forEach((m, i) => { place(m, [BED[i][0], 0, BED[i][1]], [0, .08 * wave(i * 3), 0]); m.breathe(t); });
  PO.pose({ at: [-.62, -.22, -.35], sit: 1, yaw: .35, look: [0, -.7], brow: .3, shut: false, head: [.15, 0, 0], l: [.15, 1.08, .36], r: [-.15, 1.08, .36] }); game({ dead: 0, now: Math.round(t * 15) / 15 }); place(TAB, PO.near(0, 1.12, .42), [-.6, .35, 0]); TAB.scale.setScalar(.8);
}
const SPOT = [[.84, -.98, .5], [-.98, -.35, 2.6], [.22, -.95, .1], [-.55, -1.15, .9], [.72, -.1, -.5], [0, .5, 0], [0, .1, 0], [0, 1.0, 0]];
function full(t) { // ten people and not a quiet corner
  hall_(t, { day: true }, M, PO, TAB, ...F, G.chair); place(G.chair, [.72, 0, -.1], [0, -.5, 0]); F.forEach((p, i) => { const [x, z, yaw] = SPOT[i], kid = i > 4, a = t * 1.7 + i * 2.1, o = { at: kid ? [.62 * wave(a), hop(t * 1.6, i, .07), z] : [x, hop(t, i, .012), z], yaw: kid ? (Math.cos(a) > 0 ? 1.2 : -1.2) : yaw, step: kid ? .5 * wave(t * 13 + i) : 0, look: [.4 * wave(t * 2 + i), 0], brow: .6, mood: 'smile', shut: wink(t, i), ...IDLE };
    if (i === 0) Object.assign(o, { l: [.3, 1.0, .35], r: [-.05 + .07 * wave(t * 7), 1.02, .4 + .05 * Math.cos(t * 7)] }); if (i === 1) Object.assign(o, { r: [-.1, 1.5 + .04 * wave(t * 12), .42] }); if (i === 2) Object.assign(o, { l: [.3, 1.68, .12], r: [-.3, 1.68, .12] }); if (i === 3) Object.assign(o, { r: [.02 + .05 * wave(t * 16), 1.48, .3], mood: undefined, talk: .5 }); if (i === 4) Object.assign(o, { sit: 1, at: [x, 0, z], ...LAPS }); if (kid) Object.assign(o, { l: [.4, 1.62, .1], r: [-.4, 1.62, .1], talk: .6, mood: undefined }); p.pose(o); });
  PO.pose({ at: [-.72, 0, .75], yaw: .3, look: [0, -.6], brow: .2, shut: wink(t, 4), l: [.15, 1.1, .36], r: [-.15, 1.1, .36] }); game({ dead: 0, now: Math.round(t * 15) / 15 }); place(TAB, PO.near(0, 1.14, .42), [-.6, .3, 0]); TAB.scale.setScalar(.8); M.pose({ at: [.02, 0, -.45], look: [0, 0], brow: .9, mood: 'smile', shut: wink(t, 2), l: [.5, 1.3 + .05 * wave(t * 5), .2], r: [-.5, 1.3 - .05 * wave(t * 5), .2] });
}
const TWO = { a: { at: [-.44, 0, -.3], yaw: .55, sit: 1 }, m: { at: [.44, 0, -.3], yaw: -.55, sit: 1 } };
function pair(t, a = {}, m = {}, near = true) { // tea for two, the family goes on behind them
  hall_(t, { day: true }, AG, M, G.chair, CH2, ...CUPS, F[0], F[2], F[5]); place(G.chair, [.44, 0, -.3], [0, -.55, 0]); place(CH2, [-.44, 0, -.3], [0, .55, 0]); [[F[0], 1.12, -.4], [F[2], .1, .1]].forEach(([p, x, y], i) => p.pose({ at: [x, 0, -1.12], yaw: i ? Math.PI - .2 : y, look: [0, -.3], brow: .3, mood: 'smile', shut: wink(t, i), l: i ? [.3, 1.68, .12] : [.3, 1.0, .35], r: i ? [-.3, 1.68, .12] : [-.05 + .05 * wave(t * 5), 1.02, .4] })); F[5].pose({ at: [-.7 + .1 * wave(t), hop(t, 1, .05), -1.0], yaw: .4, look: [0, 0], brow: .6, mood: 'smile', shut: wink(t, 2), ...IDLE });
  AG.pose({ ...TWO.a, look: [.5, 0], brow: .6, shut: wink(t, 3), l: [.13, 1.02, .34], r: [-.05, 1.05, .36], ...a }); M.pose({ ...TWO.m, look: [-.5, 0], brow: .6, mood: 'smile', shut: wink(t, 1), l: [.05, 1.05, .36], r: [-.13, 1.02, .34], ...m }); place(CUPS[0], AG.near(.05, 1.08, .4)); place(CUPS[1], M.near(-.05, 1.08, .4)); if (near) [0, 2, 5].forEach(i => { F[i].g.visible = false; });
}
const notalone = t => { const s = said(t, 78.6, 79.7); pair(t, { look: [wave((t - v(78.3)) * 3), .1], head: [0, .35 * wave((t - v(78.3)) * 3), 0], brow: 1.3, talk: s, shut: false }); };
function queue(t) { // the line for the bathroom
  const P = [F[1], F[3], F[4], F[2]], k = t < v(80.85); hall_(t, { day: true }, M, ...P, ...P.map((_, i) => TOWEL[i])); G.line.visible = false; P.forEach((p, i) => { p.pose({ at: [-.62 + .24 * i, hop(t, i, .015), -1.1 + .2 * i], yaw: -.95, look: [-.3, .1], brow: i % 2 ? 1 : -.5, mood: i % 2 ? 'sad' : undefined, shut: wink(t, i), head: [0, .2 * wave(t * 1.6 + i), 0], step: .12 * wave(t * 7 + i), l: [.1, 1.05, .28], r: i ? [-.1, 1.05, .28] : [-.05, 1.5 + .05 * wave(t * 13), .44] }); place(TOWEL[i], p.near(.17, 1.14, .05), [0, -.95, 0]); TOWEL[i].scale.setScalar(i === 4 ? .6 : 1); });
  const s = said(t, 79.8, 83.0); M.pose({ at: [.42, 0, .25], yaw: -.3, look: k ? [0, 0] : [-.5, 0], brow: 1, mood: s > .05 ? undefined : 'smile', talk: s, shut: false, l: [.3, .9, .1], r: [-.5, 1.35 + .05 * wave(t * 7), .22] });
}
const akela = t => { const s = said(t, 79.8, 80.8); pair(t, { brow: 1, look: [.5, 0] }, { look: [0, 0], talk: s, mood: s > .05 ? undefined : 'smile', brow: 1.3, shut: false, l: [.5, 1.3, .2], r: [-.5, 1.3, .2] }); CUPS[1].visible = false; };
const why = t => pair(t, { talk: said(t, 86.8, 89), brow: .9, shut: wink(t, 2) }, { mood: t > v(88.9) ? undefined : 'smile', look: [-.5, t > v(89.1) ? -.5 : 0] }, false);
const firstnight = t => pair(t, {}, { look: [-.45, 0], talk: said(t, 89.95, 91.5), mood: said(t, 89.95, 91.5) > .05 ? undefined : 'smile', brow: .7 });
function hears(t) { const k = on(t, 94.3, 95.0); whisper(t, { look: [0, mix(.1, -.6, k)], brow: 1.1, mood: 'sad', cup: false, low: k, head: [.12 * k, 0, 0] }); }
const youwere = t => pair(t, { mood: 'sad', look: [.4, 0] }, { look: [-.45, 0], head: [.03, 0, .04], talk: said(t, 95.35, 96.95), mood: said(t, 95.35, 96.95) > .05 ? undefined : 'smile', brow: .8 });
const why2 = t => pair(t, { look: [.4, t < v(97.6) ? -.5 : 0], talk: said(t, 97.8, 99.3), mood: said(t, 97.8, 99.3) > .05 ? undefined : 'sad', brow: 1.1, cry: t > v(97.3) ? (t - v(97.3)) * .5 : 0, shut: t > v(97.4) && t < v(97.55) }, {});
const fear = t => pair(t, { mood: 'sad' }, { look: [-.45, 0], talk: said(t, 99.4, 101.7), mood: said(t, 99.4, 101.7) > .05 ? undefined : 'sad', brow: 1 });
function holds(t) { whisper(t, { look: [0, -.6], brow: 1, mood: 'sad', cup: false, low: 1, head: [.14, 0, 0] }); }
function broken(t) { hall_(t, { led: 0 }, M, NIGHT[0]); M.pose({ at: [-.02, 0, -1.0], yaw: .55, look: [.6, .5], brow: 1, mood: 'sad', shut: false, head: [-.1, .1, .05 * wave(t * 5)], l: [.3, 1.5, .25], r: [-.18, 1.78 + .02 * wave(t * 14), .02] }); place(NIGHT[0], [-.1, 2.1, -1.2]); }
function offs(t) { const n = clamp(Math.floor((t - v(104.6)) / 1.02), 0, 2), t0 = 104.6 + 1.02 * n, x = t - v(t0); hall_(t, { led: x < .52 ? 1 : 0 }, ARM, NIGHT[n + 1]); const k = ramp(x, .12, .48) * (1 - ramp(x, .72, .98)); place(ARM, [.5 + .2 * (1 - k), 1.17 - .03 * (1 - k), -1.548 + .12 * (1 - k)]); place(NIGHT[n + 1], [.52, 1.53, -1.4]);  }
function caught(t) { // the boy has understood
  hall_(t, { day: true }, PO, M, TAB); game({ dead: 1 }); const s = said(t, 107.7, 110.2), w = on(t, 108.9, 109.3); PO.pose({ at: [-.12, hop(t, 0, .04 * w), .1], look: [mix(0, .7, w), mix(0, .5, w)], brow: mix(1, -1, w), talk: s, mood: s > .05 ? undefined : 'sad', shut: false, head: [-.1 * w, .3 * w, 0], l: [.42, 1.3, .25], r: [-.4, 1.28, .3] }); place(TAB, PO.near(-.38, 1.5, .33), [-.05, .1, .06]); TAB.scale.setScalar(.95); M.pose({ at: [.42, 0, -.75], yaw: -.15, look: [.8, .8], brow: 1.2, mood: t % 1.2 < .2 ? undefined : 'smile', shut: false, head: [-.14, .35, 0], l: [.07, .98, .3], r: [-.07, .98, .3] });
}
function secret(t) { // he whispers now, and Dadu is awake behind him
  hall_(t, { led: 0, lamp: true }, PO, M, CELL, G.chair, G.lamp, S[0], S[3], S[6], S[7]); G.dark[0].visible = false; place(G.chair, [.36, 0, -.75]); place(G.lamp, [.74, 0, -.3]); [[0, -1.1, -.6], [3, 1.3, .2], [6, -.5, -1.0], [7, -1.25, .9]].forEach(([i, x, z]) => { place(S[i], [x, 0, z]); S[i].breathe(t); }); M.pose({ at: [.36, 0, -.75], sit: 1, look: [0, .6], brow: .9, mood: 'sad', shut: false, head: [-.12, .1 * wave(t * 1.5), 0], ...LAPS });
  const s = said(t, 131.75, 134.95); PO.pose({ at: [-.16, 0, .1], yaw: .1, look: [.5 * wave(t * 2.2), .05], brow: .9, mood: s > .05 ? undefined : 'smile', talk: s, shut: false, l: [.16, 1.47, .3], r: EAR }); ear(PO);
}
function last(t) { const off = 136.72; hall_(t, { led: LED(t, off) }, KID); const k = on(t, off - .45, off); place(KID, [.5 + .035 * (1 - k), 1.17 - .01 * (1 - k), -1.548 + .05 * (1 - k)]); }

/* ---------- lane four ---------- */
const L = lane(), AL = arif(L), ML = mehta(L), FL = family(L), lAll = [AL, ML, ...FL];
function bell(t) { // the finger stops, twice
  only(lAll, AL); L.door.rotation.y = 0; const a = on(t, 71.3, 71.75) * (1 - on(t, 71.95, 72.25)), b = on(t, 72.45, 72.85) * (1 - on(t, 73.0, 73.2)), c = on(t, 73.25, 73.45), k = Math.max(.9 * a, .93 * b, c), s = said(t, 73.4, 75); AL.pose({ at: [.08, 0, -.42], yaw: -.85, look: [mix(-.1, .1, k), .1], brow: 1, mood: s > .05 ? undefined : 'sad', talk: s, shut: false, head: [0, -.1, 0], l: IDLE.l }); AL.hand('r', mix3([-.28, 1.0, .25], reach(AL, 'r', [-.3, 1.42, -.84]), k)); }
function opens(t) { const k = on(t, 74.85, 75.25), s = said(t, 75.15, 76.5); only(lAll, AL, ML, FL[5], FL[7]); L.door.rotation.y = -1.9 * k; ML.pose({ at: [.48, .03, -1.0 + .14 * k], look: [-.4, 0], brow: 1.2, talk: s * 1.15, mood: s > .05 ? undefined : 'smile', shut: false, head: [-.1, -.15, 0], l: [mix(.2, .46, k), 1.5, .25], r: [mix(-.2, -.46, k), 1.5, .25] }); [[FL[5], .2], [FL[7], .78]].forEach(([p, x], i) => p.pose({ at: [x, hop(t, i, .03), -.98], look: [-.3, 0], brow: .9, mood: 'smile', shut: wink(t, i), ...IDLE })); const j = on(t, 75.15, 75.3); AL.pose({ at: [-.42, 0, -.15 + .07 * j], yaw: mix(.9, .55, j), look: [.5, 0], brow: 1.3, shut: false, lean: -.14 * j, l: mix3(IDLE.l, [.4, 1.3, .3], j), r: mix3(IDLE.r, [-.4, 1.3, .3], j), talk: .5 * j }); }

/* ---------- the shop, the bed, the city, his room ---------- */
const H = shop(), MH = mehta(H), Z = bedroom(), SL = family(Z), ZP = phone(Z), Y = city(), W = room(), AW = arif(W); ZP.scale.setScalar(.62);
function empty(t) { const k = t > v(112.5); H.fly.position.set(.28 * wave(t * 3.1), 1.72 + .12 * wave(t * 5.3), -.1 + .2 * Math.cos(t * 2.6)); MH.pose({ at: [0, 0, -.5], sit: 1, look: [.7 * wave(t * 3.1), .5], brow: .9, mood: 'sad', shut: wink(t, 1), head: [-.05, .12 * wave(t * 3.1), 0], ...(k ? { l: [.07, 1.28, .26] } : { l: LAPS.l }), r: LAPS.r }); }
const ad = t => cell_(t, { step: 'ai', a: clamp((t - v(114.3)) / .6), cut: on(t, 116.0, 116.35), b: clamp((t - v(116.4)) / .85), k: t > v(117.55) ? 1 : 0 });
function awake(t) { only([...SL, ZP], SL[3], ZP); SL[3].pose({ at: [0, .08, -.62], sit: 1, look: [0, -.5], brow: .6, mood: 'sad', shut: false, head: [.1, 0, .06 * wave(t * 3)], l: [.07, 1.16, .36], r: [-.09, 1.16, .36] }); place(ZP, SL[3].near(-.01, 1.2, .4), [-.5, Math.PI, 0]); }
const seen = t => cell_(t, { step: 'ad', a: on(t, 120.3, 120.6) }), nine = t => CITY.redraw({ n: clamp(Math.floor((t - v(121.6)) / .16) + 1, 0, 9), dawn: on(t, 122.6, 123.7), now: t });
const klass = t => cell_(t, { step: 'class', now: t, a: on(t, 44.4, 44.8) }), prof = t => cell_(t, { step: 'li', a: clamp((t - v(125.25)) / 1.1) }), invite = t => cell_(t, { step: 'invite', a: on(t, 127.75, 128.0), b: on(t, 127.1, 127.4) });
function sun(t) { const k = on(t, 128.2, 128.8), sq = on(t, 128.5, 128.7) * (1 - on(t, 129.0, 129.2)); W.cloth.forEach((q, i) => q.position.x = (i ? 1 : -1) * 1.0 * k); W.beam.material.opacity = k * .55; AW.pose({ at: [0, 0, -.1], look: [0, .2], brow: mix(.3, 1, k), mood: 'smile', shut: sq > .5, head: [-.12 * k, 0, 0], l: mix3([.12, 1.2, .42], [.46, 1.25, .2], k), r: mix3([-.12, 1.2, .42], [-.3, 1.72, .22], sq) }); AW.rings.forEach(r => r.visible = false); }

/* ---------- shots ---------- */
const g = (...k) => gaze(v, k), EYE = g([-1, 0, 1.7, 1.6, 0, 1.95, -1.6, 50], [END, 0, 1.7, 1.6, 0, 1.95, -1.6, 50]);
const TOP = [.52, 1.82, .15, .52, 1.82, -1.6, 42], LOW = [.52, 1.5, .15, .52, 1.5, -1.6, 42], FACE = [-.05, 1.42, 1.5, -.05, 1.15, -.35, 46], FACE2 = [-.05, 1.42, 1.3, -.05, 1.16, -.35, 46];
const ARI = [0, 1.45, 1.25, 0, 1.2, -.55, 48], ARI2 = [0, 1.45, 1.1, 0, 1.21, -.55, 48], BIG = [0, 1.55, 2.6, 0, 1.1, -.55, 50], BIG2 = [0, 1.75, 2.5, 0, 1.75, -6.9, 50], DUO = [.2, 1.5, 1.75, .2, 1.2, -.7, 50], DUO2 = [.2, 1.5, 1.6, .2, 1.2, -.7, 50], BRD = [0, 1.75, -.45, 0, 1.8, -6.9, 48], BRD2 = [0, 1.77, -.75, 0, 1.82, -6.9, 48];
const TELE = [.05, .5, .78, .04, .05, 0, 40], TELE2 = [.05, .48, .7, .04, .055, 0, 40], MDAY = [-.12, 1.42, 1.15, .36, 1.17, -.3, 46], MDAY2 = [-.1, 1.42, 1.0, .36, 1.18, -.3, 46], ADAY = [.12, 1.42, 1.15, -.36, 1.17, -.3, 46], ADAY2 = [.1, 1.42, 1.0, -.36, 1.18, -.3, 46], PAIR = [0, 1.45, 2.8, 0, 1.08, -.3, 48], PAIR2 = [0, 1.45, 2.65, 0, 1.08, -.3, 48];
const ALL = [0, 1.7, 2.7, 0, 1.05, -.35, 50], ALL2 = [0, 2.5, 3.1, 0, .55, .05, 56];
const SHOTS = [
  [0, G, light_, g([-.3, ...TOP], [1.4, ...TOP]), 0, DARK],
  [v(1.4), O, hook, g([1.3, ...BIG], [3.9, 0, 1.55, 2.0, 0, 1.12, -.55, 50]), 0, FLOOR],
  [v(3.84), G, net, g([3.7, ...FACE], [6.3, ...FACE2]), 0, LAMP],
  [v(6.3), O, line, EYE, 0, HOME],
  [v(9.1), O, works, g([9, ...ARI], [10.9, ...ARI2]), 0, FLOOR],
  [v(10.85), O, alone, g([10.8, 0, 1.7, 2.4, 0, 1.12, -.55, 54], [12.8, 0, 1.85, 3.3, 0, 1.18, -.55, 54]), 0, FLOOR],
  [v(12.72), O, first, g([12.7, ...ARI2], [16.1, ...ARI]), 0, FLOOR],
  [v(16.1), G, asks, g([16, ...FACE2], [18.9, .02, 1.42, .95, .02, 1.19, -.35, 46]), 0, LAMP],
  [v(18.75), O, stuck, g([18.7, 0, 1.45, 1.0, 0, 1.21, -.55, 48], [19.7, 0, 1.45, .9, 0, 1.22, -.55, 48]), 0, FLOOR],
  [v(19.6), C, page, g([19.5, 0, 1.7, .4, 0, 0, .04, 48], [21.8, 0, 1.62, .38, 0, 0, .04, 48]), 0, PALE],
  [v(21.75), O, chats, g([21.7, 0, 1.55, 1.5, .04, 1.24, -.55, 50], [25.2, 0, 1.55, 1.35, .04, 1.24, -.55, 50]), 0, FLOOR],
  [v(25.15), G, slow, g([25.1, ...FACE], [26.8, ...FACE2]), 0, LAMP],
  [v(26.75), G, voice, g([26.7, -.08, 1.42, 1.5, -.08, 1.15, -.35, 48], [29.7, -.2, 1.4, 1.25, -.24, 1.14, -.45, 48]), 0, LAMP],
  [v(29.7), O, tv, g([29.6, 0, 1.55, 1.5, .04, 1.24, -.55, 50], [31.6, 0, 1.55, 1.4, .04, 1.24, -.55, 50]), 0, FLOOR],
  [v(31.5), G, small, g([31.4, 0, 1.6, 2.5, 0, 1.0, -.35, 50], [33.7, 0, 1.7, 3.5, 0, 1.0, -.35, 50]), 0, LAMP],
  [v(33.62), O, rule, g([33.6, ...DUO], [35.2, ...DUO2]), 0, FLOOR],
  [v(35.15), O, red, g([35.1, ...BRD], [36.7, ...BRD2]), 0, FLOOR],
  [v(36.55), O, rule, g([36.5, .2, 1.5, 1.6, .2, 1.2, -.7, 50], [39.3, .22, 1.5, 1.42, .2, 1.22, -.7, 50]), 0, FLOOR],
  [v(39.25), G, sleeps, g([39.2, ...FACE], [40.8, ...FACE2]), 0, LAMP],
  [v(40.75), O, talks, g([40.7, ...ARI], [42.5, ...ARI2]), 0, FLOOR],
  [v(42.42), O, klass, EYE, 0, HOME],
  [v(46.52), O, talks, g([46.5, ...ARI2], [48.1, 0, 1.45, 1.0, 0, 1.21, -.55, 48]), 0, FLOOR],
  [v(48.0), O, talks, g([47.9, -.3, 1.5, 1.35, .15, 1.2, -.9, 50], [50.5, -.35, 1.5, 1.6, .28, 1.24, -1.2, 50]), 0, FLOOR],
  [v(50.45), G, invites, g([50.4, ...FACE2], [51.6, .02, 1.42, 1.0, .02, 1.19, -.35, 46]), 0, LAMP],
  [v(51.55), C, note, g([51.5, 0, 1.55, .3, 0, 0, .05, 42], [53.8, 0, 1.45, .28, 0, 0, .05, 42]), 0, PALE],
  [v(53.75), O, press, g([53.7, ...DUO], [56.9, ...DUO2]), 0, FLOOR],
  [v(56.83), G, beta, g([56.8, ...FACE], [58.2, ...FACE2]), 0, LAMP],
  [v(58.18), O, press, g([58.1, .2, 1.5, 1.6, .2, 1.2, -.7, 50], [60.4, .2, 1.5, 1.45, .2, 1.22, -.7, 50]), 0, FLOOR],
  [v(60.36), G, ekbaat, g([60.3, ...FACE2], [61.5, .02, 1.42, 1.0, .02, 1.19, -.35, 46]), 0, LAMP],
  [v(61.3), C, cut, g([61.2, ...TELE], [62.7, ...TELE2]), 0, PALE],
  [v(62.68), O, green, g([62.6, ...BRD], [64.5, ...BRD2]), 0, FLOOR],
  [v(64.45), O, nosmile, g([64.4, ...ARI2], [65.5, 0, 1.45, 1.0, 0, 1.21, -.55, 48]), 0, FLOOR],
  [v(65.45), C, quiet, g([65.4, ...TELE], [67.3, ...TELE2]), 0, PALE],
  [v(67.25), O, waits, g([67.2, ...ARI], [68.4, ...ARI2]), 0, FLOOR],
  [v(68.36), C, quiet, g([68.3, ...TELE2], [69.8, .05, .46, .62, .04, .06, 0, 40]), 0, PALE],
  [v(69.3), O, waits, g([69.2, 0, 1.45, 1.1, -.03, 1.2, -.55, 48], [70.6, -.02, 1.43, .9, -.03, 1.22, -.55, 48]), 0, FLOOR],
  [v(70.55), L, bell, g([70.5, .3, 1.5, 2.6, .1, 1.45, -.9, 50], [71.4, .12, 1.5, 1.3, -.04, 1.38, -.6, 48], [73.4, .1, 1.5, 1.05, -.04, 1.38, -.6, 48], [75, .1, 1.5, 1.1, -.02, 1.38, -.6, 48]), 0, LANE],
  [v(74.85), L, opens, g([74.8, -.02, 1.5, 2.4, -.02, 1.24, -.7, 50], [75.4, -.02, 1.5, 2.2, -.02, 1.24, -.7, 50], [76.7, -.02, 1.5, 2.1, -.02, 1.25, -.7, 50]), 0, LANE],
  [v(76.68), G, full, g([76.6, 0, 1.75, 3.2, 0, 1.15, -.6, 54], [78.6, 0, 1.85, 4.6, 0, 1.1, -.6, 54]), 0, MORNING],
  [v(78.55), G, notalone, g([78.5, ...ADAY], [79.9, ...ADAY2]), 0, MORNING],
  [v(79.82), G, akela, g([79.8, ...MDAY], [80.9, ...MDAY2]), 0, MORNING],
  [v(80.87), G, queue, g([80.8, .05, 1.6, 2.7, .03, 1.22, -.5, 50], [83.5, .05, 1.6, 2.5, .03, 1.24, -.5, 50]), 0, MORNING],
  [v(83.4), G, lit, g([83.3, ...FACE], [84.6, ...FACE2], [85.2, ...ALL2], [86.8, 0, 2.6, 3.3, 0, .52, .05, 56]), 0, LAMP, [1, 1.04, 1.03, '#ffe2c0', 1.1, 1.25]],
  [v(86.8), G, why, g([86.7, ...PAIR], [90, ...PAIR2]), 0, MORNING],
  [v(89.9), G, firstnight, g([89.8, ...MDAY], [91.6, ...MDAY2]), 0, MORNING],
  [v(91.57), O, silent, g([91.5, 0, 1.75, 2.7, 0, 1.14, -.55, 54], [93.4, 0, 1.85, 3.3, 0, 1.18, -.55, 54]), 0, FLOOR],
  [v(93.32), G, hears, g([93.3, ...FACE2], [95.4, ...FACE]), 0, LAMP],
  [v(95.32), G, youwere, g([95.3, ...MDAY2], [97.1, -.08, 1.42, .88, .36, 1.19, -.3, 46]), 0, MORNING],
  [v(96.98), G, why2, g([96.9, ...ADAY2], [99.5, .08, 1.42, .88, -.36, 1.19, -.3, 46]), 0, MORNING],
  [v(99.42), G, fear, g([99.4, ...MDAY], [101, ...MDAY2]), 0, MORNING],
  [v(100.85), G, holds, g([100.8, ...FACE2], [102.6, 0, 1.55, 2.3, 0, 1.02, -.35, 50]), 0, LAMP],
  [v(102.55), G, broken, g([102.5, .2, 1.6, 1.15, .2, 1.5, -1.3, 50], [104.7, .22, 1.6, .95, .22, 1.52, -1.3, 50]), 0, [1, 1.05, 1.05, '#9fb2ff', .5, .8]],
  [v(104.6), G, offs, g([104.5, ...LOW], [107.7, ...LOW]), 0, DARK],
  [v(107.65), G, caught, g([107.6, -.12, 1.4, 2.6, -.12, 1.05, -.2, 48], [110.6, -.12, 1.4, 2.4, -.12, 1.07, -.2, 48]), 0, MORNING],
  [v(110.6), H, empty, g([110.5, 0, 1.6, 3.0, 0, 1.34, -1, 52], [112.5, 0, 1.6, 2.7, 0, 1.34, -1, 52]), 0, DAY],
  [v(112.5), H, empty, g([112.4, 0, 1.45, 1.1, 0, 1.18, -.5, 48], [113.3, 0, 1.45, 1.0, 0, 1.18, -.5, 48]), 0, DAY],
  [v(113.25), O, ad, EYE, 0, HOME],
  [v(118.2), Z, awake, g([118.1, 0, 1.45, 1.35, 0, 1.2, -.6, 48], [119.5, 0, 1.45, 1.15, 0, 1.22, -.6, 48]), 0, DARK],
  [v(119.45), O, seen, EYE, 0, HOME],
  [v(121.6), Y, nine, [0, 0, 4.6, 0, 0, 0, 46], [0, .03, 4.4, 0, .03, 0, 46], HOME],
  [v(123.72), O, prof, EYE, 0, HOME],
  [v(126.78), O, invite, EYE, 0, HOME],
  [v(128.15), W, sun, g([128.1, 0, 1.55, 2.3, 0, 1.45, -.1, 48], [129.7, 0, 1.55, 1.75, 0, 1.46, -.1, 48]), 0, [1.1, 1.04, 1.05, '#ffe2ae', 2.5, 1.7]],
  [v(129.65), O, again, g([129.6, 0, 1.55, 2.3, 0, 1.1, -.55, 50], [131.8, 0, 1.5, 1.6, 0, 1.14, -.55, 50]), 0, FLOOR],
  [v(131.75), G, secret, g([131.7, .02, 1.4, 2.0, .02, 1.05, -.2, 48], [135.4, -.04, 1.38, 1.65, -.04, 1.06, -.2, 48]), 0, LAMP],
  [v(135.38), G, last, g([135.2, ...TOP], [135.7, ...TOP], [136.35, ...LOW], [140, ...LOW]), 0, DARK],
];
const low = s => `<span style="color:#dfe6f5">${s}</span>`;
const SUBS = [
  [0, 1.4, 'Roz <b>raat do baje,</b>'], [1.4, 3.75, 'Arif ke paas<br><b>ek hi call</b> aata tha.'], [3.9, 6.15, '"Beta, <b>internet</b><br>nahi chal raha."'], [6.4, 7.2, 'Aur <b>line,</b>'], [7.2, 9.0, 'har baar <b>theek</b><br>nikalti thi.'],
  [9.4, 10.85, 'Arif <b>customer care</b><br>mein tha.'], [10.97, 12.1, 'Night shift mein,'], [12.1, 12.72, '<b>akela.</b>'], [12.84, 13.65, '<b>Pehli raat.</b>'], [13.74, 16.05, '"Main aapki aur kya<br><b>madad</b> kar sakta hoon?"'], [16.25, 17.45, '"Meri <b>ho gayi,</b> beta.'], [17.59, 18.85, '<b>Tumhari</b> kaun<br>karta hai?"'],
  [19.77, 21.55, 'Script mein iska<br><b>jawab nahi</b> tha.'], [21.87, 23.2, 'Phir <b>roz call</b> aane laga.'], [23.33, 24.05, 'Kabhi <b>cricket,</b>'], [24.05, 25.1, 'kabhi <b>mausam.</b>'], [25.25, 26.7, 'Mehta ji <b>dheere</b> bolte.'], [26.87, 28.15, 'Peeche se, <b>ek awaaz</b> aati.'], [28.24, 29.55, '"<b>Arre yaar!</b>"'], [29.82, 31.45, 'Arif ko laga, <b>TV</b> hai.'], [31.59, 33.4, 'Aur Mehta ji,<br><b>akele hain.</b>'],
  [33.74, 35.1, '"Ek call, <b>chaar minute.</b>'], [35.23, 36.5, 'Tumhari, <b>unnees.</b>'], [36.66, 37.85, '<b>Shukravaar</b> tak theek karo,'], [37.85, 39.1, 'ya <b>seat khaali.</b>"'], [39.38, 40.7, '"<b>Din mein</b> sote ho, beta?"'], [40.85, 42.4, '"<b>Weekend</b> pe nahi, uncle.'],
  [42.52, 44.45, '<b>Jiti AI Academy</b><br>mein seekhta hoon.'], [44.54, 46.5, '<b>Digital marketing,</b><br>AI ke saath.'], [46.65, 48.0, '<b>Din wali</b> naukri chahiye.'], [48.12, 50.3, '<b>Suraj</b> dekhe,<br>saal ho gaya."'], [50.62, 51.5, '"Kabhi <b>ghar aana.</b>'], [51.64, 53.5, '<b>Gali chaar,</b><br>neela darwaza."'],
  [53.92, 55.0, '<b>Guruvaar</b> ko, supervisor'], [55.0, 56.75, '<b>theek peeche</b><br>khada tha.'], [56.91, 58.15, '"Beta, <b>internet...</b>"'], [58.29, 59.5, '"<b>Band karke chalu</b> kijiye, sir.'], [59.5, 60.35, '<b>Dhanyavaad.</b>"'], [60.45, 61.7, '"Beta, <b>ek baat...</b>"'], [62.78, 65.1, 'Board pe, Arif ka<br>naam <b>hara</b> ho gaya.'],
  [65.55, 66.35, '<b>Shukravaar.</b>'], [66.45, 67.5, 'Phone <b>nahi baja.</b>'], [68.46, 69.2, '<b>Shanivaar.</b>'], [69.33, 70.3, '<b>Nahi baja.</b>'], [70.63, 71.45, '<b>Itwaar</b> ko,'], [71.45, 73.1, 'Arif <b>gali chaar</b> pahuncha.'], [73.46, 74.95, '"Uncle, <b>main Arif.</b>"'], [75.15, 76.6, '<b>"ARIF BETA!"</b>'],
  [76.75, 78.35, 'Andar, <b>das log</b> the.'], [78.66, 79.75, '"Aap <b>akele</b> nahi?"'], [79.88, 80.85, '"<b>Akela?</b>'], [80.93, 83.15, 'Yahan <b>bathroom</b> ki<br>bhi line lagti hai!"'], [83.48, 84.8, '<b>Dheere</b> isliye bolte the,'], [84.8, 86.5, 'ki sab <b>so rahe</b> hote the.'], [86.87, 89.05, '"Toh <b>roz raat</b> ko,<br>call kyun?"'],
  [90.02, 91.55, '"Pehli raat <b>maine poochha,</b>'], [91.64, 93.25, 'tumhari <b>madad</b><br>kaun karta hai.'], [93.41, 94.6, 'Tum <b>chup</b> ho gaye."'], [95.42, 97.0, '"Akele <b>tum</b> the, beta."'], [97.89, 99.35, '"Phir <b>band</b> kyun kiya?"'], [99.49, 101.8, '"Laga, tumhari<br><b>naukri kha jaunga.</b>"'],
  [102.64, 104.5, 'Internet sirf <b>pehli raat</b><br>kharab tha.'], [104.68, 105.7, '<b>Baaki</b> raat, switch'], [105.7, 107.55, 'Mehta ji <b>khud band</b><br>karte the.'], [107.75, 108.9, '"Matlab <b>mera game,</b>'], [108.9, 110.45, '<b>aap</b> band karte the?!"'], [110.69, 112.45, 'Mehta ji ki <b>gadde</b><br>ki dukaan thi.'], [112.6, 113.2, '<b>Khaali.</b>'],
  [113.33, 114.5, 'AI ne ad likha,'], [114.5, 116.0, '"<b>Bees percent</b> off."'], [116.14, 117.35, 'Arif ne <b>line</b> badli.'], [117.47, 118.2, 'Aur <b>time.</b>'], [118.33, 119.4, '<b>Raat do baje.</b>'], [119.51, 120.4, '"<b>Jaag</b> rahe ho?'], [120.4, 121.5, '<b>Gadda</b> badlo."'], [121.74, 123.55, 'Subah tak, <b>nau message.</b>'],
  [123.81, 125.15, 'Class mein <b>LinkedIn</b> bani.'], [125.26, 126.7, 'Arif ne <b>yahi kaam</b> likha.'], [126.83, 128.1, 'Phir <b>interview</b> laga.'], [128.26, 129.5, '<b>Din mein.</b>'], [129.75, 131.6, 'Us raat, phone<br><b>phir baja.</b>'], [131.81, 132.7, '"Bhaiya, <b>Dadu</b> ko'], [132.7, 134.1, '<b>neend nahi</b> aa rahi.'], [134.17, 135.2, '<b>Baat kar lo.</b>"'], [135.43, 136.4, 'Is baar <b>switch,</b>'], [136.4, 138.9, '<b>pote ne</b> band kiya tha.'],
].map(([a, b, s]) => [a < .1 ? 0 : v(a), v(b), s]);
film({ shots: SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { TALL.visible = false; act(t, k); }, ...x]), subs: SUBS, rooms: [G, O, C, L, H, Z, Y, W], end: END, lens: .3 });
