# Adds the silences to the Achaar take (25 Dec 2026). python3 join-achaar.py   (needs numpy, ffmpeg)
import subprocess, os
import numpy as np
A = os.path.dirname(os.path.abspath(__file__)) + '/'
R = 44100
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A + 'achaar-voice.mp3', '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
# (second in the take, silence to add); every one sits inside a natural pause. The film uses the same list
GAPS = [(6.6, .3), (9.0, .5), (22.7, .3), (29.7, .4), (35.7, .5), (38.05, 1), (51.95, .4), (59.3, .5), (61.1, .3), (64.55, .3), (65.47, .3),
        (67.42, 1.1), (72.8, .3), (76.9, .4), (78.25, .4), (80.55, 1), (82.65, .4), (84.8, .3), (86.75, .6)]
out, at = [], 0
for s, g in GAPS:
    i = int(s * R); assert abs(a[i - 200:i + 200]).max() < .02, ('cut inside a word', s, float(abs(a[i - 200:i + 200]).max()))
    out += [a[at:i], np.zeros(int(g * R), 'f4')]; at = i
out = np.concatenate(out + [a[at:]]); print('%.2f s' % (len(out) / R))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', str(R), '-b:a', '192k', A + 'achaar-voice-paused.mp3'], input=out.tobytes(), check=True)
