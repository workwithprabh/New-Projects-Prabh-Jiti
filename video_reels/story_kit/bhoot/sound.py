# Sound for "Bhoot": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
v = lambda x: x + .3
END = 143.6; N = int(44100 * 143.6)
fx, music, rng, voice = start(END, sys.argv[1])
def places(*p): return sum(gate(v(a), v(b), .12) for a, b in p)
# places: a low wind in the ghost house, a big open room in the mall, a clock at home, a fan behind the scenes
ghost = places((-.3, 2.64), (9.1, 10.95), (26.3, 28.35), (48.1, 56.6), (71.0, 89.55), (91.9, 94.6), (119.98, 120.78)); mall = places((5.0, 7.45), (33.55, 38.9), (61.45, 71.0), (94.6, 96.25))
inside = places((2.64, 5.0), (7.45, 9.1), (10.95, 14.1), (38.9, 48.1), (56.6, 61.45), (98.5, 111.6)); hall = places((14.1, 22.4), (96.25, 98.5), (111.6, 119.98), (120.78, 132.05), (133.35, 136.75)); late = places((136.75, 143.2)); office = places((22.4, 26.3), (28.35, 33.55))
wind = noise(140, 420) * (.6 + .4 * np.sin(np.arange(N) / SR * 1.3))
fx += .0075 * ghost * wind + .009 * mall * noise(220, 1100) + .0022 * inside * noise(80, 300) + .0025 * (hall + late) * noise(60, 260) + .004 * office * noise(100, 300) + .012 * places((89.55, 91.9)) * noise(300, 900)
for x in np.arange(v(-.3), END, 1.0):
    if (hall + late)[int(x * SR)] > .5: put(tone(2300, .03, 70), x, .012)  # the clock
key = lambda x, vol=.03: put(hiss(.03, 900, 5000, 130), v(x), vol)
cloth = lambda x, vol=.06, d=.3: put(hiss(d, 500, 3200, 9), v(x), vol)
ping = lambda x, vol=.035: (put(tone(1046, .3, 9), v(x), vol), put(tone(1318, .4, 8), v(x) + .11, vol))
whoosh = lambda x, vol=.16, d=.45: put(hiss(d, 300, 2600, 4) * np.hanning(int(SR * d)) * 2, v(x), vol)
beat = lambda x, vol=.16: (put(tone(58, .22, 16, (1, .4)), v(x), vol), put(tone(52, .22, 16, (1, .4)), v(x) + .24, vol * .7))  # a heart
def spook(x, vol=.05, d=.9):  # a silly ghost: a tone that slides up and down
    n = int(SR * d); t = np.arange(n) / SR; f = 420 + 160 * np.sin(np.pi * t / d); put(np.sin(2 * np.pi * np.cumsum(f) / SR + 2 * np.sin(2 * np.pi * 6 * t)) * np.hanning(n), v(x), vol)
def babble(a, b, vol):
    for x in np.arange(a, b, .11): put(tone(200 + 260 * rng.random(), .09, 20, (1, .6, .4, .3)), v(x) + .05 * rng.random(), vol * (.4 + .6 * rng.random()))

