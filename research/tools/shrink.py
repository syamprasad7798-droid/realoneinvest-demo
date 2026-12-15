# Convert full-page PNG screenshots to JPEG (q72) so the repo stays small. Mobile shots are downscaled to 390px wide (1x).
import sys, os, glob
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
for p in sys.argv[1:]:
    for f in glob.glob(os.path.join(p, '**', '*.png'), recursive=True):
        out = f[:-4] + '.jpg'
        if os.path.exists(out): continue
        im = Image.open(f).convert('RGB')
        if f.endswith('-390.png') and im.width > 390: im = im.resize((390, round(im.height * 390 / im.width)))
        if im.height > 30000: im = im.crop((0, 0, im.width, 30000))
        im.save(out, 'JPEG', quality=72, optimize=True, progressive=True)
        os.remove(f)
