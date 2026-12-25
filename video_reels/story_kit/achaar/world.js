// People, things and screens of "Achaar". Yellow is kept for the lid of the dabba.
import { THREE, HAIR, clamp, toon, flat, add, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, R, set, group, quad, put } from '../look.js';
import { klass, jiti, home, office } from '../do-tiffin/world.js';
import { font, text, card, face } from '../recorded-call/world.js';
const GOLD = '#ffc527', TEAL = '#2f8a86', RED = '#b3261e', INK = '#141414', CREAM = '#fffdf6';
const MEERA = { skin: '#c98e62', hair: '#2a1c1e', top: '#d9776b', old: false, girl: true };

/* ---------- people ---------- */
export const meera = g => { // coral kurta, a long plait over one shoulder
  const hair = '#2a1c1e', p = put(g, { skin: '#c98e62', top: '#d9776b', legs: '#3a4a63', hair, shoe: '#5d4634' }), id = { id: HAIR };
  ball(p.head, .16, hair, [0, -.05, -.12], { ...id, scale: [1.02, 1.3, .65] }); for (const s of [-1, 1]) { ball(p.head, .1, hair, [s * .075, .2, .03], { ...id, scale: [1.05, .62, .8] }); ball(p.head, .016, '#cfd6df', [s * .178, -.075, .04]); }
  for (let i = 0; i < 6; i++) ball(p.g, .052 - .004 * i, hair, [.17 + .012 * Math.sin(i), 1.42 - i * .07, .06 + .03 * Math.min(i, 4)], { ...id, scale: [1, .85, .8] }); ball(p.g, .03, '#8e2f45', [.17, 1.0, .19]);
  p.head.children.filter(m => m.geometry?.parameters.depth === .03).forEach(b => b.scale.set(.75, .38, .8)); return p;
};
export const maa = g => { // plum sari, grey in the bun, turmeric on her fingers
  const c = '#7b4a7a', p = put(g, { skin: '#b87c50', top: c, legs: c, hair: '#4b434b' });
  add(p.g, new THREE.CylinderGeometry(.17, .3, .72, 24), c, [0, .62, 0], { scale: [1, 1, .85] }); limb(p.g, [.18, 1.32, .08], [-.2, .84, .18], .06, '#c9788f'); limb(p.g, [.18, 1.3, -.03], [.15, .9, -.2], .055, '#c9788f');
  ball(p.head, .095, '#6d646d', [0, .0, -.25]); ball(p.head, .017, RED, [0, .115, .172], { noInk: true }); for (const s of [-1, 1]) { ball(p.head, .017, '#cfd6df', [s * .185, -.07, .03]); ball(p.head, .045, '#8b828b', [s * .15, .07, .0], { scale: [.6, 1.2, .8], id: HAIR }); } return p;
};
export const lady = g => { const hair = '#3a2420', p = put(g, { skin: '#d0a077', top: '#3f5f8a', legs: '#2f333d', hair, glasses: true }); const id = { id: HAIR }; ball(p.head, .16, hair, [0, -.06, -.12], { ...id, scale: [1.12, 1.35, .6] }); for (const s of [-1, 1]) { ball(p.head, .1, hair, [s * .075, .2, .03], { ...id, scale: [1.05, .62, .8] }); limb(p.head, [s * .185, .06, -.05], [s * .195, -.24, -.03], .045, hair, id); ball(p.head, .017, '#cfd6df', [s * .2, -.09, .05]); } for (const s of [-1, 1]) limb(p.g, [s * .03, 1.33, .13], [s * .02, 1.12, .19], .02, '#f1efe8'); return p; };

