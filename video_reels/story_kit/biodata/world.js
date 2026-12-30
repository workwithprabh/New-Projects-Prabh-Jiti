// People, places and screens of "Biodata Mein Manager". Gold is kept for the trial room tokens; number 7 is the one that travels.
import { THREE, HAIR, clamp, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, R, set, group, quad, put } from '../look.js';
import { jiti, collar } from '../do-tiffin/world.js';
import { font, text, card, face } from '../recorded-call/world.js';
import { sign } from '../dadi/world.js';
export const GOLD = '#ffc527', SKIN = '#c98f66', TEE = '#2f7f86', PINK = '#d77a94', GREEN = '#4b8060', ORANGE = '#dd5a33', KURTA = '#44599f';
const RED = '#b3261e', TEAL = '#2f8a86', INK = '#141414', CREAM = '#fffdf6', PEN = '#23409a', HK = '#2b1c1c', id = { id: HAIR };
const KF = { skin: SKIN, hair: HK, top: TEE, old: false, girl: true }, BF = { skin: '#b97f52', hair: '#1d1a1c', top: '#a9cdb8', old: false }, AF = { skin: '#d6a67e', hair: '#5b4a4e', top: '#8c4a3f', old: false, girl: true };
const kalam = (c, s, x, y, k, size, color = PEN) => { if (k <= 0) return; c.save(); c.font = `700 ${size}px Kalam`; const w = c.measureText(s).width; c.beginPath(); c.rect(x - 10, y - size, (w + 24) * k, size * 1.5); c.clip(); c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, x, y); c.restore(); };

/* ---------- the token: a gold disc with a hole and a number, the same on a hook, in a hand and on the floor ---------- */
const GM = toon(GOLD, { emissive: '#3a2600' }), NUM = n => paint(200, 200, c => { c.strokeStyle = '#8a5f00'; c.lineWidth = 8; c.beginPath(); c.arc(100, 100, 86, 0, 7); c.stroke(); text(c, n, 100, 156, 130, INK, 'center'); c.fillStyle = INK; c.beginPath(); c.arc(100, 32, 11, 0, 7); c.fill(); });
export const token = (g, n = 7) => { const m = group(g), tex = NUM(n); cyl(m, .078, .078, .014, GM, [0, 0, 0], { rot: [P2, 0, 0] }); quad(m, .15, .15, tex, [0, 0, .0085]); quad(m, .15, .15, tex, [0, 0, -.0085], { rot: [0, Math.PI, 0] }); return m; };

/* ---------- clothes ---------- */
const cut = (len, wide, sl) => { const s = new THREE.Shape(); s.moveTo(-.07, 0); s.quadraticCurveTo(0, -.09, .07, 0); s.lineTo(.17, -.04); s.lineTo(.17 + sl * .55, -.1 - sl); s.lineTo(.1 + sl * .5, -.15 - sl); s.lineTo(.155, -.2); s.lineTo(wide, -len); s.lineTo(-wide, -len); s.lineTo(-.155, -.2); s.lineTo(-.1 - sl * .5, -.15 - sl); s.lineTo(-.17 - sl * .55, -.1 - sl); s.lineTo(-.17, -.04); s.closePath(); return s; };
export const cloth = (g, color, len = .55, wide = .19) => { const m = group(g); add(m, new THREE.ExtrudeGeometry(cut(len, wide, .22), { depth: .03, bevelEnabled: false }), color, [0, 0, -.015]); limb(m, [-.13, -.01, 0], [.13, -.01, 0], .008, '#7a5a3c'); add(m, new THREE.TorusGeometry(.03, .005, 8, 16, Math.PI * 1.3), '#6b7280', [0, .04, 0]); return m; };
const patch = (g, x, y, z, s = 1, rot = [0, 0, 0]) => { const m = group(g); m.position.set(x, y, z); m.rotation.set(...rot); m.scale.setScalar(s); box(m, [.125, .14, .012], '#5a70bb', [0, 0, 0]); box(m, [.135, .026, .02], CREAM, [0, .067, 0]); return m; };
export const kurta = g => { const m = cloth(g, KURTA, .82, .25); box(m, [.025, .24, .036], CREAM, [0, -.17, 0]); for (const s of [-1, 1]) patch(m, s * .115, -.56, .02); box(m, [.49, .024, .036], CREAM, [0, -.805, 0]); return m; };
export const fold = (g, c, s = 1) => { const m = group(g); box(m, [.36 * s, .05, .27 * s], c, [0, 0, 0]); box(m, [.3 * s, .012, .03], '#ffffff', [0, .02, .13 * s], { noInk: true }); return m; };
export const parcel = g => { const m = box(g, [.3, .2, .24], '#c39763', [0, 0, 0]); box(m, [.05, .204, .244], '#e6d3ab', [0, 0, 0]); return m; };

