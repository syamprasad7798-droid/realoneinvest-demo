"""Split full-page screenshots into viewable JPEG chunks: python3 chunks.py file.png [scale]"""
import sys
from PIL import Image
f = sys.argv[1]
scale = float(sys.argv[2]) if len(sys.argv) > 2 else (0.55 if 'png' in f and Image.open(f).width > 1000 else 1)
im = Image.open(f).convert('RGB')
step = int(2600 / scale) if scale < 1 else 1900
for i, y in enumerate(range(0, im.height, step)):
    c = im.crop((0, y, im.width, min(im.height, y + step)))
    c = c.resize((int(c.width * scale), int(c.height * scale)))
    c.save(f.replace('.png', f'-p{i}.jpg'), quality=72)
    print(f.replace('.png', f'-p{i}.jpg'))
