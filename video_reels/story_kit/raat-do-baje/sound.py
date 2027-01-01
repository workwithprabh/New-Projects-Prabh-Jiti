# Sound for "Raat Do Baje": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
v = lambda x: x + .3
END = 139.4
fx, music, rng, voice = start(END, sys.argv[1])
def places(*p): return sum(gate(v(a), v(b), .12) for a, b in p)
# places: the empty call floor hums, Mehta ji's side has a clock and nothing else, the lane and the full house are loud by day
floor = places((1.4, 3.84), (9.1, 16.1), (18.75, 25.15), (29.7, 31.5), (33.62, 39.25), (40.75, 42.42), (46.5, 50.45), (51.55, 56.83), (58.18, 60.36), (61.3, 70.55), (91.57, 93.3), (129.65, 131.75))
night = places((-.3, 1.4), (3.84, 6.3), (16.1, 18.75), (25.15, 29.7), (31.5, 33.62), (39.25, 40.75), (50.45, 51.55), (56.83, 58.18), (60.36, 61.3), (83.4, 86.8), (93.3, 95.3), (100.85, 107.65), (131.75, 139.2))
house = places((74.95, 78.6), (80.87, 83.4)) + .35 * places((78.6, 80.87), (86.8, 91.57), (95.3, 100.85), (107.65, 110.6)); day = places((70.55, 76.68), (110.6, 113.25), (128.15, 129.65))
fx += .006 * floor * (noise(90, 240) + .5 * tone(100, END, 0)[:len(fx)]) + .0022 * night * noise(60, 260) + .006 * day * noise(80, 700) + .01 * house * noise(200, 900)
for x in np.arange(v(-.3), END, 1.0):
    if night[int(x * SR)] > .5: put(tone(2300, .03, 70), x, .012)  # the wall clock
tick = lambda x, vol=.16: (put(tone(1500, .05, 90, (1, .6, .4)), v(x), vol), put(hiss(.03, 1500, 7000, 150), v(x), vol * .8))  # the switch
off = lambda x: put(tone(620, .35, 9, (1, .2)) * np.linspace(1, .6, int(SR * .35)), v(x), .035)  # the light dies
def ring(a, n, vol=.05):
    for i in range(n):
        for k in range(8): put(tone(880 if k % 2 else 1108, .05, 30, (1, .3)), v(a) + i * .9 + k * .045, vol)
key = lambda x, vol=.03: put(hiss(.03, 900, 5000, 130), v(x), vol)
cloth = lambda x, vol=.05, d=.3: put(hiss(d, 500, 3200, 10), v(x), vol)
ping = lambda x, vol=.035: (put(tone(1046, .3, 9), v(x), vol), put(tone(1318, .4, 8), v(x) + .11, vol))

tick(.12); off(.14); ring(1.45, 3)
[put(tone(880 + 40 * i, .1, 24), v(6.45 + .19 * i), .03) for i in range(9)]
[key(x) for x in np.arange(9.2, 10.7, .14)]; [(thud(v(10.95 + .2 * i), .09), put(tone(120, .2, 14, (1, .6, .4)), v(10.95 + .2 * i), .03)) for i in range(5)]  # the lights go off, row by row
ping(12.75, .025); [put(tone(2200, .03, 60), v(x), .02) for x in (18.9, 19.3)]; [paper(v(x), .03) for x in (19.8, 20.15, 20.45, 20.75)]
put(tone(700, .15, 18), v(23.3), .03); put(tone(620, .15, 18), v(24.1), .03); [put(hiss(.05, 800, 4000, 70), v(24.15 + .05 * i), .02) for i in range(14)]
[put(tone(f, .06, 30, (1, .0, .3)), v(26.9 + .11 * i), .014) for i, f in enumerate((660, 880, 660, 990, 880, 660, 990, 1100, 880, 660, 880))]; put(tone(190, .4, 6, (1, .5, .3)), v(28.25), .04)  # a small game behind him, then it dies
put(tone(640, .15, 18), v(30.4), .03)
thud(v(33.7), .14); put(tone(150, .5, 6, (1, .6, .4)), v(35.2), .07); thud(v(36.7), .1)
ping(42.45, .03); put(tone(988, .4, 7), v(44.45), .025); [key(51.65 + .11 * i, .025) for i in range(13)]
[step(v(x), .1) for x in (54.0, 54.35, 54.7, 55.05)]; thud(v(55.6), .1)
tick(61.66, .2); put(tone(425, .5, 3), v(61.75), .03)
put(tone(784, .5, 6, (1, .3)), v(63.95), .035)
[(put(tone(2200, .035, 60), v(x), .03)) for x in (65.5, 66.4, 67.4, 68.0, 68.5, 69.2, 69.7, 70.2)]
[step(v(70.6 + .25 * i), .06) for i in range(3)]; cloth(71.4, .03, .2); cloth(72.5, .03, .2)
[put(tone(f, .7, 5, (1, .3, .15)), v(x), .07) for f, x in ((988, 73.42), (784, 73.68))]; put(hiss(.4, 200, 1400, 7), v(74.9), .09)
def babble(a, b, vol):  # a full house: pans, steps, small voices
    for x in np.arange(a, b, .11): put(tone(200 + 260 * rng.random(), .09, 20, (1, .6, .4, .3)), v(x) + .05 * rng.random(), vol * (.4 + .6 * rng.random()))
    for x in np.arange(a + .2, b, .7): put(tone(1700 + 900 * rng.random(), .14, 24, (1, .5)), v(x), vol * .7)
