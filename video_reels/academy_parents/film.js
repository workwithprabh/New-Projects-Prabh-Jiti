// The cartoon half of the parents ad, seen through the parent's eyes. The ad half (cards, captions) is in scene.html.
// Times are seconds of voice_devika.mp3; q() adds the one second of silence after "sun raha tha".
import { THREE, clamp, ramp, flat, toon, add, box, ball, cyl, limb, paint } from '../story_kit/kit.js';
import { film, me, mine, gaze, mix, mix3, wave, P2, group, set, quad, put, HOME, NIGHT, MORNING } from '../story_kit/look.js';
import { rohan, laptop } from '../story_kit/do-tiffin/world.js';
const q = window.q, END = 60, on = (t, a, b = a + .5) => ramp(t, q(a), q(b)), wink = (t, k = 0) => (t + 1 + k * 1.3) % 3.1 < .13;
const said = (t, ...spans) => spans.some(([a, b]) => t > q(a) && t < q(b)) ? .2 + .6 * Math.abs(wave(t * 11)) : 0;
const font = (n, w = 800) => `${w} ${n}px Jakarta`, place = (m, pos, rot = [0, 0, 0]) => { m.visible = true; m.position.set(...pos); m.rotation.set(...rot); };

/* ---------- people ---------- */
function aunty(g) { // plum saree, bun, bindi: the guest who asks
  const p = put(g, { skin: '#c99166', top: '#8a4a78', legs: '#8a4a78', hair: '#3b3436' });
  add(p.g, new THREE.CylinderGeometry(.17, .3, .54, 24), '#8a4a78', [0, .72, 0], { scale: [1, 1, .9] }); limb(p.g, [-.2, 1.3, .1], [.2, .84, .2], .06, '#d9a9c4'); limb(p.g, [-.2, 1.28, -.02], [-.18, .9, -.2], .05, '#d9a9c4');
  ball(p.head, .1, '#3b3436', [0, .02, -.25]); ball(p.head, .015, '#b3261e', [0, .115, .172], { noInk: true }); for (const s of [-1, 1]) ball(p.head, .018, '#e8d27a', [s * .185, -.07, .03]); return p;
}
const arms = o => { const n = me.children.length, move = mine(o), own = me.children.slice(n); return { own, move }; };
const PARENT = arms({ sleeve: '#e9dcc6', cuff: '#d8c5a4', skin: '#bd8556' }), SON = arms({ sleeve: '#8fb8e8', cuff: '#a9caf0', skin: '#c98e62' });
const cup = p => { const c = group(p); cyl(c, .052, .036, .08, '#fdf8ee', [0, 0, 0]); cyl(c, .046, .046, .004, '#9a5a30', [0, .039, 0]); add(c, new THREE.TorusGeometry(.024, .008, 8, 20), '#fdf8ee', [.06, 0, 0]); return c; };
const CUP = cup(me), sheet = done => paint(540, 740, c => { // the CV: the line that is empty, and later full
  c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 540, 740); c.fillStyle = '#141414'; c.font = font(86); c.fillText('CV', 40, 98); c.fillStyle = '#c8c3b6'; c.fillRect(388, 28, 112, 122); c.fillStyle = '#c98e62'; c.beginPath(); c.arc(444, 82, 30, 0, 7); c.fill(); c.fillStyle = '#8fb8e8'; c.fillRect(405, 112, 78, 38);
  c.fillStyle = '#141414'; c.font = font(56); c.fillText('Degree', 40, 218); c.fillStyle = '#25a244'; c.fillText('✓', 270, 218); c.fillStyle = '#e4dfd2'; c.fillRect(40, 246, 460, 5); c.fillStyle = '#141414'; c.font = font(50); c.fillText('Kaam jo dikha sake:', 34, 316);
  if (done) { c.fillStyle = '#dff3e3'; c.fillRect(34, 346, 472, 200); c.fillStyle = '#157a31'; c.font = font(52); c.textAlign = 'center'; c.fillText('Apna business ✓', 270, 426); c.fillText('Live ads ✓', 270, 506); }
  else { c.strokeStyle = '#d7261e'; c.lineWidth = 7; c.setLineDash([22, 16]); c.strokeRect(38, 350, 464, 194); }
});
const CVS = [false, true].map(d => { const m = box(me, [.35, .48, .006], flat('#fffdf6'), [0, 0, 0]); quad(m, .35, .48, sheet(d), [0, 0, .005]); return m; });
const hold = (who, o = {}) => { [CUP, ...CVS].forEach(m => m.visible = false); PARENT.own.forEach(m => m.visible = who === PARENT); SON.own.forEach(m => m.visible = who === SON); who?.move(o); };

