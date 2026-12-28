# Adds the silences to the Gate Number Do take (25 Dec 2026). python3 join-gate.py   (needs numpy, ffmpeg)
import subprocess, os
import numpy as np
A = os.path.dirname(os.path.abspath(__file__)) + '/'
R = 44100
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A + 'gate-voice.mp3', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
# (second in the take, silence to add); every one sits inside a natural pause. The film uses the same list
GAPS = [(3.3, .5), (5.8, .4), (10.77, .3), (14.05, .2), (16.6, .4), (24.37, .3), (29.0, .5), (35.92, .3), (37.46, .8), (41.2, .3), (43.1, .4), (47.47, .4),
        (49.42, 1.6), (53.1, .8), (57.54, .3), (60.0, .8), (63.95, .3), (68.41, .4), (75.38, .5), (77.07, .7), (79.62, .4), (83.68, .3), (84.47, .5), (87.4, .3),
        (89.59, .6), (92.84, .4), (94.14, .9), (95.32, .3)]
out, at = [], 0
for s, g in GAPS:
    i = int(s * R); assert abs(a[i - 200:i + 200]).max() < .02, ('cut inside a word', s, float(abs(a[i - 200:i + 200]).max()))
    out += [a[at:i], np.zeros(int(g * R), 'f4')]; at = i
out = np.concatenate(out + [a[at:]]); print('%.2f s' % (len(out) / R))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', str(R), '-b:a', '192k', A + 'gate-voice-paused.mp3'], input=out.tobytes(), check=True)
