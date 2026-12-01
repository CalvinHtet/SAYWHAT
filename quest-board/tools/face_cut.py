"""Cut a painted face expression back out onto a face layer (ROOMS 2026-11-30, faces spec 2026-11-30_SPEC_faces_poses.md).

  face_cut.py in <b> <out.png>            write the head crop to paint on (base + face + a brown iris, white ground)
  face_cut.py cut <b> <raw.png> <out.webp> [--keep x0,y0,x1,y1 ...] [--drop x0,y0,x1,y1 ...] [--d 70] [--blush 0.45] [--keepall box] [--iris <iris out>] [--darken 0.5] [--droplight] [--lidcut px] [--irisfit]

The crop is box BOX[b] of the 848x1264 canvas, sent at 2x. The painted image is scaled back, lined up with the head outline of
the input (small shift search), and the face lines are lifted off the skin: the skin under them is rebuilt by diffusion from
the skin round them, each pixel's alpha is its colour distance from that skin over D, and its colour is unmixed. Only the head's
inside (the base alpha eroded past the outline) is kept, plus any --keep boxes (canvas px, for a sweat drop or tears past the
outline); --drop boxes are cleared. The result is a full 848x1264 layer like <b>_face_front, so it swaps straight in."""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

APP = 'art/app'
BOX = {'f': (74, 0, 774, 700), 'm': (74, 20, 774, 720)}
K = 2  # the crop is sent at 2x
IRIS = sys.argv[sys.argv.index('--iris') + 1] if '--iris' in sys.argv else None
DARKEN = float(sys.argv[sys.argv.index('--darken') + 1]) if '--darken' in sys.argv else 0.0
BLUSH = float(sys.argv[sys.argv.index('--blush') + 1]) if '--blush' in sys.argv else 0.0


def canvas(b, face=True):
    base = Image.open(f'{APP}/{b}_base_front.webp').convert('RGBA')
    c = Image.new('RGBA', base.size, (255, 255, 255, 255))
    c.alpha_composite(base)
    if face:
        c.alpha_composite(Image.open(f'{APP}/{b}_face_front.webp').convert('RGBA'))
        ir = np.asarray(Image.open(f'{APP}/{b}_iris_front.webp').convert('RGBA')).astype(float)
        ir[..., :3] = np.clip(ir[..., :3] * np.array([1.25, 0.78, 0.55]), 0, 255)
        c.alpha_composite(Image.fromarray(ir.astype(np.uint8)))
    return c


def crop2x(im, b):
    x0, y0, x1, y1 = BOX[b]
    return im.crop(BOX[b]).resize(((x1 - x0) * K, (y1 - y0) * K), Image.LANCZOS)


def inpaint(img, bad, iters=400):
    out = img.copy()
    good = ~bad
    out[bad] = 0
    w = good.astype(float)
    for _ in range(iters):
        num = np.stack([ndi.uniform_filter(out[..., c] * 1.0, 3) for c in range(3)], -1)
        den = ndi.uniform_filter(w, 3)
        fill = num / np.maximum(den, 1e-6)[..., None]
        upd = bad & (den > 1e-6)
        out[upd] = fill[upd]
        w = np.where(bad, np.maximum(w, (den > 1e-6) * 1.0), w)
        out[good] = img[good]
    return out


def boxes(flag):
    out = []
    for i, a in enumerate(sys.argv):
        if a == flag:
            out.append(tuple(int(v) for v in sys.argv[i + 1].split(',')))
    return out


