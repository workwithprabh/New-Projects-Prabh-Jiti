// "Do Tiffin", the full film. t = seconds in the film. v(x) turns seconds in the recorded take into film seconds:
// the voice starts at .3 s and four silences were added (the audio file with pauses has the same ones).
import LIPS from './lips.js';
import { THREE, clamp, ease, ramp, flat, add, box, ball, cyl, limb } from '../kit.js';
import { film, mix, mix3, wave, R, group, quad, DAY, DULL, HOME, NIGHT, RAIN, OFFICE, MORNING } from '../look.js';
import { rohan, papa, mummy, boss, tiffin, note, phone, screens, laptop, pigeon, park, wetPark, shed, rain, home, office, cv } from './world.js';
const P2f = Math.PI / 2;
const START = .3, v = x => x + START + (x > 58.6 ? .9 : 0) + (x > 60 ? .9 : 0) + (x > 112 ? .4 : 0) + (x > 123.9 ? 1 : 0), END = 131.6;
const lips = t => { const i = Math.max(0, (t - START) * 30), a = +(LIPS[Math.floor(i)] || 0), b = +(LIPS[Math.floor(i) + 1] || 0); return mix(a, b, i % 1) / 9; };
const said = (t, a, b) => t > v(a) && t < v(b) ? lips(t) : 0; // this person speaks from a to b in the take
const only = (all, ...on) => all.forEach(p => { (p.g || p).visible = on.includes(p); });
const place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };
const blink = t => (t % 3.7 < .12 ? -.6 : 0);

/* ---------- the park ---------- */
const spoon = g => { const s = group(g); limb(s, [0, 0, 0], [0, 0, .16], .01, '#cfd6df'); ball(s, .032, '#cfd6df', [0, 0, -.025], { scale: [.8, .3, 1.25] }); return s; };
const P = park(), pr = rohan(P), pp = papa(P), pt = tiffin(P), pt2 = tiffin(P), big = tiffin(P, 1.45), birds = [[-.95, .75], [-.35, 1.05], [.5, .95], [1.0, .6], [.15, 1.4], [-1.35, 1.25]].map(([x, z], i) => { const b = pigeon(P); b.position.set(x, 0, z); b.rotation.y = R(i + 7) * 6; return b; }), lap = laptop(P), eat = [0, 1].map(() => spoon(P)), ph = { quiet: phone(P, screens.QUIET), ring: phone(P, screens.RING) }, parkAll = [pr, pp, pt, pt2, big, lap, ...eat, ph.quiet, ph.ring];
const LAP = [0, .86, .3], hold = (p, tf, r = .12) => { place(tf, p.near(...LAP), [0, p.g.rotation.y, 0]); };
const peck = t => birds.forEach((b, i) => { b.visible = true; b.peck(Math.max(0, wave(t * 7 + i * 2)) * (wave(t * .9 + i * 1.7) > .1 ? 1 : 0)); });
function alone(t) { // nine o'clock, noon, evening: the same bench
  only(parkAll, pr, pt); pt.lid(0); peck(t); const glance = ramp(t, v(3.2), v(3.5)), low = ramp(t, v(5.1), v(5.7));
  pr.pose({ sit: 1, at: [0, 0, 0], look: [mix(.2, -.5, glance) * (1 - low), -.3 * low], brow: .1 + .9 * low + blink(t), mood: low > .4 ? 'sad' : undefined, head: [.05 + .22 * low, .25 * (1 - glance) * wave(t * .8) - .3 * glance * (1 - low), 0], l: [.14, .98, .3], r: [-.14, .98, .3] }); hold(pr, pt);
}
function laptopDay(t) { // the same bench has work on it now
  const quiet = t > v(85.9) && t < v(88.2), sell = t > v(100); only(parkAll, pr, pp, ...(quiet ? [ph.quiet] : [lap])); peck(t); const k = ramp(t, v(85.9), v(86.6)), type = quiet ? 0 : .015 * wave(t * 21);
  pr.pose({ sit: 1, at: [-.36, 0, 0], yaw: .28, look: quiet ? [.6, -.7] : [.2, -.8], brow: quiet ? .9 : (sell ? .5 : .2) + blink(t), mood: quiet ? undefined : 'smile', head: [.22, quiet ? .25 : .05, 0], l: [.13, .99 + type, .36], r: [-.13, .99 - type, .36] });
  pp.pose({ sit: 1, at: [.4, 0, 0], yaw: -.3, look: quiet ? [-.6, -.7] : [-.5, -.5], brow: quiet ? 1 : .6 + blink(t + 1), mood: quiet ? undefined : 'smile', head: [.18, -.35, 0], l: [.14, .92, .3], r: [-.14, .92, .3] });
  if (quiet) place(ph.quiet, [.02, .365, .13], [-P2f, 0, .1]); else place(lap, pr.near(0, .87, .4), [0, .28 + Math.PI, 0]);
}

