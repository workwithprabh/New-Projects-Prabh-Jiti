"""Kabir's two sung lines on one tune (31 Dec 2026): python3 sing.py. Needs praat-parselmouth, numpy, ffmpeg.
The take spoke them on two different tunes, so "We are pleased to..." was not heard as the same song. Tune: Happy Birthday (public domain), first line.
Writes sauvi-kabir-sung.mp3: the take unchanged, then both lines sung; prints where they start and end."""
import subprocess
from pathlib import Path
import numpy as np, parselmouth
from parselmouth.praat import call
A = Path(__file__).parent; R = 44100
G, H, C, B = 165, 185, 220, 208   # so, la, do, ti, near the boy's speaking pitch
# (from, to in the take, new length, note)
LINES = [
    [(4.34, 4.62, .30, G), (4.62, 4.78, .20, G), (4.78, 4.89, .11, H), (4.89, 5.03, .32, H), (5.03, 5.24, .13, G), (5.24, 5.42, .42, G), (5.42, 5.57, .22, C), (5.57, 5.70, .13, C), (5.70, 6.03, .36, C), (6.03, 6.70, .95, B)],
    [(8.31, 8.42, .30, G), (8.42, 8.53, .20, G), (8.53, 8.77, .19, H), (8.77, 9.00, .36, H), (9.00, 9.16, .13, H), (9.16, 9.29, .11, G), (9.29, 9.60, .62, G)]]
take = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(A / 'sauvi-kabir.mp3'), '-ac', '1', '-ar', str(R), '-f', 'f64le', '-'], capture_output=True, check=True).stdout, 'f8')
snd = parselmouth.Sound(take, R); out = [take, np.zeros(R // 2)]; at = len(take) + R // 2
for notes in LINES:
    a, b = notes[0][0] - .04, notes[-1][1] + .06
    x = snd.extract_part(a, b, preserve_times=False); m = call(x, 'To Manipulation', .005, 75, 400)
    p = call('Create PitchTier', 'p', 0, x.duration); d = call('Create DurationTier', 'd', 0, x.duration); prev = None
    for s, e, new, f in notes:
        s, e = s - a, e - a; call(d, 'Add point', s + .001, new / (e - s)); call(d, 'Add point', e - .001, new / (e - s))
        for t in np.arange(s, e, .004):   # 25 ms glide into the note, a little vibrato on the long ones
            k = min(1, (t - s) / (e - s) * new / .025); v = 1 + (.012 * np.sin(2 * np.pi * 5.5 * (t - s) / (e - s) * new) if new > .5 else 0)
            call(p, 'Add point', t, (f * k + (prev or f) * (1 - k)) * v)
        prev = f
    call([m, p], 'Replace pitch tier'); call([m, d], 'Replace duration tier')
    y = call(m, 'Get resynthesis (overlap-add)').values[0]; n = int(.02 * R); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n)
    print(f'{at / R:.2f} to {(at + len(y)) / R:.2f}'); out += [y, np.zeros(R // 2)]; at += len(y) + R // 2
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(R), '-ac', '1', '-i', '-', '-b:a', '192k', str(A / 'sauvi-kabir-sung.mp3')], input=np.concatenate(out).tobytes(), check=True)
