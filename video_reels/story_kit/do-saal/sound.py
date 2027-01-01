# Sound for "Do Saal": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
v = lambda x: x + .3
END = 135.2; N = int(44100 * END)
fx, music, rng, voice = start(END, sys.argv[1])
def places(*p): return sum(gate(v(a), v(b), .12) for a, b in p)
# places: the one-room company with its ceiling fan, clean offices, a room at home, the street, the juice shop
den = places((-.3, 7.85), (24.35, 34.45), (35.95, 42.5), (53.6, 63.05), (82.25, 88.15), (90.1, 91.55), (93.1, 98.3), (99.75, 105.2), (107.35, 111.0), (124.45, 127.35), (129.1, 131.8), (133.2, 134.9))
office = places((13.1, 22.35), (34.45, 35.95), (42.5, 51.35), (88.15, 90.1), (91.55, 93.1), (98.3, 99.75), (105.2, 107.35), (118.95, 121.85)); home = places((7.85, 13.1), (64.05, 69.5), (111.0, 118.95)); out = places((22.35, 24.35), (51.35, 53.6), (80.6, 82.25)); street = places((63.05, 64.05), (69.5, 80.6), (121.85, 124.45), (127.35, 129.1), (131.8, 133.2))
T = np.arange(N) / SR
fx += .005 * den * noise(90, 420) * (.65 + .35 * np.sin(2 * np.pi * 2.4 * T)) + .004 * office * noise(100, 300) + .0022 * home * noise(80, 300) + .003 * out * noise(70, 260) + .008 * street * noise(200, 1000)
key = lambda x, vol=.03: put(hiss(.03, 900, 5000, 130), v(x), vol)
cloth = lambda x, vol=.06, d=.3: put(hiss(d, 500, 3200, 9), v(x), vol)
ping = lambda x, vol=.035: (put(tone(1046, .3, 9), v(x), vol), put(tone(1318, .4, 8), v(x) + .11, vol))
beat = lambda x, vol=.16: (put(tone(58, .22, 16, (1, .4)), v(x), vol), put(tone(52, .22, 16, (1, .4)), v(x) + .24, vol * .7))  # a heart
def stamp(x, vol=.3): thud(v(x), vol); put(hiss(.05, 300, 2500, 60), v(x), vol * .5)
def bell(x, d=.42, vol=.05):  # an old telephone: two small bells
    n = int(SR * d); t = np.arange(n) / SR; put((np.sin(2 * np.pi * 1480 * t) + np.sin(2 * np.pi * 1760 * t)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 22 * t))) * np.minimum(1, (d - t) * 9), v(x), vol)
def clunk(x, vol=.08): put(hiss(.03, 500, 2600, 110), v(x), vol); put(tone(210, .08, 30, (1, .5)), v(x) + .01, vol)
def clink(x, vol=.03): put(tone(2300 + 500 * rng.random(), .22, 16, (1, .4)), v(x), vol)

