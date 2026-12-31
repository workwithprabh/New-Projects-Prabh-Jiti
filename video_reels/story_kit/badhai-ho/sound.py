# Sound for "Badhai Ho Sonu": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
v = retime(Path(__file__).with_name('later.js'))  # old voice second to film second; new lines live at 200 and later, as in film.js
END = 134.5
fx, music, rng, voice = start(END, sys.argv[1])

# places: the lane, two rooms, an office, a night. Nothing at all after the interviewer's question and while Papa reads
lane = sum(gate(v(a), v(b)) for a, b in ((-.3, 7.9), (17.5, 20.8), (44.4, 47.4), (51.9, 75.9), (93.5, 95.1), (98.5, 101.1), (118.2, 133.2))); room = gate(v(8.0), v(12.3)) + gate(v(15.5), v(17.4)) + gate(v(21), v(44.3))
office = sum(gate(v(a), v(b)) for a, b in ((75.95, 80.1), (81.6, 88.4), (97.5, 98.5), (101.2, 103), (105.7, 108.7))); night = gate(v(47.5), v(51.8)) + gate(v(95.15), v(97.4))
fx += .006 * lane * noise(80, 420) + .004 * room * noise(60, 260) + .007 * office * noise(60, 240) + .003 * night * noise(60, 200)
for x in list(np.arange(v(47.9), v(51.6), 1.15)) + [v(95.4), v(96.5)]: [put(tone(4100, .035, 40), x + .06 * i, .006) for i in range(3)]  # a cricket
for x in (1.2, 52.6, 53.3, 65.2, 119.0, 126.2, 132.6): [put(tone(f, .06, 30), v(x) + .09 * i, .012) for i, f in enumerate((3300, 3900, 3500))]  # a sparrow
key = lambda x, vol=.05: put(hiss(.03, 900, 5000, 130), x, vol)
cloth = lambda x, vol=.05, d=.3: put(hiss(d, 500, 3200, 10), x, vol)
def claps(a, b, vol=.05):  # many hands
    for x in np.arange(a, b, .06): put(hiss(.05, 700, 3500, 70), x + .04 * rng.random(), vol * (.4 + .6 * rng.random()))
def horn(x, f, d, vol): put(np.clip(3 * tone(f, d, .6, (1, .8, .7, .5)), -1, 1) * np.clip(np.linspace(0, 12, int(d * SR)), 0, 1)[:len(tone(f, d, .6))], x, vol)
def drum(x, vol=.12): thud(x, vol); put(tone(180, .16, 16, (1, .5)), x + .02, vol * .5)

