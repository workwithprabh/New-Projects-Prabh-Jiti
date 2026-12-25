# Adds the silences to the "Teen phone" ad take (25 Dec 2026). python3 join-teen-phone.py   (needs numpy, ffmpeg)
import subprocess, os
import numpy as np
A = os.path.dirname(os.path.abspath(__file__)) + '/'
R = 44100
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A + 'teen-phone-voice.mp3', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
# (second in the take, silence to add); every one sits inside a natural pause. The film uses the same list
GAPS = [(2.72, .15), (4.35, .2), (9.43, .1), (12.72, .3), (15.8, .4), (19.92, .4), (20.62, 1.3), (22.97, .3), (24.7, .2), (27.45, .25), (28.7, .25), (31.38, .25),
        (34.56, .6), (36.63, .5), (37.52, .7), (40.95, .1)]
out, at = [], 0
for s, g in GAPS:
    i = int(s * R); assert abs(a[i - 200:i + 200]).max() < .02, ('cut inside a word', s, float(abs(a[i - 200:i + 200]).max()))
    out += [a[at:i], np.zeros(int(g * R), 'f4')]; at = i
out = np.concatenate(out + [a[at:]]); print('%.2f s' % (len(out) / R))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', str(R), '-b:a', '192k', A + 'teen-phone-voice-paused.mp3'], input=out.tobytes(), check=True)