function screen(t) { only(parkAll, lap); peck(t); lap.show(t > v(82.44) ? 1 : 0); place(lap, [0, .365, .02], [0, .06 * wave(t * .5), 0]); }
function call(t) { // he stands up to answer, the way he did in his old office
  only(parkAll, pr, pp, ph.ring); peck(t); const up = ramp(t, v(90.25), v(90.8)), s = 1 - up;
  pr.pose({ sit: 1, at: [-.42, 0, 0], yaw: .5, look: [.5, .5 * up], brow: .8, mood: up > .3 ? 'smile' : undefined, head: [-.2 * up, .25, 0], l: [.14, .95, .3], r: [-.14, .95, .3] });
  const e = mix3([.12, 1.0, .34], [.24, 1.52, .1], up); pp.pose({ sit: s, at: [.38, 0, .1 + .22 * up], yaw: -.1, look: [0, -.6 * s], brow: 1, talk: .5 * up, head: [.2 * s, 0, 0], l: e, r: [mix(-.14, -.27, up), mix(.92, .73, up), mix(.3, .02, up)] });
  const h = pp.near(e[0] + .02 * up, e[1] + .07, e[2] + .04 * s); place(ph.ring, h, [-.35 * s, 1.35 * up, .1]);
}
function last(t) { // nine o'clock again. Two people, one tiffin
  only(parkAll, pr, pp, big); big.lid(0); peck(t); const us = ramp(t, v(125.6), v(126.4));
  pr.pose({ sit: 1, at: [-.33, 0, 0], yaw: .12, look: [.5 * (1 - us), 0], brow: .5, mood: 'smile', head: [0, .4 * (1 - us), .04], l: [.12, .95, .36], r: [-.16, 1.05, .34] });
  pp.pose({ sit: 1, at: [.33, 0, 0], yaw: -.12, look: [-.5 * (1 - us), 0], brow: .5, mood: 'smile', head: [0, -.4 * (1 - us), -.04], l: [.16, 1.05, .34], r: [-.12, .95, .36] }); place(big, [0, .345, .26], [0, .2, 0]);
  [pr.near(-.16, 1.08, .36), pp.near(.16, 1.08, .36)].forEach((h, i) => place(eat[i], [h[0], h[1] + .13, h[2] + .02], [P2f, 0, i ? -.15 : .15]));
}

