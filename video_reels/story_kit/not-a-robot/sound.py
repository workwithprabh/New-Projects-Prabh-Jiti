# Sound for "I Am Not A Robot": every effect and the few soft notes are made in ../sfx.py and here.
# python3 sound.py <voice.mp3> <out.wav>
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
from sfx import *
v = lambda x: x + .3
END = 131.7; N = int(44100 * END)
fx, music, rng, voice = start(END, sys.argv[1])
def places(*p): return sum(gate(v(a), v(b), .12) for a, b in p)
# places: the night office, the bus, the old man's room, the kitchen, the godown, her home
office = places((-.3, 5.95), (7.75, 15.25), (16.6, 24.75), (26.5, 39.9), (58.2, 63.9), (66.8, 70.15), (71.5, 76.6), (79.05, 80.8), (88.8, 91.15), (101.9, 105.25), (108.65, 110.45)); bus = places((5.95, 7.75), (15.25, 16.6)); bed = places((24.75, 26.5), (105.25, 108.65), (110.45, 112.15)); kitchen = places((63.9, 66.8), (70.15, 71.5), (80.8, 82.65)); godown = places((76.6, 79.05)); home = places((39.9, 41.15), (50.3, 51.9), (53.15, 54.8), (91.15, 101.9), (119.65, 121.05), (125.7, 126.9), (128.85, 131.4))
T = np.arange(N) / SR
fx += .004 * office * noise(90, 320) + .0022 * office * np.sin(2 * np.pi * 100 * T) + .02 * bus * noise(50, 190) + .004 * bed * noise(3000, 5200) * (np.sin(2 * np.pi * 1.6 * T) > .2) + .003 * kitchen * noise(200, 900) + .004 * godown * noise(80, 300) + .0022 * home * noise(80, 300)
key = lambda x, vol=.03: put(hiss(.03, 900, 5000, 130), v(x), vol)
cloth = lambda x, vol=.06, d=.3: put(hiss(d, 500, 3200, 9), v(x), vol)
beat = lambda x, vol=.16: (put(tone(58, .22, 16, (1, .4)), v(x), vol), put(tone(52, .22, 16, (1, .4)), v(x) + .24, vol * .7))  # a heart
ping = lambda x, vol=.035: (put(tone(1046, .3, 9), v(x), vol), put(tone(1318, .4, 8), v(x) + .11, vol))
beat = lambda x, vol=.16: (put(tone(58, .22, 16, (1, .4)), v(x), vol), put(tone(52, .22, 16, (1, .4)), v(x) + .24, vol * .7))  # a heart
pop = lambda x, vol=.035: (put(tone(520, .07, 26), v(x), vol), put(tone(780, .09, 22), v(x) + .05, vol))  # a customer's bubble
bot = lambda x, vol=.03: [put(tone(f, .09, 20, (1, 0, .33)), v(x) + .08 * i, vol) for i, f in enumerate((880, 1175))]  # the robot answers
def types(a, b, vol=.02): [key(x + .03 * rng.random(), vol) for x in np.arange(a, b, .11)]
def clunk(x, vol=.08): put(hiss(.03, 500, 2600, 110), v(x), vol); put(tone(210, .08, 30, (1, .5)), v(x) + .01, vol)
def bird(x, vol=.014):
    n = int(SR * .12); t = np.arange(n) / SR; [put(np.sin(2 * np.pi * (2900 * t + 5200 * t * t)) * np.sin(np.pi * t / .12), v(x) + .17 * i, vol) for i in range(3)]

