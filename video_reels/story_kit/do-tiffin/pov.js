// Test of the "through his eyes" look: the shed scene (film seconds 51.5 to 65.6) as one unbroken shot. The page's t starts at 0.
import { THREE, ramp, add, flat, box, limb, ball } from '../kit.js';
import { track, vnoise } from '../paper/lib.js';
import { cam, group, mix, wave, film, R, P2 } from '../look.js';
import { papa, tiffin, shed, rain } from './world.js';
const FROM = 51.5, S = shed(), P = papa(S, { eyes: 1.28, hair: '#6f6c72' }), his = tiffin(S), drops = rain(S, 170, 7), under = p => Math.abs(p.x) < 1.75 && p.z > -1.45 && p.z < 1.45 && p.y < 2.5;
P.head.children[3].position.set(0, .178, -.125); ball(P.head, .18, '#6f6c72', [0, .035, -.07]); for (const s of [-1, 1]) ball(P.head, .05, '#8f8c92', [s * .15, .05, .015], { scale: [.6, 1.3, .8] }); P.head.traverse(m => m.userData.face = true); // short grey hair at the back and sides
// what is behind him when he turns
add(S, new THREE.PlaneGeometry(26, 12), flat('#8e9cab'), [-7.5, 4, 0], { rot: [0, P2, 0], noInk: true });
for (let i = 0; i < 6; i++) { const h = 2.2 + 2.6 * R(i + 12), z = -5 + i * 2; box(S, [.3, h, 1.6], ['#74808d', '#7f8a96'][i % 2], [-7, h / 2, z], { noInk: true }); for (let j = 0; j < Math.floor(h / .5) - 1; j++) for (let k = 0; k < 3; k++) box(S, [.02, .22, .22], flat(R(i * 9 + j * 3 + k) > .8 ? '#ffe2a0' : '#a5b0ba'), [-6.84, .7 + j * .5, z - .48 + k * .48], { noInk: true }); }
for (let i = 0; i < 9; i++) ball(S, .4 + .16 * R(i + 3), '#476b50', [-3.6 - .5 * R(i + 8), .14, -3.6 + i * .9], { id: .35 });
// Rohan is only his two arms and his tiffin, fixed to the camera
const me = group(cam), mine = tiffin(me); mine.scale.setScalar(.78); mine.position.set(0, -.47, 0);
for (const s of [-1, 1]) { limb(me, [s * .4, -.66, .3], [s * .155, -.385, .05], .056, '#8fb8e8'); limb(me, [s * .165, -.396, .06], [s * .145, -.374, .042], .061, '#a9caf0'); ball(me, .052, '#c98e62', [s * .105, -.345, .03], { id: s > 0 ? .71 : .77 }); limb(me, [s * .085, -.325, .07], [s * .045, -.312, .088], .016, '#c98e62').userData.id = s > 0 ? .71 : .77; }
const path = track([[0, [1, 1.55, -3.2, -.05, 1.2, .1, 74]], [2.1, [.72, 1.55, -2.1, 0, 1.12, 0, 72]], [3, [.62, 1.55, -1.65, .02, 1.02, 0, 68]], [4.3, [.78, 1.66, -.98, .1, .84, .2, 66]], [5.2, [.86, 1.62, -.96, .1, .92, .16, 66]], [7, [1.04, 1.56, -.95, .06, 1.12, .06, 64]], [8.5, [1.42, 1.5, .1, .06, 1.12, .12, 62]], [10.4, [1.36, 1.46, .36, .08, 1.12, .14, 57]], [14.1, [1.2, 1.42, .44, .1, 1.08, .16, 53]]]);
const walk = t => 1 - ramp(t, 4.4, 5.4) * .8 - ramp(t, 6.8, 7.4) * .2;
const eyes = t => { const c = path(t), w = walk(t), n = (a, f) => (vnoise(t * f + a) - .5); c[0] += .012 * w * wave(t * 5.6); c[1] += .022 * w * Math.abs(wave(t * 5.6)) + .008 * n(3, 1.1); c[3] += .03 * n(9, .9); c[4] += .03 * n(20, .8) + .01 * w * wave(t * 11.2); return c; };
function act(t) {
  drops(t, under); const turn = ramp(t, 7.85, 8.5), see = ramp(t, 8.25, 8.6), down = ramp(t, 11.3, 12.5), w = walk(t), blink = [9.35, 10.9, 13.2].some(b => Math.abs(t - b) < .07);
  P.pose({ sit: 1, at: [.04, 0, 0], yaw: .7 * turn, look: [.25 * see * (1 - down), mix(-.5, .25, see) - .9 * down], brow: .7 * see - .1 * down, head: [mix(.34, -.06, turn) + .26 * down, mix(-.45, .66, turn) - .3 * down, .05 * down], mood: see > .4 && !down ? undefined : 'sad', talk: .55 * see, l: [.13, 1.02, .31], r: [-.13, 1.02, .31] });
  P.head.children.filter(m => m.userData.eye).forEach(m => m.scale.y = blink ? .08 : m.userData.eye);
  his.position.set(...P.near(0, .87, .33)); his.rotation.y = P.g.rotation.y;
  // the hands sway with the steps, then his own tiffin nearly slips
  const slip = t > 8.6 ? Math.exp(-(t - 8.6) * 2.2) : 0; me.position.set(.085 * ramp(t, 8.3, 9) + .012 * w * wave(t * 5.6) + .006 * wave(t * 1.3), .03 - .014 * w * Math.abs(wave(t * 5.6)) - .1 * ramp(t, 8.55, 8.75) * (1 - .7 * ramp(t, 9, 10)) - .1 * ramp(t, 11, 12.2) + .012 * slip * wave(t * 34), -.66 * Math.tan(.646) / Math.tan(path(t)[6] * Math.PI / 360)); me.rotation.set(0, 0, .05 * w * wave(t * 5.6) + .16 * slip * wave((t - 8.6) * 15)); me.visible = true;
}
P.head.children.forEach(m => { if (m.isMesh && m.position.y === .025 && m.position.z < .19 && m.geometry.type === 'SphereGeometry') m.userData.eye = 1; });
const STORM = [.98, 1.06, 1, '#c3d4ff', 1.5, 1.12], WARM = [1.02, 1.06, 1.02, '#fff0dc', 1.35, 1.2];
film({ rooms: [S], end: 14.1, lens: .42, shots: [[0, S, act, eyes, 0, STORM], [8.2, S, act, eyes, 0, STORM, WARM]],
  subs: [[51.74, 53.54, 'Wahan koi <b>pehle se</b><br>baitha tha.'], [53.58, 54.82, 'Press ki hui shirt.'], [54.86, 56.1, 'Haath mein <b>tiffin.</b>'], [56.14, 58.6, 'Rohan ko laga, koi<br>uske jaisa hi hoga.'], [60.3, 61.3, '<b>Papa.</b>'], [62.34, 65.35, 'Papa ki naukri <b>paanch<br>mahine</b> pehle ja chuki thi.']].map(([a, b, s]) => [a - FROM, b - FROM, s]) });
