# Sound for "Good Morning": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
v = lambda x: x + .3
END = 142.9; N = int(44100 * END)
fx, music, rng, voice = start(END, sys.argv[1])
def places(*p): return sum(gate(v(a), v(b), .12) for a, b in p)
# places: the flat, the shop, the stairs, the night window, the phone
flat_ = places((-.3, 1.3), (4.3, 15.55), (18.75, 21.3), (35.75, 37.15), (38.55, 40.05), (44.5, 45.8), (49.9, 60.35), (82.7, 87.5), (95.1, 97.05), (99.15, 109.6), (125.15, 127.6), (131.35, 142.6))
shop = places((21.3, 29.65), (115.35, 118.85), (120.05, 121.95)); steps = places((62.4, 75.45), (77.3, 82.7), (92.7, 95.1), (118.85, 120.05)); night = places((60.35, 62.4)); morning = places((-.3, 1.3), (4.3, 10.7), (109.0, 109.6), (131.35, 142.6))
T = np.arange(N) / SR
fx += .0022 * flat_ * noise(80, 300) + .006 * shop * noise(200, 1000) + .004 * steps * noise(100, 400) + .004 * night * noise(3000, 5200) * (np.sin(2 * np.pi * 1.6 * T) > .2)
key = lambda x, vol=.03: put(hiss(.03, 900, 5000, 130), v(x), vol)
cloth = lambda x, vol=.06, d=.3: put(hiss(d, 500, 3200, 9), v(x), vol)
ping = lambda x, vol=.035: (put(tone(1046, .3, 9), v(x), vol), put(tone(1318, .4, 8), v(x) + .11, vol))  # the rose
beat = lambda x, vol=.16: (put(tone(58, .22, 16, (1, .4)), v(x), vol), put(tone(52, .22, 16, (1, .4)), v(x) + .24, vol * .7))  # a heart
def ding(x, vol=.06): put(tone(784, .7, 5, (1, .4, .2)), v(x), vol); put(tone(622, .9, 4, (1, .4, .2)), v(x) + .38, vol)  # the door bell
def clunk(x, vol=.08): put(hiss(.03, 500, 2600, 110), v(x), vol); put(tone(210, .08, 30, (1, .5)), v(x) + .01, vol)
def clink(x, vol=.03): put(tone(2300 + 500 * rng.random(), .22, 16, (1, .4)), v(x), vol)
def buzz(x, vol=.04): [put(tone(165, .16, 4, (1, .6, .4)), v(x) + .22 * i, vol) for i in range(2)]  # a phone that shakes
def bird(x, vol=.014):
    n = int(SR * .12); t = np.arange(n) / SR; [put(np.sin(2 * np.pi * (2900 * t + 5200 * t * t)) * np.sin(np.pi * t / .12), v(x) + .17 * i, vol) for i in range(3)]

