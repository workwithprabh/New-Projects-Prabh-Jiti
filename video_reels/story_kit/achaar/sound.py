# Sound for "Achaar": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
END = 99.8
fx, music, rng, voice = start(END, sys.argv[1])
GAPS = [(6.6, .3), (9, .5), (22.7, .3), (29.7, .4), (35.7, .5), (38.05, 1), (51.95, .4), (59.3, .5), (61.1, .3), (64.55, .3), (65.47, .3), (67.42, 1.1), (72.8, .3), (76.9, .4), (78.25, .4), (80.55, 1), (82.65, .4), (84.8, .3), (86.75, .6)]
v = lambda x: x + .3 + sum(g for s, g in GAPS if s < x)  # same as film.js
LAST = v(87.83) + .35

# places: an office hum, a kitchen, birds in the morning. Nothing at all when the jar is missing
office = gate(0, v(9.1)) + gate(v(16.75), v(29.7)) + gate(v(76.95), v(80.7)); fx += office * .010 * noise(60, 240) + (1 - np.clip(office, 0, 1)) * .005 * noise(60, 200)
fx += .009 * gate(v(28.5), v(29.7)) * noise(300, 1800)  # the street, through the open window
for a, b in ((v(36), v(37.6)), (v(73), v(76.8))):
    for x in np.arange(a, b, .55): [put(tone(f, .07, 30), x + .08 * i, .012) for i, f in enumerate((2900, 3400, 3100))]
key = lambda x, vol=.05: put(hiss(.03, 900, 5000, 130), x, vol)
def zipper(a, d, up, vol=.1):
    n = int(SR * d); s = np.arange(n) / SR; x = band(rng.standard_normal(n), 1500 if up else 1100, 6500) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 70 * s))); put(x / np.abs(x).max() * np.hanning(n) ** .4, a, vol)
def buzz(x, vol=.075):  # the phone on the table, then a small bell
    for j in (0, .17): put(tone(96, .13, 3, (1, .7, .5, .3)), x + j, vol)
    put(tone(1175, .25, 12, (1, .2)), x, vol * .5); put(tone(1568, .3, 11, (1, .2)), x + .09, vol * .5)
glass = lambda x, vol=.09: (put(tone(2350, .25, 18, (1, .4)), x, vol * .5), thud(x, vol * 1.6))
def lid(x, vol=.1): put(hiss(.12, 1200, 4500, 26), x, vol); put(hiss(.1, 1500, 5000, 30), x + .22, vol * .8)

for x in (1.3, 1.75, 2.2): put(hiss(.13, 300, 2500, 24), v(x), .12)  # the jar goes down into the bag
w = np.arange(int(SR * .9)) / SR / .9; put(band(rng.standard_normal(len(w)), 200, 1500) * np.sin(np.pi * w) ** 3, v(5.7), .1)  # into her eyes
zipper(v(8.35), .55, True)
for x in np.arange(v(9.3), v(13.1), .98): put(hiss(.2, 250, 1400, 14), x, .05)  # Mummy stirs
buzz(v(13.45), .04); buzz(v(14.3), .035)
paper(v(20.65), .06)
for x in (23.7, 24.1, 24.45): put(tone(210, .12, 26, (1, .3)), v(x), .07)  # it drips
for x in (25.75, 26.15, 26.95, 27.35): put(hiss(.17, 1800, 6000, 14)[::-1], v(x), .06)  # they sniff
for i in range(8): key(v(28.35) + i * .065, .09)  # the blind goes up
glass(v(35.45), .05)  # she puts the jar back
key(v(47.4), .05)
for x in (52.3, 53.4, 55.35, 56.2): buzz(v(x))
for x in np.arange(v(61.45), v(64.4), .09): key(x, .022)  # orders go past
for i, x in enumerate(np.linspace(v(65.4), v(67.2), 16)): put(tone(620 + 26 * i, .06, 30), x, .028)  # the counter climbs
put(tone(988, .5, 7, (1, .2)), v(67.2), .06); put(tone(1319, .6, 6, (1, .2)), v(67.2) + .1, .055)
for x in np.arange(v(68.25), v(71.7), .115): key(x, .05 * (.7 + .5 * rng.random()))  # she writes it herself
for x in np.arange(v(72.05), v(72.6), .1): key(x, .05)
glass(v(76.72), .07)
for x in np.arange(v(59.5), v(61.1), .355): glass(x, .035)  # jars leave the table
zipper(v(78.75), .4, False); glass(v(80.12), .15)  # the bag opens, the jar lands
buzz(v(83.3)); put(tone(1319, .4, 9, (1, .2)), v(86.96), .05)
put(tone(1900, .1, 30), LAST + .74, .05); lid(LAST + .8, .11)  # the lid

# soft notes: none in the interviews, none when the jar is missing
SAD = (0, 3, 7, 12, 10, 7, 3, 2)
notes(v(9.3), v(16.4), RISE, .42, .035); notes(v(29.95), v(35.4), SAD, .7, .032); notes(v(40.3), v(51), RISE, .4, .032); notes(v(61.4), v(67.1), RISE, .36, .038); notes(v(67.75), v(72.8), (0, 7, 12, 7), .72, .036); notes(v(73), v(76.8), RISE, .4, .042); notes(v(82.8), END - 1, RISE, .42, .043)
music *= gate(0, END, 1)
print('voice %.1f dB, missing jar %.1f, 240 silence %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(38.0), v(38.0) + .9), r(fx + music, v(67.42) + .1, v(67.42) + 1), r(music, v(61.5), v(67))))
finish(fx + music, voice, sys.argv[2])
