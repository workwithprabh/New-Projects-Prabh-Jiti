# Sound for the ad "Seedhi baat": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END = 50
fx, music, rng, voice = start(END, sys.argv[1])
GAPS = [(1.8, .15), (4.7, .5), (10.3, .35), (15.85, .15), (18.8, .35), (25.15, .1), (27.85, .35), (29.8, .1), (33.4, .1), (35.2, .15), (38.5, .4), (43.3, .15)]
v = lambda x: x + .3 + sum(g for s, g in GAPS if s < x)  # same as film.js
fx += .004 * gate(0, v(4.7)) * noise(60, 200) + .008 * gate(v(10.35), v(15.95)) * noise(60, 420)
tick = lambda x, f=988, vol=.035: put(tone(f, .3, 10, (1, .2)), v(x), vol)
for i in (1, 2, 3): put(hiss(.09, 1200, 5000, 30), .28 + i * .38 + .18, .09)  # one more certificate
thud(v(2.0), .06)
for x in (5.0, 5.15, 5.3, 34.3, 34.45): put(hiss(.03, 900, 5000, 130), v(x), .045)
tick(8.2, 740); tick(9.0)
tick(12.95); put(hiss(.8, 400, 3000, 4), v(14.4), .05); tick(15.45, 1175)  # a place is free, the profile flies
for x in (16.35, 17.15, 18.0): thud(v(x), .05); tick(x, 880, .025)
for i in range(3): tick(19.0 + i * .22, (740, 880, 988)[i])
tick(21.95, 740); tick(22.7, 880); tick(23.6, 988)
for i, x in enumerate((25.7, 26.4, 27.0)): tick(x, (988, 1109, 1319)[i], .045)  # an order, one more, one more
for i in range(10): put(tone(520 + i * 40, .08, 26, (1, .2)), v(28.1) + i * (v(29.35) - v(28.1)) / 10, .03)
tick(31.5); tick(34.15, 740); tick(35.55, 740); put(hiss(.3, 400, 2200, 7), v(37.4), .05); tick(37.95, 1175)
put(hiss(.5, 300, 1500, 6), v(38.8), .05); thud(v(38.75), .05)  # the door
for x, f in ((40.2, 740), (42.12, 880), (42.75, 988), (43.5, 1175)): tick(x, f)
notes(.1, v(3.4), (0, 3, 7, 3), .45, .022); notes(v(4.95), v(38.5), RISE, .42, .028); notes(v(38.7), END - .6, RISE, .42, .04)  # quiet while the question hangs
music *= gate(0, END, 1)
finish(fx + music, voice, sys.argv[2])
