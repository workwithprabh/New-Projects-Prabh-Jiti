"""Post one approved reel to @jitiaiacademy, and only there.

python3 post_reel.py <folder in posts/>           shows what would go out, posts nothing
python3 post_reel.py <folder in posts/> --post    posts it, once

The film and cover are read by Instagram from this public repo, so push first. The page key is added to
requests by the environment (network secret for graph.facebook.com); this script never sees it.
"""
import json, re, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
HERE = Path(__file__).parent
IG, NAME = '17841456608575956', 'jitiaiacademy'
API, RAW = 'https://graph.facebook.com/v24.0/', 'https://raw.githubusercontent.com/workwithprabh/New-Projects-Prabh-Jiti/'


def call(path, get=None, post=None):
    req = urllib.request.Request(API + path + ('?' + urllib.parse.urlencode(get) if get else ''), data=urllib.parse.urlencode(post).encode() if post else None)
    try:
        return json.load(urllib.request.urlopen(req, timeout=120))
    except urllib.error.HTTPError as e:
        sys.exit(f'{path}: HTTP {e.code} {e.read().decode(errors="replace")[:600]}')


def caption(text):
    """The part of post.md between "## Caption" and the next heading."""
    return re.search(r'^## Caption\n+(.*?)\s*^## ', text, re.S | re.M).group(1).strip()


def public(url, tries=6, wait=60):
    """Size of the public copy. GitHub sometimes answers 429 (2 Jan 2027): wait and ask again."""
    for left in range(tries - 1, -1, -1):
        try:
            return int(urllib.request.urlopen(urllib.request.Request(url, method='HEAD'), timeout=60).headers['Content-Length'])
        except urllib.error.HTTPError as e:
            if e.code != 429 or not left:
                sys.exit(f'{url}: HTTP {e.code}, nothing posted')
            time.sleep(wait)


hook = lambda c: ' '.join((c or '').strip().split('\n')[0].split()).lower()  # the first line tells two posts apart


def main():
    folder = HERE / 'posts' / sys.argv[1]
    text = caption((folder / 'post.md').read_text(encoding='utf-8'))
    assert len(text) <= 2200 and '**' not in text, 'caption too long, or has markdown in it'
    git = lambda *a: subprocess.run(['git', '-C', str(HERE), *a], capture_output=True, text=True, check=True).stdout.strip()
    assert not git('status', '--porcelain', '--', str(folder)), 'commit and push this folder first'
    base = RAW + git('rev-parse', 'HEAD') + '/jiti-ai-academy/instagram/posts/' + sys.argv[1]
    for f in ('film.mp4', 'cover.jpg'):
        assert public(f'{base}/{f}') == (folder / f).stat().st_size, f'{f}: the public copy is different'
    print(text, '\n\nfilm and cover are public and match:', base)
    if '--post' not in sys.argv:
        return
    assert call(IG, {'fields': 'username'})['username'] == NAME, 'wrong account'
    for m in call(IG + '/media', {'fields': 'caption,permalink', 'limit': 50})['data']:
        if hook(m.get('caption')) == hook(text):
            sys.exit('ALREADY POSTED: ' + m['permalink'])
    box = call(IG + '/media', post={'media_type': 'REELS', 'video_url': base + '/film.mp4', 'cover_url': base + '/cover.jpg', 'caption': text, 'share_to_feed': 'true'})['id']
    for _ in range(90):
        s = call(box, {'fields': 'status_code,status'})
        if s['status_code'] == 'FINISHED':
            break
        if s['status_code'] in ('ERROR', 'EXPIRED'):
            sys.exit(f'Instagram refused the film, nothing posted: {s}')
        time.sleep(10)
    else:
        sys.exit('Instagram did not finish in 15 minutes, nothing posted')
    print('POSTED', call(call(IG + '/media_publish', post={'creation_id': box})['id'], {'fields': 'permalink'})['permalink'])


if __name__ == '__main__':
    main()