/* ---------- people ---------- */
const tops = (p, hair, list) => list.forEach(([x, y, z, r]) => ball(p.head, r, hair, [x, y, z], { ...id, scale: [1.15, .75, 1] }));
const skirt = (p, c, a = .18, b = .27, h = .4, y = .8) => add(p.g, new THREE.CylinderGeometry(a, b, h, 24), c, [0, y, 0], { scale: [1, 1, .82] });
const sari = (p, c, edge) => { skirt(p, c, .18, .3, .62, .68); limb(p.g, [-.17, 1.32, .09], [.19, .86, .2], .058, edge); limb(p.g, [-.17, 1.3, -.03], [-.15, .9, -.2], .055, edge); };
export const komal = (g, sunday) => { // open hair to the shoulders, a red hairband; staff T-shirt at work, a pink kurta on Sunday
  const c = sunday ? PINK : TEE, p = put(g, { skin: SKIN, top: c, legs: sunday ? '#efe6d6' : '#39415a', hair: HK, shoe: sunday ? '#8a5a3c' : '#e9e4d6' });
  ball(p.head, .17, HK, [0, -.08, -.115], { ...id, scale: [1.12, 1.4, .62] }); for (const s of [-1, 1]) { ball(p.head, .1, HK, [s * .078, .2, .025], { ...id, scale: [1.08, .62, .8] }); limb(p.head, [s * .19, .08, -.05], [s * .205, -.2, -.035], .045, HK).userData.id = HAIR; }
  add(p.head, new THREE.TorusGeometry(.205, .02, 10, 34, Math.PI), '#d2382f', [0, .055, -.035], { scale: [1, 1.24, 1.5] });
  if (sunday) { skirt(p, c); box(p.g, [.05, .2, .02], '#f6dfe4', [0, 1.18, .165], { noInk: true }); } else { collar(p, '#24666c'); box(p.g, [.13, .055, .012], '#ffffff', [.1, 1.12, .172], { rot: [-.05, .2, 0] }); quad(p.g, .12, .046, paint(240, 92, c2 => text(c2, 'STAFF', 120, 72, 70, INK, 'center')), [.1025, 1.12, .1795], { rot: [-.05, .2, 0] }); } return p;
};
export const mummy = g => { const h = '#3b3033', p = put(g, { skin: '#bd845b', top: '#3f6d52', legs: GREEN, hair: h }); sari(p, GREEN, '#efe0c0'); ball(p.head, .115, h, [0, .08, -.24]); for (let i = 0; i < 7; i++) ball(p.head, .026, '#fdfbf2', [.1 * Math.cos(i * .52), .08 + .115 * Math.sin(i * .52), -.2]); ball(p.head, .017, RED, [0, .115, .172], { noInk: true }); for (const s of [-1, 1]) { ball(p.head, .05, '#9b9298', [s * .15, .07, .0], { ...id, scale: [.6, 1.3, .9] }); ball(p.head, .018, '#c9ccd2', [s * .185, -.07, .03]); } return p; };
export const aunty = (g, inKurta) => { // short full hair with a white streak, red glasses, pearls
  const h = '#5b4a4e', c = inKurta ? KURTA : '#8c4a3f', p = put(g, { skin: '#d6a67e', top: c, legs: inKurta ? '#efe6d6' : c, hair: h, shoe: '#7a3b32' });
  for (const s of [-1, 1]) { ball(p.head, .115, h, [s * .1, .2, .0], { ...id, scale: [1.05, .85, 1] }); ball(p.head, .1, h, [s * .165, .06, -.07], { ...id, scale: [.8, 1.5, 1] }); } ball(p.head, .06, '#f1ecec', [.065, .265, .055], { scale: [.6, .55, 1.2] });
  const K = flat('#c02a34'); for (const s of [-1, 1]) { add(p.head, new THREE.TorusGeometry(.084, .011, 10, 32), K, [s * .086, .025, .2]); limb(p.head, [s * .165, .055, .2], [s * .2, .1, .185], .012, K); } box(p.head, [.03, .012, .012], K, [0, .035, .2]);
  for (let i = 0; i < 9; i++) ball(p.g, .017, '#fbf7ee', [.115 * Math.cos(Math.PI + i * Math.PI / 8), 1.325 - .055 * Math.sin(i * Math.PI / 8), .1 + .075 * Math.sin(i * Math.PI / 8)]);
  if (inKurta) { skirt(p, KURTA, .18, .29, .5, .74); box(p.g, [.03, .22, .02], CREAM, [0, 1.12, .172], { noInk: true }); p.pockets = [-1, 1].map(s => patch(p.g, s * .135, .76, .212, .95, [-.17, s * .5, 0])); } else sari(p, c, '#e9c9a0'); p.seat = () => p.pockets.forEach((m, i) => { m.position.set((i ? 1 : -1) * .2, .93, .13); m.rotation.set(-.1, (i ? 1 : -1) * .75, 0); }); return p;
};
const BH = '#1d1a1c';
export const ladka = (g, work) => { // thick brows, hair standing up; orange jacket at work, a mint shirt on Sunday
  const p = put(g, { skin: '#b97f52', top: work ? ORANGE : '#a9cdb8', legs: '#39415a', hair: BH, shoe: '#2b2f3a' }); if (work) { box(p.g, [.4, .05, .02], '#f3efe6', [0, 1.06, .165], { noInk: true }); limb(p.g, [0, 1.3, .165], [0, .86, .172], .009, '#8f3418'); } else collar(p, '#c6e2d1');
  tops(p, BH, [[-.12, .22, .03, .075], [-.04, .27, .05, .085], [.05, .285, .03, .085], [.13, .22, .02, .075], [0, .28, -.08, .1]]); return p;
};
const VIS = toon('#1b2233', { side: THREE.DoubleSide });
const lidOf = g => { // the helmet alone; h.visor(0..1): 1 = up
  const h = group(g), O = toon(ORANGE, { side: THREE.DoubleSide }), r = .305, one = { id: .62 }, F = 1.02; // half width of the window
  add(h, new THREE.SphereGeometry(r, 32, 10, 0, 7, 0, .34 * Math.PI), O, [0, 0, 0], one); add(h, new THREE.SphereGeometry(r, 32, 16, P2 + F, 2 * Math.PI - 2 * F, .33 * Math.PI, .4 * Math.PI), O, [0, 0, 0], one); add(h, new THREE.SphereGeometry(r, 32, 6, 0, 7, .69 * Math.PI, .1 * Math.PI), O, [0, 0, 0], one);
  add(h, new THREE.TorusGeometry(r * .62, .018, 8, 36), '#2a2c33', [0, -.245, 0], { rot: [P2, 0, 0] }); add(h, new THREE.TorusGeometry(r, .018, 8, 28, .56 * Math.PI).rotateZ(.22 * Math.PI).rotateY(P2), '#f3efe6', [0, 0, 0], { noInk: true });
  h.v = group(h); add(h.v, new THREE.SphereGeometry(r + .012, 32, 16, P2 - F - .1, 2 * F + .2, .31 * Math.PI, .4 * Math.PI), VIS, [0, 0, 0]); for (const [a, w] of [[.5, .035], [.62, .014]]) add(h.v, new THREE.SphereGeometry(r + .016, 6, 10, P2 + a, w * 3, .37 * Math.PI, .2 * Math.PI), flat('#8ba3c4', { side: THREE.DoubleSide }), [0, 0, 0], { noInk: true }); for (const s of [-1, 1]) ball(h, .028, '#2a2c33', [s * (r + .008), .01, 0], { scale: [.5, 1, 1] });
  h.visor = k => { h.v.rotation.x = -1.18 * k; }; return h;
};
export const helmet = lidOf;
export const rider = g => { const p = ladka(g, true); p.head.children.forEach(m => { if (m.userData.id === HAIR) m.scale.setScalar(.001); }); p.lid = lidOf(p.head); p.lid.position.set(0, .03, -.01); return p; };
export const owner = g => { const p = put(g, { skin: '#cf9d72', top: '#e7dfcd', legs: '#5b5148', hair: '#6f6a70', moustache: true, balding: true }); collar(p, '#f5f0e4'); for (const s of [-1, 1]) limb(p.g, [s * .09, 1.33, .06], [s * .12, .98, .2], .016, '#f7f7f2'); return p; };
export const shopper = (g, o, extra) => { const p = put(g, o); extra?.(p, o.hair); return p; };
export const SHOP = [
  [{ skin: '#d9a57c', top: '#8a6aa8', legs: '#39415a', hair: '#3a2420' }, (p, h) => { limb(p.head, [0, .2, -.2], [.05, -.12, -.24], .06, h).userData.id = HAIR; for (const s of [-1, 1]) ball(p.head, .1, h, [s * .075, .2, .03], { ...id, scale: [1.05, .62, .8] }); }],
  [{ skin: '#a87048', top: '#cfd3c2', legs: '#4b4038', hair: '#1d1a1c', moustache: true }, (p, h) => tops(p, h, [[-.08, .23, .03, .085], [.06, .25, .02, .09]])],
  [{ skin: '#c08a5c', top: '#5f9a78', legs: '#5f9a78', hair: '#241a20' }, (p, h) => { skirt(p, '#5f9a78', .18, .32, .55, .72); ball(p.head, .12, h, [0, .3, -.1]); for (const s of [-1, 1]) ball(p.head, .1, h, [s * .075, .2, .03], { ...id, scale: [1.05, .62, .8] }); }],
];