/* ---------- home ---------- */
const H = home(), hr = rohan(H), hp = papa(H), hm = mummy(H), ht = tiffin(H, 1.45), cash = group(H), forty = [note(H, 20, .22), note(H, 20, .22)], spoons = [0, 1].map(() => spoon(H)), drop = ball(H, .022, flat('#8fdcff'), [0, 0, 0], { scale: [1, .5, 1] });
for (let i = 0; i < 5; i++) { const n = note(cash, 500, .24); n.position.set(.012 * i, .004 * i, .01 * i); n.rotation.z = -.32 + i * .16; }
const MUD = '#7d5a34', mud = [hr, hp].map(p => p.shoes.map((sh, n) => { const q = group(sh), print = (w, d, x, z) => ball(q, .5, MUD, [x, -.056, z], { scale: [w, .004, d], noInk: true }); box(q, [.145, .045, .285], MUD, [0, -.035, 0], { id: .81 }); for (let i = 0; i < 7; i++) ball(q, .03 + .012 * R(i + n * 9), MUD, [.066 * (i % 2 ? 1 : -1), -.02, -.12 + .04 * i], { scale: [.45, .8 + .8 * R(i + 4), 1.5], id: .81 }); ball(q, .045, MUD, [.01, .03, .125], { scale: [1.3, .5, .6], id: .81 }); for (const [z, x] of [[.36, .04], [.36 + .4, -.05]]) { print(.115, .19, x, z + .08 * n); print(.09, .09, x, z - .15 + .08 * n); } return q; }));
const homeAll = [hr, hp, hm, ht, cash, ...forty, ...spoons, drop, H.table], homeCast = (n, night, ...on) => { only(homeAll, ...on); H.when(n, night); H.plates.visible = n === 0; mud.flat().forEach(q => q.visible = false); };
function lie(t) { // "Papa, job lag gayi."
  homeCast(0, false, hr, hp, hm); const say = said(t, 14.9, 16.9), joy = ramp(t, v(15.7), v(16.0));
  hr.pose({ at: [-.42, 0, .1], yaw: .75, look: [.4 - .7 * ramp(t, v(16.1), v(16.3)), -.2], brow: .9, talk: say, mood: say > .02 || t < v(16) ? undefined : 'smile', head: [.05, -.25 * ramp(t, v(16.1), v(16.3)), 0], r: [-.28, .8, .1] });
  hp.pose({ at: [.4, 0, .1], yaw: -.75, look: [-.4, 0], brow: .3 + joy, mood: 'smile', head: [-.05, 0, .05 * wave(t * 5) * joy], l: mix3([.29, .72, .08], [.3, 1.28, .4], joy), r: mix3([-.29, .72, .08], [-.2, 1.24, .46], joy) });
  hm.pose({ at: [.02, 0, -.85], look: [-.2, 0], brow: .2 + .6 * joy, mood: 'smile', l: [.05, 1.12, .27], r: [-.05, 1.12, .27] });
}
function dinner(t) { // Papa asks for the rent. He does not look up. After the turn we see it again, from close
  const again = t > v(60), ask = said(t, 18.5, 21.6); homeCast(0, true, hr, hp, hm, H.table); H.table.position.set(0, 0, .3);
  hr.pose({ sit: 1, at: [-.52, 0, -.22], yaw: .35, look: [.6, 0], brow: ask || t > v(18.5) ? 1.1 : .3, mood: 'sad', head: [0, .35, 0], l: [.12, .98, .34], r: [-.16, .98, .34] });
  hp.pose({ sit: 1, at: [.5, 0, -.22], yaw: -.25, look: [.45, -.9], brow: again ? 1.5 : -.15, talk: again ? 0 : ask, mood: again ? 'sad' : undefined, head: [.2, .42, .02], l: [.2, .98, .36], r: [-.1, .98 + .02 * wave(t * 5), .38] });
  hm.pose({ at: [0, 0, -.9], look: [.5, -.4], brow: .6, head: [.08, .3, 0], l: [.12, 1.05, .28], r: [-.12, 1.05, .28] });
}
function pocket(t) { // ten days on the wall, forty rupees in the hand
  homeCast(0, false, hr, ...forty); const up = ramp(t, v(23.8), v(24.7)); hr.pose({ at: [-.12, 0, -.25], yaw: .1, look: [0, -.9 * up], brow: 1.2, mood: 'sad', head: [.3 * up, 0, 0], r: mix3([-.28, .74, .1], [-.1, 1.12, .42], up), l: mix3([.28, .74, .1], [.12, 1.1, .42], up) });
  forty.forEach((n, i) => { const h = hr.near(-.03 + i * .07, mix(.74, 1.21, up), mix(.15, .45, up)); n.visible = up > .15; n.position.set(...h); n.rotation.set(-.35, .1, .12 - i * .3); });
}
function shoes(t) { // two pairs of muddy shoes. Only one pair is spoken about
  homeCast(0, false, hr, hp, hm); mud.flat().forEach(q => q.visible = true); const ask = said(t, 28.5, 31), hide = ramp(t, v(30.4), v(31.3));
  hm.pose({ at: [-.55, 0, .05], yaw: .7, look: [.4, -.9 + .8 * ramp(t, v(28.3), v(28.6))], brow: -.2 + .5 * ramp(t, v(28.3), v(28.6)), talk: ask, head: [.22 * (1 - ramp(t, v(28.3), v(28.6))), 0, 0], l: [.12, 1.02, .34], r: [-.29, .74, .08] });
  hr.pose({ at: [.12, 0, 0], yaw: -.35, look: [-.5, -.6], brow: 1.2, mood: 'sad', head: [.14, -.1, 0], l: [.27, .74, .1], r: [-.27, .74, .1] });
  hp.pose({ at: [.7, 0, -.3 - .34 * hide], yaw: -.1, look: [.6 * hide, -.2], brow: .9, mood: undefined, head: [.05, .5 * hide, 0], l: [.06, 1.02, .3], r: [-.06, 1.02, .3] });
}
function salary(t) {
  const cryT = t - v(39.2); homeCast(1, false, hr, hm, cash, ...(cryT > 1.2 ? [drop] : [])); const give = ramp(t, v(35.8), v(37.2)), c = ramp(t, v(39.1), v(39.8));
  hr.pose({ at: [-.42, 0, .05], yaw: .8, look: [.4, -.4 + .5 * give], brow: .7, mood: t > v(39) ? 'smile' : undefined, talk: said(t, 37.8, 39), head: [.05, 0, 0], r: mix3([-.2, .95, .3], [-.02, 1.08, .5], give), l: mix3([.2, .95, .3], [.12, 1.06, .46], give) });
  hm.pose({ at: [.42, 0, .05], yaw: -.8, look: [-.3, -.8 * c], brow: .5 + .9 * c, mood: c > .4 ? 'sad' : 'smile', head: [.24 * c, 0, 0], r: [-.08, 1.02, .42], l: [.1, 1.02, .42], cry: cryT > .4 ? cryT * .55 : 0 });
  const p = mix3([-.12, 1.02, .42], [.06, 1.1, .4], give); place(cash, p, [-.75, 0, 0]); drop.position.set(p[0] + .02, p[1] + .045, p[2] + .03);
}
function month(t) { homeCast(1, false, hr); hr.pose({ at: [-.35, 0, -.6], yaw: 2.5, look: [0, .4], head: [-.1, 0, 0], brow: 1 }); }
function truth(t) { // they are ready to confess. She already has the tiffin ready
  const serve = ramp(t, v(117.6), v(118.6)); homeCast(1, true, hr, hp, hm, H.table, ...(serve > .02 ? [ht] : [])); H.table.position.set(0, 0, .55); ht.lid(0);
  const say = said(t, 114.4, 115.9), nod = ramp(t, v(119), v(119.4));
  hr.pose({ at: [-.46, 0, -.15], yaw: .3, look: [.4, -.7 * nod], brow: 1.2, talk: say, mood: say ? undefined : 'sad', head: [.12 + .1 * nod, .15, 0], l: [.07, 1.02, .3], r: [-.07, 1.02, .3] });
  hp.pose({ at: [.02, 0, -.2], yaw: .25, look: [.4, -.7 * nod], brow: 1.3, mood: 'sad', head: [.14 + .1 * nod, .15, 0], l: [.07, 1.0, .3], r: [-.07, 1.0, .3] });
  hm.pose({ at: [.62, 0, -.1], yaw: -.35, look: [-.4, -.6 * serve], brow: .1, mood: undefined, head: [.12 * serve, -.2, 0], r: mix3([-.1, 1.0, .3], [-.24, .92, .44], serve), l: mix3([.1, 1.0, .3], [.02, .92, .46], serve) });
  place(ht, mix3([.55, .95, .3], [.28, .65, .48], serve)); ht.visible = serve > .02;
}
function oneTiffin(t) { // one, the big one, with two spoons
  homeCast(1, false, ht, hm, H.table, ...spoons); H.table.position.set(0, 0, .55); ht.lid(0); place(ht, [0, .65, .5]); const k = ramp(t, v(122.5), v(123.3));
  hm.pose({ at: [0, 0, -.12], look: [0, -.6], brow: .3, mood: 'smile', head: [.2, 0, 0], l: [mix(.3, .27, k), .92, .5], r: [mix(-.3, -.27, k), .92, .5] });
  spoons.forEach((s, i) => { const x = i ? .27 : -.27; place(s, [x, mix(.95, .69, k), .5], [.45, i ? -.25 : .25, 0]); s.scale.setScalar(1.5); s.visible = t > v(122.3); });
}