/* ---------- things ---------- */
const LABEL = paint(800, 130, c => { c.fillStyle = CREAM; c.fillRect(0, 0, 800, 130); c.fillStyle = RED; c.fillRect(0, 0, 800, 12); c.fillRect(0, 118, 800, 12); c.fillStyle = '#23409a'; c.textAlign = 'center'; c.font = '700 84px Kalam'; for (const x of [400]) c.fillText('Nimbu', x, 94); });
export const jar = (g, s = 1) => { // j.lid(0..1): 1 = lifted off and tipped to the side
  const j = group(g), r = .072 * s, h = .125 * s; cyl(j, r, r, h, '#e0922a', [0, h / 2, 0]);
  for (let i = 0; i < 20; i++) { const a = i * 2.4; ball(j, .0125 * s, ['#f0c14a', '#c9571c', '#f7d06a'][i % 3], [Math.sin(a) * r * .88, h * (i % 2 ? .1 + .07 * R(i) : .86 + .06 * R(i)), Math.cos(a) * r * .88], { noInk: true, scale: [1.2, .75, 1.2] }); }
  const l = cyl(j, r * 1.012, r * 1.012, h * .46, flat('#fff', { map: LABEL }), [0, h * .5, 0], { noInk: true }); l.geometry = new THREE.CylinderGeometry(r * 1.02, r * 1.02, h * .5, 28, 1, true); l.rotation.y = Math.PI;
  cyl(j, r * .97, r * .97, .006 * s, '#c96a1c', [0, h + .001, 0]);
  const top = group(j); cyl(top, r * 1.08, r * 1.1, .036 * s, GOLD, [0, .012 * s, 0]); cyl(top, r * .8, r * .85, .008 * s, '#f0b414', [0, .034 * s, 0]);
  j.lid = (k, turn = 0) => { top.position.set(.02 * s * k, h + .1 * s * k, 0); top.rotation.set(0, turn, -.5 * k); }; j.lid(0); j.h = h; return j;
};
export const bag = g => { // open on top; b.zip(0..1) closes it, b.oil(0..1) spreads a stain on the front, b.jar sits inside
  const b = group(g), C = '#5a6f8f', D = '#46587a'; box(b, [.32, .24, .012], C, [0, .12, .07]); box(b, [.32, .25, .012], D, [0, .125, -.07]); for (const s of [-1, 1]) box(b, [.012, .24, .14], D, [s * .154, .12, 0]); box(b, [.31, .02, .14], '#2b3448', [0, .02, 0]);
  box(b, [.24, .1, .01], '#6a80a3', [0, .085, .079]); add(b, new THREE.TorusGeometry(.12, .011, 8, 28, Math.PI), D, [0, .24, -.07], { scale: [1, 1.1, 1] });
  const zip = box(b, [.3, .012, .13], '#6a80a3', [0, .238, 0]), pull = box(b, [.03, .012, .03], '#cfd6df', [0, .25, 0]); b.jar = jar(b, .9); b.jar.position.set(0, .1, 0);
  const oil = quad(b, .26, .22, paint(260, 220, c => { c.fillStyle = 'rgba(224,146,42,.92)'; for (let i = 0; i < 22; i++) { c.beginPath(); c.ellipse(130 + 74 * (R(i) - .5) * 1.6, 70 + 90 * R(i + 9), 30 + 18 * R(i + 5), 24 + 26 * R(i + 3), 0, 0, 7); c.fill(); } }), [0, .13, .0855]);
  b.zip = k => { zip.visible = pull.visible = k > .02; zip.scale.x = Math.max(.02, k); zip.position.x = -.15 * (1 - k); pull.position.x = -.15 + .3 * k; }; b.oil = k => { oil.visible = k > .02; oil.scale.setScalar(Math.max(.05, k)); oil.position.y = .19 - .06 * k; }; b.zip(0); b.oil(0); return b;
};
export const CVS = paint(540, 740, c => { c.fillStyle = CREAM; c.fillRect(0, 0, 540, 740); text(c, 'CV', 44, 116, 104); text(c, 'Meera', 44, 186, 52, '#6b7280', 'left', 700); c.fillStyle = '#cfe0e6'; c.fillRect(352, 40, 144, 164); c.save(); c.beginPath(); c.rect(352, 40, 144, 164); c.clip(); face(c, 424, 124, 58, MEERA); c.restore(); text(c, 'Experience:', 44, 306, 70, RED); c.strokeStyle = '#c8c3b6'; c.lineWidth = 6; c.setLineDash([18, 14]); c.strokeRect(44, 340, 452, 340); });
const MON = paint(400, 480, c => { c.fillStyle = CREAM; c.fillRect(0, 0, 400, 480); c.fillStyle = RED; c.fillRect(0, 0, 400, 112); text(c, 'SOMVAAR', 200, 78, 64, '#fff', 'center'); text(c, '6', 200, 330, 230, INK, 'center'); text(c, 'interview', 200, 430, 66, INK, 'center', 700); });
export const AROMA = paint(600, 900, (c, w, h, t = 0, k = 0) => { c.lineCap = 'round'; for (let i = 0; i < 5; i++) { c.strokeStyle = `rgba(255,190,50,${.75 * k})`; c.lineWidth = 16; c.beginPath(); const x = 80 + i * 110, y0 = 860 - 90 * (i % 2) - 60 * k; for (let y = 0; y < 420 * k; y += 8) { const px = x + 26 * Math.sin(y / 48 - t * 3 + i * 2), py = y0 - y; y ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); } });