/* ---------- signs ---------- */
export const pill = (g, s, w = .74) => { const tex = sign(s), a = w * tex.wide / 2 - .004, b = w * .121 - .004, c = w * .06, sh = new THREE.Shape([[a - c, b - c, 0], [c - a, b - c, 1], [c - a, c - b, 2], [a - c, c - b, 3]].flatMap(([x, y, q]) => [0, 1, 2, 3, 4].map(i => new THREE.Vector2(x + c * Math.cos((q + i / 4) * P2), y + c * Math.sin((q + i / 4) * P2))))), m = add(g, new THREE.ShapeGeometry(sh).translate(0, w * .013, -.006), flat('#141414'), [0, 0, 0], { noInk: true }); quad(m, w, w * .3065, tex, [0, 0, 0]).renderOrder = 9; m.visible = false; return m; };

/* ---------- the shop: one place, one angle, one big sign ---------- */
const WALL = '#e3d8ea', FLOOR = '#b9a489';
const board = (g, x, y, z) => { // eight hooks. b.t[n] = token n, b.at(n) = where its hook is
  const b = group(g); b.position.set(x, y, z); box(b, [.86, .62, .04], '#6d4a35', [0, 0, 0]); box(b, [.8, .56, .05], '#f3ead6', [0, 0, 0]); b.t = {}; const P = n => [-.3 + ((n - 1) % 4) * .2, n < 5 ? .19 : -.08];
  for (let n = 1; n < 9; n++) { const [a, c] = P(n); quad(b, .13, .13, paint(130, 130, q => text(q, n, 65, 106, 112, '#b9a98c', 'center')), [a, c - .095, .0265]); limb(b, [a, c, .02], [a, c - .006, .055], .006, '#4a4f5a'); limb(b, [a, c - .006, .055], [a, c + .02, .062], .006, '#4a4f5a'); b.t[n] = token(b, n); b.t[n].position.set(a, c - .062, .046); }
  b.at = n => b.localToWorld(new THREE.Vector3(P(n)[0], P(n)[1] - .062, .046)); return b;
};
export const shop = () => {
  const g = set(); box(g, [6, 7, .1], WALL, [0, 3.45, -1.5]); box(g, [6, .1, 7], FLOOR, [0, -.05, 1.5]); box(g, [6, .12, .05], '#c3b2cf', [0, .06, -1.43]); for (const s of [-1, 1]) box(g, [.1, 7, 6], '#d3c5dc', [s * 2.3, 3.45, 1]);
  box(g, [1.25, 2.3, .08], '#5f4636', [-.42, 1.13, -1.46]); g.inside = box(g, [1.08, 2.14, .09], flat('#4b3a4a'), [-.42, 1.08, -1.455]); limb(g, [-1.02, 2.2, -1.36], [.18, 2.2, -1.36], .016, '#c9ccd2'); g.folds = Array.from({ length: 12 }, (_, i) => cyl(g, .058, .062, 2.06, i % 2 ? '#c96a62' : '#d9796f', [0, 1.13, -1.36], { id: .21 + .035 * (i % 2) }));
  g.curtain = k => g.folds.forEach((f, i) => { const w = 1.12 - .74 * k; f.position.x = -.98 + w * (i + .5) / 12; f.scale.x = w / 1.12 + .1; }); g.curtain(0);
  const s = box(g, [1.6, .42, .07], '#2b2f3a', [-.12, 2.62, -1.4]); quad(s, 1.56, .4, paint(1560, 400, c => { c.fillStyle = '#2b2f3a'; c.fillRect(0, 0, 1560, 400); c.strokeStyle = '#fff'; c.lineWidth = 12; c.strokeRect(26, 26, 1508, 348); text(c, 'TRIAL ROOM', 780, 268, 214, '#fff', 'center'); }), [0, 0, .037]);
  g.board = board(g, .84, 1.62, -1.42);
  for (const x of [-1.95, -1.25]) limb(g, [x, 0, -1.0], [x, 1.55, -1.0], .018, '#8b93a0'); limb(g, [-1.98, 1.55, -1.0], [-1.22, 1.55, -1.0], .018, '#8b93a0'); ['#7fa08c', '#c78f6a', '#8a6aa8', '#c9b7a0', '#6f8fb0'].forEach((c, i) => { const m = cloth(g, c, .6, .18); m.position.set(-1.88 + i * .14, 1.5, -1.0); m.rotation.y = 1.15; });
  box(g, [.5, .5, .5], '#8b7560', [1.6, .25, -1.0]); fold(g, '#7fa08c').position.set(1.6, .53, -1.0); fold(g, '#c78f6a').position.set(1.6, .585, -1.0); return g;
};
export const nook = () => { // the corner nobody looks at
  const g = set(); box(g, [4, 7, .1], WALL, [0, 3.45, -1.2]); box(g, [.1, 7, 4], '#cbbcd6', [-1.05, 3.45, .5]); box(g, [4, .1, 4], FLOOR, [0, -.05, .5]); box(g, [4, .12, .05], '#c3b2cf', [0, .06, -1.13]); limb(g, [-.9, 1.86, -.75], [1.3, 1.86, -.75], .018, '#8b93a0');
  g.k = Array.from({ length: 5 }, (_, i) => { const m = kurta(g); m.position.set(0, 1.8, -.75); return m; }); g.web = group(g); const W = flat('#ffffff'); for (let i = 0; i < 5; i++) { const a = -i * P2 / 4; limb(g.web, [-.88, 2.3, -1.12], [-.88 + .5 * Math.cos(a), 2.3 + .5 * Math.sin(a), -1.12], .003, W); } for (const r of [.18, .3, .42]) for (let i = 0; i < 4; i++) { const a = -i * P2 / 4, b = -(i + 1) * P2 / 4; limb(g.web, [-.88 + r * Math.cos(a), 2.3 + r * Math.sin(a), -1.12], [-.88 + r * Math.cos(b), 2.3 + r * Math.sin(b), -1.12], .0025, W); } return g;
};
export const counter = () => { // where parcels leave
  const g = set(); box(g, [6, 7, .1], WALL, [0, 3.45, -1.6]); box(g, [6, .1, 7], FLOOR, [0, -.05, 1.5]); for (let r = 0; r < 3; r++) { box(g, [2.7, .05, .34], '#8a6a4f', [0, 1.35 + r * .52, -1.4]); for (let i = 0; i < 6; i++) for (let k = 0; k < 2 + (R(i * 7 + r) > .5); k++) { const f = fold(g, ['#7fa08c', '#c78f6a', '#8a6aa8', '#c9b7a0', '#6f8fb0', '#b7747e'][(i * 5 + r * 2 + k) % 6]); f.position.set(-1.1 + i * .44, 1.4 + r * .52 + k * .055, -1.38); } }
  box(g, [2.8, .9, .5], '#9a7455', [0, .45, -.35]); box(g, [2.9, .06, .6], '#c9a27a', [0, .93, -.35]); quad(g, .74, .1935, paint(1300, 340, c => { c.fillStyle = '#2b2f3a'; c.fillRect(0, 0, 1300, 340); text(c, 'ORDERS', 650, 240, 210, '#fff', 'center'); }), [0, .5, -.095]); return g;
};