/* ---------- the interviews ---------- */
const O = office(), or = rohan(O), bosses = [boss(O, '#59637a', '#2a2526', { glasses: true }), boss(O, '#7a4b57', '#3a2420', { tie: '#e6ddc8' }), boss(O, '#46605a', '#77747a', { moustache: true })], paper = cv(O), op = phone(O, screens.AD), offAll = [or, ...bosses, paper, op];
function no(t) { // three rooms, one word
  const i = t < v(8.75) ? 0 : t < v(10.1) ? 1 : 2, b = bosses[i], asks = said(t, 10.2, 11.45), sag = i === 2 ? ramp(t, v(10.7), v(11.1)) : .3 * i; only(offAll, or, b, paper); O.desk.position.set(.02, 0, .12);
  b.pose({ sit: 1, at: [.52, 0, -.3], yaw: -.75, look: [-.3, -.4 + .5 * ramp(t, v(10), v(10.2))], brow: i === 2 ? .9 : -.4, talk: asks, head: [.06, -.15, 0], r: [-.16, 1.05, .4], l: [.1, 1.02, .42] }); place(paper, b.near(-.05, 1.18, .46), [-.35, -.75, 0]);
  or.pose({ sit: 1, at: [-.52, 0, -.3], yaw: .75, look: [.3, -.8 * sag], brow: .4 + .9 * sag, mood: sag > .25 ? 'sad' : 'smile', head: [.25 * sag, 0, 0], l: [.1, .93, .32], r: [-.1, .93, .32] });
}
function yes(t) { // the same chair, the same word, another answer
  const b = bosses[2], k = ramp(t, v(96.6), v(97.4)), down = ramp(t, v(101.3), v(102.1)), asks = said(t, 94.3, 95.4), say = said(t, 97.9, 100.4); only(offAll, or, b, paper, ...(k > .02 ? [op] : [])); O.desk.position.set(.02, 0, .12);
  b.pose({ sit: 1, lean: .1 * down, at: [.52, 0, -.3], yaw: -.75, look: [-.3, -.5 * k], brow: .3 + .8 * k, talk: asks, head: [.1 + .05 * down, -.1, 0], r: mix3([-.16, 1.05, .4], [-.2, 1.0, .44], down), l: [.1, mix(1.02, .98, down), .42] });
  place(paper, mix3(b.near(-.05, 1.18, .46), [.5, .665, .2], down), [mix(-.35, -P2f, down), mix(-.75, 0, down), 0]);
  or.pose({ sit: 1, at: [-.52, 0, -.3], yaw: .75, look: [.35, 0], brow: .5, talk: say, mood: say > .02 ? undefined : 'smile', head: [-.04, 0, 0], r: mix3([-.1, .93, .32], [.05, 1.14, .54], k), l: [.12, .93, .32] }); const h = or.near(.06, mix(.95, 1.27, k), mix(.32, .58, k)); place(op, h, [-.15, .2, .05]); op.visible = k > .02;
}