babble(75.3, 78.6, .022); babble(80.9, 83.3, .018); babble(86.9, 91.5, .005); babble(95.4, 100.7, .004)
[thud(v(x), .08) for x in (81.0, 81.25, 81.5)]  # on the bathroom door
tick(84.75, .14); [put(hiss(.7, 120, 700, 2.5) * np.hanning(int(.7 * SR)), v(85.0 + .85 * i), .05) for i in range(2)]  # the light, and they snore
cloth(94.35, .03); put(tone(425, .4, 3), v(101.4), .02)
for i in range(3): tick(104.6 + 1.02 * i + .5, .15); off(104.6 + 1.02 * i + .52)
put(tone(190, .5, 5, (1, .5, .3)), v(107.7), .05)
[put(tone(170 + 25 * np.sin(x * 5), .06, 6, (1, .8, .6, .5)), v(x), .012) for x in np.arange(110.7, 113.2, .05)]  # a fly
[key(x, .025) for x in np.arange(114.3, 114.9, .08)]; put(hiss(.35, 900, 5000, 5), v(116.0), .07); [key(x, .025) for x in np.arange(116.4, 117.3, .08)]; tick(117.55, .1)
cloth(118.3, .03); [put(tone(880 + 30 * i, .14, 16), v(121.6 + .16 * i), .035) for i in range(9)]
[key(x, .025) for x in np.arange(125.3, 126.3, .09)]; ping(126.8); put(tone(988, .4, 7), v(127.15), .025)
put(hiss(.6, 700, 5000, 4), v(128.2), .09)  # the curtain
ring(129.75, 2); put(hiss(.04, 900, 5000, 100), v(131.2), .05); tick(136.72, .2); off(136.74)

SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(.35, v(3.7), SAD, .5, .026); notes(v(6.4), v(15.5), SAD, .5, .024); notes(v(21.9), v(28.0), RISE, .5, .026); notes(v(31.6), v(33.4), SAD, .6, .026); notes(v(33.7), v(39.0), SAD, .5, .024)
notes(v(40.9), v(48.0), RISE, .45, .028); notes(v(48.2), v(53.4), SAD, .6, .026); notes(v(62.8), v(65.2), SAD, .6, .026); notes(v(70.7), v(74.6), SAD, .6, .024); notes(v(76.7), v(83.2), RISE, .26, .026)
notes(v(85.0), v(88.9), RISE, .6, .028); notes(v(95.5), v(102.3), SAD, .7, .028); notes(v(102.7), v(107.4), RISE, .4, .026); notes(v(107.8), v(110.3), RISE, .3, .026); notes(v(113.4), v(129.4), RISE, .38, .032); notes(v(131.9), v(136.4), RISE, .6, .028); notes(v(137.4), END - .6, RISE, .3, .036)
print('voice %.1f dB, silence after "chup ho gaye" %.1f, silent phone %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(94.5), v(95.3)), r(fx + music, v(69.9), v(70.4)), r(music, v(115), v(125))))
finish(fx + music, voice, sys.argv[2])
