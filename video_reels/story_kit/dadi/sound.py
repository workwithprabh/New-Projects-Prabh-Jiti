# Sound for "Dadi Ko Sunai Nahi Deta": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END = 133.4
fx, music, rng, voice = start(END, sys.argv[1])
A, B, Z = 22.85, 28.85, 59.35  # the academy line is told later: see the last lines of film.js
v = lambda x: .3 + (x if x < A or x >= Z else x + Z - B if x < B else x - B + A)
voice = voice.copy()
for a, b, db in ((49.35, 50.8, 9), (108.8, 109.75, 5), (130.0, 131.0, 3)):  # three lines the voice says too softly to be followed on a phone
    voice *= 1 + (10 ** (db / 20) - 1) * gate(a, b, .06)[:len(voice)]

i, j, k = (int(q * SR) for q in (A, B, Z)); voice = np.concatenate([voice[:i], voice[j:k], voice[i:j], voice[k:]])

# places: a room at home, an office, a night. Nothing at all while her voice is gone and after the worst sentence
home = sum(gate(v(a), v(b)) for a, b in ((-.3, 5.8), (28.9, 37.5), (45.5, 74.5), (104.7, 133)))
office = sum(gate(v(a), v(b)) for a, b in ((5.9, 16.3), (88.0, 91.2), (93.2, 99.7), (100.6, 104.6))); night = gate(v(37.6), v(45.4)) + gate(v(74.6), v(82.3)) + gate(v(84.1), v(87.9))
fx += .005 * home * noise(60, 260) + .007 * office * noise(60, 240) + .003 * night * noise(60, 200)
for x in np.arange(v(74.9), v(80), 1.15): [put(tone(4100, .035, 40), x + .06 * i, .006) for i in range(3)]  # a cricket
key = lambda x, vol=.05: put(hiss(.03, 900, 5000, 130), x, vol)
cloth = lambda x, vol=.05, d=.3: put(hiss(d, 500, 3200, 10), x, vol)
tick = lambda x, vol=.03: put(tone(2200, .03, 60), x, vol)
def shout(x, vol=.05):  # air, not a voice
    put(hiss(.28, 300, 1500, 9), x, vol); put(tone(196, .2, 12, (1, .6, .4)), x, vol * .4)
def laughs(x, n=5):  # the television audience, very low
    for i in range(n): put(hiss(.12, 500, 1800, 16), x + .13 * i, .03)

