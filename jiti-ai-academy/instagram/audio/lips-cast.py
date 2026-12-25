"""Mouth movement for the women's new lines only: python3 lips-cast.py <film> [<kit folder>]. Run after cast.py."""
import re, sys
from pathlib import Path
import numpy as np
from cast import A, FILMS, R, read
film = sys.argv[1]; p = A.parents[2] / 'video_reels/story_kit' / (film if film != 'gate-number-do' else 'gate') / 'lips.js'
o = p.read_text(); d = re.search(r"'(\d+)'", o).group(1); x = read(f'{film}-cast.mp3')
lev = np.array([np.sqrt(np.mean(x[i:i + R // 30] ** 2)) for i in range(0, len(x), R // 30)]); m = np.percentile(lev, 95); q = list(d)
for a, b, *_ in FILMS[film][1]:
    for i in range(int(a * 30), min(len(q), int(b * 30) + 1)): q[i] = str(int(round(9 * min(1, lev[i] / m) ** .8)))
p.write_text(o.replace(d, ''.join(q))); print(film, sum(a != b for a, b in zip(d, q)), 'of', len(d), 'frames changed')