/* ---------- the rain and the shed ---------- */
const W = wetPark(), wr = rohan(W), wt = tiffin(W), wetRain = rain(W, 110, 5);
function run(t) { const k = clamp((t - v(47.6)) / (v(50.3) - v(47.6))), go = t > v(47.6), s = go ? wave(t * 11) : 0; wetRain(t); if (!go) { wr.pose({ at: [.2, 0, .35], yaw: -.5, look: [-.4, -.5], brow: 1.2, mood: 'sad', head: [.1, -.2, 0], l: [.13, 1.74, .16], r: [-.13, 1.74, .16] }); } else wr.pose({ at: [mix(.2, 1.25, k), .04 * Math.abs(s), mix(.35, .75, k)], yaw: 1.15, step: .65 * s, lean: .14, look: [.3, 0], brow: 1.1, head: [0, 0, 0], l: [.13, 1.74, .16], r: [-.13, 1.74, .16] }); place(wt, wr.near(0, 1.84, .06), [0, wr.g.rotation.y, 0]); }
const S = shed(), sr = rohan(S), sp = papa(S), st1 = tiffin(S), st2 = tiffin(S), shedRain = rain(S, 130, 7), shedAll = [sr, sp, st1, st2];
const under = p => Math.abs(p.x) < 1.75 && p.z > -1.45 && p.z < 1.45 && p.y < 2.5;
function stranger(t) { // we see him only from behind
  only(shedAll, sp, st2, ...(t > v(51.2) ? [sr, st1] : [sr, st1])); shedRain(t, under); const behind = t < v(54.5) || t > v(55.8), k = ramp(t, v(50.35), v(51.5)), away = t > v(53.26);
  sp.pose({ sit: 1, at: [.1, 0, 0], look: [0, -.5], head: [.28, away && !behind ? -.55 : 0, 0], l: [.13, .96, .3], r: [-.13, .96, .3] }); hold(sp, st2); st2.lid(0);
  sr.pose({ at: [mix(-1.9, -.85, k), 0, mix(-.9, -.75, k)], yaw: 1.0, step: k < 1 ? .4 * wave(t * 9) : 0, look: [.4, 0], brow: .6, l: [.2, .95, .28], r: [-.05, .95, .3] }); place(st1, sr.near(.08, .82, .32));
}
function turn(t) { // the silence, and his face
  only(shedAll, sr, sp, st1, st2); shedRain(t, under); st1.lid(0); st2.lid(0); const up = ramp(t, v(58.65), v(59.05)), see = ramp(t, v(58.9), v(59.2));
  sp.pose({ sit: 1, at: [.26, 0, 0], look: [-.7 * see, .2 * see], brow: 1.5 * see, head: [.32 * (1 - up) - .04, -.55 * see, 0], l: [.13, .96, .3], r: [-.13, .96, .3], mood: see > .5 ? undefined : 'sad', talk: .25 * see }); hold(sp, st2);
  sr.pose({ at: [-.5, 0, -.6], yaw: .6, look: [.4, -.4], brow: .4 + 1.2 * see, talk: .45 * see, head: [.1, .2, 0], l: [.14, .95, .3], r: [-.12, .95, .3] }); place(st1, sr.near(0, .84, .32));
}
function bhindi(t) {
  only(shedAll, sr, sp, st1, st2); shedRain(t, under); const a = ramp(t, v(67.1), v(67.8)), b = ramp(t, v(68.5), v(69.1)), joy = ramp(t, v(69.4), v(69.9)) * (1 - ramp(t, v(71.7), v(72.1))), stop = ramp(t, v(71.9), v(72.4)), ha = joy * Math.abs(wave(t * 13)), down = 1 - joy - stop;
  sr.pose({ sit: 1, at: [-.36, 0, 0], yaw: .22, look: [mix(.1, .6, joy + stop), -.8 * down], brow: .3 + .9 * stop + .4 * joy, mood: joy > .3 ? undefined : stop > .3 ? 'sad' : undefined, talk: .3 + .5 * ha > .35 ? .8 * ha : .1, head: [.25 * down - .12 * joy * (1 + .3 * ha), .35 * (joy + stop), 0], l: [.14, .95, .32], r: mix3([-.14, .95, .32], [-.24, .98, .3], b) });
  sp.pose({ sit: 1, at: [.36, 0, 0], yaw: -.22, look: [mix(-.1, -.6, joy + stop), -.8 * down], brow: .4 + .9 * stop + .4 * joy, mood: joy > .3 ? undefined : stop > .3 ? 'sad' : undefined, talk: .8 * ha, head: [.25 * down - .12 * joy * (1 + .3 * ha), -.35 * (joy + stop), 0], r: [-.14, .95, .32], l: mix3([.14, .95, .32], [.24, .98, .3], a) });
  hold(sr, st1); hold(sp, st2); st1.lid(b); st2.lid(a);
}