/* ---------- Komal's home ---------- */
const HW = '#ecd3b8';
const couch = (g, C, D, E) => { const s = group(g); box(s, [1.7, .26, .72], C, [0, .25, -.62], { id: .3 }); box(s, [1.7, .62, .2], D, [0, .68, -1.0], { id: .4 }); for (const k of [-1, 1]) { box(s, [.18, .5, .8], D, [k * .92, .36, -.62], { id: .5 }); box(s, [.76, .1, .66], E, [k * .4, .385, -.6], { id: .6 + k * .05 }); } return s; };
const room = c => { const g = set(); box(g, [6, 7, .1], c, [0, 3.45, -1.5]); box(g, [6, .1, 7], '#a8694c', [0, -.05, 1.5]); box(g, [6, .1, .05], '#8a5a3c', [0, .05, -1.43]); for (const s of [-1, 1]) box(g, [.1, 7, 6], '#dfc1a3', [s * 2.2, 3.45, 1]); return g; };
export const guests = () => { // behind the visitors: a window
  const g = room(HW); couch(g, '#6f8f8a', '#5f7d79', '#86a6a0'); box(g, [1.3, .95, .06], '#f6f1e4', [0, 2.15, -1.44]); g.win = box(g, [1.18, .83, .07], flat('#bfe2ee'), [0, 2.15, -1.435]); box(g, [.03, .83, .08], '#f6f1e4', [0, 2.15, -1.43]); for (const s of [-1, 1]) box(g, [.24, 1.15, .06], '#b9566a', [s * .68, 2.1, -1.4]);
  g.table = group(g); box(g.table, [1.1, .04, .42], '#8a5a3c', [0, .4, 0]); for (const x of [-.48, .48]) for (const z of [-.16, .16]) box(g.table, [.045, .38, .045], '#754a31', [x, .19, z]); g.table.position.set(0, 0, .3); return g;
};
export const hosts = () => { // behind Komal and Mummy: a clock and a shelf
  const g = room('#e6c8ac'); couch(g, '#a9705e', '#965f4f', '#bf8772'); cyl(g, .2, .2, .05, '#7a4f35', [-.55, 2.25, -1.42], { rot: [P2, 0, 0] }); cyl(g, .17, .17, .06, '#fffdf6', [-.55, 2.25, -1.42], { rot: [P2, 0, 0] }); limb(g, [-.55, 2.25, -1.38], [-.55, 2.36, -1.38], .008, INK); limb(g, [-.55, 2.25, -1.38], [-.47, 2.27, -1.38], .008, INK);
  box(g, [.95, .05, .24], '#8a5a3c', [.5, 2.02, -1.33]); [['#5f7f96', .14], ['#7fa08c', .2], ['#b9566a', .16]].forEach(([c, h], i) => cyl(g, .055, .045, h, c, [.2 + i * .22, 2.045 + h / 2, -1.33])); for (let i = 0; i < 5; i++) limb(g, [.86, 2.1, -1.33], [.86 + .12 * Math.sin(i * 1.3), 2.32 + .04 * (i % 2), -1.33 + .06 * Math.cos(i)], .014, '#4f9554'); cyl(g, .05, .04, .1, '#c9673f', [.86, 2.1, -1.33]); return g;
};
export const door = () => { // the front door, seen from inside. g.open(0..1)
  const g = room(HW); box(g, [1.35, 2.35, .08], '#7a4f35', [0, 1.17, -1.45]); g.sky = box(g, [1.17, 2.2, .09], flat('#cfeaf5'), [0, 1.1, -1.445]); g.leaf = group(g); g.leaf.position.set(-.58, 1.1, -1.37); box(g.leaf, [1.16, 2.18, .05], '#4f7a86', [.58, 0, 0]); for (const y of [-.5, .5]) box(g.leaf, [.8, .7, .06], '#5f8d99', [.58, y, 0]); ball(g.leaf, .035, '#c9ccd2', [1.06, 0, .05]); g.open = k => { g.leaf.rotation.y = -2 * k; };
  for (let i = 0; i < 9; i++) add(g, new THREE.ConeGeometry(.05, .12, 4), i % 2 ? '#4f9554' : '#e2703a', [-.6 + i * .15, 2.3, -1.38], { rot: [Math.PI, 0, 0] }); return g;
};
export const cup = g => { const m = group(g); cyl(m, .062, .042, .095, '#fdf8ee', [0, 0, 0]); cyl(m, .054, .054, .004, '#a8643a', [0, .042, 0], { noInk: true }); add(m, new THREE.TorusGeometry(.028, .009, 8, 18), '#fdf8ee', [.07, 0, 0]); cyl(m, .063, .06, .014, '#b9566a', [0, .02, 0]); return m; };

