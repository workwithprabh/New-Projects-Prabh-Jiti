# Sound for "Paanch Sau Ka Note": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
v = lambda x: x + .3
END = 133.9
fx, music, rng, voice = start(END, sys.argv[1])
def places(*p): return sum(gate(v(a), v(b), .12) for a, b in p)
night = places((-.3, 6.8), (11.75, 14.9), (36.4, 56.1), (62.2, 63.8), (85.6, 90.1), (91, 92.3), (111.1, 115.4)); day = places((9.35, 11.75), (14.9, 22.3), (29.4, 36.4), (56.1, 58.5), (90.1, 91)); street = places((63.85, 66.1), (74.2, 78.8), (124.2, 126.1), (127.4, 133.6)); hall = places((22.3, 29.4)); bus = places((115.4, 117.7), (123.1, 124.3), (129.7, 131.4)); office = places((101.1, 107.2), (108.6, 111.1))
fx += .0022 * night * noise(60, 260) + .003 * day * noise(90, 600) + .007 * street * noise(80, 700) + .011 * hall * noise(200, 900) + .012 * bus * noise(50, 190) + .003 * office * noise(90, 260)
key = lambda x, vol=.03: put(hiss(.03, 900, 5000, 130), v(x), vol)
cloth = lambda x, vol=.05, d=.3: put(hiss(d, 500, 3200, 10), v(x), vol)
ping = lambda x, vol=.035: (put(tone(1046, .3, 9), v(x), vol), put(tone(1318, .4, 8), v(x) + .11, vol))
note = lambda x, vol=.07: (paper(v(x), vol), paper(v(x) + .14, vol * .6))  # a bank note into leather

note(.55, .1); thud(v(1.5), .06); [note(2.95 + .92 * i, .07) for i in range(4)]; put(hiss(.6, 900, 4200, 3), v(7.5), .05)
put(tone(150, .4, 7, (1, .5, .3)), v(9.5), .035); [step(v(x), .035) for x in np.arange(11.9, 14.0, .36)]; cloth(14.1, .03, .2)
note(15.4); put(tone(1318, .2, 14), v(18.56), .02); note(19.95, .05)
for x in np.arange(22.4, 29.3, .13): put(tone(200 + 260 * rng.random(), .09, 20, (1, .6, .4, .3)), v(x) + .05 * rng.random(), .013 * (.3 + .7 * rng.random()))  # guests
[put(tone(2100 + 500 * rng.random(), .12, 26, (1, .5)), v(x), .014) for x in (22.5, 23.2, 24.1, 26.7, 28.9)]; [step(v(x), .07) for x in (22.9, 23.2, 23.5)]
paper(v(29.5), .1); [put(hiss(.04, 700, 3600, 90), v(29.75 + .2 * i), .03) for i in range(7)]; [put(hiss(.5, 900, 4200, 4), v(x), .05) for x in (32.8, 33.55)]; put(hiss(.6, 900, 4200, 3), v(34.2), .05)
cloth(37.7, .03); put(tone(110, .6, 5, (1, .6, .4)), v(39.0), .05); note(44.35, .05)
put(tone(420, .35, 7, (1, .6, .5)), v(46.55), .03); thud(v(47.2), .07); put(tone(520, .2, 14, (1, .6, .5)), v(48.05), .04); [paper(v(48.5 + .08 * i), .03) for i in range(11)]
[thud(v(x), .05) for x in (52.35, 52.5)]; put(tone(700, .15, 18), v(54.1), .03)
[key(x, .025) for x in np.arange(56.4, 58.3, .31)]; ping(58.7, .025); [key(x, .02) for x in np.arange(62.3, 63.4, .17)]
put(tone(2093, .5, 6, (1, .4, .3)), v(64.0), .02); ping(66.35, .03); put(hiss(.9, 300, 1600, 2.5), v(69.3), .06); [key(x, .025) for x in np.arange(71.3, 73.5, .08)]
[step(v(74.3 + .19 * i), .05) for i in range(11)]; put(tone(2093, .5, 6, (1, .4, .3)), v(75.4), .025); paper(v(77.4), .07); paper(v(79.0), .07); thud(v(79.95), .09)
put(tone(150, .4, 7, (1, .5, .3)), v(80.9), .03); [key(x, .025) for x in np.arange(83.5, 85.0, .08)]; [put(tone(700 + 60 * i, .15, 18), v(x), .03) for i, x in enumerate((85.8, 90.25, 91.1))]
ping(93.0); paper(v(96.6), .05); note(99.65, .07); cloth(100.5, .03)
[key(x, .012) for x in np.arange(101.4, 103.1, .09)]; paper(v(103.3), .1); thud(v(103.8), .07); note(107.35, .06); thud(v(110.3), .03)
put(tone(150, .4, 7, (1, .5, .3)), v(111.3), .03); put(hiss(.45, 1200, 6000, 4), v(113.4), .06); thud(v(113.9), .06)
note(116.95, .05); note(117.9, .06); paper(v(118.95), .08); [key(x, .01) for x in np.arange(120.2, 122.7, .12)]
cloth(124.9, .03); put(hiss(.5, 900, 4200, 3), v(126.3), .05); note(127.85, .1); put(tone(1046, .25, 10), v(128.3), .03); put(tone(1568, .35, 8), v(128.42), .03)
[put(tone(f, .32, 3, (1, .5, .5, .3)), v(131.35 + d), .03) for d in (0, .4) for f in (392, 494)]; put(hiss(2.2, 60, 420, .6) * np.linspace(.3, 1, int(2.2 * SR)), v(131.3), .09)  # the bus leaves

SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(.35, v(9.2), SAD, .5, .026); notes(v(11.8), v(14.9), RISE, .4, .024); notes(v(18.9), v(22.2), RISE, .5, .026); notes(v(29.5), v(31.3), RISE, .3, .026); notes(v(32.5), v(40.6), SAD, .5, .024)
notes(v(42.9), v(55.9), SAD, .6, .026); notes(v(56.2), v(66), RISE, .42, .028); notes(v(66.2), v(80.4), RISE, .36, .028); notes(v(83.4), v(85.5), RISE, .36, .026); notes(v(90.2), v(96.4), RISE, .36, .028); notes(v(96.6), v(101.0), SAD, .5, .024)
notes(v(111.2), v(115.3), SAD, .6, .026); notes(v(115.5), v(119.8), RISE, .6, .026); notes(v(123.2), v(126.0), RISE, .6, .03); notes(v(127.7), v(129.8), RISE, .3, .03); notes(v(131.3), END - .5, RISE, .28, .036)
print('voice %.1f dB, silence after the tape %.1f, silence in the interview %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(41.7), v(42.8)), r(fx + music, v(103.9), v(104.6)), r(music, v(58), v(65))))
finish(fx + music, voice, sys.argv[2])