/* ---------- the living room. The bedroom door is the story's object; gold is its light ---------- */
const L = set(); {
  const wall = '#c9dccb', wood = '#8a5a3c';
  box(L, [2.75, 3, .1], wall, [-1.025, 1.45, -1.7]); box(L, [.95, 3, .1], wall, [1.725, 1.45, -1.7]); box(L, [.9, .85, .1], wall, [.8, 2.53, -1.7]);
  for (const s of [-1, 1]) box(L, [.1, 3, 4], '#b9d0bd', [s * 2.15, 1.45, .3]); box(L, [4.4, .1, 6.4], '#b5795a', [0, -.05, -.7]); box(L, [4.4, .1, 6.4], flat('#f2efe2'), [0, 2.95, -.7]);
  for (const x of [.32, 1.28]) box(L, [.07, 2.14, .16], wood, [x, 1.07, -1.7]); box(L, [1.03, .07, .16], wood, [.8, 2.14, -1.7]);
  box(L, [4, 3, .1], flat('#ffd877'), [.8, 1.45, -3.7]); for (const s of [-1, 1]) box(L, [.1, 3, 2], flat('#f5c95f'), [.8 + s * 1.5, 1.45, -2.75]); box(L, [.7, .55, .04], '#fff8e6', [.62, 1.75, -3.6]);
  box(L, [.62, .5, .04], '#6d4630', [-1.0, 1.95, -1.63]); box(L, [.53, .41, .05], '#cfe0e6', [-1.0, 1.95, -1.63]); ball(L, .08, '#c98e62', [-1.1, 1.98, -1.6], { scale: [1, 1, .3] }); ball(L, .08, '#bd8556', [-.9, 1.98, -1.6], { scale: [1, 1, .3] }); ball(L, .06, '#c98e62', [-1.0, 1.88, -1.6], { scale: [1, 1, .3] });
  box(L, [1.5, .34, .72], '#c77f5a', [-.42, .2, -.62]); box(L, [1.5, .62, .2], '#b56c48', [-.42, .62, -.98]); for (const s of [-1, 1]) box(L, [.18, .52, .74], '#b56c48', [-.42 + s * .75, .33, -.62]);
}
const leaf = group(L); leaf.position.set(1.24, 0, -1.74); box(leaf, [.88, 2.06, .05], '#9a5f3a', [-.44, 1.04, 0]); for (const y of [.6, 1.5]) box(leaf, [.6, .62, .06], '#8a5232', [-.44, y, 0]); const knob = ball(leaf, .035, '#e8d27a', [-.8, 1.02, .05]);
const books = group(L); box(books, [.5, .07, .36], '#4f7a68', [0, .035, 0]); box(books, [.46, .06, .34], '#b3563e', [.01, .1, 0]);
const door = k => { leaf.rotation.y = mix(-.46, -1.25, k); }; // 0 = a gap with his dark shape in it
const table = group(L); box(table, [1.15, .05, .6], '#8a5a3c', [0, .5, 0]); for (const x of [-.5, .5]) for (const z of [-.23, .23]) box(table, [.06, .5, .06], '#754a31', [x, .25, z]); table.position.set(-.2, 0, .42);
const tea = cup(L), dish = group(L); cyl(dish, .15, .12, .02, '#fdf8ee', [0, 0, 0]); for (let i = 0; i < 4; i++) cyl(dish, .045, .045, .016, '#d9a25e', [.06 * Math.cos(i * 1.6), .02 + .004 * i, .06 * Math.sin(i * 1.6)]);
const ask = aunty(L), boy = rohan(L), LAP = laptop(L), all = [ask, boy].map(p => p.g).concat(LAP, tea, dish, books); const skin = []; boy.g.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); skin.push([m.material.color, m.material.color.clone()]); } }); const lit = k => skin.forEach(([c, own]) => c.copy(own).multiplyScalar(k)); const only = (...m) => { all.forEach(g => g.visible = m.includes(g)); knob.visible = !m.includes(LAP); }; // behind his head the knob looks like an earring
const asking = (t, a, k) => { ask.pose({ sit: 1, at: [-.27, .06, -.42], yaw: .1, look: [mix(.05, .55, k), .1], brow: .5, talk: a, mood: a ? undefined : 'smile', shut: wink(t), head: [0, .4 * k, .05 * wave(t * 1.6)], l: [.12, .95, .3], r: [-.12, .95, .3] }); place(tea, [-.4, .565, .42]); place(dish, [-.05, .54, .4]); };
function guest(t) { // she asks, we smile and lie, and behind her the door is not closed
  only(ask.g, boy.g, tea, dish); const open = on(t, 9.0, 10.1); door(open); lit(mix(.12, 1, open)); const drop = on(t, 10.3, 11.3), sip = on(t, 2.6, 3.1) * (1 - on(t, 5.7, 6.2));
  asking(t, said(t, [0, .54], [.74, 1.96]), 0); boy.pose({ at: [.66, 0, -2.72], yaw: -.16, look: [mix(-.5, 0, drop), mix(.05, -.95, drop)], brow: 1, mood: 'sad', shut: wink(t, 1) || (t > 12.6 && t < 13.1), head: [.3 * drop, .1 * (1 - drop), .05 * drop], l: [.07, .92, .28], r: [-.07, .92, .28] });
  const away = on(t, 6.1, 6.9); hold(PARENT, { l: [.17, -.4 - .3 * away, 0], r: [mix(-.1, -.07, sip), mix(-.33, -.27, sip) - .5 * away, .02], thumb: [.05, .05, .05] }); CUP.visible = true; CUP.position.set(mix(-.04, -.01, sip), mix(-.25, -.19, sip) - .5 * away, .03);
}
function answer(t) { // the same visit, the same question. The door is open and he comes out himself
  only(ask.g, boy.g, tea, dish); door(1); lit(1); const walk = on(t, 52.2, 54.2), go = walk * (1 - walk) * 4, talk = said(t, [54.75, 56.3]);
  asking(t, said(t, [53.3, 54.4]) || (t > q(55.6) && t < q(56.9) ? .5 : 0), on(t, 54.3, 54.8)); boy.pose({ at: [mix(.72, .4, walk), .012 * go * Math.abs(wave(t * 7)), mix(-2.4, -.95, walk)], yaw: -.2, step: .4 * go * wave(t * 7), look: [mix(0, -.45, on(t, 53.6, 54)), .05], brow: .6, mood: talk ? undefined : 'smile', talk, shut: wink(t, 1), head: [0, -.25 * on(t, 53.6, 54), .04 * wave(t * 2.2)], l: mix3([.29, .74, .08], [.3, 1.12, .32], on(t, 54.6, 55)), r: [-.29, .74, .08] });
  hold(PARENT, { l: [.17, -.4, 0], r: [-.1, -.33, .02], thumb: [.05, .05, .05] }); CUP.visible = true; CUP.position.set(-.04, -.25, .03);
}
function together(t) { // the demo class, side by side
  only(boy.g, LAP, books); door(1); lit(1); LAP.show(0); place(books, [-.12, .525, .28], [0, .12, 0]); place(LAP, [-.12, .67, .28], [0, .12, 0]); LAP.scale.setScalar(1.35);
  const turn = on(t, 49.9, 50.4); boy.pose({ sit: 1, at: [.36, .04, -.42], yaw: -.4, look: [mix(-.5, .5, turn), mix(-.55, .2, turn)], brow: .5, mood: 'smile', shut: wink(t), head: [mix(.12, 0, turn), .35 * turn, 0], l: [.12, .95, .36], r: [-.16, .92, .38] });
  hold(PARENT, { l: [.2, -.42, 0], r: [-.2, -.42, 0] });
}

