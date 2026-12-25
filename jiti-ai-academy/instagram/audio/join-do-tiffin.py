# Joins the approved Do Tiffin take with the new lines (24 Dec 2026). python3 join-do-tiffin.py   (needs numpy, ffmpeg)
import subprocess, os
import numpy as np
A = os.path.dirname(os.path.abspath(__file__)) + '/'
R = 44100
read = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A + p, '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
SRC = {'old': read('do-tiffin-voice.mp3'), 'new': read('do-tiffin-new-lines.mp3'),
       'jeeti': read('do-tiffin-new-lines-2.mp3')}  # same lines, the name written "Jeeti's" so it is spoken right
SRC['name'] = read('new-name-lines.mp3') * 10 ** (-.4 / 20)  # the new brand name, Jiti AI Academy (25 Dec)
# (source, from, to) in seconds; every cut is inside a natural pause. ('pause', seconds)
EDL = [('old', 0, 58.6), ('pause', .9), ('old', 58.6, 60), ('pause', .9), ('old', 60, 79.36),
       ('jeeti', 5.06, 8.6), ('name', 12.01, 13.87), ('pause', .2), ('name', 13.87, 15.9), ('pause', .21), ('jeeti', 12.9, 17.71), ('old', 82.13, 102.4), ('pause', .55), ('old', 112, 123.83),
       ('new', 34.35, 39.45), ('pause', .9), ('old', 123.95, 126.58)]
out, at = [], 0
for e in EDL:
    if e[0] == 'pause':
        x = np.zeros(int(e[1] * R), 'f4')
    else:
        x = SRC[e[0]][int(e[1] * R):int(e[2] * R)].copy()
        assert max(abs(x[:200]).max(), abs(x[-200:]).max()) < .02, ('cut inside a word', e)
        n = 400; x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    print('%7.2f  %s' % (at, e)); out.append(x); at += len(x) / R
print('%7.2f  end' % at)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', str(R), '-b:a', '192k', A + 'do-tiffin-voice-v2.mp3'], input=np.concatenate(out).tobytes(), check=True)
