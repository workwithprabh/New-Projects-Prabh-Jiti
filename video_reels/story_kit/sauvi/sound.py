# Sound for "Sauvi Rejection": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
v = lambda x: x + .3
END = 141.9
fx, music, rng, voice = start(END, sys.argv[1])
# places: the room, Papa's shop on a street, an office, a night. Almost nothing after the interviewer's question and after the second song
room = gate(-.3, v(28.5)) + gate(v(34.4), v(96)) + gate(v(103.1), v(104.8)) + gate(v(108.7), v(121.9)) + gate(v(123.8), END); shop = gate(v(28.5), v(31.5)) + gate(v(32.6), v(34.4)); office = gate(v(96), v(98.3)) + gate(v(99.8), v(103.1)) + gate(v(104.8), v(108.6))
fx += .0045 * room * noise(60, 260) + .008 * shop * noise(80, 420) + .006 * office * noise(60, 240)
fx += .0012 * gate(v(121.7), v(124)) * noise(60, 260)  # the room, barely
for x in np.arange(v(34.8), v(48.4), 1.15): [put(tone(4100, .035, 40), x + .06 * i, .006) for i in range(3)]  # a cricket
key = lambda x, vol=.05: put(hiss(.03, 900, 5000, 130), x, vol)
cloth = lambda x, vol=.05, d=.3: put(hiss(d, 500, 3200, 10), x, vol)
tap = lambda x, vol=.12: (put(tone(1900, .1, 45, (1, .5)), x, vol * .4), thud(x, vol))  # hammer on a nail
def claps(a, b, vol=.045):
    for x in np.arange(a, b, .07): put(hiss(.05, 700, 3500, 70), x + .04 * rng.random(), vol * (.4 + .6 * rng.random()))
ping = lambda x: (put(tone(1046, .3, 9), x, .035), put(tone(1318, .4, 8), x + .11, .035))

tap(.02, .14); claps(v(1.35), v(2.9)); tap(v(2.95), .16); paper(v(3.0), .05); cloth(v(3.5), .03)
[put(hiss(.05, 1800, 7000, 45), v(6.4) + .058 * i, .03 + .015 * (i % 3 == 0)) for i in range(29)]; thud(v(8.6), .1); cloth(v(8.75), .04)  # pages going up
[put(hiss(.06, 500, 2600, 40), v(10.75) + .3 * i, .03) for i in range(6)]
claps(v(12.85), v(19.2), .03)
for i, x in enumerate((21.75, 22.52, 23.22)): put(tone(740, .12, 16), v(x), .035); put(noise(200, 900)[:int(.6 * SR)] * np.hanning(int(.6 * SR)), v(x + .1), .022); [step(v(x + .15 + .24 * k), .06) for k in range(3)]
cloth(v(26.4), .04); put(tone(425, .25, 4), v(28.55), .02); [thud(v(x), .05) for x in (32.75, 33.2, 33.65)]
put(tone(300, .1, 30, (1, .5)), v(35.0), .05); cloth(v(41.35), .02)
[put(hiss(.06, 1800, 8000, 35), v(46.2) + .045 * i, .05 * (1 - i / 40)) for i in range(28)]; put(tone(98, 1.6, 2, (1, .5, .3)), v(46.5), .08)  # every page turns round
[key(x, .03) for x in np.arange(v(48.8), v(50.2), .13)]; ping(v(50.4)); [key(x, .02) for x in np.arange(v(54.8), v(56.0), .08)]
put(tone(1700, .12, 30), v(58.0), .025); claps(v(59.1), v(59.9), .02)
[(put(tone(520 + 60 * i, .08, 24), v(60.75) + .35 * i, .035)) for i in range(3)]
[key(x, .02) for x in np.arange(v(63.75), v(64.6), .07)]; put(hiss(.35, 900, 5000, 5), v(66.0), .07); [key(x, .02) for x in np.arange(v(67.9), v(69.3), .07)]
put(tone(1500, .15, 25, (1, .4)), v(69.5), .02); [(thud(v(71.55) + .3 * i, .09), cloth(v(71.6) + .3 * i, .04)) for i in range(3)]; put(noise(200, 900)[:int(.6 * SR)] * np.hanning(int(.6 * SR)), v(71.4), .02)
put(hiss(.5, 900, 4000, 4), v(76.35), .05); put(tone(784, .4, 7, (1, .3)), v(77.05), .03)
[put(tone(740, .12, 16), v(x), .035) for x in (78.6, 82.12, 84.32)]; [put(tone(2200, .03, 60), v(x), .02) for x in (80.4, 80.9, 81.4, 81.9)]
[put(tone(180 + 60 * rng.random(), .07, 22, (1, .7, .5, .3)), x, .03) for x in np.arange(v(82.3), v(84.2), .1)]  # he cannot stop talking
put(tone(1175, .4, 7), v(85.2), .03); ping(v(87.55)); key(v(88.5), .04)
[key(x, .02) for x in np.arange(v(91.2), v(92.3), .08)]; put(tone(880, .12, 18), v(92.35), .035); put(tone(880, .12, 18), v(93.35), .035); cloth(v(94.2), .04)
for x in (98.6, 99.1, 99.6): put(tone(2200, .03, 60), v(x), .03)  # the clock
cloth(v(105.0), .03)
cloth(v(108.9), .03); put(tone(784, .5, 6), v(111.0), .03); ping(v(114.0)); [thud(v(x), .05) for x in (114.7, 115.2, 115.7)]  # hearts
put(hiss(.5, 1200, 5200, 3), v(123.75), .035); put(tone(784, 1.0, 3, (1, .3)), v(123.85), .04); put(tone(1175, 1.2, 3, (1, .3)), v(124.0), .035); put(tone(660, .25, 9), v(125.75), .035)
put(tone(988, .8, 4, (1, .2)), v(129.0), .03)
put(tone(2400, .2, 18, (1, .5)), v(133.3), .02); [(put(hiss(.18, 400, 2200, 14), v(x), .06), put(tone(2100, .1, 30), v(x), .015)) for x in (134.1, 135.45)]; [put(hiss(.06, 300, 1500, 40), v(x), .04) for x in (134.95, 135.2, 136.4, 136.65)]
claps(v(138.75), END - .3, .035)
for i, f in enumerate((784, 988, 1175, 1568)): put(tone(f, .7, 5), v(139.0) + .09 * i, .04)

SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(.05, v(2.7), RISE, .3, .03); notes(v(3.6), v(10.4), SAD, .5, .028); notes(v(10.8), v(12.7), SAD, .4, .028); notes(v(19.5), v(24.0), RISE, .4, .03); notes(v(26.2), v(33.9), SAD, .6, .03)
notes(v(39.1), v(45.9), SAD, .6, .03); notes(v(48.7), v(57.5), RISE, .5, .028); notes(v(60.0), v(74.0), RISE, .36, .032); notes(v(74.3), v(80.0), RISE, .5, .028); notes(v(84.4), v(95.8), RISE, .4, .032)
notes(v(102.3), v(104.7), RISE, .4, .028); notes(v(108.7), v(113.6), RISE, .4, .03); notes(v(123.9), v(130.8), RISE, .5, .034); notes(v(131.1), v(136.9), RISE, .34, .03); notes(v(138.8), END - .3, RISE, .3, .045)
music *= gate(0, END, 1)  # no notes under either song: his tune stands alone
print('voice %.1f dB, silence in the interview %.1f, silence after the song %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(98.7), v(99.7)), r(fx + music, v(122.4), v(123.6)), r(music, v(60), v(70))))
finish(fx + music, voice, sys.argv[2])
