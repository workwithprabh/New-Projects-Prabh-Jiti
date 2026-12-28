"""Gives the women their own voices (user, 25 Dec 2026: a girl on screen spoke with the narrator's male voice).

python3 cast.py <film>   takes the finished narrator voice, swaps each woman's line for the new take in the same
slot, so captions and pictures keep their times, and writes <film>-cast.mp3. Needs numpy and ffmpeg.
Takes, 25 Dec 2026, eleven_v4, one take each: women-young.mp3 (Reyanshi, UrB5rVw5j9MDZWDZJtOJ, 298 credits),
women-older.mp3 (Devi, diwmCoikrXSjiTKbIHz9, 49 credits).
"""
import subprocess, sys
from pathlib import Path
import numpy as np
A = Path(__file__).parent; R = 44100
Y, O = 'women-young.mp3', 'women-older.mp3'
# film: (voice, [(slot from, slot to in the voice file, take, from, to in the take)])
FILMS = {
    'do-tiffin': ('do-tiffin-voice-v2.mp3', [(28.2, 30.72, O, 0, 3.4)]),
    'teen-phone': ('../../ads/audio/teen-phone-voice-paused.mp3', [(11.25, 13.66, Y, 0, 2.6), (39.46, 42.03, Y, 3.4, 6.1)]),
    'gate': ('gate-voice-paused.mp3', [(57.84, 60.5, Y, 6.85, 9.5)]),
    'recorded-call': ('recorded-call-voice-v2.mp3', [(30.2, 34.36, Y, 10.1, 14.6), (46.5, 48.25, Y, 15.0, 17.3), (112.5, 113.9, Y, 17.45, 19.2)]),
    'achaar': ('achaar-voice-paused.mp3', [(8.55, 10.0, Y, 19.45, 20.6), (33.45, 35.75, Y, 20.9, 23.1), (54.2, 55.5, Y, 23.3, 24.35), (61.66, 62.15, Y, 24.85, 25.7),
                                           (76.3, 79.28, Y, 25.75, 28.5), (81.35, 83.76, Y, 28.6, 30.64), (83.76, 85.48, O, 4.3, 5.92)]),
}


def read(p, *af):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(A / p), *af, '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4').copy()


def spoken(x, floor=.02):
    """First and last sample of the speech, with a little air round it."""
    e = np.convolve(np.abs(x), np.ones(441) / 441, 'same'); i = np.flatnonzero(e > floor * np.abs(x).max() * 2)
    return max(0, i[0] - 900), min(len(x), i[-1] + 1800)


def quiet(x, t, w=.1):
    """The quietest moment near t: the cut goes there."""
    c = [(np.abs(x[int((t + d) * R) - 220:int((t + d) * R) + 220]).max(), t + d) for d in np.arange(-w, w, .004)]
    level, at = min(c); assert level < .06, ('no silence near', t, float(level)); return int(at * R)


def main(film):
    voice, lines = FILMS[film]; x = read(voice); n = len(x)
    for a, b, take, f, t in lines:
        i, j = quiet(x, a), quiet(x, b); old = x[i:j]; s, e = spoken(old)
        new = read(take, '-ss', str(f), '-to', str(t)); p, q = spoken(new); new = new[p:q]
        s = max(0, min(s, j - i - len(new) - 1800)); room = (j - i - s) / R - .04; speed = max(1, len(new) / R / room)
        assert speed < 1.3, ('too long for its slot', film, a, speed)
        if speed > 1:
            new = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', f'atempo={speed:.4f}', '-f', 'f32le', '-'], input=new.tobytes(), capture_output=True, check=True).stdout, 'f4').copy()
        loud = lambda y: np.sqrt(np.mean(y[np.abs(y) > .02] ** 2))
        new *= min(loud(old) / loud(new), .85 / np.abs(new).max())
        k = min(500, len(new) // 4); new[:k] *= np.linspace(0, 1, k); new[-k:] *= np.linspace(1, 0, k)
        x[i - 300:i] *= np.linspace(1, 0, 300); x[j:j + 300] *= np.linspace(0, 1, 300); x[i:j] = 0; new = new[:j - i - s]; x[i + s:i + s + len(new)] = new
        print(f'{film} {a:6.2f}: old {(e - s) / R:.2f} s, new {len(new) / R:.2f} s, speed {speed:.2f}, starts {(i + s) / R:.2f}')
    assert len(x) == n
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-b:a', '192k', str(A / f'{film}-cast.mp3')], input=x.tobytes(), check=True)


if __name__ == '__main__':
    for film in sys.argv[1:] or FILMS:
        main(film)
