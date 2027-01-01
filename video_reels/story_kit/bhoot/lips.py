"""Mouth movement: one digit per frame (30 a second) from how loud the voice is. python3 lips.py <voice.mp3>. Who speaks is decided in film.js."""
import subprocess, sys
from pathlib import Path
import numpy as np
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ac', '1', '-ar', '30000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
lev = np.array([np.sqrt(np.mean(x[i:i + 1000] ** 2)) for i in range(0, len(x), 1000)]); m = np.percentile(lev, 95)
q = ''.join(str(int(round(9 * min(1, v / m) ** .8))) for v in lev)
Path(__file__).with_name('lips.js').write_text(f"export default '{q}';\n"); print(len(q), 'frames')
