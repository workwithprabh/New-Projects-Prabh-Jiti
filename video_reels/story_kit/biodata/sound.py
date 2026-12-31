# Sound for "Biodata Mein Manager": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
v = retime(Path(__file__).with_name('later.js'))  # old voice second to film second; new lines live at 200 and later, as in film.js
END = 145.8
fx, music, rng, voice = start(END, sys.argv[1])
voice = voice.copy()
for a, b, k in ((19.0, 20.25, 1.55), (79.05, 80.65, 1.3)): voice[int((v(a) - .3) * SR):int((v(b) - .3) * SR)] *= k  # two lines that were too quiet for a phone

# places: the shop, home at night, home by day. Nothing at all while the token turns, and after she says it
shop = sum(gate(v(a), v(b)) for a, b in ((-.3, 12.9), (27.2, 37.7), (41.8, 43.3), (46.5, 76.3), (104.5, 108.9), (110.7, 115.5), (136.3, 138.2))); night = gate(v(13), v(20.3)) + gate(v(118.8), v(130)); day = gate(v(76.4), v(85.4)) + gate(v(87.6), v(97.2)) + gate(v(99.6), v(104.4)) + gate(v(109), v(110.6)) + gate(v(115.6), v(118.6)) + gate(v(130.1), v(136.2))
fx += .006 * shop * noise(80, 420) + .003 * night * noise(60, 200) + .004 * day * noise(60, 300)
for x in (14.2, 16.0, 17.5, 119.5, 122.0, 125.0, 128.6): [put(tone(4100, .035, 40), v(x) + .06 * i, .006) for i in range(3)]  # a cricket
for x in (76.6, 80.7, 99.9, 116.0, 131.3): [put(tone(f, .06, 30), v(x) + .09 * i, .011) for i, f in enumerate((3300, 3900, 3500))]  # a sparrow
key = lambda x, vol=.05: put(hiss(.03, 900, 5000, 130), x, vol)
cloth = lambda x, vol=.05, d=.3: put(hiss(d, 500, 3200, 10), x, vol)
curtain = lambda x, vol=.06: (put(hiss(.45, 900, 4200, 5), x, vol), [put(tone(2600 + 90 * i, .05, 50), x + .05 * i, vol * .18) for i in range(6)])
def coin(x, vol=.05, d=.6): put(tone(2093, d, 9, (1, .55, .3)), x, vol); put(tone(3322, d * .7, 13, (1, .3)), x + .004, vol * .6)  # the token has one sound everywhere
def pen(a, b): [put(hiss(.05, 1800, 6500, 40), v(x), .035 * (.5 + .5 * rng.random())) for x in np.arange(a, b, .07)]