const c = (...a) => a, SHOTS = [
  [0, P, alone, c(0, 1.05, 2.9, 0, .64, 0, 45), c(0, 1.05, 2.7, 0, .67, 0, 45), MORNING], [v(3.1), P, alone, c(.5, 1.25, 2.1, .02, .84, 0, 42), c(.42, 1.25, 1.95, .02, .86, 0, 42), MORNING], [v(5.15), P, alone, c(0, 1.7, 5.0, 0, .62, 0, 45), c(0, 1.9, 5.7, 0, .7, 0, 45), DAY, DULL],
  [v(7.25), O, no, c(0, 1.3, 3.5, 0, .78, 0, 45), c(0, 1.3, 3.4, 0, .78, 0, 45), OFFICE], [v(8.75), O, no, c(.05, 1.3, 3.35, 0, .79, 0, 45), c(.05, 1.3, 3.25, 0, .79, 0, 45), OFFICE], [v(10.1), O, no, c(0, 1.28, 3.2, 0, .82, 0, 45), c(0, 1.28, 3.0, 0, .84, 0, 45), OFFICE],
  [v(11.49), H, lie, c(0, 1.42, 3.9, 0, 1.02, 0, 45), c(0, 1.42, 3.5, 0, 1.05, 0, 45), HOME],
  [v(16.86), H, dinner, c(0, 1.45, 3.9, 0, .72, 0, 45), c(0, 1.42, 3.45, 0, .76, 0, 45), NIGHT],
  [v(21.65), H, pocket, c(.2, 1.7, 1.2, .16, 1.86, -1.6, 45), c(.2, 1.7, .9, .16, 1.86, -1.6, 45), HOME], [v(23.18), H, pocket, c(-.1, 1.6, 1.9, -.1, 1.28, 0, 45), c(-.1, 1.62, 1.45, -.1, 1.2, .1, 45), HOME],
  [v(26.1), H, shoes, c(.1, 1.4, 4.3, .1, .9, 0, 45), c(.1, 1.4, 4.0, .1, .92, 0, 45), HOME], [v(29.45), H, shoes, c(.4, .75, 2.35, .4, -.02, -.1, 45), c(.42, .72, 2.2, .42, -.02, -.15, 45), HOME], [v(31.03), H, shoes, c(.12, 1.42, 1.9, .14, 1.35, 0, 45), c(.12, 1.42, 1.8, .14, 1.36, 0, 45), HOME],
  [v(32.3), H, salary, c(0, 1.4, 3.6, 0, .94, 0, 45), c(0, 1.4, 3.2, 0, .98, 0, 45), HOME], [v(39.0), H, salary, c(-.35, 1.5, 1.7, .32, 1.4, 0, 42), c(-.3, 1.5, 1.5, .33, 1.4, 0, 42), HOME], [v(41.7), H, salary, c(.05, 1.75, 1.05, .06, 1.0, .35, 42), c(.05, 1.72, .95, .06, 1.02, .37, 42), HOME], [v(43.18), H, month, c(.15, 1.55, 1.6, 0, 1.68, -1.6, 45), c(.15, 1.6, 1.2, .05, 1.75, -1.6, 45), HOME, DULL],
  [v(45.58), W, run, c(.1, 1.45, 4.1, .15, .95, 0, 45), c(.5, 1.4, 4.0, .75, .95, 0, 45), RAIN], [v(50.3), S, stranger, c(-.4, 1.65, -5.0, -.35, .85, 0, 45), c(-.35, 1.55, -4.3, -.3, .85, 0, 45), RAIN], [v(53.26), S, stranger, c(.3, 1.5, -2.3, .08, .82, 0, 45), c(.25, 1.45, -2.1, .08, .84, 0, 45), RAIN], [v(54.5), S, stranger, c(.85, 1.95, -.55, .1, .42, .42, 45), c(.8, 1.9, -.45, .1, .42, .42, 45), RAIN], [v(55.8), S, stranger, c(-.4, 1.5, -3.6, -.35, .82, 0, 45), c(-.35, 1.45, -3.2, -.3, .82, 0, 45), RAIN],
  [v(58.6) + .6, S, turn, c(0, 1.36, 2.6, -.02, 1.0, 0, 42), c(0, 1.36, 2.15, 0, 1.06, 0, 42), RAIN],
  [v(60.1), H, dinner, c(.2, 1.3, 1.75, .46, 1.18, -.2, 40), c(.3, 1.28, 1.25, .48, 1.2, -.2, 40), HOME],
  [v(65.66), S, bhindi, c(0, 1.35, 2.75, 0, .92, 0, 45), c(0, 1.3, 2.4, 0, .93, 0, 45), RAIN], [v(69.4), S, bhindi, c(0, 1.6, 2.0, 0, .78, .1, 48), c(0, 1.5, 2.1, 0, .86, .1, 48), RAIN], [v(71.48), S, bhindi, c(0, 1.25, 2.4, 0, 1.0, 0, 42), c(0, 1.25, 2.0, 0, 1.06, 0, 42), RAIN],
  [v(75), P, laptopDay, c(.1, 1.3, 2.9, 0, .9, 0, 45), c(.05, 1.3, 2.5, 0, .92, 0, 45), DAY], [v(80.4), P, screen, c(0, .62, 1.05, 0, .42, -.1, 45), c(0, .6, .95, 0, .43, -.1, 45), DAY], [v(85.9), P, laptopDay, c(.03, 1.6, 1.55, 0, .33, .1, 48), c(.03, 1.5, 1.4, 0, .31, .1, 48), DULL],
  [v(88.12), P, call, c(.1, 1.3, 3.2, .02, .88, 0, 45), c(.12, 1.25, 3.4, .1, 1.0, 0, 45), MORNING],
  [v(91.64), O, yes, c(0, 1.3, 2.8, 0, .97, 0, 45), c(0, 1.3, 2.5, 0, 1.0, 0, 45), OFFICE], [v(97.5), O, yes, c(.05, 1.35, 2.3, -.06, .92, 0, 45), c(.05, 1.35, 2.0, -.06, .95, 0, 45), OFFICE, HOME], [v(100.38), O, yes, c(0, 1.4, 3.0, .04, .86, 0, 45), c(.05, 1.4, 2.8, .08, .87, 0, 45), HOME],
  [v(102.6), P, laptopDay, c(.05, 1.15, 3.3, 0, 1.32, 0, 45), c(.05, 1.15, 3.1, 0, 1.3, 0, 45), DAY],
  [v(112.15), H, truth, c(.08, 1.45, 4.1, .08, .86, 0, 45), c(.1, 1.45, 3.6, .12, .86, 0, 45), NIGHT], [v(120.1), H, oneTiffin, c(0, 1.65, 3.5, 0, .62, .4, 45), c(0, 1.65, 3.3, 0, .68, .4, 45), HOME],
  [v(123.95) - .75, H, salary2, c(-.3, 1.5, 1.45, .34, 1.4, 0, 40), c(-.28, 1.5, 1.3, .35, 1.4, 0, 40), HOME], [v(125.45), P, last, c(0, 1.05, 3.05, 0, .66, 0, 45), c(0, 1.05, 2.9, 0, .64, 0, 45), MORNING],
];
function salary2() { salary(v(41.4)); } // the same tear again
const SUBS = [
  [0, 3.05, 'Rohan roz subah nau baje<br><b>office</b> jaata tha.'], [3.1, 5.1, 'Bas ek problem thi.'], [5.15, 7.2, 'Uska koi <b>office</b><br>hi nahi tha.'], [7.28, 10.1, 'Har interview ek hi sawaal pe<br>khatam hota tha.'], [10.12, 11.45, '<b>"Experience?"</b>'], [11.49, 14.88, 'Toh teen mahine pehle usne<br>ghar pe <b>jhooth</b> bol diya.'], [14.9, 16.84, '"Papa, <b>job lag gayi.</b>"'],
  [16.88, 18.48, 'Phir ek raat Papa bole,'], [18.5, 21.6, '"Pehli taareekh ko ghar ka<br><b>kiraya</b> tu de dega na?"'], [21.7, 23.16, '<b>Das din</b> baaki the.'], [23.2, 26.08, 'Aur Rohan ki jeb mein<br>sirf <b>₹40.</b>'], [26.16, 28.48, 'Agli subah Mummy ne<br>uske <b>joote</b> dekhe.'], [28.52, 30.96, '"Tere office mein itni <b>mitti</b><br>kahan se aati hai?"'], [31.04, 32.25, 'Rohan chup.'],
  [32.32, 33.72, 'Pehli taareekh aayi.'], [33.76, 35.56, 'Rohan ne dost se<br><b>udhaar</b> liya,'], [35.6, 37.76, 'aur paise Mummy ke<br>haath mein rakh diye.'], [37.78, 39, '<b>"Meri salary."</b>'], [39.04, 40.48, 'Mummy <b>ro padi.</b>'], [40.56, 43.16, 'Rohan ko laga,<br><b>khushi ke aansu</b> hain.'], [43.2, 44.6, 'Ek mahina bach gaya.'], [44.64, 45.56, 'Par <b>agla?</b>'],
  [45.6, 47.6, 'Agle din zor ki<br><b>baarish</b> hui.'], [47.64, 50.28, 'Rohan bhaagkar park ke<br>doosre kone mein gaya,'], [50.32, 51.4, 'shed ke neeche.'], [51.44, 53.24, 'Wahan koi <b>pehle se</b><br>baitha tha.'], [53.28, 54.52, 'Press ki hui shirt.'], [54.56, 55.76, 'Haath mein <b>tiffin.</b>'], [55.84, 58.2, 'Rohan ko laga, koi<br>uske jaisa hi hoga.'], [59.1, 59.9, '<b>Papa.</b>'],
  [60.24, 63.16, 'Papa ki naukri <b>paanch mahine</b><br>pehle ja chuki thi.'], [63.2, 65.6, 'Isliye <b>kiraya</b><br>Rohan se maanga tha.'], [65.68, 66.76, 'Dono chup.'], [66.8, 68.24, 'Papa ne tiffin khola.'], [68.32, 69.39, 'Rohan ne bhi khola.'], [70.04, 71.45, 'Dono mein <b>bhindi</b> thi.'], [71.52, 73.2, 'Ab sawaal ek hi tha.'], [73.28, 74.97, 'Mummy ko <b>kaun batayega?</b>'],
  [75.04, 77.88, 'Papa ko <b>pachees saal</b> ka<br>hisaab-kitaab aata tha.'], [77.92, 79.56, 'Bas <b>customer</b> nahi the.'], [79.6, 82.4, 'Toh Rohan ne <b>digital<br>marketing</b> seekhni shuru ki.'], [82.48, 85.88, '<b>AI</b> ki madad se, Papa ke<br>kaam ka pehla ad banaya.'], [85.92, 88.12, 'Pehla hafta,<br><b>koi call nahi.</b>'], [88.16, 90.19, 'Phir ek subah,<br>usi bench pe,'], [90.21, 91.6, 'Papa ka <b>phone baja.</b>'],
  [91.68, 94.27, 'Agle interview mein sawaal<br>wahi purana tha.'], [94.29, 95.4, '<b>"Experience?"</b>'], [95.44, 97.84, 'Is baar Rohan ne<br><b>phone</b> aage kar diya.'], [97.88, 99.47, '"Yeh mera <b>pehla<br>customer</b> hai.'], [99.49, 100.37, 'Mere <b>Papa.</b>"'], [100.4, 102.57, 'Interviewer ne<br><b>CV</b> neeche rakh di.'], [102.64, 103.9, '<b>Experience nahi hai?</b>'], [103.92, 105.15, '<b>Kaam karke dikhao.</b>'],
  [112.24, 114.35, 'Us shaam dono ne<br><b>himmat</b> ki.'], [114.37, 115.9, '"Humein kuch <b>batana</b> hai."'], [115.92, 117.48, 'Mummy ne kuch nahi kaha.'], [117.52, 120.08, 'Bas agle din ka <b>tiffin</b><br>saamne rakh diya.'], [120.16, 121.7, 'Do nahi, <b>ek.</b>'], [121.72, 122.56, '<b>Bada wala.</b>'], [122.64, 123.85, '<b>Do chammach</b> ke saath.'], [124.24, 126.6, 'Unhe <b>pehle din</b> se<br>sab pata tha.'],
].map(([a, b, s]) => [v(a), v(b), s]);
film({ shots: SHOTS, subs: SUBS, rooms: [P, H, O, W, S], end: END, card: [v(105.2), v(112)] });
window.v = v;