/* ---------- places ---------- */
export const waiting = () => { const g = office(); g.desk.visible = false; box(g, [.56, .05, .48], '#7d8fb5', [0, .325, -.02]); box(g, [.56, .5, .05], '#7d8fb5', [0, .72, -.27], { rot: [-.08, 0, 0] }); for (const x of [-.23, .23]) for (const z of [-.2, .18]) limb(g, [x, 0, z], [x, .32, z], .018, '#3a4048'); return g; };
export const kitchen = () => { // the same kind of home, but this family's: a shelf of jars where the picture was
  const g = home(); g.children.filter(m => m.position.x === 1.25 && m.position.y === 1.9).forEach(m => m.visible = false); g.plates.visible = false; g.when(-1);
  g.mon = quad(g, .5, .6, MON, [.32, 1.95, -1.62]); box(g, [1.15, .04, .24], '#8a5a3c', [1.32, 1.42, -1.52]); for (let i = 0; i < 4; i++) { const j = jar(g, 1.05); j.position.set(.92 + i * .25, 1.44, -1.52); }
  const b = g.barni = group(g); cyl(b, .15, .13, .2, '#f1ece0', [0, .1, 0]); cyl(b, .12, .15, .07, '#8a4b32', [0, .235, 0]); cyl(b, .115, .12, .03, '#8a4b32', [0, .285, 0]); cyl(b, .1, .1, .006, '#d98a1f', [0, .3, 0]); for (let i = 0; i < 7; i++) ball(b, .022, i % 2 ? '#f0c14a' : '#c9571c', [.065 * Math.cos(i * 2.4), .305, .065 * Math.sin(i * 2.4)]);
  g.spoon = limb(g, [0, 0, 0], [0, .3, 0], .012, '#a87048'); g.row = [...Array(6)].map(() => jar(g, 1)); return g;
};

