"""Sharper profile picture made only from the real photo. Run: python3 profile.py
AI upscaling was tried and rejected: it redrew the face. A larger original photo is the real fix."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

D, N, RING = Path(__file__).parent, 640, 20  # 640px: about twice the photo's real detail, so little is invented
SIZE = 310  # side of the square cut from the photo; smaller = closer face
CX, TOP = 270, 98

face = Image.open(D / 'jiti.webp').convert('RGB').crop((CX - SIZE // 2, TOP, CX + SIZE // 2, TOP + SIZE))
inner = N - 2 * RING
face = face.resize((inner, inner), Image.LANCZOS)
face = face.filter(ImageFilter.UnsharpMask(radius=2.2, percent=60, threshold=2)).filter(ImageFilter.UnsharpMask(radius=0.9, percent=30, threshold=2))
mask = Image.new('L', (inner * 4, inner * 4), 0)
ImageDraw.Draw(mask).ellipse((0, 0, inner * 4 - 1, inner * 4 - 1), fill=255)
out = Image.new('RGB', (N, N), '#FFC527')
out.paste(face, (RING, RING), mask.resize((inner, inner), Image.LANCZOS))
out.save(D / 'profile-facebook-instagram.png')
