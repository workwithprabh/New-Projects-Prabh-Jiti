# Sound for the ad "Teen phone": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END = 52.8
fx, music, rng, voice = start(END, sys.argv[1])
GAPS = [(2.72, .15), (4.35, .2), (9.43, .1), (12.72, .3), (15.8, .4), (19.92, .4), (20.62, 1.3), (22.97, .3), (24.7, .2), (27.45, .25), (28.7, .25), (31.38, .25), (34.56, .6), (36.63, .5), (37.52, .7), (40.95, .1)]
v = lambda x: x + .3 + sum(g for s, g in GAPS if s < x)  # same as film.js
fx += .004 * (1 - gate(v(19.95), v(20.62) + 1.2)) * noise(60, 200)  # a quiet room; nothing at all after "Nahi"
fx += .009 * gate(v(28.8), v(31.5)) * noise(60, 420) + .006 * gate(v(32.74), v(34.6)) * noise(60, 240)
key = lambda x, vol=.05: put(hiss(.03, 900, 5000, 130), x, vol)
def stroke(a, b, vol=.05): [put(hiss(.09, 1800, 6000, 26), x, vol * (.7 + .5 * rng.random())) for x in np.arange(a, b, .07)]  # the pen
pick = lambda x, vol=.045: (put(tone(740, .1, 18, (1, .2)), x, vol), put(tone(988, .14, 14, (1, .2)), x + .08, vol))  # somebody picks up
pick(v(1.18)); stroke(v(3.5), v(4.0), .07)
for x in (6.2, 6.35, 6.5): key(v(x), .06)  # he dials again
pick(v(7.5)); stroke(v(9.7), v(10.45), .1); thud(v(10.48), .1)
put(hiss(.35, 400, 2200, 7), v(13.6), .04)  # we turn to the wall
for x in (16.1, 16.25, 16.4): key(v(x), .06)
pick(v(17.2)); put(tone(82, .3, 16), v(20.24), .12)  # the pen stops
for x in (24.95, 27.55, 28.85, 31.6): stroke(v(x), v(x) + .45, .05)
for x in (27.7, 28.0, 28.35): key(v(x), .06)
put(tone(988, .4, 8, (1, .2)), v(29.55), .04); put(hiss(.8, 400, 3000, 4), v(30.2), .05); put(tone(1175, .3, 10, (1, .2)), v(31.05), .04)  # a place is free, the profile flies
put(hiss(.5, 300, 1500, 6), v(33.8), .05); thud(v(33.78), .05)  # the door
stroke(v(36.8), v(36.8) + .45, .09)
for x, f in ((41.2, 740), (42.62, 880), (43.55, 988)): put(tone(f, .4, 9, (1, .2)), v(x), .035)
notes(v(4.6), v(7.3), (0, 3, 7, 3), .45, .022); notes(v(12.95), v(15.8), (0, 3, 7, 12, 10, 7, 3, 2), .7, .03); notes(v(24.9), v(34.5), RISE, .4, .034); notes(v(36.8), END - .6, RISE, .42, .042)  # none while they promise, none in the silence
music *= gate(0, END, 1)
finish(fx + music, voice, sys.argv[2])