bot(-.25, .05); cloth(1.3, .05); cloth(2.9, .04, .2); types(3.3, 5.8, .016)
pop(6.1); types(7.7, 8.4); bot(8.5); types(10.0, 14.9, .01); thud(v(12.5), .05); pop(15.4); types(16.6, 18.6); bot(16.9); [step(v(x), .07) for x in (18.8, 19.1, 19.4, 19.65)]
[key(20.32 + .09 * i, .022) for i in range(11)]; put(tone(220, .1, 20), v(20.35), .025); pop(21.75); pop(22.95); pop(23.85); pop(24.9, .03); cloth(27.3, .03)
[key(27.9 + .07 * i, .026) for i in range(10)]; [key(28.8 + .055 * i, .03) for i in range(9)]; types(29.35, 30.8, .024); bot(31.1)
[step(v(x), .06) for x in (31.72, 31.95)]; clunk(34.1, .05); cloth(36.3, .04); cloth(37.0, .05); [put(tone(1500, .03, 70), v(38.3 + .15 * i), .025) for i in range(9)]; thud(v(39.62), .07)
types(40.0, 41.1); ping(41.2, .03); ping(42.5, .025); [put(tone(f, .12, 18), v(x), .025) for f, x in ((392, 45.2), (587, 46.55))]; types(48.4, 49.9, .018)
[put(hiss(.09, 500, 1900, 14), v(52.0 + .13 * i), .035) for i in range(8)]  # the class laughs
put(hiss(.35, 900, 3000, 7), v(56.3), .05); put(tone(784, .25, 10), v(57.0), .03); thud(v(58.3), .09); [put(tone(440 * 2 ** (i / 5), .12, 14, (1, .3)), v(59.45 + .1 * i), .024) for i in range(8)]
bot(60.1, .025); cloth(62.7, .04); pop(64.0); pop(65.2); bot(66.85); bot(68.0); put(tone(196, .4, 7), v(68.1), .04); bot(69.15); pop(70.3, .03); beat(71.3, .09)
put(hiss(.4, 900, 3000, 7), v(71.55), .06); put(hiss(.5, 300, 1500, 5), v(72.95), .1); clunk(73.45, .09); types(73.7, 74.3, .03); bot(74.5); types(74.9, 76.2, .03); bot(75.15)
cloth(77.5, .06, .4); [put(tone(f, .1, 18), v(x), .035) for x in (79.1, 79.55, 80.05) for f in (1046, 1318)]; pop(81.0); beat(82.5, .1); [step(v(x), .07) for x in (83.05, 83.35)]; beat(83.35, .11)
types(83.9, 85.3, .026); bot(84.5, .025); thud(v(86.0), .07); clunk(87.15, .1); ping(87.6, .035)
[put(tone(520 + 40 * i, .07, 26), v(89.0 + .3 * i), .035) for i in range(6)]; buzz = [put(tone(165, .16, 4, (1, .6, .4)), v(88.85) + .22 * i, .03) for i in range(2)]; pop(91.2); pop(93.0); [step(v(x), .06) for x in (94.95, 95.15)]; cloth(100.0, .04)
[put(hiss(.06, 1500, 5000, 40), v(102.75 + .1 * i), .03) for i in range(20)]; ping(105.0, .03); pop(107.3); [key(109.5 + .1 * i, .03) for i in range(9)]; pop(110.55, .04); put(tone(1046, .5, 6), v(111.0), .025)
ping(112.2, .035); ping(115.0, .03); [put(tone(f, .2, 10, (1, .3)), v(116.55 + .1 * i), .03) for i, f in enumerate((659, 784, 1046))]; put(tone(880, .2, 12), v(118.1), .025); types(119.75, 121.0)
put(hiss(.5, 900, 3000, 7), v(121.9), .05); cloth(126.0, .03); cloth(126.95, .05); key(127.6, .12); [put(tone(f, .35, 7, (1, .4)), v(127.75 + .1 * i), .05) for i, f in enumerate((1046, 1568))]
cloth(128.9, .05, .2); cloth(129.9, .07, .3); [bird(x) for x in (120.0, 126.2, 129.9, 130.9)]; ping(130.05, .03)

SAD = (0, 3, 7, 12, 10, 7, 3, 2); SPY = (0, 1, 7, 6, 0, 8, 7, 3)
notes(v(-.2), v(21.9), SPY, .36, .022); notes(v(22.1), v(31.3), SAD, .55, .026); notes(v(32.2), v(39.5), SPY, .4, .022); notes(v(40.0), v(57.8), RISE, .38, .026); notes(v(58.4), v(71.2), SAD, .55, .024)
notes(v(72.7), v(80.7), SPY, .22, .026); notes(v(88.7), v(95.2), SPY, .34, .022); notes(v(95.4), v(105.2), RISE, .4, .024); notes(v(105.5), v(111.8), SAD, .55, .024); notes(v(112.2), v(125.6), RISE, .32, .03); notes(v(127.8), END - .4, RISE, .22, .036)
for a, b, x in ((110.6, 111.3, .6), (28.1, 28.8, .35), (58.4, 59.25, .3)): voice = voice * (1 + x * np.pad(gate(a, b, .03), (0, SR))[:len(voice)])  # quiet lines that matter
print('voice %.1f dB, silence before Nahi %.1f, notes %.1f' % (r(voice, 0, 40), r(fx + music, v(82.6), v(83.8)), r(music, v(113), v(120))))
finish(fx + music, voice, sys.argv[2])
