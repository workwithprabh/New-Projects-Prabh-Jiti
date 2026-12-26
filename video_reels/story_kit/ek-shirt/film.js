// "Ek Shirt, Do Dost". The camera stands beside the two friends; only phones and the two notes are seen through their eyes.
// x = seconds in audio/ek-shirt-voice.mp3 (see ek-shirt-map.json); v(x) = seconds in the film. The room keeps one angle (ROOM) from the first picture to the last.
import LIPS from './lips.js';
import { THREE, add, clamp, ramp, flat, box, ball, cyl, limb } from '../kit.js';
import { film, cam, V, lay, P2, me, mine, gaze, mix, mix3, wave, quad, put, HOME, OFFICE, MORNING, DAY, NIGHT } from '../look.js';
import { boss, office, laptop, phone } from '../do-tiffin/world.js';
import { waiting } from '../achaar/world.js';
import { nikhil, sameer, bhaiya, label, shirt, iron, room, stall, stairs, train, wrist, SCR, T, DIAL, HOLES, NOTE1, NOTE2, COPY, WORK, COUNT, SPARK, SKIN, TEE, WHITE } from './world.js';
const v = x => x + .3, END = 133.8, DARK = [.8, 1.08, .92, '#a9bcff', 1.1, 1.1], DUSK = [.95, 1.08, .82, '#ffb46a', 1.5, .85], LATE = [.92, 1.06, .9, '#ffc078', 1.5, 1.0];
const lips = t => { const i = Math.max(0, (t - .3) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0, on = (t, a, b = a + .5) => ramp(t, v(a), v(b)), wink = (t, k = 0) => (t + k * 1.3) % 3.3 < .13;
const only = (all, ...who) => all.forEach(p => { (p.g || p).visible = who.includes(p); }), place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const stand = (p, at, yaw = 0, sit = 0) => { p.g.position.set(at[0], at[1] - .3 * sit, at[2]); p.g.rotation.set(0, yaw, 0, 'YXZ'); p.g.updateWorldMatrix(true, true); };
const reach = (p, k, at) => { const h = p.to(at), s = V(k === 'l' ? .25 : -.25, 1.2, 0), d = V(...h).sub(s); return d.length() > .57 ? s.add(d.setLength(.57)).toArray() : h; }; // an arm is .58 long
const swinging = (t, w = 7.4, a = .2) => ({ l: [.29, .8, .06 + a * wave(t * w)], r: [-.29, .8, .06 - a * wave(t * w)] }), LAP = { l: [.17, .98, .34], r: [-.17, .98, .34] };
const tag = (g, s) => { const m = add(g, new THREE.PlaneGeometry(.4, .148).translate(0, .027, -.002), flat('#141414'), [0, 0, 0], { noInk: true }), q = quad(m, .5, .226, label(s), [0, 0, 0]); q.renderOrder = 9; return (k, x = 0, y = 2.02, z = 0) => { m.visible = k > .01; m.scale.setScalar(Math.max(.01, k)); m.position.set(x, y, z); }; };
const lie = (p, x, back, o = {}) => { p.pose(back ? { ...o } : { l: [.1, 1.0, .24], r: [-.1, .98, .24], ...o }); p.g.position.set(x, back ? .54 : .64, .47); p.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(...(back ? [V(1, 0, 0), V(0, 0, -1), V(0, 1, 0)] : [V(0, -1, 0), V(0, 0, -1), V(1, 0, 0)]))); p.g.updateWorldMatrix(true, true); }; // on his back, or on his side with the face to the right wall

/* ---------- hands and papers in front of the eyes ---------- */
const dress = o => { const n = me.children.length, h = mine(o); return [h, me.children.slice(n)]; };
const ARMS = { tee: dress({ skin: SKIN.N, sleeve: TEE.N, cuff: '#256e6b' }), N: dress({ skin: SKIN.N, sleeve: WHITE, cuff: '#f1efe8' }), S: dress({ skin: SKIN.S, sleeve: WHITE, cuff: '#f1efe8' }) };
const TALL = box(me, [.5, .775, .02], '#16181f', [0, 0, 0]), ONE = box(me, [.4, .4, .004], flat('#fffdf6'), [0, 0, 0]), TWO = box(me, [.4, .305, .004], flat('#fffdf6'), [0, 0, 0]), props = [TALL, ONE, TWO]; quad(TALL, .468, .749, SCR, [0, 0, .012]); quad(ONE, .4, .4, NOTE1, [0, 0, .003]); quad(TWO, .4, .305, NOTE2, [0, 0, .003]);
const use = (who, show, o) => { props.forEach(p => p.visible = p === show); for (const k in ARMS) ARMS[k][1].forEach(m => m.visible = k === who); ARMS[who][0](o); };
const holds = t => { const k = .96, e = .235 * k; TALL.scale.setScalar(k); place(TALL, [0, -.02 + .006 * wave(t * 1.4), 0], [-.03, 0, .006 * wave(t * 1.1)]); return { l: [e, -.2, .02], r: [-e, -.2, .02], thumb: [.05, .03, .04] }; };
const reads = (m, t, h, from, k = 1.05) => { m.scale.setScalar(k); place(m, [0, .11, 0], [-.06, 0, .012 * wave(t * 1.3)]); const y = .1 - h * k * .5 - .012; return { l: [.17 * k, y, .0], r: [-.17 * k, y, .0], thumb: [.05, .035, .05], at: [0, -.8 * (1 - ramp(t, from, from + .35)), 0] }; };

/* ---------- their room ---------- */
const R0 = room(), N = nikhil(R0), S = sameer(R0), NW = nikhil(R0, true), SW = sameer(R0, true), SH = shirt(R0), BAD = shirt(R0, '#8fb8e8', true), IR = iron(R0), LT = laptop(R0), CELL = [phone(R0), phone(R0)], PLATE = [0, 1].map(() => { const m = cyl(R0, .13, .11, .018, '#d5dbe2', [0, 0, 0]); for (let i = 0; i < 3; i++) cyl(m, .075, .075, .01, '#e3bd85', [-.03, .016 + i * .01, .01 * i]); cyl(m, .042, .034, .04, '#c3cad3', [.075, .028, 0]); cyl(m, .036, .036, .006, '#c06a2c', [.075, .048, 0]); return m; }), SP = quad(R0, .16, .16, SPARK, [0, 0, 0]), BAND = [box(R0, [.07, .03, .012], '#f6d9b4', [0, 0, 0])], TIX = box(R0, [.36, .192, .006], '#fbe9d2', [0, 0, 0]), STOOL = cyl(R0, .2, .2, .04, '#8a5a3c', [0, 0, 0]); for (const a of [.8, 2.4, 3.9, 5.5]) limb(STOOL, [.13 * Math.cos(a), 0, .13 * Math.sin(a)], [.17 * Math.cos(a), -.44, .17 * Math.sin(a)], .018, '#5f3c28');
quad(TIX, .36, .192, T[1], [0, 0, .004]); const all = [N, S, NW, SW, SH, BAD, IR, LT, ...CELL, ...PLATE, SP, ...BAND, TIX, STOOL, R0.board, R0.bag], tagN = tag(R0, 'Nikhil'), tagS = tag(R0, 'Sameer'); CELL.forEach(c => { c.scale.setScalar(.62); quad(c, .145, .29, paintGlow(), [0, 0, .0115]); });
function paintGlow() { const c = document.createElement('canvas'); c.width = 8; c.height = 16; const g = c.getContext('2d'); g.fillStyle = '#eaf6ff'; g.fillRect(0, 0, 8, 16); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; return x; }
const scene0 = ({ night = false, door = 0, beds = [0, 0], show = [] }) => { only(all, ...show); R0.win.material.color.set(night ? '#1d2a47' : '#bfe2ee'); R0.door.rotation.y = 1.25 * door; R0.beds.forEach((b, i) => b.sleep(beds[i])); R0.sides.forEach(s => s.visible = true); tagN(0); tagS(0); };
const HOOK = [0, 1.79, -1.5], hung = (t, open = 0) => { place(SH, HOOK); SH.crease.visible = false; SH.hanger.visible = true; SH.hang(.004 * wave(t * 1.1)); };
const pull = (at, l, r, t) => { place(SH, at); SH.hanger.visible = false; SH.arm('l', l); SH.arm('r', r); };
function hook(t) { // one shirt, two hands. Nobody lets go
  scene0({ show: [N, S, SH] }); const x = .035 * wave(t * 2.6) * ramp(t, .1, .6), a = [x, 1.36, .52]; pull(a, [-.36, -.03, -.04], [.36, -.03, -.04]); SH.crease.visible = true; tagN(1, -.44, 2.03, .05); tagS(1, .44, 2.03, .05); const eye = Math.floor(t * .9) % 2;
  [[N, -.46, .22, -1, 'l'], [S, .46, -.22, 1, 'r']].forEach(([p, px, yaw, s, k]) => { const at = [px + x * .5, 0, .05], h = [x + s * .37, 1.33, .5]; stand(p, at, yaw); const g = reach(p, k, h), low = reach(p, k === 'l' ? 'r' : 'l', [px + s * .06, 1.12, .42]); p.pose({ at, yaw, look: [-s * (eye ? .15 : .75), eye ? -.45 : .05], brow: t < 3.2 ? -.5 : .2, shut: false, head: [.03, 0, -s * .05 + .03 * wave(t * 2.6)], [k]: g, [k === 'l' ? 'r' : 'l']: low }); });
}
function burnt(t) { // the other shirt
  scene0({ show: [N, S, BAD] }); const up = on(t, 4.75, 5.15), low = on(t, 6.2, 6.6), at = [.24, 0, -.05], b = [.2, mix(1.12, mix(1.6, 1.5, low), up), .42]; place(BAD, b); BAD.hanger.visible = false; BAD.hang(); BAD.crease.visible = false; stand(S, at, -.1);
  S.pose({ at, yaw: -.1, look: [mix(0, -.8, low), mix(-.6, .0, low)], brow: .8, mood: 'sad', shut: wink(t), head: [0, -.12 * low, .06 * low], l: reach(S, 'l', [b[0] + .19, b[1] - .07, .44]), r: reach(S, 'r', [b[0] - .19, b[1] - .07, .44]) });
  N.pose({ at: [-.42, 0, -.3], yaw: .5, look: [.55, -.3], brow: -.6, shut: wink(t, 1), head: [.05, .15, 0], l: [.16, 1.05, .2], r: [-.16, 1.02, .22] });
}
function refuse(t) { // since that day he does not touch the iron
  scene0({ show: [N, S, IR] }); const k = on(t, 7.7, 8.2), back = on(t, 8.15, 8.55), no = .32 * wave(t * 9) * on(t, 8.5, 8.8), at = [-.42, 0, 0], h = [mix(-.3, .0, k), mix(1.12, 1.4, k), .4]; stand(N, at, .75); place(IR, [h[0], h[1] - .15, h[2]], [0, -.9, 0]);
  N.pose({ at, yaw: .75, look: [.4, .02], brow: .2, mood: 'smile', shut: wink(t), l: reach(N, 'l', h), r: [-.29, .8, .06] }); S.pose({ at: [mix(.36, .46, back), 0, -.12 * back], yaw: -.5, lean: -.1 * back, look: [-.5, -.45], brow: 1, shut: wink(t, 1) && t < v(8), head: [0, no, 0], l: mix3([.29, .8, .06], [.27, 1.36, .3], back), r: mix3([-.29, .8, .06], [-.25, 1.36, .32], back) });
}
function calls(t) { // the same words, on two beds, at the same moment
  const down = on(t, 14.7, 15.2), see = on(t, 15.1, 15.5); scene0({ show: [N, S, ...CELL] }); [[N, -.6, .2, 1], [S, .6, -.2, -1]].forEach(([p, x, yaw, s], i) => { const at = [x, 0, .62], ear = s > 0 ? 'l' : 'r', o = s > 0 ? 'r' : 'l'; stand(p, at, yaw, 1); const e = p.near(s * .235, 1.62, .09), w = mix3(e, p.near(s * .1, 1.06, .38), down); place(CELL[i], w, [mix(0, -.9, down), yaw + s * mix(1.2, 0, down), 0]);
    p.pose({ at, yaw, sit: 1, look: [s * .75 * see, mix(.05, -.6, down * (1 - see))], brow: .5, mood: down > .4 ? 'sad' : undefined, talk: down > .3 ? 0 : clamp(.5 * Math.abs(wave(t * 7.3)) * (wave(t * 2.1) > -.4)), shut: wink(t, i), head: [.1 * down * (1 - see), .1 * s * see, down > .3 ? 0 : s * .04], [ear]: reach(p, ear, [w[0] + s * .02, w[1] - .07, w[2] + .01]), [o]: LAP[o] }); });
}
function tickets() { scene0({ show: [] }); }
function study(t) { // the weekend: one laptop, two beds pushed into one class
  scene0({ show: [N, S, LT, R0.board] }); place(R0.board, [0, -.12, .75]); place(LT, [0, .68, .72], [0, Math.PI, 0]); const nod = .05 * wave(t * 3); [[N, -.32, .16, 1], [S, .32, -.16, -1]].forEach(([p, x, yaw, s], i) => p.pose({ at: [x, .02, .2], yaw, sit: 1, look: [s * .15, -.45], brow: .35, mood: 'smile', shut: wink(t, i), head: [.12 + nod * s, 0, 0], l: s > 0 ? [.06, 1.0, .36] : [.2, 1.02, .3], r: s > 0 ? [-.2, 1.02, .3] : [-.06, 1.0, .36] }));
}
function kyun(t, quiet) { // he only asks one word
  scene0({ show: [N, S, CELL[0]] }); const k = on(t, 36.6, 37.1), wow = on(t, 38.0, 38.3); stand(N, [-.3, 0, .1], .3); const p = [-.12, 1.12, .52]; place(CELL[0], p, [-.75, .25, 0]); CELL[0].rotation.x += Math.PI * 0;
  N.pose({ at: [-.3, 0, .1], yaw: .3, look: [mix(.25, .85, wow), mix(-.8, .0, wow)], brow: mix(.1, .9, wow), shut: wink(t), head: [mix(.16, 0, wow), .15 * wow, 0], l: reach(N, 'l', [-.06, 1.07, .5]), r: reach(N, 'r', [-.19, 1.07, .5]) });
  S.pose({ at: [.33, 0, -.02], yaw: -.28, look: [mix(-.6, -.35, k), mix(-.65, .02, k)], brow: .9, talk: quiet ? 0 : said(t, 37.55, 38.1), shut: wink(t, 1) && t < v(37), head: [mix(.14, -.03, k), -.08, -.08 * k], l: mix3([.29, .8, .06], [.12, 1.4, .2], k), r: [-.29, .8, .06] });
}
const recalls = t => kyun(t - 58.7, true); // while Nikhil says it: that one word again, without a voice
function waits(t) { // the silence: Sameer alone, with his ticket
  scene0({ show: [S, TIX] }); const at = [.4, 0, .62], yaw = -.2; stand(S, at, yaw, 1); const w = S.near(0, 1.13, .4); place(TIX, w, [-.35, yaw, .02]); S.pose({ at, yaw, sit: 1, look: [.05, -.8], brow: .6, mood: 'sad', shut: t > v(100.3) && t < v(100.43), head: [.18, 0, 0], l: [.185, 1.06, .37], r: [-.185, 1.06, .37] });
}
function eleven(t) { // eleven at night: the message, his friend's back, the phone turned over
  const look = on(t, 55.75, 56.25), turn = on(t, 59.6, 60.25), back = t > v(59) ? 1 - on(t, 59.1, 59.4) : look, far = on(t, 60.7, 61.3); scene0({ night: true, beds: [0, 2], show: [N, S, CELL[0], STOOL] }); place(STOOL, [-.12, .46, .82]); hung(t); SH.crease.visible = true; lie(S, .94, false, { shut: true });
  const at = [-.58, 0, .5], yaw = .25; stand(N, at, yaw, 1); const w0 = N.near(.02, 1.1, .4), w = mix3(w0, [-.14, .49, .84], turn); place(CELL[0], w, [mix(-.65, P2, turn), mix(yaw, 0, turn), 0]); if (turn > .02 && turn < .98) CELL[0].position.y += .1 * wave(turn * Math.PI);
  N.pose({ at, yaw, sit: 1, look: [mix(0, .95, back) - .1 * far, mix(-.75, .05, Math.max(back, 0)) * (1 - .0 * turn)], brow: .6 + .3 * back, mood: t > v(56.6) || t > v(50) ? 'sad' : undefined, shut: false, head: [.14 * (1 - back) + .12 * far, .62 * back, 0], l: turn > .01 ? mix3(reach(N, 'l', [w[0] + .02, w[1] + .04, w[2]]), LAP.l, on(t, 60.35, 60.8)) : reach(N, 'l', [w[0] + .06, w[1] - .06, w[2]]), r: turn > .01 ? LAP.r : reach(N, 'r', [w[0] - .06, w[1] - .06, w[2]]) });
}
function pressed(t) { scene0({ beds: [0, 2], show: [S] }); hung(t); lie(S, .94, false, { shut: true }); const k = clamp((t - v(64.75)) / .8); if (k > 0 && k < 1) { place(SP, [.1, 1.735, -1.44], [0, 0, k * .8]); SP.scale.setScalar(1.1 * wave(k * Math.PI)); SP.renderOrder = 9; } }
function wears(t) { // he only looks at himself
  scene0({ beds: [0, 2], show: [NW, S] }); lie(S, .94, false, { shut: true }); const at = [-.12, 0, .1], k = on(t, 66.9, 67.3); stand(NW, at, .1); NW.pose({ at, yaw: .1, look: [mix(0, .15, k), mix(-.7, .0, k)], brow: .4, mood: 'smile', shut: wink(t), head: [mix(.16, -.04, k), 0, 0], l: mix3([.1, 1.25 + .02 * wave(t * 9), .26], [.1, 1.32, .2], k), r: mix3([-.07, 1.2 - .02 * wave(t * 9), .28], [-.1, 1.32, .2], k) });
}
function leaves(t) { // he goes out without a word
  const open = on(t, 68.0, 68.4) * (1 - on(t, 69.5, 70.6)), z = mix(-.9, -2.35, on(t, 68.6, 69.4)), go = z < -.92 && z > -2.33, s = t * 6; scene0({ door: open, beds: [0, 2], show: [NW, S] }); lie(S, .94, false, { shut: true }); const turn = on(t, 69.2, 69.6), at = [-.42 * on(t, 69.75, 70.3), go ? .015 * Math.abs(wave(s)) : 0, z], yaw = Math.PI - 2.6 * turn; NW.pose({ at, yaw, step: go ? .3 * wave(s) : 0, look: [.6 * turn, -.1], brow: .6, shut: false, ...swinging(t, 6, go ? .15 : 0) });
}
function irons(t) { // the same night, later: he presses it himself
  scene0({ night: true, beds: [1, 0], show: [S, SH, IR, R0.board, N, BAND[0]] }); lie(N, -.94, true, { shut: true }); place(R0.board, [.0, .1, .35]); const x = .1 * wave((t - v(79)) * 2.1), at = [.02, 0, -.12]; place(SH, [0, .9, .24], [-P2, 0, 0]); SH.position.set(0, .9, -.02 + .2); SH.rotation.set(-P2 + .0, 0, 0); SH.scale.setScalar(.78); SH.hanger.visible = SH.crease.visible = false; SH.arm('l', [-.45, -.12, 0]); SH.arm('r', [.45, -.12, 0]);
  const i = [x - .03, .935, .42 + .03 * wave(t * 1.1)]; place(IR, i, [0, .5, 0]); stand(S, at, 0); const h = [i[0], i[1] + .17, i[2]]; S.pose({ at, look: [.0, -.95], brow: .7, shut: wink(t), head: [.24, 0, .05 * wave(t * 2.1)], r: S.to(h), l: S.to([.2, 1.0, .34]) }); BAND[0].visible = true; place(BAND[0], [h[0] - .015, h[1] + .03, h[2] + .064], [-.45, 0, .25]);
}
function awake(t) { // the night again, from the other side of his bed
  scene0({ night: true, beds: [0, 2], show: [N, S, CELL[0]] }); R0.sides[1].visible = false; hung(t); SH.crease.visible = true; const k = on(t, 84.9, 85.4); lie(S, .94, false, { look: [0, 0], brow: .5, mood: 'sad', shut: t > v(85.75) && t < v(85.9) }); const at = [-.62, 0, -.95], yaw = 1.35; stand(N, at, yaw, 1); const w = N.near(.02, 1.12, .4); place(CELL[0], w, [-.65, yaw, 0]); N.pose({ at, yaw, sit: 1, look: [0, -.8], brow: .6, mood: 'sad', head: [.16, 0, 0], l: reach(N, 'l', [w[0] + .06, w[1] - .06, w[2]]), r: reach(N, 'r', [w[0] - .06, w[1] - .06, w[2]]) });
}
function packs(t) { // he is on his way home already. Then the door opens
  const open = on(t, 111.55, 111.8), k = on(t, 111.75, 112.2), look = on(t, 111.7, 111.95); scene0({ door: open, show: [S, R0.bag, NW] }); NW.g.visible = open > .1; place(R0.bag, [.84, .44, .42], [0, -.45, 0]); const at = [.34, 0, .42], f = 1 - look; stand(S, at, .75); S.pose({ at, yaw: mix(.75, .1, look), look: [mix(.3, -.6, look), mix(-.85, .05, look)], brow: mix(.1, 1, look), mood: look > .4 ? undefined : 'sad', head: [.16 * f, -.35 * look, 0], shut: false, l: reach(S, 'l', [.74, .84 + .07 * wave(t * 5) * f, .6]), r: reach(S, 'r', [.56, .88 - .07 * wave(t * 5) * f, .68]) });
  const z = mix(-2.3, -1.3, k), s = t * 11; NW.pose({ at: [-.16, .02 * Math.abs(wave(s)) * (k < 1), z], step: k < 1 ? .5 * wave(s) : 0, look: [.3, 0], brow: .9, talk: .35 + .2 * wave(t * 9), head: [.06 * wave(t * 9), 0, 0], ...swinging(t, 11, .25 * (k < 1)) });
}
function gives(t) { // the first picture again. This time one of them lets go
  scene0({ show: [N, S, SH, R0.bag] }); place(R0.bag, [.98, .44, -.1], [0, -.25, 0]); SH.crease.visible = false; const off = on(t, 114.4, 114.9), up = on(t, 115.0, 115.5), a = [.0 + .1 * off, 1.36, .52]; pull(a, mix3([-.36, -.03, -.04], [-.29, -.45, 0], off), [.36, -.03, -.04]);
  let at = [-.46, 0, .05]; stand(N, at, .22); const hold = reach(N, 'l', [-.37, 1.33, .5]); N.pose({ at, yaw: .22, look: [.7, mix(-.3, .05, off)], brow: .5, mood: off > .5 ? 'smile' : undefined, shut: wink(t), head: [.04, .08, 0], l: mix3(hold, [.29, .82, .08], off), r: mix3(reach(N, 'r', [-.52, 1.12, .42]), [-.29, .8, .06], off) }); at = [.46, 0, .05]; stand(S, at, -.22);
  S.pose({ at, yaw: -.22, look: [-.65, mix(-.6, .05, up)], brow: .9, mood: up > .5 ? 'sad' : undefined, shut: false, head: [mix(.1, 0, up), -.06, 0], r: reach(S, 'r', [a[0] + .37, 1.33, .5]), l: reach(S, 'l', mix3([.52, 1.12, .42], [a[0] + .24, 1.0, .56], off)) });
}
function supper(t) { // nobody knows yet, and they eat
  scene0({ night: true, show: [N, S, R0.board, ...PLATE, CELL[0]] }); hung(t); place(R0.board, [0, -.12, .8]); PLATE.forEach((p, i) => place(p, [i ? .24 : -.24, .69, .78])); place(CELL[0], [0, .685, .74], [-P2, 0, .1]); const a = Math.max(0, wave((t - v(124)) * 2.4)), b = Math.max(0, wave((t - v(124)) * 2.4 + 2.4)), see = on(t, 125.6, 126.0); [[N, -.34, .18, 1, a], [S, .34, -.18, -1, b]].forEach(([p, x, yaw, s, k], i) => { const at = [x, .02, .2]; stand(p, at, yaw, 1); const m = p.near(s * .03, 1.5, .24); p.pose({ at, yaw, sit: 1, look: [s * mix(.1, .8, see), mix(-.6, .05, see)], brow: .4, mood: see > .3 ? 'smile' : undefined, talk: see > .3 ? 0 : .3 * k, shut: wink(t, i), head: [.08 * (1 - see), .12 * s * see, .05 * see * wave(t * 6)], r: reach(p, 'r', mix3([i ? .2 : -.3, .76, .78], m, k * (1 - see))), l: LAP.l }); });
}
function last(t) { scene0({ night: true, beds: [1, 1], show: [N, S] }); hung(t); lie(S, .94, true, { shut: true, mood: 'smile', head: [.12, -.75, 0] }); lie(N, -.94, true, { shut: true, mood: 'smile', head: [.12, .75, 0] }); }

/* ---------- the ironing man ---------- */
const ST = stall(), B = bhaiya(ST), NS = nikhil(ST), SS = sameer(ST), NR = nikhil(ST, true), WALK = [put(ST, { skin: '#d9a57c', top: '#8fb8e8', legs: '#2f3a50', hair: '#2a2526' }), put(ST, { skin: '#a87048', top: '#b6cfc0', legs: '#3b4256', hair: '#1d1a1c' }), put(ST, { skin: '#c98e62', top: '#c9b7dc', legs: '#4b4038', hair: '#241a20' })], FILES = WALK.map((_, i) => box(ST, [.24, .32, .025], ['#a63d2f', '#2f4f86', '#754a31'][i], [0, 0, 0])), IB = iron(ST), PAD = box(ST, [.24, .26, .014], '#a63d2f', [0, 0, 0]), TALLY = box(ST, [.86, .36, .02], flat('#2f8a86'), [0, 0, 0]), LAID = box(ST, [.36, .02, .3], '#e8c3ab', [0, .81, .1]), sAll = [B, NS, SS, NR, ...WALK, ...FILES, IB, PAD, TALLY, LAID]; quad(PAD, .23, .247, COPY, [0, 0, .008]); quad(TALLY, .9, .386, COUNT, [0, 0, .012]);
const works = (t, o = {}) => { ST.panes.forEach(m => m.material.color.set('#a9cfe2')); const x = .1 * wave(t * 3.2); place(IB, [x, .82, .16], [0, .2, 0]); stand(B, [0, 0, -.42]); B.pose({ at: [0, 0, -.42], look: [0, -.8], brow: .2, shut: wink(t, 2), head: [.16, 0, 0], r: B.to([x, .97, .14]), l: B.to([.2, .87, .1]), ...o }); }, piled = n => ST.pile.forEach((m, i) => { m.visible = i < n; });
function hisab(t) { // the first real job
  only(sAll, B, NS, SS, IB, PAD, LAID); ST.bulb.visible = false; piled(4); ST.pile.forEach((m, i) => { if (i < 4) m.visible = i < 3; }); const k = on(t, 27.6, 28.2), w = mix3([.16, 1.0, .0], [.13, 1.27, .3], k); works(t, k > .02 ? { look: [.45 * k, mix(-.8, .0, k)], head: [.16 * (1 - k), .2 * k, 0], mood: 'smile', l: B.to([w[0] + .02, w[1] - .13, w[2] - .03]) } : {}); place(PAD, w, [-.12, 0, .06]); PAD.visible = k > .02; PAD.scale.setScalar(1.25); if (k > .02) place(IB, [-.12, .82, .16], [0, .2, 0]); B.g.visible = true;
  NS.pose({ at: [.56, 0, .12], yaw: -1.1, look: [-.3, 0], brow: .4, l: [.2, 1.0, .34], r: [-.29, .8, .06] }); SS.pose({ at: [-.56, 0, .12], yaw: 1.1, look: [.3, 0], brow: .4, mood: 'smile', l: [.29, .8, .06], r: [-.29, .8, .06] });
}
function monday(t) { // Monday morning: the whole building goes to interviews
  only(sAll, B, IB, LAID, ...WALK, ...FILES); ST.bulb.visible = false; piled(2); works(t, { look: [.5, .0], head: [0, .25, 0], mood: 'smile' }); WALK.forEach((p, i) => { const x = .45 - (t - v(38.5)) * .8 + i * 1.1, s = t * 7.4 + i, at = [x, .02 * Math.abs(wave(s)), .95 + .12 * (i % 2)]; p.pose({ at, yaw: -1.05, step: .42 * wave(s), look: [.1, .05], brow: .4, mood: 'smile', shut: wink(t, i), l: [.29, .8, .06 + .2 * wave(s)], r: [-.14, 1.04, .27] }); place(FILES[i], p.near(-.05, 1.1, .235), [0, -1.05, .05]); });
}
function nineteen(t) { // Sunday night
  only(sAll, B, NS, SS, IB, LAID, TALLY); ST.bulb.visible = true; const n = Math.round(19 * clamp((t - v(45.2)) / 1.55)); piled(n); COUNT.redraw(n); place(TALLY, [0, .42, .42]); TALLY.scale.setScalar(1 + .08 * Math.abs(wave(t * 16)) * (n < 19)); works(t * 1.5, { look: [.5 * wave(t * 2.4), .1], brow: 1, mood: 'smile', head: [0, .25 * wave(t * 2.4), 0] }); ST.panes.forEach((m, i) => m.material.color.set(i % 2 ? '#ffd98a' : '#24344f')); NS.pose({ at: [.62, 0, -.3], yaw: -.35, look: [-.6, -.3], brow: .9, mood: 'smile', shut: wink(t), l: [.29, .8, .06], r: [-.29, .8, .06] }); SS.pose({ at: [-.62, 0, -.3], yaw: .35, look: [.6, -.3], brow: .9, mood: 'smile', shut: wink(t, 1), l: [.29, .8, .06], r: [-.29, .8, .06] });
}
function runs(t) { // past the stall, home
  only(sAll, B, IB, LAID, NR); ST.bulb.visible = false; piled(5); works(t, { look: [mix(-.7, .7, clamp((t - v(109.2)) / 1.2)), .1], brow: 1, head: [0, .4 * wave((t - v(109.8)) * 2), 0] }); const k = (t - v(109.25)) / 1.05, s = t * 13; NR.pose({ at: [mix(-1.25, 1.25, k), .05 * Math.abs(wave(s)), .85], yaw: 1.15, lean: .2, step: .75 * wave(s), look: [.1, .1], brow: .9, talk: .5, head: [-.1, 0, 0], l: [.3, 1.02, .2 + .24 * wave(s)], r: [-.3, 1.02, .2 - .24 * wave(s)] });
}
const SR = stairs(), ND = nikhil(SR, true);
function descends(t) { const k = clamp((t - v(108.35)) / 1.0), z = mix(-1.8, 1.1, k), y = Math.max(0, .18 + (.6 - z) / .3 * .18), s = t * 15; ND.pose({ at: [.1 * wave(t * 3), y + .04 * Math.abs(wave(s)), z], step: .6 * wave(s), lean: .08, look: [0, -.5], brow: .9, talk: .4, head: [.08, 0, 0], l: [.42, 1.1, .1 + .1 * wave(s)], r: [-.42, 1.1, .1 - .1 * wave(s)] }); }

/* ---------- outside the interview: one chair, two different days of courage ---------- */
const CUT = 122.72, W = waiting(), WN = nikhil(W, true), WS = sameer(W, true), SLIP = box(W, [.13, .09, .006], '#fbe9b8', [0, 0, 0]), BTN = cyl(W, .024, .024, .009, '#4b5160', [0, 0, 0], { rot: [P2, 0, 0] }), THREAD = box(W, [.0035, .1, .003], flat('#4b5160'), [0, 0, 0], { noInk: true }), CHEEK = [-1, 1].map(s => ball(WS.head, .062, SKIN.S, [s * .1, -.085, .105], { id: .33 })), wAll = [WN, WS, SLIP, BTN, THREAD]; quad(BTN, .044, .044, HOLES, [0, .0052, 0], { rot: [-P2, 0, 0] }); CHEEK.forEach(m => { m.visible = false; m.userData.face = true; });
const pocket = (p, t, a, b, o = {}) => { const feel = on(t, a, a + .5), out = on(t, b, b + .4), at = [0, 0, -.02]; stand(p, at, 0, 1); const h0 = [.09, 1.17, .21], h = mix3([-.17, .98, .34], mix3(h0, [.02, 1.18, .4], out), feel); p.slip.visible = out <= .02; if (out > .02) place(SLIP, p.near(h[0] + .03, h[1] + .07, h[2] + .03), [-.3, 0, .1]); p.pose({ at, sit: 1, look: [.12 * feel, mix(.05, -.8, feel)], brow: .3 + .5 * feel, shut: feel < .5 && wink(t), head: [.16 * feel, 0, 0], l: LAP.l, r: h, ...o }); };
function finds(t) { only(wAll, WN); pocket(WN, t, 71.6, 73.2); }
function note1(t) { only(wAll); use('N', ONE, reads(ONE, t, .4, v(74.14))); }
function hit(t) { // the silence. He looks at the shirt he is wearing
  only(wAll, WN); const k = on(t, 82.7, 83.1); WN.pose({ at: [0, 0, -.02], sit: 1, look: [0, mix(.02, -.95, k)], brow: 1, mood: 'sad', shut: false, head: [.22 * k, 0, 0], l: LAP.l, r: mix3(LAP.r, [.06, 1.2, .24], k) });
}
function finds2(t) { only(wAll, WS); pocket(WS, t, 117.3, 118.5, { mood: undefined }); }
function note2(t) { only(wAll); use('S', TWO, reads(TWO, t, .305, v(119.19), 1.15)); }
function breath(t) { // the last button hangs on one thread. First the button, then the man who may not breathe
  only(wAll, WS, BTN, THREAD); WS.slip.visible = false; WS.buttons[2].visible = false; const near = t < v(CUT), puff = near ? 0 : on(t, CUT + .12, CUT + .4), at = [0, .012 * puff, -.02]; CHEEK.forEach(m => { m.visible = puff > .02; m.scale.setScalar(Math.max(.02, puff)); });
  WS.pose({ at, sit: 1, look: [near ? 0 : .5 * wave(t * 5) * puff, near ? -.95 : mix(-.95, .0, puff)], brow: 1, talk: 0, shut: false, head: [near ? .2 : .2 * (1 - puff), 0, 0], l: [.3, .98, .3], r: [-.3, .98, .3] }); const a = .6 * wave(t * 5.5), p = WS.near(0, 1.03, .194), len = .06; THREAD.scale.y = len / .1; THREAD.position.set(p[0] + len / 2 * wave(a), p[1] - len / 2 * Math.cos(a), p[2]); THREAD.rotation.z = a; BTN.position.set(p[0] + (len + .018) * wave(a), p[1] - (len + .018) * Math.cos(a), p[2] + .004); BTN.rotation.set(P2, 0, 0); BTN.rotation.y = -a; }

/* ---------- the interview ---------- */
const O = office(), SIR = boss(O, '#4d5f57', '#4a474d', { glasses: true, tie: '#8a5a3c' }), ON = nikhil(O, true), PAGE = box(O, [.27, .005, .37], flat('#fffdf6'), [0, .66, .05]), WATCH = [cyl(O, .071, .071, 1, '#22262f', [0, 0, 0]), cyl(O, .046, .046, .02, '#22262f', [0, 0, 0], { rot: [P2, 0, 0] }), cyl(O, .036, .036, .024, flat('#ffffff'), [0, 0, 0], { rot: [P2, 0, 0] }), quad(O, .07, .07, DIAL, [0, 0, 0])], oAll = [SIR, ON, PAGE, ...WATCH]; O.desk.position.set(0, 0, .05); quad(PAGE, .27, .37, WORK, [0, .004, 0], { rot: [-P2, 0, Math.PI] });
const seat = o => ({ sit: 1, at: [0, 0, -.5], l: [.2, .98, .4], r: [-.2, .98, .4], ...o }), other = p => p === ON ? { sit: 1, at: [-.46, 0, .85], yaw: Math.PI - .3, look: [0, 0], l: LAP.l, r: LAP.r } : { sit: 1, at: [.46, 0, .85], yaw: Math.PI + .3, look: [0, 0], l: LAP.l, r: LAP.r };
function asks(t) { // the interviewer, over Nikhil's shoulder
  only(oAll, SIR, ON, PAGE); ON.pose(other(ON)); const show = t < v(90) ? on(t, 86.6, 87.0) * (1 - on(t, 87.7, 88.0) * .0) : 0, up = t < v(90) ? on(t, 87.75, 88.1) : 1, soft = t > v(97) ? 1 : 0, lift = show, p = [.02, mix(.67, 1.02, lift), mix(.05, -.02, lift)]; place(PAGE, p, [mix(0, 1.25, lift), 0, 0]); if (lift > .3) PAGE.rotation.set(P2 - .2, Math.PI, 0, 'XYZ'); stand(SIR, [0, 0, -.5], 0, 1); const hold = lift > .3;
  SIR.pose(seat({ look: [-.2, mix(-.7, .0, up)], brow: .2 + .6 * soft, talk: said(t, 88.05, 89.7) + said(t, 93.7, 94.4) + said(t, 98.2, 99.45), shut: wink(t, 1) && !soft, head: [.12 * (1 - up), 0, .05 * soft], ...(hold ? { l: SIR.to([p[0] + .16, p[1] - .06, p[2] - .02]), r: SIR.to([p[0] - .16, p[1] - .06, p[2] - .02]) } : {}) }));
}
function answers(t) { // Nikhil, over the other shoulder. The shirt is in every one of his pictures
  only(oAll, SIR, ON, PAGE); SIR.pose(other(SIR)); place(PAGE, [0, .66, .05]); const a = t < v(94), gulp = on(t, 91.75, 91.95) * (1 - on(t, 92.2, 92.4)), c = t > v(99.4), low = c ? on(t, 99.75, 100.15) * (1 - on(t, 101.55, 101.9)) : a ? on(t, 90.6, 90.9) * (1 - on(t, 92.1, 92.45)) : 0, touch = c ? on(t, 100.0, 100.5) : 0;
  ON.pose(seat({ look: [mix(.14, .0, low), mix(.02, -.95, low)], brow: .7, mood: said(t, 90, 104) ? undefined : c && low > .4 ? 'sad' : undefined, talk: said(t, 92.6, 93.3) + said(t, 94.8, 97.7) + said(t, 100.9, 103.3), shut: a && gulp > .5, head: [.17 * low + .03 * gulp, .05, 0], r: mix3([-.2, .98, .4], [-.06, 1.26, .21], touch) }));
}
function clock(t) { // he understands, and he looks at the time
  only(oAll, SIR, ON, ...WATCH); ON.pose(other(ON)); const k = on(t, 104.4, 104.85), up = on(t, 106.2, 106.55), glad = on(t, 107.95, 108.2); stand(SIR, [0, 0, -.5], 0, 1); const h = SIR.near(...mix3([.2, .98, .4], [-.04, 1.17, .4], k)); SIR.pose(seat({ look: [mix(-.2, .0, k * (1 - up)), mix(.0, -.85, k * (1 - up))], brow: .4 + .4 * up, mood: glad > .4 ? 'smile' : undefined, talk: said(t, 106.55, 108.1), shut: false, head: [.16 * k * (1 - up), 0, 0], l: SIR.to(h) })); const hl = V(...SIR.to(h)), sh = V(.25, 1.2, 0), bend = Math.sqrt(Math.max(0, .29 ** 2 - hl.distanceTo(sh) ** 2 / 4)), el = hl.clone().add(sh).multiplyScalar(.5).add(V(bend * .75, -bend * .65, 0)), E = V(...SIR.near(...el.toArray())), H = V(...h), d = E.sub(H).normalize(), w = H.clone().addScaledVector(d, .115); // round the wrist
  WATCH.forEach(m => m.visible = true); lay(WATCH[0], w.clone().addScaledVector(d, -.022), w.clone().addScaledVector(d, .022)); WATCH[1].position.copy(w).add(V(0, .01, .068)); WATCH[2].position.copy(w).add(V(0, .01, .072)); WATCH[3].position.copy(w).add(V(0, .01, .086));
}

const WR = wrist(); // ten forty: the day is still long
function watch(t) { const up = on(t, 104.45, 104.85); WR.arm.position.set(.25 * (1 - up), -.45 * (1 - up) + .008 * wave(t * 1.3), 0); WR.arm.rotation.z = -.25 * (1 - up); WR.sec.rotation.z = -1 - (Math.floor(t) - 105) * P2 / 15; }

/* ---------- Monday night ---------- */
const TR = train();
function empty(t) { TR.lights.forEach((l, i) => { l.position.x = ((i * .19 + t * (.9 + .25 * (i % 3))) % 1.16) - .58; }); }

/* ---------- through their eyes ---------- */
function screen(t) {
  const step = t < v(26) ? 0 : t < v(31.1) ? 1 : t < v(37) ? 2 : t < v(47) ? 3 : 4; scene0({ night: step === 4, show: [] });
  SCR.redraw({ step, now: t, title: on(t, 21.3, 21.6), what: on(t, 22.6, 23.0), scan: clamp((t - v(29.4)) / 1.6), count: on(t, 31.2, 32.2), peak: on(t, 33.1, 33.6), type: clamp((t - v(42.6)) / 1.9), sent: on(t, 44.55, 45.3), a: on(t, 50.45, 50.75), b: on(t, 53.3, 53.6) }); const o = holds(t); if (step === 3 && t < v(44.5) && t > v(42.6)) { o.l[1] += .015 * wave(t * 21); o.r[1] -= .015 * wave(t * 21); } if (step === 4) TALL.position.x = .006 * wave(t * 70) * (on(t, 50.4, 50.45) * (1 - on(t, 50.7, 50.8)) + on(t, 53.25, 53.3) * (1 - on(t, 53.5, 53.6))); use('tee', TALL, o);
}

const ROOM = [0, 1.46, 2.85, 0, 1.2, 0, 58], HELD = [0, 1.4, .3, 0, 1.0, -.9, 50], CHAIR = [0, 1.42, 1.65, 0, 1.2, -.1, 50], held = gaze(x => x, [[0, ...HELD], [END, ...HELD]]), g = (...k) => gaze(v, k);
const KY = 95.95, SHIRT = 102.0, SHOTS = [
  [0, R0, hook, gaze(x => x, [[0, 0, 1.46, 2.85, 0, 1.2, 0, 58], [1.6, 0, 1.46, 2.85, 0, 1.2, 0, 58], [4.7, 0, 1.46, 2.72, 0, 1.22, 0, 57]]), 0, HOME],
  [v(4.55), R0, burnt, g([4.5, 0, 1.5, 2.6, 0, 1.2, 0, 57], [7.4, .04, 1.5, 2.4, .04, 1.2, 0, 57]), 0, HOME],
  [v(7.4), R0, refuse, g([7.3, 0, 1.48, 2.7, .02, 1.24, 0, 57], [10.2, .02, 1.48, 2.5, .04, 1.26, 0, 57]), 0, HOME],
  [v(10.2), R0, calls, g([10.2, 0, 1.42, 3.7, 0, 1.12, .2, 57], [15.8, 0, 1.42, 3.6, 0, 1.12, .2, 57]), 0, HOME],
  [v(15.75), R0, tickets, g([15.7, -.7, 1.45, -.3, -.9, 1.375, -1.6, 50], [19.4, -.75, 1.46, -.36, -.91, 1.375, -1.6, 50]), 0, HOME],
  [v(19.35), R0, study, g([19.3, 0, 1.42, 2.8, 0, 1.08, .2, 53], [21.3, 0, 1.42, 2.65, 0, 1.1, .2, 52]), 0, HOME],
  [v(21.2), R0, screen, held, 0, HOME],
  [v(26.05), ST, hisab, g([26, 0, 1.56, 3.5, 0, 1.24, -.2, 57], [29.1, 0, 1.54, 2.9, .02, 1.24, -.2, 56]), 0, DAY],
  [v(29.0), R0, screen, held, 0, HOME],
  [v(35.4), R0, kyun, g([35.4, 0, 1.5, 2.35, .0, 1.3, 0, 54], [37.4, .02, 1.52, 2.05, .03, 1.36, 0, 52], [38.6, .02, 1.52, 2.0, .03, 1.36, 0, 52]), 0, HOME],
  [v(38.5), ST, monday, g([38.4, 0, 2.05, 4.3, 0, 1.2, -.1, 57], [41.2, 0, 2.05, 4.1, 0, 1.2, -.1, 57]), 0, MORNING],
  [v(41.2), R0, screen, held, 0, HOME],
  [v(45.12), ST, nineteen, g([45.1, 0, 1.6, 3.5, 0, 1.18, -.1, 57], [48.2, 0, 1.58, 3.2, 0, 1.18, -.1, 57]), 0, DUSK],
  [v(48.1), R0, eleven, g([48, -.12, 1.46, 3.4, -.12, 1.12, -.2, 57], [50.3, -.05, 1.46, 3.1, -.05, 1.12, -.1, 56]), 0, DARK],
  [v(50.2), R0, screen, held, 0, LATE],
  [v(55.35), R0, eleven, g([55.3, -.14, 1.46, 3.05, -.2, 1.16, .1, 55], [57.5, -.1, 1.46, 2.9, -.17, 1.16, .1, 55]), 0, DARK],
  [v(57.35), R0, eleven, g([57.3, -.45, 1.6, .75, .72, .72, -.72, 52], [59.2, -.35, 1.55, .5, .76, .7, -.76, 51]), 0, DARK],
  [v(59.05), R0, eleven, g([59, -.3, 1.5, 3.0, -.32, 1.1, .4, 52], [60.4, -.28, 1.5, 2.9, -.3, 1.06, .4, 51], [62, -.24, 1.5, 2.4, -.26, .95, .5, 50]), 0, DARK],
  [v(61.9), R0, pressed, g([61.8, 0, 1.5, 2.3, 0, 1.18, -.6, 56], [64.3, 0, 1.5, .75, 0, 1.42, -1.5, 50], [65.8, 0, 1.62, -.35, 0, 1.6, -1.5, 46]), 0, MORNING],
  [v(65.8), R0, wears, g([65.7, .04, 1.5, 2.35, .06, 1.24, 0, 54], [68.1, .04, 1.5, 2.15, .05, 1.26, 0, 54]), 0, MORNING],
  [v(67.95), R0, leaves, g([67.9, 0, 1.5, 2.3, .05, 1.08, -.8, 55], [70.4, 0, 1.5, 2.1, .1, 1.05, -.8, 54]), 0, MORNING],
  [v(70.3), W, finds, g([70.2, 0, 1.45, 2.1, 0, 1.24, -.1, 54], [74.6, ...CHAIR]), 0, DAY],
  [v(74.35), W, note1, held, 0, DAY],
  [v(78.75), R0, irons, g([78.7, .0, 1.66, 2.6, 0, .98, .1, 54], [82.1, .0, 1.66, 2.3, 0, .98, .1, 54]), 0, LATE],
  [v(82.0), W, hit, g([82, 0, 1.42, 1.5, 0, 1.14, -.1, 49], [83.6, 0, 1.42, 1.32, 0, 1.16, -.1, 48]), 0, DAY],
  [v(83.45), R0, awake, g([83.4, 2.95, .8, -1.12, 0, .52, -1.02, 53], [86.4, 2.75, .78, -1.12, 0, .52, -1.03, 52]), 0, DARK],
  [v(86.35), O, asks, g([86.3, .1, 1.45, 1.9, .02, .78, -.5, 52], [90, .08, 1.45, 1.78, .02, .8, -.5, 51]), 0, OFFICE],
  [v(90.0), O, answers, g([89.9, -.1, 1.45, 1.6, -.02, 1.14, -.5, 50], [93.6, -.07, 1.45, 1.35, -.01, 1.18, -.5, 47]), 0, DAY],
  [v(93.55), O, asks, g([93.5, .08, 1.45, 1.6, .02, 1.14, -.5, 50], [94.8, .08, 1.45, 1.55, .02, 1.14, -.5, 50]), 0, OFFICE],
  [v(94.7), O, answers, g([94.6, -.1, 1.45, 1.6, -.02, 1.14, -.5, 50], [98, -.08, 1.45, 1.45, -.01, 1.16, -.5, 49]), 0, DAY],
  [v(KY), R0, recalls, g([KY, .16, 1.52, 1.75, .27, 1.36, 0, 50], [97.9, .2, 1.52, 1.5, .29, 1.38, 0, 49]), 0, HOME],
  [v(97.75), O, asks, g([97.9, .08, 1.45, 1.5, .02, 1.15, -.5, 50], [99.7, .06, 1.45, 1.4, .02, 1.17, -.5, 49]), 0, OFFICE],
  [v(99.45), R0, waits, g([99.4, 0, 1.46, 2.95, .12, 1.16, 0, 57], [101, .05, 1.46, 2.6, .2, 1.14, 0, 56]), 0, HOME],
  [v(100.85), O, answers, g([100.8, -.07, 1.45, 1.3, -.01, 1.16, -.5, 48], [103.4, -.05, 1.46, 1.2, 0, 1.18, -.5, 47]), 0, DAY],
  [v(SHIRT), O, answers, g([SHIRT, -.06, 1.2, .56, 0, .98, -.4, 42], [103.5, -.04, 1.2, .5, 0, .98, -.4, 42]), 0, DAY],
  [v(103.5), O, clock, g([103.4, .06, 1.45, 1.45, .02, 1.15, -.5, 50], [108.4, .05, 1.45, 1.3, .02, 1.17, -.5, 49]), 0, OFFICE],
  [v(104.72), WR, watch, g([104.7, 0, -.05, 1.75, 0, -.22, 0, 50], [106.4, 0, -.05, 1.55, 0, -.2, 0, 50]), 0, OFFICE],
  [v(106.3), O, clock, g([106.2, .05, 1.45, 1.4, .02, 1.16, -.5, 50], [108.4, .05, 1.45, 1.25, .02, 1.18, -.5, 49]), 0, OFFICE],
  [v(108.4), SR, descends, g([108.3, 0, 1.5, 3.6, 0, 1.7, -.6, 58], [109.4, 0, 1.3, 3.7, 0, 1.0, .6, 58]), 0, DAY],
  [v(109.25), ST, runs, g([109.2, -.25, 1.5, 3.3, -.3, 1.15, 0, 57], [110.3, .25, 1.5, 3.3, .3, 1.15, 0, 57]), 0, DAY],
  [v(110.2), R0, packs, g([110.1, .28, 1.5, 3.3, .3, 1.1, -.2, 56], [112.3, .2, 1.5, 3.1, .22, 1.12, -.2, 56]), 0, DAY],
  [v(112.35), R0, gives, g([112.3, 0, 1.46, 2.85, 0, 1.2, 0, 58], [113.8, 0, 1.46, 2.85, 0, 1.2, 0, 58], [116.1, 0, 1.46, 2.55, 0, 1.24, 0, 57]), 0, HOME],
  [v(116.0), W, finds2, g([116, 0, 1.45, 2.1, 0, 1.24, -.1, 54], [119.6, ...CHAIR]), 0, DAY],
  [v(119.4), W, note2, held, 0, DAY],
  [v(121.5), W, breath, g([121.4, .03, .84, .8, 0, .675, .15, 46], [CUT, .02, .82, .7, 0, .67, .15, 45]), 0, DAY],
  [v(CUT), W, breath, g([CUT, 0, 1.36, 1.35, 0, 1.12, -.1, 46], [124, 0, 1.36, 1.2, 0, 1.14, -.1, 45]), 0, DAY],
  [v(123.85), R0, supper, g([123.8, 0, 1.46, 2.6, 0, 1.06, .2, 54], [127.4, 0, 1.46, 2.4, 0, 1.08, .2, 53]), 0, LATE],
  [v(127.35), TR, empty, g([127.3, 0, 1.5, 3.1, 0, 1.0, -.6, 54], [131, 0, 1.45, 2.6, 0, 1.0, -.6, 53]), 0, NIGHT],
  [v(131.0), R0, last, g([131, ...ROOM], [131.5, ...ROOM], [133.4, 0, 1.5, 1.85, 0, 1.22, -.9, 57]), 0, [.95, 1.08, .92, '#ffd09a', 1.4, .95]],
];
const SUBS = [
  [0, 1.4, '<b>Do dost</b> the.'], [1.6, 3.02, 'Interview ki <b>shirt</b>'], [3.3, 4.5, '<b>ek.</b>'], [4.75, 7.2, 'Doosri Sameer ne<br><b>jala di thi.</b>'], [7.55, 9.8, 'Tab se woh <b>istri ko</b><br>haath nahi lagata tha.'],
  [10.45, 12.75, 'Dono ne ghar pe<br><b>ek hi baat</b> boli thi.'], [13.05, 15.5, 'Is mahine naukri nahi mili,<br>toh <b>wapas.</b>'], [15.95, 17.45, '<b>Do ticket</b> kat chuke the.'], [17.65, 18.95, '<b>Somvaar</b> raat ke.'],
  [19.55, 21.5, 'Weekend pe dono<br><b>Jiti AI Academy</b>'], [21.5, 22.45, 'mein <b>seekhte the,</b>'], [22.45, 23.75, 'jahan <b>digital marketing</b>'], [23.75, 25.75, '<b>AI ke saath</b><br>sikhayi jaati hai.'],
  [26.3, 28.95, 'Pehla kaam mila, neeche<br>wale <b>istri bhaiya</b> ka.'], [29.2, 31.05, 'Nikhil ne unki copy<br><b>AI ko di.</b>'], [31.2, 32.2, '<b>AI ne gina.</b>'], [32.45, 35.2, 'Sabse zyada shirt<br><b>Sunday raat</b> ko aati hain.'], [35.6, 37.4, 'Sameer ne bas<br>itna poochha,'], [37.55, 38.45, '<b>"Kyun?"</b>'],
  [38.7, 41.0, 'Kyunki <b>Somvaar</b> ko<br>interview hote hain.'], [41.4, 42.95, 'Unhone building ke<br>group mein likha,'], [42.95, 45.05, '"Kal interview hai?<br><b>Shirt de jao."</b>'], [45.3, 47.6, 'Us raat <b>unnees shirt</b> aayi.'],
  [48.3, 49.95, 'Usi raat,<br><b>gyaarah baje,</b>'], [49.95, 51.6, '<b>job group</b> mein<br>message aaya.'], [51.85, 53.15, '<b>Ek jagah</b> khaali.'], [53.35, 55.0, 'Kal subah, <b>das baje.</b>'], [55.55, 57.2, 'Nikhil ne <b>Sameer</b><br>ko dekha.'], [57.65, 58.9, 'Woh <b>so raha tha.</b>'], [59.3, 61.4, 'Nikhil ne phone<br><b>ulta rakh diya.</b>'],
  [62.2, 64.6, 'Subah, shirt <b>hanger pe</b><br>tangi thi.'], [64.8, 65.75, '<b>Press</b> ki hui.'], [65.95, 68.0, 'Nikhil ne socha bhi nahi,<br><b>kisne ki.</b>'], [68.2, 69.9, 'Bas <b>chupke se</b><br>nikal gaya.'],
  [70.55, 73.0, 'Interview ke bahar,<br><b>jeb mein</b> kuch chubha.'], [73.3, 74.3, '<b>Ek parchi.</b>'], [74.8, 76.65, '"<b>Message</b> maine bhi<br>dekha tha.'], [77.1, 78.6, 'Tujhe <b>zyada zaroorat</b> hai.'], [79.05, 80.45, '<b>Istri</b> maine ki hai.'], [80.75, 82.0, 'Is baar <b>nahi jali."</b>'], [83.6, 85.5, 'Sameer <b>so nahi raha tha.</b>'],
  [86.55, 87.9, 'Interviewer ne poochha,'], [88.1, 89.8, '"Yeh kaam<br><b>aapne kiya?"</b>'], [90.4, 91.9, 'Bas <b>haan</b> bolna tha.'], [92.65, 93.5, '<b>"Aadha."</b>'], [93.75, 94.6, '"Aur <b>aadha?"</b>'], [94.85, 95.75, '<b>"Sameer ne.</b>'], [95.8, 97.8, "<b>'Kyun'</b> usne<br>poochha tha.\""], [98.2, 99.7, '"Toh woh aaya<br><b>kyun nahi?"</b>'], [100.95, 101.75, '"Sir...'], [101.75, 103.5, 'shirt <b>ek hi hai."</b>'],
  [104.5, 106.2, 'Interviewer ne<br><b>ghadi</b> dekhi.'], [106.55, 108.3, '"Interview <b>paanch baje</b><br>tak hain."'], [108.5, 109.9, 'Nikhil <b>bhaaga.</b>'], [110.28, 112.1, 'Sameer <b>bag pack</b><br>kar raha tha.'], [112.45, 115.4, 'Nikhil ne shirt utaar ke,<br><b>uske haath mein</b> rakh di.'],
  [116.3, 119.4, 'Interview ke bahar, Sameer ki<br>jeb mein bhi <b>ek parchi</b> thi.'], [119.85, 121.35, '"<b>Button</b> maine<br>lagaya hai.'], [121.6, 123.3, 'Zor se <b>saans mat lena."</b>'], [124.1, 127.0, 'Naukri <b>kise mili,</b> us raat<br>tak pata nahi tha.'], [127.6, 129.3, 'Par us raat, <b>train mein</b>'], [129.6, 131.2, '<b>do seat khaali</b> gayi.'],
].map(([a, b, s]) => [a < .1 ? .1 : v(a), v(b), s]);
film({ shots: SHOTS.map(([a, r, act, ...x]) => [a, r, (t, k) => { SH.scale.setScalar(1); act(t, k); }, ...x]), subs: SUBS, rooms: [R0, ST, SR, W, O, WR, TR], end: END, lens: .3 });
