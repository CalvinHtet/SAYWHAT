"""Makeup for the f body (ROOMS 2026-11-30; faces spec 2026-11-30_SPEC_faces_poses.md, QA decision 3: four lid cells per piece).

  makeup_cut.py grid <out.png>                     the 2x2 sheet to paint on: open (default face), shut (faceclosed),
                                                   arc (fx_smile), narrow (fx_fierce), each the f head crop at 2x
  makeup_cut.py cut <raw.png> <id> [--d 60] [--out art/app] [--dark] [--shade r,g,b] [--gold]
                                                   cuts each quadrant against its own base and writes
                                                   f_<id>_<cell>_front.webp (cell = open, shut, arc, narrow), full 848x1264 layers
                                                   for the head bone, like the face layers
One Higgsfield image per piece (Cal's rule) holds all four lid states. Each quadrant is lined up on its head outline, the
makeup is what differs from the unpainted base, lifted off by edge matting against the rebuilt base (so it carries no skin),
and kept only in the eye band (below the brows, above the cheeks)."""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

APP = 'art/app'
B = 'f'
CELLS = [('open', 'face', 'iris'), ('shut', 'faceclosed', None), ('arc', 'fx_smile', None), ('narrow', 'fx_fierce', 'fx_fierce_iris')]
BOX = (230, 150, 730, 600)          # head crop, canvas px (500x450)
K = 2
DARK = '--dark' in sys.argv
GOLD = '--gold' in sys.argv
SHADE = np.array([float(v) for v in sys.argv[sys.argv.index('--shade') + 1].split(',')]) if '--shade' in sys.argv else None
OUTLINE = int(sys.argv[sys.argv.index('--outline') + 1]) if '--outline' in sys.argv else 3
EYES = (285, 285, 700, 470)         # the eye band, canvas px: x0, y0 (below the brows), x1, y1


def base(face, iris):
    b = Image.open(f'{APP}/{B}_base_front.webp').convert('RGBA')
    c = Image.new('RGBA', b.size, (255, 255, 255, 255))
    c.alpha_composite(b)
    if face is None:   # the bare head
        w, h = BOX[2] - BOX[0], BOX[3] - BOX[1]
        return c.crop(BOX).convert('RGB').resize((w * K, h * K), Image.LANCZOS)
    c.alpha_composite(Image.open(f'{APP}/{B}_{face}_front.webp').convert('RGBA'))
    if iris:
        ir = np.asarray(Image.open(f'{APP}/{B}_{iris}_front.webp').convert('RGBA')).astype(float)
        ir[..., :3] = np.clip(ir[..., :3] * np.array([1.25, 0.78, 0.55]), 0, 255)
        c.alpha_composite(Image.fromarray(ir.astype(np.uint8)))
    w, h = BOX[2] - BOX[0], BOX[3] - BOX[1]
    return c.crop(BOX).convert('RGB').resize((w * K, h * K), Image.LANCZOS)