stamp(0.0, .34); cloth(.8, .05, .2); [paper(v(2.6 + .09 * i), .05) for i in range(4)]; paper(v(5.45), .05); paper(v(7.05), .06)
[key(x, .022) for x in (8.2, 8.5, 8.75)]; cloth(9.05, .04, .5); cloth(9.7, .03, .5); cloth(11.5, .05, .3); paper(v(13.3), .05)
[put(tone(2300, .03, 70), v(x), .035) for x in np.arange(17.6, 19.1, .5)]; beat(17.9, .13); beat(18.55, .14); [put(tone(1500, .08, 30), v(x), .03) for x in (20.5, 20.95)]  # a clock he cannot find, then two minutes
[step(v(x), .07) for x in np.arange(22.5, 23.4, .3)]; [put(tone(190, .07, 30, (1, .5)), v(x), .06) for x in (23.95, 24.15)]  # a knock
clunk(26.38, .05); stamp(27.22, .16); cloth(29.8, .05); clunk(32.95); stamp(34.3, .05); clunk(37.9, .04)
[stamp(38.5 + .2857 * i, .11) for i in range(6)]; [paper(v(38.4 + .2 * i), .035) for i in range(7)]; clink(40.9, .03)
paper(v(49.3), .05); thud(v(49.8), .08); [step(v(x), .06) for x in np.arange(51.5, 52.9, .32)]; put(hiss(.35, 200, 900, 6), v(52.95), .05); cloth(54.2, .05); beat(60.0, .13); beat(60.5, .13)
clunk(61.6, .07); clink(61.62, .05); [step(v(x), .06) for x in (62.1, 62.45, 62.8)]
n = int(SR * .95); t = np.arange(n) / SR; put(np.sign(np.sin(2 * np.pi * np.cumsum(38 + 55 * t) / SR)) * np.linspace(.9, .15, n) * .6, v(63.08), .03)  # the bike rides off
[key(x) for x in np.arange(64.15, 65.1, .1)]; ping(65.25, .03)
[put(tone(f, .12, 26, (1, .4)), v(x), .02) for x, f in ((69.7, 900), (70.4, 760))]; [put(tone(700 + 45 * i, .08, 26), v(71.1 + .08 * i), .022) for i in range(8)]
[clink(x) for x in (72.8, 73.4)]; [put(hiss(.06, 1400, 4200, 40), v(x), .05) for x in (74.0, 74.25, 74.5, 74.75)]; put(hiss(.3, 1200, 4000, 8), v(75.38), .08); [put(hiss(.05, 1400, 4200, 45), v(76.35 + .07 * i), .035) for i in range(4)]
[clink(76.5 + .15 * i, .028) for i in range(11)]; [put(tone(f, .22, 12), v(79.45 + .1 * i), .03) for i, f in enumerate((784, 988, 1175))]
[step(v(x), .07) for x in np.arange(80.75, 82.0, .32)]; put(hiss(.35, 200, 900, 6), v(81.8), .05); paper(v(83.55), .1); cloth(83.9, .04)
bell(85.2); bell(85.82, .3); bell(86.25, .4, .035); clunk(87.1, .09); beat(90.15, .12); beat(90.9, .13)
cloth(93.7, .05, .2); beat(94.55, .17); beat(95.2, .19); clunk(97.95, .02); beat(99.9, .15)
put(hiss(.35, 600, 5200, 7), v(103.15), .2); [put(tone(600 + 90 * i, .05, 40), v(103.3 + .06 * i), .02) for i in range(5)]  # the tea
clunk(104.85, .09); thud(v(106.5), .09); put(hiss(.38, 1200, 6500, 5), v(107.82), .16); put(hiss(.2, 1500, 6000, 10), v(108.35), .05); clunk(109.1, .1); thud(v(110.08), .12); clunk(110.1, .05)
ping(111.1, .03); [key(x, .025) for x in np.arange(111.6, 112.6, .11)]; [put(tone(784 + 100 * i, .1, 24), v(114.1 + .09 * i), .02) for i in range(4)]; ping(116.0, .035); paper(v(119.05), .05); paper(v(120.05), .08)
clink(121.95, .03); [put(tone(f, .2, 10, (1, .3)), v(x), .035) for k in (122.5, 123.1, 123.8) for x, f in ((k, 880), (k + .16, 1108), (k + .32, 880))]; clunk(124.4, .03)
[put(tone(f, .09, 18, (1, .4)), v(131.9 + .13 * i), .03) for i, f in enumerate((420, 380, 430, 370, 400))]; cloth(132.6, .05); put(tone(880, .15, 20), v(132.85), .02)

SAD = (0, 3, 7, 12, 10, 7, 3, 2); SPY = (0, 1, 7, 6, 0, 8, 7, 3)
notes(v(.6), v(7.6), SPY, .28, .026); notes(v(8.0), v(13.0), SAD, .5, .026); notes(v(13.3), v(17.4), SPY, .4, .02); notes(v(19.2), v(28.1), SPY, .33, .024); notes(v(31.4), v(42.3), SPY, .25, .026)
notes(v(42.7), v(51.0), RISE, .35, .026); notes(v(51.5), v(59.6), SAD, .5, .026); notes(v(61.0), v(64.0), SAD, .45, .024); notes(v(64.2), v(80.5), RISE, .3, .03); notes(v(80.8), v(85.0), SPY, .5, .024)
notes(v(88.3), v(94.3), SPY, .5, .016); notes(v(104.4), v(107.3), SAD, .5, .024); notes(v(107.8), v(121.6), RISE, .4, .03); notes(v(122.0), v(131.8), SPY, .28, .024); notes(v(131.9), END - .4, RISE, .28, .036)
print('voice %.1f dB, silence before Nahi %.1f, before Main Mohit %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(94.5), v(95.9)), r(fx + music, v(99.8), v(100.8)), r(music, v(66), v(76))))
finish(fx + music, voice, sys.argv[2])