ping(-.25, .04); [put(tone(f, .18, 14), v(-.1 + .16 * i), .022) for i, f in enumerate((1046, 1174, 1318, 1568, 1760, 2093))]; [put(tone(900 + 14 * i, .05, 40), v(1.45 + .055 * i), .016) for i in range(30)]
[bird(x) for x in (4.9, 6.9, 8.9)]; cloth(7.65, .03, .2); cloth(7.8, .05, .6); buzz(8.55); key(11.4, .05); cloth(11.9, .05); thud(v(12.3), .05)
[key(x, .022) for x in (15.6, 17.8)]; cloth(15.5, .04, .3); cloth(17.75, .04, .3); [put(tone(700, .05, 50), v(x), .016) for x in (18.1, 18.3)]
[clink(x, .012) for x in (21.9, 22.9)]; clunk(24.0, .04); cloth(27.0, .05); cloth(28.5, .05); [key(x, .02) for x in np.arange(29.9, 32.5, .09)]
[put(tone(520 + 6 * i, .045, 45), v(33.0 + .07 * i), .018) for i in range(27)]; buzz(36.0, .05); ping(37.25, .035); thud(v(37.3), .1)
clunk(38.6, .04); ping(40.1, .03); [put(tone(784 + 100 * i, .1, 24), v(41.6 + .09 * i), .02) for i in range(4)]; ping(45.85, .03); [key(x, .018) for x in np.arange(46.0, 47.4, .1)]; put(tone(440, .18, 14), v(49.0), .04); put(tone(330, .25, 12), v(49.13), .04); cloth(50.0, .04)
[step(v(x), .07) for x in (50.5, 50.75)]; cloth(51.0, .06); beat(54.75, .1); beat(55.35, .09); thud(v(57.5), .07); cloth(57.1, .04)
[put(tone(1500, .03, 70), v(x), .02) for x in np.arange(58.0, 60.3, .5)]; [put(tone(880 + 30 * i, .08, 26), v(60.5 + .21 * i), .012) for i in range(9)]
ding(63.3); [step(v(x), .07) for x in np.arange(64.25, 67.5, .36)]; [clunk(x, .035) for x in np.arange(64.4, 67.5, .72)]; cloth(68.0, .04)
ding(73.7, .05); [step(v(x), .07) for x in (74.1, 74.35, 74.6)]; clink(74.65, .05)
[put(tone(f, .22, 9, (1, .3)), v(x + .24 * i), .028) for x in (75.5, 76.5) for i, f in enumerate((659, 784, 988))]; buzz(75.6, .03); ding(77.0, .05); [step(v(x), .06) for x in (77.3, 77.55, 77.8)]
[step(v(79.3 + .17 * i), .04 + .02 * (i % 2)) for i in range(17)]; ding(80.3, .035); put(tone(1046, .25, 12), v(80.6), .03)
cloth(82.9, .04); [put(tone(1100 + 60 * i, .1, 26), v(87.55 + .383 * i), .022) for i in range(6)]; put(tone(300, .3, 8), v(90.05), .04); beat(91.3, .13); beat(91.95, .14)
[step(v(92.75 + .15 * i), .09) for i in range(8)]; [thud(v(x), .05) for x in (93.55, 93.8)]; cloth(94.0, .05); [key(97.33 + .283 * i, .02) for i in range(6)]
beat(98.7, .1); key(100.05, .06); ping(100.12, .05); [put(tone(1046 + (i * 97) % 500, .1, 22), v(101.05 + .05 * i), .016) for i in range(38)]; cloth(103.95, .03)
beat(105.0, .09); cloth(108.7, .1, .6); put(hiss(.5, 1800, 6000, 5), v(108.8), .04); bird(109.1, .02)
[key(110.35 + .108 * i, .025) for i in range(12)]; [key(x, .02) for x in np.arange(111.8, 112.7, .09)]; [put(tone(700 + 60 * i, .07, 26), v(112.75 + .3 * i), .02) for i in range(6)]
put(tone(440, .3, 6, (1, .2)), v(115.45), .03); [step(v(x), .07) for x in (118.9, 119.1)]; cloth(118.95, .04); [thud(v(120.1 + .2 * i), .06) for i in range(6)]; [clink(120.3 + .25 * i, .025) for i in range(5)]; put(tone(1046, .3, 9), v(120.55), .03)
paper(v(122.0), .05); [put(tone(784 + 100 * i, .1, 24), v(122.4 + .09 * i), .02) for i in range(4)]; key(123.8, .03); buzz(126.05, .04); ping(127.65, .035); put(tone(988, .3, 9), v(129.25), .025)
[bird(x) for x in (131.4, 133.9, 136.95, 141.9)]; cloth(132.5, .05, .6); buzz(133.4); ping(133.4, .03); [key(x, .025) for x in np.arange(134.3, 136.4, .12)]; put(tone(700, .05, 50), v(136.75), .025); put(tone(900, .05, 50), v(136.83), .025)
ping(138.7, .045); cloth(139.1, .06, .2); [step(v(139.35 + .11 * i), .1) for i in range(5)]; cloth(140.0, .05, .2); [put(tone(f, .09, 18, (1, .4)), v(141.3 + .13 * i), .026) for i, f in enumerate((523, 659, 784, 1046))]

SAD = (0, 3, 7, 12, 10, 7, 3, 2); SPY = (0, 1, 7, 6, 0, 8, 7, 3)
notes(v(-.2), v(12.2), RISE, .4, .024); notes(v(12.9), v(21.2), SAD, .5, .026); notes(v(21.5), v(38.2), SPY, .36, .022); notes(v(38.6), v(49.0), RISE, .36, .026); notes(v(50.8), v(54.3), SPY, .4, .02)
notes(v(57.6), v(67.9), SAD, .55, .026); notes(v(68.0), v(82.4), SPY, .33, .022); notes(v(86.0), v(92.5), SAD, .5, .022); notes(v(92.7), v(95.0), SPY, .2, .024); notes(v(99.2), v(104.6), SAD, .5, .024)
notes(v(108.7), v(130.9), RISE, .34, .03); notes(v(131.4), v(138.3), RISE, .44, .026); notes(v(140.9), END - .4, RISE, .24, .034)
print('voice %.1f dB, silence before Theek hai %.1f, before Blue tick %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(54.5), v(55.7)), r(fx + music, v(85.2), v(86.1)), r(music, v(112), v(120))))
finish(fx + music, voice, sys.argv[2])