/* ---------- screens ---------- */
const SKIN = ['#c98e62', '#d9a57c', '#a87048'], TOPS = ['#8fb8e8', '#e6ddc8', '#c77f8c', '#9ac0a4'], WALL = ['#5b6f8f', '#7a5a68', '#4f7a68', '#80704e', '#5f5a86'];
const KABIR = { skin: '#d9a57c', hair: '#2a2526', top: '#4f7a68', old: false };
const tag = (c, s, x, y, bg, w) => { card(c, x, y, w, 66, bg, 18); text(c, s, x + w / 2, y + 47, 40, '#fff', 'center'); };
export const intro = (c, { now = 0, title = 0, what = 0 }) => { // who the academy is
    c.fillStyle = '#fff8e6'; c.fillRect(0, 0, 1000, 640); card(c, 390, 36, 220, 60, RED, 16); text(c, 'LIVE CLASS', 500, 80, 34, '#fff', 'center'); if (title < 1) for (let i = 0; i < 3; i++) { c.fillStyle = Math.floor(now * 4) % 3 === i ? INK : '#d9cfb4'; c.beginPath(); c.arc(440 + i * 60, 330, 16, 0, 7); c.fill(); }
    c.globalAlpha = title; jiti(c, 70, 140, 330, 412); text(c, 'Jiti AI Academy', 430, 320, 72); c.globalAlpha = what; text(c, 'Digital marketing,', 430, 400, 52, TEAL); text(c, 'AI ke saath', 430, 466, 52, TEAL); c.globalAlpha = 1;
};
export const SCR = paint(1000, 640, (c, w, h, s = {}) => {
  const { step = 0, now = 0, ticks = 0, hand = 0, talk = 0, down = 0, shut = false, feed = 0, count = 0, years = 0, line1 = 0, line2 = 0, chips = 0, blink = 1, wow = 0 } = s; c.fillStyle = '#fffdf8'; c.fillRect(0, 0, w, h);
  if (step === 0) return intro(c, s);
  if (step === 1) return klass(c, { now, ticks, hand, name: 'Meera', hero: (x, y) => face(c, x, y, 34, MEERA), title: 'Aaj: CV', steps: ['Kya karte ho?', 'Kiske liye?', 'Kitne customer?', 'Khud likho'] });
  if (step === 2) { // a classmate asks; her CV is empty
    c.fillStyle = '#17191f'; c.fillRect(0, 0, w, h); const tile = (x, y, a, b, color, f) => { c.save(); c.beginPath(); c.roundRect(x, y, a, b, 22); c.clip(); c.fillStyle = color; c.fillRect(x, y, a, b); f(); c.restore(); };
    tile(28, 28, 560, 584, '#8fa9b8', () => { c.fillStyle = '#a9c0cc'; c.fillRect(400, 28, 130, 330); face(c, 308, 330 + 4 * Math.sin(now * 2), 195, { ...KABIR, talk, shut }); c.fillStyle = 'rgba(15,15,15,.75)'; c.fillRect(28, 548, 150, 64); text(c, 'Kabir', 50, 594, 44, '#fff'); });
    tile(612, 28, 360, 270, CREAM, () => { text(c, 'Meri CV', 640, 88, 44, TEAL); text(c, 'Experience:', 640, 150, 42, RED); c.strokeStyle = '#c8c3b6'; c.lineWidth = 5; c.setLineDash([14, 12]); c.strokeRect(640, 172, 304, 100); c.setLineDash([]); });
    tile(612, 322, 360, 290, '#b98a7c', () => { face(c, 792, 452 + 8 * down, 105, { ...MEERA, down, shut: !down && shut }); c.fillStyle = 'rgba(15,15,15,.75)'; c.fillRect(612, 556, 150, 56); text(c, 'Meera', 630, 598, 40, '#fff'); }); return; }
  if (step === 3) { // two years of orders go in without names. AI counts
    text(c, 'Orders', 50, 92, 56, TEAL); tag(c, 'Naam hata diye', 50, 556, '#6b7280', 340); c.save(); c.beginPath(); c.rect(0, 116, 480, 424); c.clip();
    for (let i = 0; i < 26; i++) { const y = 130 + i * 84 - 1500 * feed; if (y < 20 || y > 560) continue; card(c, 50, y, 400, 70, '#e4f2e2', 18); card(c, 70, y + 23, 120, 24, '#b5c6b4', 12); text(c, (1 + i * 7 % 3) + ' dabbe', 214, y + 48, 40, INK, 'left', 700); } c.restore();
    card(c, 520, 36, 440, 568, INK, 34); text(c, 'AI', 740, 116, 64, '#fff', 'center'); c.save(); c.translate(740, 330); c.scale(1 + .12 * wow, 1 + .12 * wow); text(c, String(Math.round(count)), 0, 40, 190, GOLD, 'center'); c.restore(); text(c, 'customer', 740, 456, 58, '#fff', 'center'); if (years > 0) { c.globalAlpha = years; tag(c, '2 saal', 630, 506, TEAL, 220); c.globalAlpha = 1; } return; }
  if (step === 4) { // the empty place, in her own words
    text(c, 'CV', 50, 104, 84); text(c, 'Meera', 180, 100, 50, '#6b7280', 'left', 700); text(c, 'Experience:', 50, 200, 62, RED); c.strokeStyle = '#c8c3b6'; c.lineWidth = 6; c.setLineDash([18, 14]); c.strokeRect(46, 232, 908, 270); c.setLineDash([]);
    const a = 'Mummy ka achaar', b = 'bechti hoon.', d = 'WhatsApp pe.', full = a.length + b.length, n = Math.floor(line1 * full), A = a.slice(0, n), B = b.slice(0, Math.max(0, n - a.length)), D = d.slice(0, Math.floor(line2 * d.length)); text(c, A, 80, 322, 78); text(c, B, 80, 412, 78); text(c, D, 80, 482, 58, TEAL); // her sentence and where
    if (blink && chips < .5) { const y = D ? 482 : n > a.length ? 412 : 322, size = D ? 58 : 78; c.font = font(size); const x = 86 + c.measureText(D || (n > a.length ? B : A)).width; c.fillStyle = INK; c.fillRect(x, y - size * .85, 8, size); }
    if (chips > 0) { c.globalAlpha = chips; tag(c, '2 saal', 50, 540, TEAL, 210); tag(c, '240 customer', 290, 540, TEAL, 330); c.globalAlpha = 1; } return; }
  c.fillStyle = '#17191f'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const x = 24 + (i % 3) * 322, y = 22 + Math.floor(i / 3) * 202; c.save(); c.beginPath(); c.roundRect(x, y, 308, 190, 18); c.clip(); c.fillStyle = WALL[i % 5]; c.fillRect(x, y, 308, 190); // nobody in class says a word
    if (i === 4) jiti(c, x + 78, y, 152, 190, 0); else face(c, x + 154, y + 92, 78, i === 0 ? { ...KABIR, talk: .9 * wow } : { skin: SKIN[i % 3], hair: '#1d1a1c', top: TOPS[i % 4], old: false, girl: i % 2 > 0, talk: (.5 + .4 * R(i)) * wow }); c.restore(); }
});
const chat = (c, who, x = 0) => { c.fillStyle = '#efe7da'; c.fillRect(0, 0, 580, 1160); c.fillStyle = '#143b36'; c.fillRect(0, 0, 580, 130); text(c, who, 40, 86, 54, '#fff'); };
const say = (c, y, name, line, k = 1, extra) => { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 1.5); c.translate(0, 40 * (1 - k)); card(c, 24, y, 532, extra ? 226 : 140, '#fff', 28); text(c, name, 52, y + 52, 36, TEAL, 'left', 700); text(c, line, 52, y + 108, 48); if (extra) { text(c, extra, 52, y + 172, 48); } c.restore(); };
export const PHONE = paint(580, 1160, (c, w, h, s = {}) => {
  const { step = 0, scroll = 0, a = 0, b = 0, d = 0, who = 0 } = s;
  if (step === 0) { chat(c, 'Achaar orders'); c.save(); c.beginPath(); c.rect(0, 130, w, 1030); c.clip(); [['Anita', '2 dabbe nimbu'], ['Ramesh', '1 dabba aam'], ['Farah', '3 dabbe nimbu'], ['Joseph', '1 dabba mirchi'], ['Sunita', '2 dabbe aam'], ['Bobby', '4 dabbe nimbu'], ['Anita', '1 dabba aur!'], ['Kiran', '2 dabbe nimbu'], ['Ramesh', '2 dabbe aam'], ['Sara', '1 dabba nimbu']].forEach(([n, l], i) => say(c, 160 + i * 158 - 620 * scroll, n, l)); c.restore(); return; }
  if (step === 1) { c.fillStyle = '#1b2230'; c.fillRect(0, 0, w, h); text(c, '7:10', 290, 180, 130, '#e8ecf5', 'center'); say(c, 240, 'Anita', 'Didi, do dabbe', a, 'nimbu.'); say(c, 484, 'Farah', 'Teen dabbe aam', b); say(c, 642, 'Bobby', 'Ek aur, please!', d); return; }
  c.fillStyle = '#f3f5f9'; c.fillRect(0, 0, w, h); card(c, 30, 40, 520, 190, '#fff', 30); text(c, 'Interview ka jawab', 290, 118, 48, INK, 'center'); text(c, 'Abhi nahi aaya', 290, 184, 44, '#6b7280', 'center', 700); if (a <= 0) return;
  c.save(); c.globalAlpha = Math.min(1, a * 1.5); c.translate(0, 50 * (1 - a)); card(c, 30, 262, 520, 480, '#e4f2e2', 34); text(c, 'Naya order', 290, 330, 46, TEAL, 'center'); text(c, '1 dabba nimbu', 290, 394, 54, INK, 'center'); c.save(); c.translate(290, 512); c.scale(.6 + .4 * b, .6 + .4 * b); if (b > 0) text(c, 'No. 241', 0, 0, 92, INK, 'center'); c.restore();
  if (who > 0) { c.globalAlpha = who; c.save(); c.beginPath(); c.arc(128, 636, 78, 0, 7); c.fillStyle = '#cfe0e6'; c.fill(); c.clip(); face(c, 128, 642, 62, { skin: '#d0a077', hair: '#3a2420', top: '#3f5f8a', old: false, girl: true }); for (const q of [-1, 1]) { c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(128 + q * 17.5, 642, 16, 0, 7); c.stroke(); } c.restore(); text(c, 'Subah wali', 226, 626, 50); text(c, 'interviewer', 226, 690, 50); } c.restore();
});
export { office };
