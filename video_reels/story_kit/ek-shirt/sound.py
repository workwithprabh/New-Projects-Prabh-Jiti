# Sound for "Ek Shirt, Do Dost": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END = 133.8
fx, music, rng, voice = start(END, sys.argv[1])
v = lambda x: x + .3  # same as film.js

# places: a quiet room, a street, a corridor, a train. Nothing at all while he reads the last words and while he must answer
street = sum(gate(v(a), v(b)) for a, b in ((26.05, 29.0), (38.5, 41.2), (45.12, 48.1), (109.25, 110.2)))
rail = gate(v(127.35), v(131.05), .3); night = gate(v(48.1), v(61.9)) + gate(v(78.75), v(82.0)) + gate(v(83.45), v(86.3)) + gate(v(123.85), v(127.35)) + gate(v(131.0), END)
hall = gate(v(70.3), v(78.7)) + gate(v(86.35), v(99.3)) + gate(v(103.6), v(108.4)) + gate(v(116.0), v(123.85))
fx += .011 * street * noise(60, 420) + .004 * street * noise(400, 1800) + .003 * night * noise(60, 200) + .006 * hall * noise(60, 240) + .02 * rail * noise(50, 260)
for a, b in ((48.6, 61.5), (83.6, 86.2), (131.2, 133.2)):  # a cricket
    for x in np.arange(v(a), v(b), 1.15): [put(tone(4100, .035, 40), x + .06 * i, .006) for i in range(3)]
key = lambda x, vol=.05: put(hiss(.03, 900, 5000, 130), x, vol)
cloth = lambda x, vol=.05, d=.3: put(hiss(d, 500, 3200, 10), x, vol)
step = lambda x, vol=.05: (thud(x, vol), key(x, vol * .5))
def buzz(x, vol=.075):  # the phone, then a small bell
    for j in (0, .17): put(tone(96, .13, 3, (1, .7, .5, .3)), x + j, vol)
    put(tone(1175, .25, 12, (1, .2)), x, vol * .5); put(tone(1568, .3, 11, (1, .2)), x + .09, vol * .5)
steam = lambda x, vol=.05, d=.7: put(hiss(d, 2500, 9000, 5), x, vol)
door = lambda x, vol=.05: (put(tone(150, .3, 9, (1, .5, .3)), x, vol), key(x, vol))

for i, x in enumerate(np.arange(.25, 4.2, .62)): cloth(x, .045 + .015 * (i % 2), .22)  # they pull
cloth(v(4.75), .07); steam(v(5.2), .045); put(hiss(.5, 300, 1800, 6), v(8.15), .04)
key(v(14.75), .05); key(v(14.85), .05); paper(v(15.8), .07); paper(v(17.6), .05); key(v(21.2), .06)
steam(v(26.6), .035); paper(v(27.6), .07); key(v(29.05), .1); put(tone(880, .1, 18), v(29.1), .03)
for x in np.arange(v(29.5), v(31.0), .22): put(tone(1320, .05, 30), x, .016)  # it reads
for i, x in enumerate(np.arange(v(31.25), v(32.15), .14)): put(tone(494 * 2 ** (i / 12), .09, 18), x, .03)
put(tone(988, .4, 7, (1, .3)), v(33.3), .05); thud(v(33.3), .1)  # Sunday
for x in np.arange(v(38.6), v(41.0), .42): step(x, .035)
for x in np.arange(v(42.6), v(44.45), .1): key(x, .045 * (.7 + .5 * rng.random()))
key(v(44.5), .1); put(tone(1175, .15, 12), v(44.52), .04)
for x in np.arange(v(45.25), v(46.75), .085): thud(x, .05); cloth(x, .02, .09)  # nineteen shirts land
buzz(v(50.4), .09); buzz(v(53.25), .06)
cloth(v(59.6), .04); thud(v(60.2), .15); key(v(60.22), .08)  # face down
for i, f in enumerate((2637, 3136, 3951)): put(tone(f, .5, 7), v(64.8) + .07 * i, .02)
cloth(v(66), .04); cloth(v(66.7), .04); door(v(68.05)); [step(v(x), .025) for x in (68.65, 69.05, 69.4)]; door(v(70.35), .035); thud(v(70.45), .04)
cloth(v(71.8), .05); paper(v(73.3), .08); paper(v(74.45), .06)
for x in (79.0, 80.1, 81.2): steam(v(x), .04, .6); cloth(v(x) + .2, .03)
paper(v(86.65), .06); paper(v(89.95), .03); key(v(104.7), .04)
for x in np.arange(v(104.8), v(106.3), .5): put(tone(2200, .03, 60), x, .03)  # the watch
for x in np.arange(v(108.4), v(110.15), .19): step(x, .075)
for x in np.arange(v(110.4), v(111.5), .4): cloth(x, .04, .2)
door(v(111.6), .1); thud(v(111.8), .14)
cloth(v(112.6), .06); cloth(v(114.5), .07); cloth(v(117.5), .05); paper(v(118.6), .08); paper(v(119.5), .06)
for i, x in enumerate(np.arange(v(122.0), v(123.8), .57)): put(tone(1760 - 90 * i, .07, 26), x, .025)  # one thread
for x in (124.4, 125.1): put(tone(1900, .1, 22, (1, .4)), v(x), .018)  # plates
for x in np.arange(v(127.5), v(131.0), .82): thud(x, .09); thud(x + .16, .065)  # rails

SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(.9, v(9.8), RISE, .5, .026); notes(v(10.5), v(19.0), SAD, .72, .03); notes(v(19.6), v(35.0), RISE, .42, .03); notes(v(38.7), v(47.4), RISE, .36, .035); notes(v(48.4), v(61.0), SAD, .8, .032); notes(v(62.2), v(69.4), RISE, .5, .03)
notes(v(79.0), v(81.8), (0, 7, 12, 7), .72, .032); notes(v(84.0), v(86.2), (0, 7, 12, 14), .72, .034); notes(v(108.5), v(111.6), RISE, .22, .036); notes(v(112.6), v(116.0), RISE, .5, .038); notes(v(116.4), v(123.0), RISE, .42, .032); notes(v(124.2), v(127.2), RISE, .5, .034); notes(v(129.7), END - .7, RISE, .55, .045)
music *= gate(0, END, 1)
print('voice %.1f dB, silence after the note %.1f, silence before Sir %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(82.2), v(83.4)), r(fx + music, v(99.7), v(100.8)), r(music, v(40), v(46))))
finish(fx + music, voice, sys.argv[2])