/* ---------- his room ---------- */
const B = set(); box(B, [4.4, 3, .1], '#b8c6da', [0, 1.45, -1.7]); for (const s of [-1, 1]) box(B, [.1, 3, 4], '#a9b8ce', [s * 2.15, 1.45, .2]); box(B, [4.4, .1, 4.4], '#a9764f', [0, -.05, .3]); box(B, [4.4, .1, 4.4], flat('#f2efe2'), [0, 2.95, .3]);
box(B, [.86, .66, .04], '#6d4630', [.72, 2.0, -1.63]); quad(B, .78, .58, paint(780, 580, c => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 780, 580); c.strokeStyle = '#b08a3c'; c.lineWidth = 14; c.strokeRect(24, 24, 732, 532); c.fillStyle = '#141414'; c.textAlign = 'center'; c.font = font(104); c.fillText('DEGREE', 390, 200); c.font = font(50, 700); c.fillText('Bachelor of Commerce', 390, 300); c.fillStyle = '#c8c3b6'; c.fillRect(180, 360, 420, 10); c.fillRect(240, 395, 300, 10); c.fillStyle = '#b3261e'; c.beginPath(); c.arc(390, 480, 44, 0, 7); c.fill(); }), [.72, 2.0, -1.605]);
box(B, [1.5, .05, .66], '#8a5a3c', [0, .63, .02]); for (const s of [-1, 1]) box(B, [.05, .62, .6], '#754a31', [s * .7, .31, .02]); box(B, [.8, .5, .1], '#5b7fa8', [-1.35, 1.2, -1.62]); for (let i = 0; i < 5; i++) box(B, [.09, .34 + .03 * (i % 3), .16], ['#b3563e', '#2f8a86', '#e6ddc8', '#7a5a68', '#4f7a68'][i], [-1.6 + i * .12, 1.62, -1.55]);
cyl(B, .07, .08, .02, '#3a4048', [.56, .665, -.1]); limb(B, [.56, .67, -.1], [.56, .98, -.12], .012, '#3a4048'); add(B, new THREE.ConeGeometry(.12, .13, 24, 1, true), toon('#b3563e', { side: THREE.DoubleSide }), [.53, 1.02, -.08]);
const kid = rohan(B), PC = laptop(B); PC.position.set(0, .665, .12); PC.rotation.y = Math.PI;
function trying(t) { hold(null); me.visible = false; const k = .012 * wave(t * 19), up = on(t, 14.0, 14.4); kid.pose({ sit: 1, at: [0, 0, -.5], look: [mix(0, .5, up), mix(-.75, .5, up)], brow: 1, mood: 'sad', shut: wink(t), head: [.18 * (1 - up), .2 * up, 0], l: [.12, .98 + k, .4], r: [-.12, .98 - k, .4] }); }
function works(t) { hold(null); me.visible = false; const k = .014 * wave(t * 21), up = Math.max(0, wave(t * .9 + 1)); kid.pose({ sit: 1, at: [0, 0, -.5], look: [.15 * wave(t), mix(-.6, .15, up)], brow: .55, mood: 'smile', shut: wink(t), head: [.1 * (1 - up), .08 * wave(t * .8), 0], l: [.12, .98 + k, .4], r: [-.12, .98 - k, .4] }); }
const paper = n => t => { const s = n ? on(t, 25.85, 26.3) : on(t, 15.55, 16); kid.g.visible = PC.visible = WORK.visible = false; hold(SON, { l: [.18, mix(-.65, -.25, s), .03], r: [-.18, mix(-.65, -.25, s), .03], thumb: [.05, .05, .05] }); const m = CVS[n]; place(m, [0, mix(-.5, -.03, s), .02], [-.06, 0, .015 * wave(t * 1.7)]); me.visible = true; };
const card = draw => paint(860, 550, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 860, 550); draw(c); c.textAlign = 'left'; c.fillStyle = '#ffc527'; c.fillRect(690, 18, 152, 48); c.fillStyle = '#141414'; c.font = font(32); c.fillText('SAMPLE', 703, 53); });
const candle = (c, x, y, s, col) => { c.fillStyle = col; c.fillRect(x - 40 * s, y, 80 * s, 100 * s); c.fillStyle = '#ffc527'; c.beginPath(); c.ellipse(x, y - 30 * s, 13 * s, 26 * s, 0, 0, 7); c.fill(); c.fillStyle = '#141414'; c.fillRect(x - 2 * s, y - 10 * s, 4 * s, 12 * s); };
const WORK = laptop(B), SCREENS = [
  card(c => { c.fillStyle = '#141414'; c.font = font(58); c.fillText('Meri Candle Shop', 34, 76); ['#e8a0b0', '#9cc7a8', '#a9b8e8'].forEach((k, i) => { const x = 34 + i * 270; c.fillStyle = '#f4efe4'; c.fillRect(x, 120, 252, 280); candle(c, x + 126, 218, 1.3, k); }); c.fillStyle = '#25a244'; c.fillRect(34, 430, 792, 92); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = font(54); c.fillText('Order karein', 430, 494); }),
  card(c => { c.fillStyle = '#141414'; c.font = font(58); c.fillText('Mera pehla ad', 34, 76); c.fillStyle = '#ffe9b0'; c.fillRect(34, 116, 350, 400); candle(c, 209, 280, 1.9, '#e8a0b0'); c.fillStyle = '#141414'; c.font = font(54); c.fillText('Ghar pe bani', 420, 190); c.fillText('candles', 420, 256); c.font = font(38, 700); c.fillStyle = '#666'; c.fillText('Google + Instagram', 420, 330); c.fillStyle = '#25a244'; c.beginPath(); c.roundRect(420, 400, 260, 96, 48); c.fill(); c.fillStyle = '#fff'; c.font = font(54); c.fillText('LIVE', 454, 467); c.beginPath(); c.arc(632, 448, 36, 0, 7); c.fill(); }),
  card(c => { c.fillStyle = '#141414'; c.font = font(58); c.fillText('AI ne likha:', 34, 76); [['"Best candles!!!"', 0], ['"Ghar pe bani candles"', 1]].forEach(([s, ok], i) => { c.fillStyle = ok ? '#dff3e3' : '#f3f1ec'; c.fillRect(34, 116 + i * 140, 792, 116); c.fillStyle = ok ? '#157a31' : '#8a8a8a'; c.font = font(52); c.fillText(s, 60, 192 + i * 140); if (ok) c.fillText('✓', 750, 192 + i * 140); else c.fillRect(56, 172, 470, 7); }); c.fillStyle = '#141414'; c.font = font(54); c.fillText('Maine chuna, maine badla', 34, 486); }),
].map(m => quad(WORK.children[2], .43, .275, m, [0, .16, .0095])); WORK.show(-1); WORK.position.set(0, .66, .12); WORK.scale.setScalar(1.05);
const cuts = [20.55, 23.1, 24.6]; // online business, uske ads, AI ke saath
function screen(t) { kid.g.visible = PC.visible = false; WORK.visible = true; const n = cuts.filter(x => t >= q(x)).length - 1; SCREENS.forEach((s, i) => s.visible = i === n); const k = .012 * wave(t * 19); hold(SON, { l: [.15, -.27 + k, .06], r: [-.15, -.27 - k, .06], thumb: [.05, .05, .05] }); me.visible = true; }
const his = f => t => { PC.visible = true; WORK.visible = false; f(t); };

