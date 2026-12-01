# shrink a back piece (wings, cape) toward the shoulders in each 2x2 quadrant of a raw sheet, keeping the body as is.
# quadrants: TL m_front, TR m_back, BL f_front, BR f_back; front views keep the body over the piece, back views the piece over the body
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, out, k = sys.argv[1], sys.argv[2], float(sys.argv[3])
im = np.asarray(Image.open(src).convert('RGB')).astype(int)
H, W = im.shape[:2]; h2, w2 = H // 2, W // 2
res = im.copy()
for qi, (y0, x0) in enumerate([(0, 0), (0, w2), (h2, 0), (h2, w2)]):
    q = im[y0:y0 + h2, x0:x0 + w2]
    r, g, b = q[..., 0], q[..., 1], q[..., 2]
    green = (g > 150) & (r < 120) & (b < 120)
    body = (r > 170) & (b > 150) & (g < 110)
    body = ndi.binary_opening(body, iterations=2)
    piece = ~green & ~body
    piece = ndi.binary_opening(piece, iterations=1)
    ys, xs = np.nonzero(body)
    cx = (xs.min() + xs.max()) / 2
    top = ys.min(); bh = ys.max() - top
    cy = top + 0.42 * bh   # about the shoulders/upper back
    pim = Image.fromarray(np.dstack([q, piece * 255]).astype(np.uint8))
    nw, nh = int(w2 * k), int(h2 * k)
    small = pim.resize((nw, nh), Image.LANCZOS)
    ox, oy = int(cx - cx * k), int(cy - cy * k)
    canvas = Image.new('RGBA', (w2, h2), (0, 255, 0, 255))
    bodyim = Image.fromarray(np.dstack([q, body * 255]).astype(np.uint8))
    back = qi in (1, 3)
    if back:
        canvas.alpha_composite(bodyim); canvas.alpha_composite(small, (ox, oy))
    else:
        canvas.alpha_composite(small, (ox, oy)); canvas.alpha_composite(bodyim)
    res[y0:y0 + h2, x0:x0 + w2] = np.asarray(canvas.convert('RGB'))
Image.fromarray(res.astype(np.uint8)).save(out); print(out)
