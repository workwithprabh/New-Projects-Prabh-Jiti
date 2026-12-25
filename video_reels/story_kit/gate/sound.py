# Sound for "Gate Number Do": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END = 113.2
fx, music, rng, voice = start(END, sys.argv[1])
GAPS = [(3.3, .5), (5.8, .4), (10.77, .3), (14.05, .2), (16.6, .4), (24.37, .3), (29, .5), (35.92, .3), (37.46, .8), (41.2, .3), (43.1, .4), (47.47, .4), (49.42, 1.6), (53.1, .8), (57.54, .3), (60, .8), (63.95, .3), (68.41, .4), (75.38, .5), (77.07, .7), (79.62, .4), (83.68, .3), (84.47, .5), (87.4, .3), (89.59, .6), (92.84, .4), (94.14, .9), (95.32, .3)]
v = lambda x: x + .3 + sum(g for s, g in GAPS if s < x)  # same as film.js

# places: the road at the gate, birds in the morning, a quiet cabin, an office hum. Nothing at all when he is seen
road = sum(gate(a, b) for a, b in ((0, v(11.08)), (v(31.86), v(34.38)), (v(36.18), v(37.7)), (v(41.48), v(43.33)), (v(53.15), v(57.7)), (v(68.6), v(77.1)), (v(82.2), v(83.88)), (v(89.76), END)))
fx += .012 * road * noise(60, 420) + .005 * road * noise(400, 1800) + .004 * (1 - np.clip(road, 0, 1)) * (1 - gate(v(49.1), v(49.66))) * noise(60, 200)
fx += .008 * (gate(v(77.1), v(82.2)) + gate(v(83.88), v(89.76))) * noise(60, 240)
for a, b in ((.4, 3.2), (v(53.3), v(56.5)), (v(89.9), v(92))):
    for x in np.arange(a, b, .75): [put(tone(f, .07, 30), x + .08 * i, .011) for i, f in enumerate((2900, 3400, 3100))]
key = lambda x, vol=.05: put(hiss(.03, 900, 5000, 130), x, vol)
beep = lambda x, vol=.09: (put(tone(1480, .09, 14, (1, .2)), x, vol), put(tone(1976, .13, 14, (1, .2)), x + .1, vol))
def swing(x, vol=.09): put(tone(180, .22, 16, (1, .6, .4, .3)), x, vol); put(hiss(.35, 500, 2600, 9), x + .02, vol * .6); thud(x + .5, vol)
def buzz(x, vol=.075):  # the phone, then a small bell
    for j in (0, .17): put(tone(96, .13, 3, (1, .7, .5, .3)), x + j, vol)
    put(tone(1175, .25, 12, (1, .2)), x, vol * .5); put(tone(1568, .3, 11, (1, .2)), x + .09, vol * .5)
step = lambda x, vol=.05: (thud(x, vol), key(x, vol * .5))

beep(.55); swing(.72)
for x in np.arange(1.1, 4.5, .42): step(x, .05 - .009 * (x - 1.1))  # he walks past
put(hiss(.5, 300, 2200, 5), 3.2, .05); put(hiss(.55, 300, 2200, 5), 4.6, .06); thud(5.1, .16)  # the doors open, and close
for x in np.arange(v(6.2), v(10.9), .33): step(x, .03 + .015 * rng.random())  # a hundred people
paper(v(11.0), .06); paper(v(13.8), .05)
key(v(27.8), .06); put(tone(988, .3, 9, (1, .2)), v(27.8), .035)  # the network is full
for x in (34.6, 34.95, 35.3): put(tone(740, .12, 20, (1, .2)), v(x), .035)
for x in np.arange(v(39.8), v(41.1), .1): key(x, .05 * (.7 + .5 * rng.random()))  # he writes one line himself
for x in np.arange(v(41.5), v(43.1), .36): buzz(x, .055)  # eleven calls
key(v(46.95), .1); put(tone(880, .1, 18), v(46.95), .05); key(v(48.95), .12); put(tone(1175, .12, 16), v(48.95), .06)  # mic, then the camera
for x in np.arange(v(53.2), v(54.9), .42): step(x, .04)
for x in np.arange(v(57.1), v(57.6), .42): step(x, .05)
for x in (61.4, 63.2, 64.7): buzz(v(x))
paper(v(65.85), .07); key(v(67.42), .06)
for x in np.arange(v(68.7), v(71.2), .5): step(x, .045)  # back to the same gate
paper(v(73.1), .06)
for x in np.arange(v(75.55), v(76.4), .13): put(hiss(.09, 1800, 6000, 26), x, .035)  # the pen
put(hiss(.5, 300, 2200, 5), v(76.45), .06)  # the doors open for him
for x in np.arange(v(76.5), v(77.1), .42): step(x, .045)
key(v(84.45), .1); thud(v(84.47), .08)  # the pen goes down
put(hiss(.25, 700, 4000, 12), v(84.9), .05)
beep(v(91.95), .1); swing(v(92.2))
for x in np.arange(v(92.65), v(94.0), .45): step(x, .05)  # and here he stops

# soft notes: none while the camera is on by mistake, none at the register, and none when he stops
SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(v(6.2), v(10.8), RISE, .45, .028); notes(v(11.2), v(16.6), SAD, .7, .03); notes(v(19.8), v(28.9), RISE, .42, .032); notes(v(31.9), v(35.8), RISE, .4, .03); notes(v(37.8), v(43.1), RISE, .36, .036); notes(v(53.5), v(59.8), SAD, .72, .034); notes(v(60.4), v(68.3), RISE, .4, .034); notes(v(79.9), v(84.4), (0, 7, 12, 7), .72, .032); notes(v(84.8), v(92.8), RISE, .4, .04); notes(v(96.9), END - .6, RISE, .42, .045)
music *= gate(0, END, 1)
print('voice %.1f dB, camera silence %.1f, he stops %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(49.42) + .3, v(49.42) + 1.4), r(fx + music, v(94.14) + .1, v(94.14) + .8), r(music, v(38), v(41))))
finish(fx + music, voice, sys.argv[2])