for i, x in enumerate((.02, 1.0, 1.9, 3.8, 4.15, 4.6)): shout(x, .045)
for i, x in enumerate((4.09, 4.45, 4.85)): put(tone(660 * 2 ** (i / 6), .1, 18), v(x), .035)  # one, two, three
for x in (10.0, 11.3, 12.2, 13.05): thud(v(x), .08); cloth(v(x) + .2, .05)  # four desks
put(tone(330, .5, 5), v(15.6), .03)
for x in np.arange(v(16.7), v(18.6), .5): tick(x)  # the mouth opens and only the clock is heard
paper(v(18.8), .07); put(hiss(.8, 1500, 6000, 1.5), v(19.95), .04)
for i in range(6): key(v(21.4) + .075 * i, .06)
thud(v(21.88), .13)
key(v(24.1), .05); put(tone(880, .3, 9), v(24.3), .03); put(tone(1175, .3, 9), v(29.3), .03)
for i in range(5): put(tone(1320, .1, 18), v(32.35) + .5 * i, .03)  # the messages
put(tone(523, .3, 8, (1, .3)), v(35.6), .05); put(tone(784, .4, 7, (1, .3)), v(35.75), .05)
for x in np.arange(v(40.4), v(41.75), .1): key(x, .045 * (.7 + .5 * rng.random()))
put(tone(988, .3, 9), v(42.1), .04); key(v(44.62), .1); thud(v(44.7), .07)
laughs(v(45.6)); laughs(v(46.35), 3); cloth(v(46.9), .04)
cloth(v(51.05), .04); put(tone(392, .16, 12), v(52.65), .03); put(tone(294, .3, 8), v(52.85), .03)
for x in (53.65, 54.5, 55.4, 56.3, 60.35, 63.45): put(tone(740, .1, 18), v(x), .035); key(v(x), .05)  # a new day
for x in (58.45, 58.9, 60.6, 61.0): shout(v(x), .03)
for x in (59.36, 61.5): cloth(v(x), .04)
key(v(64.52), .09); put(hiss(.2, 1500, 6000, 14), v(64.55), .05); put(tone(1568, .3, 10), v(64.75), .04)  # the lid, and she turns
cloth(v(66.4), .05); paper(v(68.75), .06)
for i in range(7): key(v(69.75) + .055 * i, .05)
thud(v(70.45), .12); cloth(v(70.45), .07); put(tone(784, .4, 7, (1, .3)), v(70.5), .05)
put(tone(150, .3, 9, (1, .5, .3)), v(72.65), .04); thud(v(73.12), .2); thud(v(73.2), .12)
cloth(v(79.35), .07); thud(v(79.5), .06)
for x in np.arange(v(82.8), v(84.0), .5): tick(x, .024)
key(v(85.05), .06); thud(v(86.5), .1); key(v(86.52), .08); cloth(v(86.9), .04, .5)
thud(v(88.05), .08)
for x in np.arange(v(91.7), v(93.3), .5): tick(x)
cloth(v(94.0), .05); put(tone(1175, .5, 6, (1, .3)), v(96.32), .045)
put(hiss(.45, 700, 2600, 4), v(97.45), .035); cloth(v(98.35), .07); thud(v(98.55), .1)
for x in np.arange(v(98.8), v(101.4), .55): shout(x, .035)
put(tone(150, .2, 10, (1, .5)), v(102.25), .04); cloth(v(103.8), .04)
cloth(v(106.0), .03, .4); thud(v(111.78), .05)
for x in np.arange(v(111.2), v(113.3), .4): key(x, .015)  # needles
put(tone(196, .5, 6, (1, .5)), v(114.98), .05)
key(v(117.55), .08); put(hiss(.35, 600, 2800, 7), v(119.5), .05)
for i, f in enumerate((784, 988, 1175)): put(tone(f, .5, 7), v(119.95) + .08 * i, .035)
laughs(v(121.62), 3); key(v(122.05), .07); key(v(122.45), .03)
cloth(v(126.6), .04); cloth(v(127.6), .03, .6); key(v(128.75), .08)
for i, f in enumerate((1568, 2093)): put(tone(f, .5, 8), v(131.17) + .06 * i, .045)  # the wink

SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(.5, v(5.7), RISE, .42, .032); notes(v(10.1), v(15.4), SAD, .5, .032); notes(v(19.0), v(22.6), SAD, .5, .034); notes(v(28.9), v(35.0), RISE, .5, .03); notes(v(37.9), v(44.4), SAD, .6, .03); notes(v(46.0), v(52.5), RISE, .5, .03)
notes(v(53.7), v(71.7), RISE, .34, .036); notes(v(75.0), v(79.0), SAD, .72, .03); notes(v(84.2), v(87.8), SAD, .8, .032); notes(v(97.6), v(104.5), RISE, .26, .042)
notes(v(105.0), v(111.2), RISE, .5, .032); notes(v(117.0), v(121.4), RISE, .5, .03); notes(v(123.0), v(129.6), RISE, .5, .032); notes(v(131.2), END - .3, RISE, .3, .048)
music *= gate(0, END, 1)
print('voice %.1f dB, silence in the first interview %.1f, silence after the shout %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(16.7), v(18.4)), r(fx + music, v(82.8), v(84.0)), r(music, v(55), v(62))))
finish(fx + music, voice, sys.argv[2])