paper(.02, .07); coin(.35, .03); [put(hiss(.07, 1400, 6000, 20), v(x), .05) for x in (1.8, 2.05, 2.3)]  # the red ring
paper(v(3.4), .06); thud(v(4.05), .05); [step(v(x), .07) for x in (4.75, 5.15, 5.55, 5.95, 6.35)]
for x in (6.9, 7.8, 8.65): cloth(v(x), .05); coin(v(x + .25), .03); key(v(x + .2), .06)
coin(v(11.3), .05); coin(v(11.75), .04); cloth(v(12.1), .04)
pen(13.4, 14.7); paper(v(15.2), .04); put(tone(740, .14, 14), v(15.95), .03); put(tone(660, .14, 14), v(17.6), .03); put(tone(880, .12, 16), v(18.0), .03)
put(tone(784, .3, 9), v(200.1), .03); put(tone(1046, .35, 8), v(200.25), .03); put(tone(880, .3, 9), v(26.35), .035)
curtain(v(29.1), .04)
for x in (210.1, 212.05): cloth(v(x), .05)  # the phone goes up, he points
key(v(215.65), .04); put(tone(880, .3, 9), v(215.7), .03); put(tone(1175, .3, 9), v(218.2), .03)
for x in (30.7, 32.35): curtain(v(x), .06); [cloth(v(x + .25 + .13 * i), .035, .12) for i in range(3)]; cloth(v(x + .85), .05)
curtain(v(34.0), .04); cloth(v(36.9), .05)
[put(tone(1046 * 2 ** (i / 12), .2, 12), v(37.9) + .07 * n, .022) for n, i in enumerate((0, 4, 7, 12, 16))]; put(tone(220, .3, 9, (1, .5)), v(40.1), .06); put(tone(208, .35, 8, (1, .5)), v(40.45), .06)
key(v(42.75), .13); put(hiss(.08, 1200, 6000, 40), v(42.81), .08); [key(x, .035) for x in np.arange(v(43.75), v(45.4), .1)]
for x in (46.95, 47.8): cloth(v(x), .07); put(tone(1318, .25, 10), v(x + .05), .03)
for i in range(4): put(tone(659 * 2 ** (2 * i / 12), .16, 14), v(48.42) + .74 * i, .035); [step(v(48.42) + .74 * i + .09 * k, .06) for k in (0, 1)]; thud(v(48.7) + .74 * i, .05)
[put(tone(300 + 24 * (i % 3), .06, 30, (1, .5)), v(53.1) + .13 * i, .035) for i in range(9)]  # the straw
put(tone(740, .14, 14), v(55.0), .03); [step(v(x), .07) for x in (55.05, 55.45, 55.85, 56.2)]; cloth(v(58.7), .06)
thud(v(59.75), .16); put(tone(98, 1.4, 2, (1, .5, .3)), v(59.78), .07); paper(v(61.4), .05)
[cloth(v(x), .07, .2) for x in (63.4, 63.6, 63.8, 64.0)]; thud(v(64.15), .08); coin(v(67.85), .035); coin(v(69.0), .04)
[step(v(x), .06) for x in (70.25, 70.6, 70.95, 71.3)]; coin(v(71.15), .035, .3); cloth(v(71.25), .06)
for n in range(1, 7): coin(v(72.2) + .34 * (n - 1), .03, .25)
thud(v(74.72), .1); put(tone(110, 1.5, 2, (1, .5, .3)), v(74.75), .07)
[step(v(x), .06) for x in (76.4, 76.8, 77.2)]; put(tone(98, .9, 3, (1, .5, .3)), v(78.4), .05)
cloth(v(83.6), .05); cloth(v(84.25), .06)
coin(v(85.42), .13, .9); coin(v(85.62), .06, .5)  # it hits the floor
put(noise(900, 3600)[:int(1.0 * SR)] * np.linspace(1, .4, int(1.0 * SR)), v(85.55), .012)  # it rolls
x, gap = 86.55, .15
while x < 87.36: coin(v(x), .05 * (.5 + .5 * (87.4 - x)), .12); x += gap; gap *= .84  # and turns, faster and faster
coin(v(88.2), .045)
cloth(v(94.95), .03); cloth(v(96.4), .04)
[key(x, .012) for x in np.arange(v(97.3), v(99.5), .5)]  # the clock on the wall
thud(v(104.55), .05); key(v(107.45), .1); put(hiss(.35, 700, 3800, 6), v(107.5), .08); thud(v(107.95), .1)  # the visor
thud(v(109.55), .06); paper(v(111.25), .04); key(v(113.6), .08); put(hiss(.3, 700, 3800, 6), v(113.65), .06); thud(v(113.98), .08); key(v(114.65), .07); thud(v(114.88), .08)
for x in (116.15, 116.25): put(tone(2637, .2, 18, (1, .4)), v(x), .025)
for x in (118.1, 118.2): put(tone(2349, .2, 18, (1, .4)), v(x), .02)
pen(120.35, 120.72); pen(120.76, 121.15); pen(124.85, 125.85); pen(126.0, 127.0); [key(x, .035) for x in np.arange(v(127.6), v(128.9), .07)]; put(tone(1046, .35, 8), v(129.0), .035)
[step(v(x), .06) for x in (130.15, 130.55, 130.95, 131.6)]
coin(v(136.95), .11, 1.1); coin(v(137.12), .045, .5); coin(v(137.35), .02, .4)

SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(.05, v(3.2), RISE, .32, .034); notes(v(3.7), v(12.8), SAD, .55, .028); notes(v(13.2), v(20.3), RISE, .55, .026); notes(v(200.1), v(28.8), RISE, .5, .028); notes(v(29.2), v(36.2), RISE, .44, .028); notes(v(36.6), v(41.4), SAD, .5, .028); notes(v(41.9), v(51.2), RISE, .34, .034)
notes(v(210.2), v(220.6), RISE, .5, .026); notes(v(52.3), v(59.3), RISE, .4, .03); notes(v(61.4), v(67.0), RISE, .26, .036); notes(v(68.8), v(71.6), RISE, .3, .034); notes(v(72.0), v(74.4), SAD, .6, .03); notes(v(76.4), v(85.0), RISE, .5, .028)
notes(v(104.5), v(108.8), RISE, .6, .03); notes(v(109.1), v(115.4), RISE, .42, .034); notes(v(115.7), v(129.8), RISE, .55, .032); notes(v(130.2), END - .4, RISE, .4, .04)
music *= gate(0, END, 1)
print('voice %.1f dB, token alone on the floor %.1f, silence after she says it %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(85.5), v(87.3)), r(fx + music, v(97.5), v(98.2)), r(music, v(44), v(50))))
finish(fx + music, voice, sys.argv[2])