cloth(.02, .12, .35); thud(.16, .16); cloth(.42, .06, .4); cloth(.75, .04, .5)  # the banner falls open
claps(v(2.55), v(5.15)); [drum(v(2.6) + .33 * i, .1) for i in range(8)]
thud(v(5.2), .08)
for i in range(2): put(tone(425, .3, 3), v(8.05) + .4 * i, .03)  # it rings
put(noise(60, 500)[:int(2.2 * SR)] * np.hanning(int(2.2 * SR)), v(12.4), .05); horn(v(12.45), 349, .32, .035); horn(v(13.9), 415, .4, .06); horn(v(14.3), 311, .25, .03)
put(hiss(.75, 300, 2200, 1.2), v(14.62), .07); claps(v(14.9), v(15.45), .03)
cloth(v(16.55), .05); put(hiss(.1, 300, 1600, 30), v(17.17), .12); thud(v(17.17), .06)  # the laddoo
for i in range(6): put(hiss(.06, 500, 2200, 40), v(17.7) + .47 * i, .03)
paper(v(20.95), .06); put(hiss(.7, 1200, 5000, 1.5), v(21.9), .05); [put(tone(520 + 60 * i, .07, 26), v(22.95) + .09 * i, .035) for i in range(5)]; thud(v(23.4), .1)
cloth(v(200.15), .04); cloth(v(200.6), .03); put(tone(660, .25, 9), v(203.05), .03); key(v(213.35), .04); put(tone(880, .3, 9), v(213.4), .03); put(tone(1175, .3, 9), v(214.65), .03)
[key(x, .03) for x in np.arange(v(36.6), v(38.4), .15)]; put(tone(1320, .1, 18), v(38.95), .035); [key(x, .02) for x in np.arange(v(40.5), v(43.1), .07)]
cloth(v(45.45), .04); [put(hiss(.05, 900, 3000, 40), v(45.9) + .26 * i, .03) for i in range(5)]  # he scratches his head
[step(v(x), .09) for x in (47.75, 48.2, 48.65, 49.1)]; put(tone(140, .1, 20, (1, .5)), v(49.35), .06); [put(tone(210 + 14 * i, .08, 26, (1, .5)), v(49.5) + .24 * i, .06) for i in range(6)]
[step(v(x), .06) for x in (52.0, 52.45, 52.9)]
[put(tone(740, .12, 16), v(x), .04) for x in (54.4, 58.0, 60.6, 64.5)]  # a new day
paper(v(56.0), .08); paper(v(56.75), .06); cloth(v(59.35), .05); put(tone(950, .5, 7, (1, .6, .5)), v(61.1), .035); put(hiss(.75, 1500, 6500, 2), v(62.6), .07)
cloth(v(65.4), .04); key(v(67.0), .12); put(hiss(.08, 1200, 6000, 40), v(67.06), .07)
cloth(v(73.05), .04)
thud(v(75.98), .08); [key(x, .012) for x in np.arange(v(76.2), v(77.0), .13)]
for x in np.arange(v(80.3), v(81.5), .5): put(tone(2200, .03, 60), x, .03)  # the clock
cloth(v(81.85), .06); put(tone(1046, .12, 14), v(82.95), .03); thud(v(84.2), .05)
put(hiss(.5, 1200, 5200, 3), v(87.8), .045)  # two fingers
put(tone(98, 1.6, 2, (1, .5, .3)), v(88.75), .09)
for a, b in ((95.25, 95.95), (96.05, 96.85), (96.95, 97.2)): [put(hiss(.05, 1800, 6500, 40), v(x), .035 * (.5 + .5 * rng.random())) for x in np.arange(a, b, .07)]  # the pen
[thud(v(x), .09) for x in (98.5, 99.05, 99.6, 100.2)]
key(v(106.15), .09); thud(v(106.17), .07); put(tone(784, .4, 7, (1, .3)), v(106.55), .03)
[step(v(x), .05) for x in (108.9, 109.35)]
key(v(111.75), .07); key(v(112.15), .05)  # the arms of the glasses
cloth(v(117.3), .06); [step(v(x), .06) for x in (117.35, 117.8, 118.2, 118.6, 119.05)]
put(tone(784, 1.0, 3, (1, .3)), v(120.65), .04); put(tone(1175, 1.2, 3, (1, .3)), v(120.8), .03)
[step(v(x), .07) for x in (125.5, 125.95, 126.4, 126.85, 129.7, 130.15, 130.6, 131.05)]; cloth(v(127.35), .05)
for i, f in enumerate((784, 988, 1175)): put(tone(f, .6, 5), v(132.0) + .09 * i, .04)

SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(.05, v(2.4), RISE, .3, .035); notes(v(5.6), v(7.8), SAD, .5, .03); notes(v(8.2), v(12.2), RISE, .5, .028); notes(v(15.6), v(20.7), RISE, .34, .036); notes(v(200.1), v(33.6), RISE, .5, .028); notes(v(36.6), v(44.2), RISE, .5, .026)
notes(v(47.7), v(51.7), SAD, .6, .03); notes(v(52.1), v(64.2), RISE, .34, .034); notes(v(64.6), v(67.6), RISE, .3, .036); notes(v(68.0), v(75.6), SAD, .6, .032)
notes(v(89.0), v(97.3), SAD, .6, .034); notes(v(98.5), v(101.1), RISE, .27, .04); notes(v(106.6), v(111.3), SAD, .7, .03); notes(v(117.0), v(124.2), RISE, .6, .034); notes(v(124.5), v(129.6), RISE, .5, .03); notes(v(131.2), END - .3, RISE, .3, .046)
music *= gate(0, END, 1)
print('voice %.1f dB, silence in the interview %.1f, silence while he reads %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(80.4), v(81.4)), r(fx + music, v(112.6), v(113.7)), r(music, v(55), v(62))))
finish(fx + music, voice, sys.argv[2])
