# Joins the approved Recorded Call take with the new lines (24 Dec 2026). python3 join-recorded-call.py   (needs numpy, ffmpeg)
import subprocess, os
import numpy as np
A = os.path.dirname(os.path.abspath(__file__)) + '/'
R = 44100
read = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A + p, '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
SRC = {'old': read('recorded-call-voice.mp3'), 'new': read('recorded-call-new-lines.mp3') * 10 ** (-1 / 20),
       'name': read('new-name-lines.mp3') * 10 ** (-1 / 20)}  # these takes are 1 dB louder. 'name': the new brand name, Jiti AI Academy (25 Dec)
# (source, from, to) in seconds; every cut is inside a natural pause. ('pause', seconds)
EDL = [('old', 0, 52.2), ('pause', .6), ('old', 52.2, 71.45), ('new', 3.92, 6.8), ('name', 3.0, 6.7), ('new', 10.5, 18.8), ('pause', .3), ('old', 74.7, 87.93),
       ('pause', .3), ('new', 24.7, 30.15), ('pause', .5), ('new', 30.15, 35.66), ('old', 103.25, 109), ('pause', 1), ('old', 109, len(SRC['old']) / R)]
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
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', str(R), '-b:a', '192k', A + 'recorded-call-voice-v2.mp3'], input=np.concatenate(out).tobytes(), check=True)