def grid():
    tiles = [base(f, i) for _, f, i in CELLS]
    w, h = tiles[0].size
    g = Image.new('RGB', (w * 2, w * 2), (255, 255, 255))   # square, for the 1:1 setting
    oy = (w * 2 - h * 2) // 2
    for n, t in enumerate(tiles):
        g.paste(t, ((n % 2) * w, oy + (n // 2) * h))
    return g, w, h, oy


def inpaint(img, bad, iters=300):
    out = img.copy(); good = ~bad; out[bad] = 0; w = good.astype(float)
    for _ in range(iters):
        num = np.stack([ndi.uniform_filter(out[..., c], 3) for c in range(3)], -1)
        den = ndi.uniform_filter(w, 3)
        fill = num / np.maximum(den, 1e-6)[..., None]
        upd = bad & (den > 1e-6)
        out[upd] = fill[upd]
        w = np.where(bad, np.maximum(w, (den > 1e-6) * 1.0), w)
        out[good] = img[good]
    return out


def cut(raw_path, pid, D=60.0, out_dir=APP):
    g, w, h, oy = grid()
    raw_all = np.asarray(Image.open(raw_path).convert('RGB').resize(g.size, Image.LANCZOS)).astype(float)
    ref_all = np.asarray(g).astype(float)
    res = {}
    for n, (cell, face, iris) in enumerate(CELLS):
        x0, y0 = (n % 2) * w, oy + (n // 2) * h
        ref = ref_all[y0:y0 + h, x0:x0 + w]
        best = (1e18, 0, 0)
        for dy in range(-16, 17, 2):
            for dx in range(-16, 17, 2):
                ys, xs = y0 + dy, x0 + dx
                if ys < 0 or xs < 0 or ys + h > raw_all.shape[0] or xs + w > raw_all.shape[1]:
                    continue
                r = raw_all[ys:ys + h, xs:xs + w]
                s = ((r.mean(-1) < 90) ^ (ref.mean(-1) < 90))[::2, ::2].sum()
                if s < best[0]:
                    best = (s, dy, dx)
        _, dy, dx = best
        raw = raw_all[y0 + dy:y0 + dy + h, x0 + dx:x0 + dx + w]
        region = np.zeros((h, w), bool)
        ex0, ey0, ex1, ey1 = [(v - o) * K for v, o in zip(EYES, (BOX[0], BOX[1], BOX[0], BOX[1]))]
        region[ey0:ey1, ex0:ex1] = True
        bare = np.asarray(base(None, None)).astype(float)
        lr, lw, lref = raw.mean(-1), None, ref.mean(-1)
        # the head outline, and the face's own lines: a redraw shifts them a pixel, which is not makeup
        outline = ndi.binary_dilation(bare.mean(-1) < 90, iterations=OUTLINE * K)
        lines = ndi.binary_dilation(np.sqrt(((ref - bare) ** 2).sum(-1)) > 25, iterations=2 * K)
        darker = lr < lref - 60
        diff = np.sqrt(((raw - ref) ** 2).sum(-1))
        cand = (diff > 30) & ~outline & (~lines | darker)
        if DARK:
            cand &= lr < lref - 20
        feat = ndi.binary_dilation(ndi.binary_opening(cand, iterations=1), iterations=2 * K) & region & ~outline
        bg = inpaint(raw, feat)          # the base under the makeup, as painted
        d = raw - bg
        dist = np.sqrt((d ** 2).sum(-1))
        core = (dist > D) & feat
        core = ndi.binary_erosion(core, iterations=1) | (core & (dist > 1.6 * D))
        if core.any():
            _, (iy, ix) = ndi.distance_transform_edt(~core, return_indices=True)
            F = raw[iy, ix]
        else:
            F = raw.copy()
        FB = F - bg
        a = np.clip((d * FB).sum(-1) / np.maximum((FB ** 2).sum(-1), 1.0), 0, 1)
        a[core] = 1
        a[a < 0.12] = 0
        a[~feat] = 0
        if GOLD:   # gold makeup: only gold and its bright sparkle (a redraw of an eye cannot come through)
            r_, g_, b_ = F[..., 0], F[..., 1], np.maximum(F[..., 2], 1)
            gold = (g_ > 0.62 * r_) & (b_ < 0.62 * g_) & (r_ > 120)
            spark = (raw.min(-1) > 215) & (raw[..., 2] < raw[..., 1] - 4)
            keepc = ndi.binary_dilation(gold | spark, iterations=1)
            a[~keepc] = 0
        if DARK:   # dark makeup only darkens, and is dark itself (no skin-pink creases)
            a[lr > (bg.mean(-1) - 12)] = 0
            a[F.mean(-1) > 115] = 0
        a[lines & ~darker & (a < 0.9)] = 0
        fg = np.where(core[..., None], raw, F)
        if SHADE is not None:   # eyeshadow: a fixed colour whose strength is how far the painting darkened the base
            lb, lsh = ref.mean(-1), SHADE.mean()   # against the unpainted base: inside a wide shadow the rebuilt one is shaded too
            a = np.clip((lb - lr) / np.maximum(lb - lsh, 1.0), 0, 1) * feat
            a[a < 0.06] = 0
            fg = np.broadcast_to(SHADE, fg.shape).copy()
        rgba = np.dstack([np.clip(fg, 0, 255), a * 255]).astype(np.uint8)
        pm = rgba.astype(float); pm[..., :3] *= pm[..., 3:4] / 255
        sm = Image.frombytes('RGBa', (w, h), pm.astype(np.uint8).tobytes()).resize((w // K, h // K), Image.LANCZOS).convert('RGBA')
        full = Image.new('RGBA', (848, 1264), (0, 0, 0, 0))
        full.paste(sm, (BOX[0], BOX[1]))
        p = f'{out_dir}/{B}_{pid}_{cell}_front.webp'
        full.save(p, lossless=True)
        res[cell] = (dx, dy, int((a > 0.5).sum() / K / K))
        print(cell, 'shift', dx, dy, 'px', res[cell][2], p)
    return res


if __name__ == '__main__':
    if sys.argv[1] == 'grid':
        grid()[0].save(sys.argv[2])
    elif sys.argv[1] == 'cut':
        D = float(sys.argv[sys.argv.index('--d') + 1]) if '--d' in sys.argv else 60.0
        out = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else APP
        cut(sys.argv[2], sys.argv[3], D, out)