const eyes = (...k) => gaze(x => x > 100 ? x - 100 : q(x), k);
film({ rooms: [L, B], subs: [], end: END, shots: [
  [0, L, guest, eyes([0, .02, 1.36, 1.75, .08, 1.2, -.5, 60], [2.4, .02, 1.36, 1.7, .04, 1.22, -.5, 58], [5.7, .02, 1.36, 1.65, .08, 1.24, -.5, 56], [7.0, .1, 1.38, 1.4, .62, 1.38, -1.9, 50], [8.8, .1, 1.38, 1.1, .6, 1.3, -1.9, 46], [11.4, .52, 1.4, -.1, .66, 1.42, -2.7, 42], [12.3, .55, 1.4, -.25, .66, 1.42, -2.7, 41]), 0, HOME],
  [q(12.4), B, his(trying), eyes([12.4, .05, 1.42, 1.75, 0, 1.22, -.4, 52], [13.9, .05, 1.42, 1.6, 0, 1.24, -.4, 50], [14.5, .3, 1.45, 1.3, .8, 1.88, -1.6, 42], [15.7, .32, 1.45, 1.2, .8, 1.92, -1.6, 40]), 0, NIGHT],
  [q(15.6), B, paper(0), eyes([15.6, 0, 1.4, 1.2, 0, 1.2, -.6, 52], [18, 0, 1.4, 1.2, 0, 1.22, -.6, 50]), 0, NIGHT],
  [q(17.9), B, his(works), eyes([17.9, -.35, 1.4, 1.7, 0, 1.18, -.4, 54], [25.9, .25, 1.42, 1.6, 0, 1.22, -.4, 52]), 0, MORNING],
  [q(20.55), B, screen, eyes([20.55, 0, 1.32, 1.02, 0, .83, -.1, 50], [25.9, 0, 1.32, 1.02, 0, .83, -.1, 48.6]), 0, MORNING],
  [q(25.8), B, paper(1), eyes([25.8, 0, 1.4, 1.2, 0, 1.2, -.6, 52], [28.2, 0, 1.4, 1.2, 0, 1.22, -.6, 50]), 0, MORNING],
  [q(46.5), L, together, eyes([46.5, -.12, 1.5, 2.0, .06, 1.1, -.2, 58], [51.7, -.05, 1.48, 1.9, .1, 1.12, -.2, 56]), 0, MORNING],
  [q(51.6), L, answer, eyes([51.6, .02, 1.36, 1.75, .08, 1.24, -.5, 60], [54.4, .02, 1.36, 1.75, .1, 1.33, -.5, 60], [58.4, .02, 1.36, 1.72, .12, 1.34, -.6, 58]), 0, MORNING],
] });
