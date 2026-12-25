// Screens and places of the direct ad "Seedhi baat". Riya, the interview door, the offices and the last card come from "Teen phone".
import { clamp, flat, box, ball, cyl, limb, paint } from '../kit.js';
import { P2, R, set, group, quad } from '../look.js';
import { jiti } from '../do-tiffin/world.js';
import { text, card, face } from '../recorded-call/world.js';
import { GOLD, TEAL, RED, INK, CREAM } from '../teen-phone/world.js';
const RIYA = { skin: '#d0996e', hair: '#241a20', top: '#7d6bb0', old: false, girl: true }, SOFT = '#fff8e6';
const T = new Image(); T.src = new URL('../jiti-teaching.jpg', import.meta.url).href; await T.decode(); // Jiti's real photo from the academy page, only cropped
const pop = (c, k, x, y, f) => { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 1.5); c.translate(x, y); c.scale(.8 + .2 * k, .8 + .2 * k); f(); c.restore(); };
const check = (c, x, y, r) => { c.fillStyle = '#2fae66'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .26; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - r * .45, y + r * .05); c.lineTo(x - r * .1, y + r * .4); c.lineTo(x + r * .5, y - r * .38); c.stroke(); };
export const strip = g => { // one line at the top; with a green tick for the strong points
  const s = group(g), tex = paint(1000, 170, (c, w, h, { line = '', tick = true } = {}) => { c.fillStyle = INK; c.fillRect(0, 0, w, h); if (tick) check(c, 92, 85, 50); text(c, line, tick ? 552 : 500, 112, 76, '#fff', 'center'); });
  box(s, [.5, .085, .004], INK, [0, 0, -.004]); quad(s, .5, .085, tex, [0, 0, .001]); s.say = (line, tick) => tex.redraw({ line, tick }); return s;
};
export const CERT = paint(600, 430, c => { c.fillStyle = '#f7efd9'; c.fillRect(0, 0, 600, 430); c.strokeStyle = '#8a6b3c'; c.lineWidth = 14; c.strokeRect(18, 18, 564, 394); text(c, 'CERTIFICATE', 300, 130, 72, '#8a6b3c', 'center'); text(c, 'Course', 300, 240, 80, INK, 'center'); c.fillStyle = '#a63d2f'; c.beginPath(); c.arc(300, 330, 44, 0, 7); c.fill(); });
export const NOBODY = paint(500, 1650, c => { c.clearRect(0, 0, 500, 1650); c.strokeStyle = INK; c.fillStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 16; c.setLineDash([44, 30]); c.beginPath(); c.ellipse(250, 210, 165, 195, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(30, 430, 440, 1200, [200, 200, 40, 40]); c.fill(); c.stroke(); c.setLineDash([]); text(c, '?', 250, 900, 400, INK, 'center'); });
/* upright phone, 1000 x 1600: the caption lies over y 760 to 930 */
export const PHONE = paint(1000, 1600, (c, w, h, { step = 0, now = 0, a = 0, b = 0, d = 0, count = 0 } = {}) => {
  if (step === 0) { c.fillStyle = SOFT; c.fillRect(0, 0, w, h); jiti(c, 230, 40, 540, 640, 36); c.globalAlpha = a; text(c, 'Jiti AI Academy', 500, 1064, 92, INK, 'center'); c.globalAlpha = b; card(c, 140, 1130, 720, 120, TEAL, 34); text(c, 'AI + Digital Marketing', 500, 1210, 62, '#fff', 'center'); c.globalAlpha = 1; return; }
  if (step === 1) { // what she does every day: two kinds of ads, and AI beside her
    c.fillStyle = '#e9edf3'; c.fillRect(0, 0, w, h);
    pop(c, a, 500, 175, () => { card(c, -470, -150, 940, 310, '#fff', 32); text(c, 'Google ads', -430, -82, 50, '#6b7280', 'left', 700); text(c, 'Cupcakes, ghar tak', -430, 10, 82, '#1f4fbf'); text(c, 'Aaj order, kal delivery', -430, 92, 54, INK, 'left', 700); });
    pop(c, b, 500, 550, () => { card(c, -470, -195, 940, 380, '#fff', 32); text(c, 'Meta ads', -430, -126, 50, '#6b7280', 'left', 700); c.save(); c.translate(230, 0); cake2(c, 0, 20, 1.5); c.restore(); text(c, 'Birthday', -430, 0, 86); text(c, 'kal hai?', -430, 96, 86, RED); });
    pop(c, d, 500, 1130, () => { card(c, -385, -170, 770, 360, INK, 36); text(c, 'AI', -350, -70, 84, GOLD); text(c, 'Teen ad likh diye.', -210, -76, 56, '#fff'); card(c, -360, -20, 720, 176, '#2b2f3b', 26); text(c, 'Riya:', -330, 50, 50, GOLD); text(c, 'Doosra wala, chhota karo.', -330, 122, 50, '#fff'); }); return; }
  c.fillStyle = '#17191f'; c.fillRect(0, 0, w, h); // ten people, counted one by one
  const SK = ['#c98e62', '#d9a57c', '#a87048'], TP = ['#8fb8e8', '#e6ddc8', '#c77f8c', '#9ac0a4', '#7d6bb0'], WL = ['#5b6f8f', '#7a5a68', '#4f7a68', '#80704e', '#5f5a86'];
  for (let i = 0; i < 10; i++) { const x = i < 6 ? 24 + (i % 3) * 322 : 24 + ((i - 6) % 2) * 484, y = i < 6 ? 24 + Math.floor(i / 3) * 360 : 950 + Math.floor((i - 6) / 2) * 260, W = i < 6 ? 308 : 468, H = i < 6 ? 344 : 244; c.save(); c.beginPath(); c.roundRect(x, y, W, H, 22); c.clip(); c.fillStyle = i < count ? WL[i % 5] : '#262a35'; c.fillRect(x, y, W, H); if (i < count) face(c, x + W / 2, y + H * .5 + 4 * Math.sin(now * 3 + i), i < 6 ? 118 : 100, i === 1 ? RIYA : { skin: SK[i % 3], hair: ['#1d1a1c', '#2a1c1e', '#3a2420'][i % 3], top: TP[i % 5], old: false, girl: i % 2 > 0, shut: (now + i * .7) % 3.1 < .12 }); c.restore(); }
});
const cake2 = (c, x, y, k) => { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = '#d9776b'; c.beginPath(); c.moveTo(-62, 0); c.lineTo(62, 0); c.lineTo(44, 84); c.lineTo(-44, 84); c.fill(); c.fillStyle = '#f7d9e0'; for (const [a, b, r] of [[-38, -8, 34], [38, -8, 34], [0, -34, 44]]) { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); } c.fillStyle = RED; c.beginPath(); c.arc(0, -84, 15, 0, 7); c.fill(); c.restore(); };
/* whole pictures, 1080 x 1920: the caption lies over y 1150 to 1290 */
const NAMES = ['Cognizant', 'Accenture', 'Genpact', 'WNS', 'Concentrix', 'Teleperformance'];
export const BOARD = paint(1080, 1920, (c, w, h, { step = 0, k = [], hot = -1 } = {}) => {
  c.fillStyle = SOFT; c.fillRect(0, 0, w, h);
  if (step === 0) { text(c, 'Hamare hiring partners', 540, 340, 76, INK, 'center'); NAMES.forEach((n, i) => pop(c, k[i], 540, 440 + i * 122, () => { card(c, -400, -52, 800, 104, i === hot ? GOLD : '#fff', 28); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); text(c, n, 0, 22, 64, INK, 'center'); })); text(c, 'Har company khud chunti hai.', 540, 1420, 48, INK, 'center', 700); text(c, 'Naukri ka vaada nahi.', 540, 1490, 48, INK, 'center', 700); return; }
  if (step === 1) { text(c, '3 mahine', 540, 370, 130, INK, 'center'); [['1', 'Digital marketing,', 'zero se'], ['2', 'AI ke saath', 'campaign banana'], ['3', 'CV aur', 'mock interview']].forEach(([n, a, b], i) => pop(c, k[i], 540, 540 + i * 225, () => { card(c, -420, -98, 840, 196, '#fff', 34); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); card(c, -396, -74, 148, 148, i === 1 ? GOLD : '#dfe9e6', 28); text(c, n, -322, 38, 108, INK, 'center'); text(c, a, -212, -12, 60); text(c, b, -212, 60, 60, TEAL); })); return; }
  c.fillStyle = '#0f0f0f'; c.fillRect(0, 0, w, h); c.save(); c.beginPath(); c.roundRect(110, 440, 860, 680, 36); c.clip(); c.drawImage(T, 0, 0, 560, 443, 110, 440, 860, 680); c.restore(); text(c, 'Jiteshwari Jain', 540, 1400, 92, SOFT, 'center'); pop(c, k[0], 540, 1490, () => text(c, 'IIM Visakhapatnam alumna', 0, 0, 58, SOFT, 'center', 700)); // Jiti at work
});
const SIGN = paint(1100, 220, c => { c.fillStyle = '#d9776b'; c.fillRect(0, 0, 1100, 220); text(c, 'Riya ke Cupcakes', 550, 140, 78, '#fff', 'center'); });
const cake = (g, x, y, z, c) => { cyl(g, .05, .036, .06, '#a8643c', [x, y + .03, z]); ball(g, .052, c, [x, y + .075, z], { scale: [1, .8, 1] }); ball(g, .012, RED, [x, y + .122, z]); };
export const stall = () => { // the small business she learns on
  const g = set(); box(g, [6, 3.4, .1], '#e3d3b4', [0, 1.7, -1.7]); box(g, [6, .1, 5], '#b9a98c', [0, -.05, .5]); box(g, [1.5, .8, .5], '#8a5a3c', [0, .4, -.25]); box(g, [1.6, .05, .6], '#754a31', [0, .82, -.25]); for (const s of [-1, 1]) limb(g, [s * .74, .8, -.25], [s * .74, 2.15, -.25], .025, '#754a31'); quad(box(g, [1.5, .3, .05], '#d9776b', [0, 2.2, -.2]), 1.46, .28, SIGN, [0, 0, .028]);
  for (let i = 0; i < 9; i++) cake(g, -.62 + (i % 5) * .15 + (i > 4 ? .07 : 0), .845, i > 4 ? -.08 : -.24, ['#f7d9e0', '#fff3cf', '#cfe6df'][i % 3]); return g;
};
export const ORDER = paint(560, 170, (c, w, h, n = 1) => { c.clearRect(0, 0, w, h); card(c, 4, 4, 552, 162, '#2fae66', 40); text(c, n + (n > 1 ? ' orders' : ' order'), 280, 114, 92, '#fff', 'center'); });
const WEEK = paint(420, 480, c => { c.fillStyle = CREAM; c.fillRect(0, 0, 420, 480); c.fillStyle = RED; c.fillRect(0, 0, 420, 120); text(c, 'HAFTA', 210, 86, 80, '#fff', 'center'); text(c, '1', 210, 380, 270, INK, 'center'); });
export const week = g => { const m = box(g, [.4, .457, .012], CREAM, [0, 0, 0]); quad(m, .4, .457, WEEK, [0, 0, .008]); return m; };
export const fee = g => { const m = box(g, [.36, .23, .02], '#e3bd85', [0, 0, 0]); quad(m, .35, .22, paint(700, 440, c => { c.fillStyle = '#e9c993'; c.fillRect(0, 0, 700, 440); c.strokeStyle = '#a8764a'; c.lineWidth = 10; c.beginPath(); c.moveTo(0, 0); c.lineTo(350, 190); c.lineTo(700, 0); c.stroke(); text(c, 'Poori fee', 350, 350, 104, INK, 'center'); }), [0, 0, .012]); return m; };