whoosh(-.28, .2); spook(-.2, .07, 1.0); thud(.3, .22); cloth(.75); [put(hiss(.06, 1500, 7000, 60), v(x), .07) for x in (1.95, 2.0, 2.15, 2.35)]  # the samosa
[key(x) for x in np.arange(2.9, 4.0, .1)]; ping(4.05, .025)
babble(5.0, 7.4, .012); [step(v(x), .05) for x in np.arange(5.1, 7.4, .5)]; thud(v(7.47), .08); spook(9.75, .04, .6)
[put(tone(330, .12, 20, (1, .5)), v(11.0 + .144 * i), .025) for i in range(9)]  # no answer, no answer
[put(tone(1900 + 200 * (i % 2), .12, 28, (1, .5)), v(x), .03) for i, x in enumerate((14.3, 14.9, 15.6, 16.9, 18.9, 21.9))]  # plates
[put(hiss(.03, 400, 1800, 120), v(x), .035) for x in np.arange(22.5, 23.6, .09)]; [put(hiss(.03, 400, 1800, 120), v(x), .03) for x in np.arange(28.6, 31.3, .09)]  # his shoes on the floor
whoosh(26.45, .12); spook(26.6, .05, .8); beat(30.0, .12); beat(31.45, .14); cloth(32.9, .03)
[put(tone(f, .09, 18, (1, .4)), v(33.6 + .13 * i), .035) for i, f in enumerate((700, 880, 760, 940, 820, 980, 700, 900))]  # the child laughs
babble(34.9, 36.9, .006); thud(v(37.1), .14); [key(x, .025) for x in np.arange(38.95, 40.1, .11)]; ping(40.25, .03); put(tone(988, .4, 7), v(42.3), .022); put(tone(988, .4, 7), v(46.35), .022)
[step(v(x), .07) for x in np.arange(50.9, 53.0, .36)]; put(tone(620, .25, 8, (1, .5, .3)), v(53.5), .05); [(cloth(54.67 + .72 * i, .09, .16), thud(v(54.85 + .72 * i), .1)) for i in range(3)]
[key(x) for x in np.arange(56.7, 57.9, .1)]; [put(tone(700 + 45 * i, .08, 26), v(58.5 + .11 * i), .025) for i in range(10)]; [paper(v(60.15 + .2 * i), .03) for i in range(4)]; ping(60.95, .04)
babble(61.5, 63.6, .008); babble(63.7, 69.8, .02); [put(tone(880, .3, 9, (1, .3)), v(x), .02) for x in (64.4, 66.2)]
beat(69.9, .2); beat(70.55, .22); whoosh(71.05, .07, .3); whoosh(71.5, .07, .3); cloth(71.95, .07)
[step(v(x), .08) for x in (72.9, 73.3, 73.75, 74.2, 74.7, 75.05)]; cloth(77.45, .03); cloth(78.7, .05, .7); cloth(80.05, .1, .2); thud(v(80.22), .2)
[beat(x, .17) for x in (80.95, 81.75, 82.6, 83.4)]; [step(v(x), .06) for x in np.arange(88.0, 89.5, .5)]; [step(v(x), .05) for x in np.arange(89.6, 91.8, .42)]; [put(tone(2300 + 300 * (i % 2), .1, 26, (1, .3)), v(x), .018) for i, x in enumerate((89.8, 90.0, 90.7, 91.2, 91.4))]  # birds
babble(94.65, 96.2, .022); [put(tone(f, .5, 6, (1, .3)), v(94.75 + .1 * i), .04) for i, f in enumerate((784, 988, 1175))]; [put(tone(1900 + 200 * (i % 2), .12, 28, (1, .5)), v(x), .025) for i, x in enumerate((96.6, 97.3, 98.1))]
[key(x, .025) for x in np.arange(98.75, 99.8, .1)]; ping(100.35, .025); beat(101.8, .12); beat(102.5, .12); cloth(103.5, .1, .4); [put(tone(f, .2, 12), v(104.95 + .2 * i), .03) for i, f in enumerate((784, 988, 1175))]; cloth(106.2, .1, .4)
ping(108.05); [put(hiss(.02, 800, 3000, 150), v(x), .025) for x in np.arange(113.7, 115.3, .1)]; cloth(115.85, .1, .2); thud(v(116.1), .18)
beat(119.35, .2); beat(120.1, .22); beat(123.55, .18); put(hiss(.5, 200, 1500, 5), v(130.15), .1); thud(v(130.1), .08); [step(v(x), .1) for x in np.arange(131.95, 133.3, .24)]
put(tone(880, .25, 12), v(133.6), .02); put(tone(160, .7, 5, (1, .6, .4, .3)) * np.linspace(1, .5, int(SR * .7)), v(136.72), .1); thud(v(136.74), .14)  # the power goes
cloth(139.45, .05); cloth(140.3, .09, .2); thud(v(140.5), .14)

SAD = (0, 3, 7, 12, 10, 7, 3, 2); SPY = (0, 1, 7, 6, 0, 8, 7, 3)
notes(v(2.7), v(8.9), SPY, .3, .026); notes(v(11.1), v(13.6), SAD, .5, .026); notes(v(14.2), v(21.0), SAD, .5, .022); notes(v(22.5), v(28.3), SPY, .35, .022); notes(v(33.7), v(38.6), SPY, .28, .026)
notes(v(39.1), v(47.9), RISE, .4, .03); notes(v(48.3), v(56.4), SPY, .3, .026); notes(v(56.7), v(69.4), RISE, .28, .03); notes(v(73.0), v(79.6), SPY, .5, .022)
notes(v(84.6), v(94.2), RISE, .6, .032); notes(v(94.8), v(99.9), RISE, .35, .026); notes(v(100.4), v(102.9), SAD, .5, .022); notes(v(103.2), v(111.3), RISE, .35, .028); notes(v(112.0), v(115.5), SAD, .5, .024)
notes(v(121.0), v(123.4), SAD, .6, .022); notes(v(127.4), v(135.0), RISE, .5, .034); notes(v(140.9), END - .5, RISE, .28, .036)
print('voice %.1f dB, silence after the grip %.1f, after Bas %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(81.2), v(82)), r(fx + music, v(119.3), v(120.7)), r(music, v(58), v(66))))
finish(fx + music, voice, sys.argv[2])
