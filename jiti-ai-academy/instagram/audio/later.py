"""The academy named later (31 Dec 2026): new lines go into the finished voices, cut only inside silences, so every approved line stays as it was.

python3 later.py dadi badhai-ho biodata   writes <film>-later-voice.mp3, <film>-later-map.json and ../../../video_reels/story_kit/<film>/later.js
later.js = [[from, to], ...] in play order, in seconds of the OLD voice; new lines live at 200 and later. film.js and sound.py keep the old times and read this list.
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
A = Path(__file__).parent; R = 44100; KIT = A / '../../../video_reels/story_kit'
# new part: (start on the 200 scale, [(who, take, from, to, silence before, level, words)], silence after)
FILMS = {
    'dadi': (1, [(0, 22.6), (200, [('N', 'narrator', .05, 3.4, .25, 1, 'Class mein, Kavya ke ad sabko pasand aate the.')], .2), (30.3, 58.2),
                 (210, [('Kavya', 'kavya', 2.74, 9.7, .2, .9, '"Dadi, main Jiti AI Academy mein seekhti hoon, jahan digital marketing AI ke saath sikhayi jaati hai."')], .2), (59.35, 134)]),
    'badhai-ho': (1.05, [(0, 24.0), (200, [('N', 'narrator', 4.76, 8.72, .3, 1, 'Ravivaar ko, digital marketing ki class mein, mock interview hua.')], .2), (31.95, 77.02),
                         (210, [('Interviewer', 'interviewer', .06, 2.45, .25, 1, '"Digital marketing kahan seekh rahe hain?"'), ('Sonu', 'sonu', 2.86, 5.75, .3, 1, '"Jiti AI Academy mein, sir. AI ke saath."')], .4), (78.26, 134)]),
    'biodata': (1.05, [(0, 20.4), (200, [('N', 'narrator', 10.0, 12.05, .25, 1, 'Komal digital marketing seekhti thi.')], .1), (26.15, 52.22),
                       (210, [('N', 'narrator', 13.31, 15.35, .3, 1, 'Ek din, usne kuch aur poochha.'), ('Ladka', 'ladka', 2.39, 4.5, .25, 1, '"Yeh ad kisne banaya?"'),
                              ('Komal', 'komal', 3.1, 8.96, .35, 1, '"Maine. Jiti AI Academy mein seekh rahi hoon. Digital marketing, AI ke saath."')], .3), (52.22, 140)]),
}
PITCH = {'ladka': ',apad=pad_dur=0.3,rubberband=pitch=.88:formant=preserved,atrim=0:2.01'}  # as deep as his first "Order ready hai?"
read = lambda f, af='anull': np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(A / f), '-ac', '1', '-ar', str(R), '-af', af, '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
loud = lambda y: np.sqrt(np.mean(y[np.abs(y) > .02] ** 2))


def fade(y, k=300):
    y = y.copy(); y[:k] *= np.linspace(0, 1, k); y[-k:] *= np.linspace(1, 0, k); return y


def main(film):
    speed, parts = FILMS[film]; old = read(f'{film}-voice.mp3'); rows = json.loads((A / f'{film}-map.json').read_text()); aim = loud(np.concatenate([old[int(a * R):int(b * R)] for a, b, who, *_ in rows if who == 'N']))
    out, pieces, where, at = [], [], [], 0
    for p in parts:
        if len(p) == 2:
            a, b = p[0], min(p[1], len(old) / R); y = old[round(a * R):round(b * R)]
            for t in (a, b):
                q = old[max(0, round((t - .02) * R)):round((t + .02) * R)]; assert t in (0, len(old) / R) or np.abs(q).max() < .02, (film, t, 'is not silent', np.abs(q).max())
            where += [[round(at + r[0] - a, 3), round(at + r[1] - a, 3), *r[2:]] for r in rows if a <= r[0] and r[1] <= b]
            y = fade(y); start = a
        else:
            start, lines, tail = p; bits, t = [], 0
            for who, take, a, b, gap, level, words in lines:
                x = read(f'later-{take}.mp3', f'atrim={a}:{b},asetpts=PTS-STARTPTS,atempo={speed}' + PITCH.get(take, '')); x = fade(x * min(aim / loud(x) * level, .9 / np.abs(x).max()), 700)
                t += gap; print(f'  {film} {who}: {start + t:.2f} to {start + t + len(x) / R:.2f} on the 200 scale (take second s is at {start + t:.2f} + (s - {a}) / {speed}), film {at + t + .3:.1f} s')
                where.append([round(at + t, 3), round(at + t + len(x) / R, 3), who, a, words]); bits += [np.zeros(round(gap * R), 'f4'), x]; t += len(x) / R
            y = np.concatenate([*bits, np.zeros(round(tail * R), 'f4')])
        out.append(y); pieces.append([start, round(start + len(y) / R, 4)]); at += len(y) / R
    assert all(p[1] <= q[0] for p, q in zip(where, where[1:])), 'lines overlap'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-b:a', '192k', str(A / f'{film}-later-voice.mp3')], input=np.concatenate(out).astype('f4').tobytes(), check=True)
    (A / f'{film}-later-map.json').write_text('[\n' + ',\n'.join(json.dumps(w, ensure_ascii=False) for w in where) + '\n]\n')
    (KIT / film / 'later.js').write_text(f'export default {json.dumps(pieces)};\n'); print(f'{film}: {at:.2f} s, was {len(old) / R:.2f}', pieces)


for film in sys.argv[1:] or FILMS:
    main(film)