def cut(b, raw_path, out_path, D=70.0):
    x0, y0, x1, y1 = BOX[b]
    W, H = (x1 - x0) * K, (y1 - y0) * K
    raw = np.asarray(Image.open(raw_path).convert('RGB').resize((W, H), Image.LANCZOS)).astype(float)
    ref = np.asarray(crop2x(canvas(b, False), b).convert('RGB')).astype(float)   # bare head, no face
    base = Image.open(f'{APP}/{b}_base_front.webp').convert('RGBA')
    alpha2 = np.asarray(crop2x(base, b))[..., 3] > 128
    # line the painting up on the head outline (dark pixels outside the face area)
    dark_ref = (ref.mean(-1) < 90)
    dark_raw = (raw.mean(-1) < 90)
    best = (1e18, 0, 0)
    for dy in range(-24, 25, 2):
        for dx in range(-24, 25, 2):
            sh = np.roll(np.roll(dark_raw, dy, 0), dx, 1)
            s = (sh ^ dark_ref)[::2, ::2].sum()
            if s < best[0]:
                best = (s, dy, dx)
    _, dy, dx = best
    for ddy in (-1, 0, 1):
        for ddx in (-1, 0, 1):
            sh = np.roll(np.roll(dark_raw, dy + ddy, 0), dx + ddx, 1)
            s = (sh ^ dark_ref).sum() / 4
            if s < best[0]:
                best = (s, dy + ddy, dx + ddx)
    _, dy, dx = best
    raw = np.roll(np.roll(raw, dy, 0), dx, 1)
    print(f'shift dx={dx} dy={dy} mismatch={best[0]:.0f}')
    # the face area: the default face's extent with a margin, minus the head outline and the neck
    f0 = np.asarray(crop2x(Image.open(f'{APP}/{b}_face_front.webp').convert('RGBA'), b))[..., 3] > 30
    ys, xs = np.where(f0)
    region = np.zeros_like(alpha2)
    region[max(0, ys.min() - 50 * K):ys.max() + 22 * K, max(0, xs.min() - 30 * K):xs.max() + 20 * K] = True
    outline = ndi.binary_dilation(dark_ref & ~ndi.binary_erosion(alpha2, iterations=14 * K), iterations=2 * K)
    wet0 = (raw[..., 2] > raw[..., 0] + 8) | (raw.min(-1) > 238)   # tears and sweat drops: bluish or white
    wet = ndi.binary_dilation(wet0, iterations=2 * K)
    kb = np.zeros_like(region)
    for (a, c, e, d) in boxes('--keep'):   # past the face area, only tears and drops
        kb[(c - y0) * K:(d - y0) * K, (a - x0) * K:(e - x0) * K] = True
    region |= kb & wet & alpha2
    for (a, c, e, d) in boxes('--keepall'):   # past the face area, everything inside the head (an anger mark)
        region[(c - y0) * K:(d - y0) * K, (a - x0) * K:(e - x0) * K] |= alpha2[(c - y0) * K:(d - y0) * K, (a - x0) * K:(e - x0) * K]
    region &= ~outline
    region |= kb & ndi.binary_dilation(wet0, iterations=1) & alpha2 & (raw.mean(-1) > 120)
    # skin: what is close to the bare head; features: what is far from it
    dist0 = np.sqrt(((raw - ref) ** 2).sum(-1))
    feat = ndi.binary_dilation(dist0 > 28, iterations=3 * K) & region
    bg = inpaint(raw, feat)
    diff = raw - bg
    dist = np.sqrt((diff ** 2).sum(-1))
    # matting: each pixel's pure colour is the nearest core pixel's (far from the skin, or white), and its alpha is how far
    # it goes from the skin toward that colour, so edges carry no skin fringe onto other skin tones
    white = (raw.min(-1) > 238)
    core = ((dist > D) | (white & (dist > 25)) | ((raw.mean(-1) < 150) & (dist > 40))) & region
    core = ndi.binary_erosion(core, iterations=1) | (core & (dist > 1.6 * D))
    _, (iy, ix) = ndi.distance_transform_edt(~core, return_indices=True)
    F = raw[iy, ix]
    FB = F - bg
    a = (diff * FB).sum(-1) / np.maximum((FB ** 2).sum(-1), 1.0)
    a = np.clip(a, 0, 1)
    a[core] = 1
    a[a < 0.1] = 0
    a[~region] = 0
    # background white past the head outline is not a highlight
    lum = raw.mean(-1)
    a[~alpha2 & (lum > 190)] = 0
    # light, non-white strokes outside closed shapes (lid creases painted in skin pink) are skin-relative: they would glow on
    # darker skin, so they turn into the face's dark line colour at partial strength. A tongue inside the mouth stays.
    darkcore = core & (lum < 110)
    enclosed = (ndi.binary_fill_holes(ndi.binary_closing(darkcore, iterations=K)) & ~darkcore) | (ndi.binary_fill_holes(ndi.binary_closing(core, iterations=K)) & ~core)   # inside a mouth, a heart, an eye
    bluish = F[..., 2] > F[..., 0] + 8   # sweat drops, tears
    vivid = (F.max(-1) - F.min(-1)) > 110   # hearts, tongues: real colour, not skin shading
    lab, n = ndi.label(a > 0.25)
    area = ndi.sum(np.ones_like(a), lab, range(1, n + 1)) if n else np.zeros(0)
    small = np.zeros_like(region)
    if n:
        small = np.concatenate([[False], area < 700 * K * K])[lab] | (a <= 0.25)   # separate little marks (creases), not a mouth
    light = (a > 0) & small & (F.mean(-1) > 120) & ~(F.min(-1) > 225) & ~enclosed & ~bluish & ~vivid
    if '--droplight' in sys.argv:   # skin-relative light strokes joined to the brows (a furrow flush): removed, not recoloured
        drop = (a > 0) & ~core & (F.mean(-1) > 110) & ~(F.min(-1) > 225) & ~enclosed & ~bluish & ~vivid
        drop |= (a > 0) & (raw.mean(-1) > 150) & ~(raw.min(-1) > 225) & ~enclosed & ~bluish & ~((raw.max(-1) - raw.min(-1)) > 110)
        a[drop] = 0
        light &= ~drop
    LINE = np.array([91.0, 43, 44])
    F[light] = LINE
    a[light] *= 0.55
    fg = np.where(core[..., None], raw * ~light[..., None] + F * light[..., None], F)
    inner = enclosed & region & (raw.mean(-1) > 110)   # shines and tongues inside a closed shape: opaque, as painted
    a[inner] = 1
    fg[inner] = raw[inner]
    for (p, q, r, s) in boxes('--drop'):
        a[(q - y0) * K:(s - y0) * K, (p - x0) * K:(r - x0) * K] = 0
    if DARKEN:   # dot eyes and thin lines that must read on the darkest skin (blank)
        dk = (fg.mean(-1) < 150) & (ndi.uniform_filter(fg.max(-1) - fg.min(-1), 5) < 45)   # lines, not mouths or tongues
        fg[dk] *= DARKEN
    rgba = np.dstack([fg, a * 255]).astype(np.uint8)
    # premultiplied downsample to runtime size
    pm = rgba.astype(float)
    pm[..., :3] *= pm[..., 3:4] / 255
    small = np.asarray(Image.fromarray(pm.astype(np.uint8)).convert('RGBa') if False else Image.frombytes('RGBa', (W, H), pm.astype(np.uint8).tobytes()).resize((x1 - x0, y1 - y0), Image.LANCZOS).convert('RGBA'))
    full = Image.new('RGBA', base.size, (0, 0, 0, 0))
    if BLUSH:  # extra blush (smile, love): the blush layer again at this strength, under the face lines
        bl = np.asarray(Image.open(f'{APP}/{b}_blush_front.webp').convert('RGBA')).astype(float)
        bl[..., 3] *= BLUSH
        full = Image.fromarray(bl.astype(np.uint8))
    lay = Image.new('RGBA', base.size, (0, 0, 0, 0))
    lay.paste(Image.fromarray(small), (x0, y0))
    full.alpha_composite(lay)
    if IRIS:   # the face's own iris cell: the painted (brown) irises turned back to the grey that the eye colour ramp tints
        r, g, bb = raw[..., 0], raw[..., 1], raw[..., 2]
        rr = np.maximum(r, 1)
        hue = (bb < 0.85 * g) & (r > g + 5) & (raw.min(-1) < 225) & region   # iris and pupil brown; lashes have blue ~ green
        eyes = np.zeros_like(region)
        ey0, ey1 = ys.min() + 10 * K, ys.min() + 190 * K   # the eye band of the default face
        eyes[ey0:ey1] = True
        hue &= eyes
        lab, n = ndi.label(hue)
        sizes = ndi.sum(hue, lab, range(1, n + 1))
        order = list(np.argsort(sizes)[::-1])
        objs = ndi.find_objects(lab)
        big = order[0] if order else None
        keep = []
        for i in order[:4]:
            if sizes[i] <= 150 * K * K:
                continue
            cx = (objs[i][1].start + objs[i][1].stop) / 2
            bx0, bx1 = objs[big][1].start - 30 * K, objs[big][1].stop + 30 * K
            # a second eye is about as big; a fragment of the same eye sits beside it; a shut eye's dark arc is neither
            if i == big or sizes[i] >= 0.35 * sizes[big] or bx0 <= cx <= bx1:
                keep.append(i + 1)
        im = np.isin(lab, keep)
        im = ndi.binary_fill_holes(ndi.binary_closing(im, iterations=2 * K))
        if '--irisfit' in sys.argv:   # keep each eye's iris-coloured pixels inside an ellipse fitted to its mid-tone iris
            lum = raw.mean(-1)
            fit = np.zeros_like(im)
            lab2, n2 = ndi.label(im)
            yy, xx = np.mgrid[0:H, 0:W]
            for j in range(1, n2 + 1):
                comp = lab2 == j
                mid = comp & (lum > 55) & (lum < 170)
                if mid.sum() < 40 * K * K:
                    continue
                py, px = np.nonzero(mid)
                cy, cx = py.mean(), px.mean()
                cov = np.cov(np.vstack([px - cx, py - cy]))
                inv = np.linalg.inv(cov)
                d = inv[0, 0] * (xx - cx) ** 2 + 2 * inv[0, 1] * (xx - cx) * (yy - cy) + inv[1, 1] * (yy - cy) ** 2
                fit |= d < 2.6 ** 2
            im &= fit
        if '--lidcut' in sys.argv:   # narrowed eyes: the thick upper lid is pupil-brown; trim the dark band along each column's top
            n = int(sys.argv[sys.argv.index('--lidcut') + 1]) * K
            lum = raw.mean(-1)
            top = np.where(im.any(0), im.argmax(0), H)
            yy = np.arange(H)[:, None]
            im &= ~((yy < top[None, :] + n) & (lum < 45))
            im = ndi.binary_opening(im, iterations=K)
        grey = np.clip(r / 1.25, 28, 146)
        grey[raw.min(-1) > 225] = 146          # highlights at the top of the iris ramp, as in <b>_iris_front
        ia = ndi.gaussian_filter(im.astype(float), 0.6 * K)
        ia[~ndi.binary_dilation(im, iterations=1)] = 0
        cell = np.dstack([grey, grey, grey, ia * 255]).astype(np.uint8)
        pm = cell.astype(float); pm[..., :3] *= pm[..., 3:4] / 255
        sm = np.asarray(Image.frombytes('RGBa', (W, H), pm.astype(np.uint8).tobytes()).resize((x1 - x0, y1 - y0), Image.LANCZOS).convert('RGBA'))
        ifull = Image.new('RGBA', base.size, (0, 0, 0, 0))
        ifull.paste(Image.fromarray(sm), (x0, y0))
        ifull.save(IRIS, lossless=True) if IRIS.endswith('.webp') else ifull.save(IRIS)
        print('iris cell', IRIS, 'parts', len(keep))
    full.save(out_path, lossless=True) if out_path.endswith('.webp') else full.save(out_path)
    return full


if __name__ == '__main__':
    if sys.argv[1] == 'in':
        b = sys.argv[2]
        crop2x(canvas(b), b).convert('RGB').save(sys.argv[3])
    elif sys.argv[1] == 'cut':
        D = float(sys.argv[sys.argv.index('--d') + 1]) if '--d' in sys.argv else 70.0
        cut(sys.argv[2], sys.argv[3], sys.argv[4], D)
