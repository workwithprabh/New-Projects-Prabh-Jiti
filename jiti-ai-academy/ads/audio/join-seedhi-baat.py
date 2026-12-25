# Adds the silences to the "Seedhi baat" ad take (25 Dec 2026). python3 join-seedhi-baat.py   (needs numpy, ffmpeg)
import subprocess, os
import numpy as np
A = os.path.dirname(os.path.abspath(__file__)) + '/'
R = 44100
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A + 'seedhi-baat-voice.mp3', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
# (second in the take, silence to add); every one sits inside a natural pause. The film uses the same list
GAPS = [(1.8, .15), (4.7, .5), (10.3, .35), (15.85, .15), (18.8, .35), (25.15, .1), (27.85, .35), (29.8, .1), (33.4, .1), (35.2, .15), (38.5, .4), (43.3, .15)]
out, at = [], 0
for s, g in GAPS:
    i = int(s * R); assert abs(a[i - 200:i + 200]).max() < .02, ('cut inside a word', s, float(abs(a[i - 200:i + 200]).max()))
    out += [a[at:i], np.zeros(int(g * R), 'f4')]; at = i
out = np.concatenate(out + [a[at:]]); print('%.2f s' % (len(out) / R))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', str(R), '-b:a', '192k', A + 'seedhi-baat-voice-paused.mp3'], input=out.tobytes(), check=True)