/* ---------- papers and screens. On tall ones the caption lies over y 1010 to 1190 ---------- */
const glasses = (c, x, y, r) => { c.strokeStyle = '#c02a34'; c.lineWidth = r * .1; for (const s of [-1, 1]) { c.beginPath(); c.arc(x + s * r * .29, y, r * .27, 0, 7); c.stroke(); } };
const band = (c, x, y, r) => { c.strokeStyle = '#d2382f'; c.lineWidth = r * .15; c.beginPath(); c.arc(x, y - r * .12, r * .98, Math.PI * 1.16, Math.PI * 1.84); c.stroke(); };
const kface = (c, x, y, r, o) => { c.fillStyle = HK; c.beginPath(); c.roundRect(x - r * 1.12, y - r * .7, r * 2.24, r * 1.95, r * .5); c.fill(); face(c, x, y, r, { ...KF, ...o }); band(c, x, y, r); };
const photo = (c, x, y, w, h, bg, draw) => { c.save(); c.beginPath(); c.roundRect(x, y, w, h, 20); c.clip(); c.fillStyle = bg; c.fillRect(x, y, w, h); draw(); c.restore(); };
export const LINE = ['Trial room mein kaam.', 'Ads bhi banati hai.'];
export const BIO = paint(1000, 1400, (c, w, h, { m = 1, ring = 0, cut = 0, a = 0, b = 0 } = {}) => { // Mummy's paper
  c.fillStyle = CREAM; c.fillRect(0, 0, w, h); c.strokeStyle = '#b9566a'; c.lineWidth = 12; c.strokeRect(30, 30, w - 60, h - 60); text(c, 'BIODATA', 500, 175, 130, '#b9566a', 'center'); photo(c, 640, 220, 290, 330, '#cfe0e6', () => kface(c, 785, 380, 100, { top: PINK }));
  text(c, 'Naam:', 80, 320, 66, '#6b7280', 'left', 700); text(c, 'Komal', 80, 430, 112); text(c, 'Kaam:', 80, 560, 66, '#6b7280', 'left', 700); kalam(c, 'Manager', 76, 712, m, 190);
  if (ring > 0) { c.strokeStyle = RED; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.ellipse(460, 655, 440, 116, -.02, -2.4, -2.4 + 6.5 * ring); c.stroke(); }
  if (cut > 0) { c.strokeStyle = PEN; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 675); c.lineTo(60 + 850 * Math.min(1, cut * 2), 653); if (cut > .5) { c.moveTo(900, 693); c.lineTo(900 - 830 * (cut * 2 - 1), 631); } c.stroke(); } kalam(c, LINE[0], 80, 832, a, 80); kalam(c, LINE[1], 80, 926, b, 80);
  c.fillStyle = '#d5cfbf'; for (let i = 0; i < 3; i++) c.fillRect(80, 1230 + i * 40, 820 - 180 * (i % 2), 14);
});
export const FAMILY = (c, x, y, w, h) => photo(c, x, y, w, h, '#d9c7a8', () => { const r = h * .19; c.fillStyle = '#c4ad86'; c.fillRect(x, y + h * .72, w, h * .28); face(c, x + w * .7, y + h * .4, r, BF); face(c, x + w * .3, y + h * .5, r, AF); c.fillStyle = '#f1ecec'; c.beginPath(); c.ellipse(x + w * .3 + r * .35, y + h * .5 - r * .92, r * .2, r * .22, .5, 0, 7); c.fill(); glasses(c, x + w * .3, y + h * .5, r); });
const dress = (c, x, y, s, pocket, hand) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.fillStyle = KURTA; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(-55, 0); c.quadraticCurveTo(0, 70, 55, 0); c.lineTo(130, 30); c.lineTo(230, 250); c.lineTo(165, 280); c.lineTo(118, 170); c.lineTo(175, 640); c.lineTo(-175, 640); c.lineTo(-118, 170); c.lineTo(-165, 280); c.lineTo(-230, 250); c.lineTo(-130, 30); c.closePath(); c.fill(); c.stroke(); c.fillStyle = CREAM; c.fillRect(-9, 40, 18, 180); c.fillRect(-170, 610, 340, 18); if (pocket) for (const k of [-1, 1]) { c.fillStyle = '#5a70bb'; c.fillRect(k * 88 - 52, 400, 104, 120); c.strokeRect(k * 88 - 52, 400, 104, 120); c.fillStyle = CREAM; c.fillRect(k * 88 - 56, 388, 112, 24); c.strokeRect(k * 88 - 56, 388, 112, 24); } if (hand) { c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = 74; c.beginPath(); c.moveTo(330, 250); c.lineTo(100, 380); c.stroke(); c.strokeStyle = TEE; c.lineWidth = 60; c.beginPath(); c.moveTo(330, 250); c.lineTo(190, 330); c.stroke(); c.strokeStyle = SKIN; c.beginPath(); c.moveTo(190, 330); c.lineTo(100, 380); c.stroke(); c.fillStyle = CREAM; c.strokeStyle = INK; c.lineWidth = 7; c.fillRect(32, 396, 112, 24); c.strokeRect(32, 396, 112, 24); } c.restore(); };
const FARAH = { skin: '#d9a57c', hair: '#3a2420', top: '#c77f8c', old: false, girl: true };
const tile = (c, me, x, y, w, h, name, o) => { c.save(); c.beginPath(); c.roundRect(x, y, w, h, 24); c.clip(); c.fillStyle = me ? '#cfd9c6' : '#b9c4d6'; c.fillRect(x, y, w, h); me ? kface(c, x + w / 2, y + h * .5, h * .33, o) : face(c, x + w / 2, y + h * .5, h * .33, { ...FARAH, ...o }); c.fillStyle = 'rgba(15,15,15,.8)'; c.font = font(44); c.fillRect(x, y + h - 62, c.measureText(name).width + 36, 62); text(c, name, x + 18, y + h - 16, 44, '#fff'); c.restore(); };
export const SCR = paint(1000, 1600, (c, w, h, { step = 0, now = 0, hw = 0, what = 0, in_ = 1, miss = 0, type = 0, mgr = 0, row = 0 } = {}) => {
  const calm = i => ({ shut: (now + i * .8) % 3.1 < .12 });
  if (step === 0) { c.fillStyle = '#fff8e6'; c.fillRect(0, 0, w, h); card(c, 370, 36, 260, 74, RED, 18); text(c, 'LIVE CLASS', 500, 90, 42, '#fff', 'center'); jiti(c, 220, 140, 560, 590); if (hw) { text(c, 'Homework', 500, 850, 118, RED, 'center'); text(c, 'Kisi dukaan ka ad', 500, 950, 82, INK, 'center'); } else { text(c, 'Jiti AI Academy', 500, 846, 108, INK, 'center'); c.globalAlpha = what; text(c, 'Digital marketing, AI ke saath', 500, 938, 60, TEAL, 'center'); c.globalAlpha = 1; } tile(c, true, 24, 1210, 468, 340, 'Komal', calm(0)); tile(c, false, 508, 1210, 468, 340, 'Farah', calm(1)); return; }
  if (step === 1) { // what the AI drew: lovely, and no pocket
    c.fillStyle = '#efe7da'; c.fillRect(0, 0, w, h); c.fillStyle = INK; c.fillRect(0, 0, w, 140); text(c, 'AI ka ad', 50, 104, 86, '#fff'); photo(c, 50, 180, 900, 800, '#f2c9b8', () => { c.fillStyle = '#f8dfd2'; for (let i = 0; i < 12; i += 2) { c.beginPath(); c.moveTo(500, 520); c.arc(500, 520, 900, i * Math.PI / 6 + now * .1, (i + 1) * Math.PI / 6 + now * .1); c.fill(); } c.save(); c.globalAlpha = in_; dress(c, 500, 215 + 30 * (1 - in_), 1.12, false); c.restore(); c.fillStyle = '#fff'; [[130, 280], [860, 330], [180, 830], [840, 800]].forEach(([x, y], i) => { const r = 34 * Math.abs(Math.sin(now * 2 + i * 1.4)); c.beginPath(); for (let k = 0; k < 8; k++) c.lineTo(x + (k % 2 ? r * .3 : r) * Math.sin(k * Math.PI / 4), y - (k % 2 ? r * .3 : r) * Math.cos(k * Math.PI / 4)); c.fill(); }); });
    if (miss > 0) { c.strokeStyle = RED; c.lineWidth = 16; c.lineCap = 'round'; for (const k of [-1, 1]) { c.beginPath(); c.arc(500 + k * 99, 735, 84, -1.6, -1.6 + 6.4 * miss); c.stroke(); if (miss > .8) text(c, '?', 500 + k * 99, 780, 130, RED, 'center'); } } card(c, 50, 1230, 900, 130, '#e2d8c6', 30); card(c, 50, 1390, 620, 130, '#e2d8c6', 30); return; }
  if (step === 2) { // her ad
    c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); c.fillStyle = TEAL; c.fillRect(0, 0, w, 130); text(c, 'Komal ka ad', 50, 96, 80, '#fff'); photo(c, 50, 165, 900, 640, WALL, () => dress(c, 470, 190, .93, true, true)); const s = 'Ismein pocket hai.', n = Math.round(type * s.length); text(c, s.slice(0, n), 52, 935, 100); if (type < 1 || now % .8 < .4) { c.font = font(100); const x = 60 + c.measureText(s.slice(0, n)).width; c.fillStyle = RED; c.fillRect(x, 850, 9, 100); } card(c, 50, 1230, 900, 170, TEAL, 40); text(c, 'Order karein', 500, 1345, 90, '#fff', 'center'); return; }
  if (step === 3) { // the boy's family on Mummy's phone
    c.fillStyle = '#efe7da'; c.fillRect(0, 0, w, h); c.fillStyle = '#8a4a60'; c.fillRect(0, 0, w, 140); text(c, 'Ladke wale', 50, 102, 86, '#fff'); FAMILY(c, 50, 180, 900, 560); text(c, 'Ladka:', 70, 850, 74, '#6b7280', 'left', 700); c.save(); c.translate(70, 975); c.scale(.6 + .4 * mgr, .6 + .4 * mgr); c.globalAlpha = mgr; text(c, 'Manager', 0, 0, 150); c.restore(); card(c, 50, 1240, 900, 280, '#fff', 36); text(c, 'Milna: agle Itwaar', 500, 1410, 86, RED, 'center'); return; }
  c.fillStyle = '#cfd4dc'; c.fillRect(0, 0, w, h); card(c, 50, 60, 900, 1480, CREAM, 10); text(c, 'CV', 110, 240, 180); text(c, 'Komal', 110, 350, 84, '#6b7280', 'left', 700); photo(c, 640, 110, 250, 280, '#cfe0e6', () => kface(c, 765, 245, 88)); text(c, 'Kaam', 110, 520, 80, RED); c.fillStyle = '#ffe9a8'; c.globalAlpha = row; c.fillRect(90, 560, 830, 300); c.globalAlpha = 1; const L = LINE.join('').length; let left = Math.round(row * L); LINE.forEach((l, i) => { text(c, l.slice(0, Math.max(0, left)), 110, 670 + i * 130, 76); left -= l.length; }); c.fillStyle = '#c8c3b6'; for (let i = 0; i < 6; i++) c.fillRect(110, 1240 + i * 46, 760 - 160 * (i % 2), 15); // the CV
});
export const PIC = paint(500, 640, c => { c.fillStyle = CREAM; c.fillRect(0, 0, 500, 640); photo(c, 40, 40, 420, 420, '#cfe0e6', () => kface(c, 250, 250, 130, { top: PINK })); text(c, 'Komal', 250, 575, 110, INK, 'center'); });
export const PAIR = paint(900, 640, c => FAMILY(c, 0, 0, 900, 640));
export const INSIDE = paint(1080, 1920, (c, w, h, { k = 0 } = {}) => { // looking out of the helmet. k = visor down
  c.clearRect(0, 0, w, h); const hole = () => { c.beginPath(); c.roundRect(70, 330, 940, 1010, 300); }; c.save(); hole(); c.clip(); c.fillStyle = 'rgba(18,26,46,.62)'; const y = 330 + 1010 * k; c.fillRect(0, 0, w, k > 0 ? y : 0); if (k > 0 && k < 1) { c.fillStyle = '#0c0f18'; c.fillRect(0, y - 14, w, 22); } c.restore(); c.fillStyle = '#15171f'; c.beginPath(); c.rect(0, 0, w, h); c.roundRect(70, 330, 940, 1010, 300); c.fill('evenodd'); c.strokeStyle = '#3a3f4d'; c.lineWidth = 26; hole(); c.stroke();
});
export const COUNT = paint(620, 190, (c, w, h, { n = 1 } = {}) => { c.clearRect(0, 0, w, h); card(c, 20, 12, 580, 160, INK, 42); text(c, n, 310, 142, 140, '#fff', 'center'); });
