"""Moving-aura parts (ROOMS 2026-12-01; LEAD's format: art/app/ppcm_<id>.webp + data/pet_aura_parts.json).

One Higgsfield image per aura still holds everything: the aura painted round the template figure (the still cells, cut as
usual by pet_wear.py) and, for ring auras, a row of loose riding sprites painted near the bottom of the same sheet.

  aura_parts.py prep <sheet.png> <row_y>          split a sheet: <sheet>_main.png (row erased to the key) for pet_wear cut,
                                                  and <sheet>_row.png (the riding sprites alone, same scale)
  aura_parts.py ring <sheet.png> <id> <y0> <y1> <rx> <dx> <dy> [tongue]
                                                  a ring painted on its own (band y0..y1 of the sheet, away from the figure so
                                                  no part is hidden): fit its ellipse, scale it to rx frame px, centre it at
                                                  (dx, dy) from the aura anchor (the frame-0 mass centre) and write the two still
                                                  cells (back = above the ring's centre line) to art/app + pet_clothes.json
  aura_parts.py build <id> ring <row.png> [es]    after cut (+ aurashrink): ring_back/ring_front = the two still cells, the
                                                  sprites from the row scaled like the still (es = the aurashrink element
                                                  factor, default 1), plus the ring's ellipse
  aura_parts.py build <id> sprites                every element of the still is its own sprite with its home offset
  ... build ... --dog <chopstick|pluto>           a dog aura: that dog's pair -> ppcm_<id>_<dog>.webp, entry byPet[dog]
  ... build ... --minpx <n>                       keep elements down to n pixels (crumbs), default 30
  ... build ... --glow <r> <a> <r,g,b>            also give each sprite a soft light (lights, motes, embers)
  aura_parts.py clean <id>                        drop faint stray bits from the still cells (run before build)
  aura_parts.py pad <id> <n> / trim <id>         room round the still cells before aurashrink / crop after it
  aura_parts.py glow <id> <r> <a> <r,g,b>         give the two still cells the same soft light (run after build)
  aura_parts.py flap <id> [n]                     a wing piece (body art in the aura slot, LEAD 12-05): every cell but the
                                                  sleep one split into its wings (its one or two separate pieces; faint glow
                                                  and loose bits go with the nearest wing), each a
                                                  sprite with root (the point nearest the body anchor), at (its top-left in the
                                                  cell), side near/far and front (drawn over the pet in the still or under it);
                                                  n = only that cell (for a by-eye recut); motion "flap"
  aura_parts.py exhaust <id>                      a jetpack (body art worn in the aura slot, LEAD 12-05): find each cell's jet
                                                  flames, write jets = {cell: [{base, tip}]} in that cell's pixels (base = where
                                                  the flame leaves the nozzle, tip = its far end) and the sprites: one flame
                                                  (cut from the art, turned to point straight down, top centre = its base),
                                                  three smoke puffs and two sparks in the flame's colour; motion "exhaust"

Each part: {n, x, y, w, h, kind, at}. x, y, w, h are pixels on the ppcm image. at = [dx, dy] = where the part's top-left sits
relative to the aura anchor in frame pixels (so drawing every part at anchor + at rebuilds the still); a riding sprite has
at = null (the code puts it on the ellipse). pivot = the still cells' pivot (same anchor convention as pet_clothes.json).
ellipse = {cx, cy, rx, ry} relative to the anchor, frame pixels: the path a riding sprite follows."""
import json
import os
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pet_wear as pw  # noqa: E402

PARTS = os.path.join(pw.ROOT, "data", "pet_aura_parts.json")
BACK_ONLY = "--back" in sys.argv
if BACK_ONLY:
    sys.argv.remove("--back")
NO_LEVEL = "--nolevel" in sys.argv   # a piece whose tilt is the design (a crescent moon), not a ring to straighten
if NO_LEVEL:
    sys.argv.remove("--nolevel")
GAP = 10


def prep(sheet, row_y):
    lay = json.load(open(sheet + ".json"))
    rgb = np.asarray(Image.open(sheet).convert("RGB")).copy()
    key = np.array([0, 255, 0], np.uint8)  # the screen colour the figure sits on
    main = rgb.copy()
    main[row_y:] = key
    base = sheet[:-4]
    Image.fromarray(main).save(base + "_main.png")
    json.dump(lay, open(base + "_main.png.json", "w"), indent=1)
    gone = pw.keyed(rgb, lay["pet"])
    a = np.where(gone, 0, 255).astype(np.uint8)
    a[:row_y] = 0
    a = ndi.median_filter(a, 3)
    rgb[..., 1] = np.minimum(rgb[..., 1], np.maximum(rgb[..., 0], rgb[..., 2]))
    Image.fromarray(np.dstack([rgb, a])).save(base + "_row.png")
    print(base + "_main.png", base + "_row.png", "scale", lay["scale"])


def fit_ellipse(a):
    """the ring's path from the lower edge of its band (per column, the lowest painted pixel): cx, cy, rx, ry in its pixels"""
    cols = np.flatnonzero(a.any(0))
    x0, x1 = cols.min(), cols.max()
    cx, rx = (x0 + x1) / 2, (x1 - x0) / 2
    xs = cols[(np.abs(cols - cx) < 0.8 * rx)]
    ys = np.array([np.flatnonzero(a[:, x]).max() for x in xs])
    s = np.sqrt(1 - ((xs - cx) / rx) ** 2)
    (cy, ry), *_ = np.linalg.lstsq(np.stack([np.ones_like(s), s], 1), ys, rcond=None)
    band = 0.04 * rx
    if ry <= 0.1 * rx:   # crossed or odd rings fit badly: fall back to the painted box
        rows = np.flatnonzero(a.any(1))
        cy, ry = (rows.min() + rows.max()) / 2, (rows.max() - rows.min()) / 2
        return cx, cy, rx - band, ry - band
    return cx, cy - band, rx - band, ry - band


def ring(sheet, pid, y0, y1, rx_t, dx, dy, tongue=0):
    lay = json.load(open(sheet + ".json"))
    pet = lay["pet"]
    rgb = np.asarray(Image.open(sheet).convert("RGB")).copy()
    gone = pw.keyed(rgb, pet)
    rgb[..., 1] = np.minimum(rgb[..., 1], np.maximum(rgb[..., 0], rgb[..., 2]))
    a = ndi.median_filter(np.where(gone, 0, 255).astype(np.uint8), 3)
    a[:y0], a[y1:] = 0, 0
    # thin ghost lines (the template figure's outline round where the ring crossed it) are not ring: open them away
    solid = ndi.binary_opening(a > 0, iterations=3)
    lab, n = ndi.label(solid)
    if n:
        sz = ndi.sum(solid, lab, range(1, n + 1))
        solid = np.isin(lab, 1 + np.flatnonzero(sz > 0.002 * sz.sum()))
    a = np.where(ndi.binary_dilation(solid, iterations=3), a, 0).astype(np.uint8)
    ys, xs = np.nonzero(a)
    bx0, bx1, by0, by1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    piece = np.dstack([rgb[by0:by1, bx0:bx1], a[by0:by1, bx0:bx1]])
    # level a tilted ring: its long axis (principal axis of the painted pixels) goes horizontal
    yy, xx = np.nonzero(piece[..., 3] > 60)
    cov = np.cov(np.stack([xx - xx.mean(), yy - yy.mean()]))
    ang = np.degrees(np.arctan2(*np.linalg.eigh(cov)[1][:, -1][::-1]))
    if ang > 90: ang -= 180
    if ang < -90: ang += 180
    if abs(ang) > 1.5 and not NO_LEVEL:
        im0 = Image.fromarray(piece).rotate(ang, resample=Image.BICUBIC, expand=True)
        piece = np.asarray(im0.crop(im0.getbbox()))
        print("levelled by", round(ang, 1), "deg")
    cx, cy, rx, ry = fit_ellipse(piece[..., 3] > 60)
    k = rx_t / rx
    im = Image.fromarray(piece).resize((max(1, round(piece.shape[1] * k)), max(1, round(piece.shape[0] * k))), Image.LANCZOS)
    arr = np.asarray(im).copy()
    mid = int(round(cy * k))
    back, front = arr.copy(), arr.copy()
    if BACK_ONLY:   # a piece that always sits behind the pet (a moon behind the head): all of it in the back cell
        front[..., 3] = 0
    else:
        back[mid + 1:, :, 3] = 0   # one row of overlap: no seam where the halves meet
        front[:mid, :, 3] = 0
    if tongue:  # front arc: keep only `tongue` px above the band's lower edge, so its flames never reach the pet's eyes
        fa_ = front[..., 3] > 60
        for x in np.flatnonzero(fa_.any(0)):
            bot = np.flatnonzero(fa_[:, x]).max()
            top = int(bot - tongue)
            front[:max(top, 0), x, 3] = 0
            for i in range(4):
                if 0 <= top + i < front.shape[0]:
                    front[top + i, x, 3] = (front[top + i, x, 3].astype(int) * (i + 1) // 5)
    fa = np.asarray(pw.frame_img(pet, 0))[..., 3] > 128
    my, mx = ndi.center_of_mass(fa)
    # the anchor sits at (cx + dx... ) inverted: the ring centre goes to anchor + (dx, dy)
    pivot = [round(cx * k - dx, 1), round(cy * k - dy, 1)]
    out = []
    for j, part in enumerate([back, front]):
        Image.fromarray(part).save(os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, j)), lossless=True)
        out.append({"cell": j, "pet": pet, "frame": 0, "w": part.shape[1], "h": part.shape[0], "pivot": pivot})
    p = os.path.join(pw.ROOT, "data", "pet_clothes.json")
    d = json.load(open(p))
    d[pid] = dict(d.get(pid, {}), kind="aura", pet=pet, cells=out)
    json.dump(dict(sorted(d.items())), open(p, "w"), indent=1)
    print(pid, "ring", arr.shape[1], "x", arr.shape[0], "pivot", pivot, "ellipse px", round(rx_t, 1), round(ry * k, 1))


def glow_img(im, r, a, col):
    """a soft light round the shape (lights read as light, not as discs): padded by 3r, colour col, strength a"""
    from PIL import ImageFilter
    pad = int(3 * r)
    base = Image.new("RGBA", (im.width + 2 * pad, im.height + 2 * pad), (0, 0, 0, 0))
    m = Image.new("L", base.size, 0)
    m.paste(im.split()[3], (pad, pad))
    m = m.filter(ImageFilter.GaussianBlur(r)).point(lambda v: min(255, int(v * a)))
    g = Image.new("RGBA", base.size, tuple(col) + (0,))
    g.putalpha(m)
    base.alpha_composite(g)
    base.alpha_composite(im, (pad, pad))
    return base, pad


def glow_cells(pid, r, a, col):
    """add the glow to the two still cells in place (cells grow by 3r each side, pivots move with them)"""
    p = os.path.join(pw.ROOT, "data", "pet_clothes.json")
    d = json.load(open(p))
    for c in d[pid]["cells"]:
        q = os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"]))
        im, pad = glow_img(Image.open(q).convert("RGBA"), r, a, col)
        im.save(q, lossless=True)
        c["w"], c["h"] = im.width, im.height
        c["pivot"] = [round(c["pivot"][0] + pad, 1), round(c["pivot"][1] + pad, 1)]
    json.dump(d, open(p, "w"), indent=1)
    print(pid, "glow", r, a, col)


def pad_cells(pid, n):
    """grow both still cells by n px on every side (pivots move with them): room for aurashrink to move elements
    toward a pivot that lies outside the painted box"""
    p = os.path.join(pw.ROOT, "data", "pet_clothes.json")
    d = json.load(open(p))
    for c in d[pid]["cells"]:
        q = os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"]))
        im = Image.open(q).convert("RGBA")
        out = Image.new("RGBA", (im.width + 2 * n, im.height + 2 * n), (0, 0, 0, 0))
        out.paste(im, (n, n))
        out.save(q, lossless=True)
        c["w"], c["h"] = out.width, out.height
        c["pivot"] = [round(c["pivot"][0] + n, 1), round(c["pivot"][1] + n, 1)]
    json.dump(d, open(p, "w"), indent=1)
    print(pid, "padded", n)


def trim_cells(pid):
    """crop both still cells to their joint painted box (pivots move with them)"""
    p = os.path.join(pw.ROOT, "data", "pet_clothes.json")
    d = json.load(open(p))
    cs = d[pid]["cells"]
    ims = [Image.open(os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"]))).convert("RGBA") for c in cs]
    boxes = [im.getbbox() for im in ims if im.getbbox()]
    x0, y0 = min(b[0] for b in boxes), min(b[1] for b in boxes)
    x1, y1 = max(b[2] for b in boxes), max(b[3] for b in boxes)
    for c, im in zip(cs, ims):
        out = im.crop((x0, y0, x1, y1))
        out.save(os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"])), lossless=True)
        c["w"], c["h"] = out.width, out.height
        c["pivot"] = [round(c["pivot"][0] - x0, 1), round(c["pivot"][1] - y0, 1)]
    json.dump(d, open(p, "w"), indent=1)
    print(pid, "trimmed to", x1 - x0, "x", y1 - y0)


def clean_cells(pid, solid=40):
    """drop faint stray bits from both still cells: any joined element with fewer than `solid` px above alpha 150"""
    p = os.path.join(pw.ROOT, "data", "pet_clothes.json")
    d = json.load(open(p))
    cs = d[pid]["cells"]
    paths = [os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"])) for c in cs]
    arrs = [np.asarray(Image.open(q).convert("RGBA")).copy() for q in paths]
    union = np.zeros(arrs[0].shape[:2], bool)
    strong = np.zeros(arrs[0].shape[:2], bool)
    for a in arrs:
        union |= a[..., 3] > 0
        strong |= a[..., 3] > 150
    lab, n = ndi.label(ndi.binary_dilation(union, iterations=2))
    keep = np.zeros(n + 1, bool)
    for j in range(1, n + 1):
        keep[j] = (strong & (lab == j)).sum() >= solid
    gone = ~keep[lab]
    for a, q in zip(arrs, paths):
        a[gone] = 0
        Image.fromarray(a).save(q, lossless=True)
    print(pid, "cleaned", int((~keep[1:]).sum()), "stray bits")


def fade_bases(pid, frac=0.4, keep=0.7):
    """rays that rise from nowhere (aurora): each element keeps its top `keep` of its height and the lower `frac` of
    what is left fades to clear, so torn or ragged bases never show"""
    p = os.path.join(pw.ROOT, "data", "pet_clothes.json")
    d = json.load(open(p))
    cs = d[pid]["cells"]
    paths = [os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"])) for c in cs]
    arrs = [np.asarray(Image.open(q).convert("RGBA")).astype(float) for q in paths]
    union = np.zeros(arrs[0].shape[:2], bool)
    for a in arrs:
        union |= a[..., 3] > 0
    lab, n = ndi.label(ndi.binary_dilation(union, iterations=2))
    H = union.shape[0]
    f = np.ones(union.shape)
    for j, sl in enumerate(ndi.find_objects(lab)):
        y0, y1 = sl[0].start, sl[0].stop
        cut = y0 + keep * (y1 - y0)
        fade0 = cut - frac * (cut - y0)
        ys = np.arange(H)[:, None] * np.ones((1, union.shape[1]))
        w = np.clip((cut - ys) / max(cut - fade0, 1), 0, 1)
        m = lab == j + 1
        f[m] = w[m]
    for a, q in zip(arrs, paths):
        a[..., 3] *= f
        Image.fromarray(a.astype(np.uint8)).save(q, lossless=True)
    print(pid, "bases faded", n)


def thin_cells(pid, n_keep):
    """keep only the n biggest elements of the still cells (an aura painted too busy)"""
    p = os.path.join(pw.ROOT, "data", "pet_clothes.json")
    d = json.load(open(p))
    cs = d[pid]["cells"]
    paths = [os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"])) for c in cs]
    arrs = [np.asarray(Image.open(q).convert("RGBA")).copy() for q in paths]
    union = np.zeros(arrs[0].shape[:2], bool)
    for a in arrs:
        union |= a[..., 3] > 60
    lab, n = ndi.label(ndi.binary_dilation(union, iterations=2))
    sz = ndi.sum(union, lab, range(1, n + 1))
    keep = np.zeros(n + 1, bool)
    keep[1 + np.argsort(sz)[::-1][:n_keep]] = True
    gone = ~keep[lab]
    for a, q in zip(arrs, paths):
        a[gone] = 0
        Image.fromarray(a).save(q, lossless=True)
    print(pid, "kept", min(n_keep, n), "of", n)


def back_only(pid):
    """move everything into the back cell (a piece that always stays behind the pet: wings, a moon)"""
    p = os.path.join(pw.ROOT, "data", "pet_clothes.json")
    d = json.load(open(p))
    cs = d[pid]["cells"]
    qs = [os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"])) for c in cs]
    b = Image.open(qs[0]).convert("RGBA")
    b.alpha_composite(Image.open(qs[1]).convert("RGBA"))
    b.save(qs[0], lossless=True)
    Image.new("RGBA", b.size, (0, 0, 0, 0)).save(qs[1], lossless=True)
    print(pid, "all in the back cell")


def pack(parts):
    W = sum(p[1].width for p in parts) + GAP * (len(parts) + 1)
    H = max(p[1].height for p in parts) + 2 * GAP
    sheet = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    x, out = GAP, []
    for n, (kind, im, at) in enumerate(parts):
        sheet.alpha_composite(im, (x, GAP))
        out.append({"n": n, "x": x, "y": GAP, "w": im.width, "h": im.height, "kind": kind, "at": at})
        x += im.width + GAP
    return sheet, out


def comps(arr, min_px=30):
    a = arr[..., 3] > 0
    lab, n = ndi.label(ndi.binary_dilation(a, iterations=2))
    res = []
    for j, sl in enumerate(ndi.find_objects(lab)):
        m = (lab[sl] == j + 1) & a[sl]
        if m.sum() < min_px or ((arr[sl][..., 3] > 150) & m).sum() < min(25, min_px):   # faint ghost strokes are not parts
            continue
        piece = arr[sl].copy()
        piece[..., 3] = np.where(m, piece[..., 3], 0)
        im = Image.fromarray(piece)
        pad = Image.new("RGBA", (im.width + 4, im.height + 4), (0, 0, 0, 0))   # 2 px clear round every sprite
        pad.paste(im, (2, 2))
        sl = (slice(sl[0].start - 2, sl[0].stop + 2), slice(sl[1].start - 2, sl[1].stop + 2))
        res.append((sl, pad))
    return res


def build(pid, mode, row=None, es=1.0, glow=None, dog=None, min_px=30):
    """dog: a dog aura (four cells, a back/front pair per dog): build that dog's pair into ppcm_<id>_<dog>.webp and
    pet_aura_parts.json[id].byPet[dog] (same entry shape as a wolf/wyvern/slime aura)"""
    d = json.load(open(os.path.join(pw.ROOT, "data", "pet_clothes.json")))
    e = d[pid]
    c0, c1 = [c for c in e["cells"] if c.get("pet") == dog][:2] if dog else (e["cells"][0], e["cells"][1])
    px, py = c0["pivot"]
    cells = [np.asarray(Image.open(os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"]))).convert("RGBA")) for c in (c0, c1)]
    # join the halves by compositing (front over back), never a per-channel max: lossy halves carry grey rgb where they are
    # transparent, and a max let it through as grey streaks along the split row (QA 12-01)
    u = Image.fromarray(cells[0]).copy()
    u.alpha_composite(Image.fromarray(cells[1]))
    union = np.asarray(u).copy()
    union[union[..., 3] == 0] = 0
    at0 = [round(-px, 1), round(-py, 1)]
    entry = {"pivot": [px, py]}
    if mode == "ring":
        parts = [("ring_back", Image.fromarray(cells[0]), at0), ("ring_front", Image.fromarray(cells[1]), at0)]
        if row:
            lay = json.load(open(row[:-8] + ".png.json"))
            k = lay["scale"]
            r = np.asarray(Image.open(row).convert("RGBA"))
            for sl, im in sorted(comps(r, 200), key=lambda t: t[0][1].start):
                w, h = max(1, round(im.width / k * es)), max(1, round(im.height / k * es))
                parts.append(("sprite", im.resize((w, h), Image.LANCZOS), None))
        cx, cy, rx, ry = fit_ellipse(union[..., 3] > 60)
        entry["ellipse"] = {"cx": round(float(cx - px), 1), "cy": round(float(cy - py), 1), "rx": round(float(rx), 1), "ry": round(float(ry), 1)}
    else:
        parts = []
        for sl, im in sorted(comps(union, min_px), key=lambda t: (t[0][1].start, t[0][0].start)):
            parts.append(("sprite", im, [round(sl[1].start - px, 1), round(sl[0].start - py, 1)]))
    if glow:
        g = []
        for kind, im, at in parts:
            if kind == "sprite":
                im, pad = glow_img(im, *glow)
                at = [round(at[0] - pad, 1), round(at[1] - pad, 1)] if at else None
            g.append((kind, im, at))
        parts = g
    sheet, boxes = pack(parts)
    sheet.save(os.path.join(pw.APP, "ppcm_%s%s.webp" % (pid, "_" + dog if dog else "")), lossless=True)
    entry["parts"] = boxes
    allp = json.load(open(PARTS)) if os.path.exists(PARTS) else {}
    if dog:
        allp.setdefault(pid, {}).setdefault("byPet", {})[dog] = entry
    else:
        allp[pid] = entry
    json.dump(dict(sorted(allp.items())), open(PARTS, "w"), indent=1)
    print("ppcm_%s%s.webp" % (pid, "_" + dog if dog else ""), sheet.size, len(boxes), "parts", entry.get("ellipse", ""))


def _flame_masks(pid, cells):
    """the jet flames of every cell: bright blue or bright orange/yellow, whichever the piece has more of; small bits dropped"""
    out = {"blue": [], "warm": []}
    for c in cells:
        a = np.asarray(Image.open(os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"]))).convert("RGBA")).astype(int)
        r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
        out["blue"].append((a, (al > 60) & (b > 140) & (b > r + 50) & (b > g + 15)))
        out["warm"].append((a, (al > 60) & (r > 215) & (g > 95) & (b < 130) & (r - b > 120)))
    k = max(out, key=lambda k: sum(m.sum() for _, m in out[k]))
    return k, out[k]


def _jets(a, m):
    m = ndi.binary_closing(m, iterations=2)
    lab, n = ndi.label(m)
    if not n:
        return [], []
    sz = ndi.sum(m, lab, range(1, n + 1))
    oy, ox = np.nonzero((a[..., 3] > 60) & ~m)
    cy, cx = oy.mean(), ox.mean()   # the pack's mass: a flame's tip is its far end from it
    js, ms = [], []
    for i in range(1, n + 1):
        if sz[i - 1] < max(150, .35 * sz.max()):
            continue
        ys, xs = np.nonzero(lab == i)
        dd = np.hypot(xs - cx, ys - cy)
        q = max(3, len(dd) // 25)
        o = np.argsort(dd)
        js.append({"base": [round(float(xs[o[:q]].mean()), 1), round(float(ys[o[:q]].mean()), 1)],
                   "tip": [round(float(xs[o[-q:]].mean()), 1), round(float(ys[o[-q:]].mean()), 1)]})
        ms.append(lab == i)
    return js, ms


def _soft(size, draw, ss=4):
    big = Image.new("RGBA", (size * ss, size * ss), (0, 0, 0, 0))
    draw(ImageDraw.Draw(big), ss)
    return big.resize((size, size), Image.LANCZOS)


def exhaust(pid):
    d = json.load(open(os.path.join(pw.ROOT, "data", "pet_clothes.json")))
    cells = d[pid]["cells"]
    hue, masks = _flame_masks(pid, cells)
    jets, best = {}, None
    for c, (a, m) in zip(cells, masks):
        js, ms = _jets(a, m)
        jets[str(c["cell"])] = js
        for j, mm in zip(js, ms):
            L = np.hypot(j["tip"][0] - j["base"][0], j["tip"][1] - j["base"][1])
            if c is cells[0] and (best is None or L > best[0]):
                best = (L, a, mm, j)
    lens = [np.hypot(j["tip"][0] - j["base"][0], j["tip"][1] - j["base"][1]) for js in jets.values() for j in js]
    L = float(np.median(lens))
    # the flame sprite: frame 0's longest flame with its outline, turned so it points straight down
    _, a, mm, j = best
    keep = ndi.binary_dilation(mm, iterations=2)
    fl = a.copy().astype(np.uint8)
    fl[..., 3] = np.where(keep, fl[..., 3], 0)
    ys, xs = np.nonzero(keep)
    bx, by = j["base"]
    crop = Image.fromarray(fl[ys.min():ys.max() + 1, xs.min():xs.max() + 1])
    bx, by = bx - xs.min(), by - ys.min()
    ang = np.degrees(np.arctan2(j["tip"][0] - j["base"][0], j["tip"][1] - j["base"][1]))   # 0 = already pointing down
    R = int(np.ceil(np.hypot(crop.width, crop.height))) + 4
    pad = Image.new("RGBA", (2 * R, 2 * R), (0, 0, 0, 0))
    pad.paste(crop, (int(R - bx), int(R - by)))   # base at the centre
    rot = pad.rotate(-ang, resample=Image.BICUBIC)
    bb = np.nonzero(np.asarray(rot)[..., 3] > 8)
    x0, x1 = min(bb[1].min(), 2 * R - bb[1].max()), max(bb[1].max(), 2 * R - bb[1].min())
    flame = rot.crop((x0, R - 2, x1 + 1, bb[0].max() + 2))   # top centre = the base
    fa = np.asarray(flame).copy()
    top = max(3, int(fa.shape[0] * .22))
    dark = fa[:top, :, :3].max(2) < 110   # the nozzle's dark rim came with the outline: the flame starts below it
    fa[:top, :, 3] = np.where(dark, 0, fa[:top, :, 3])
    fa[..., 3] = np.where(ndi.binary_opening(fa[..., 3] > 20, iterations=1), fa[..., 3], 0)
    flame = Image.fromarray(fa)
    fp = np.asarray(fl)[mm]
    col = tuple(int(v) for v in np.median(fp[..., :3], 0))
    hot = tuple(int(v) for v in np.percentile(fp[..., :3], 90, 0))
    smoke = (214, 216, 224) if hue == "blue" else (222, 214, 204)
    shade = tuple(int(v * .82) for v in smoke)
    line = tuple(int(v * .55) for v in smoke)
    parts = [("flame", flame, None)]
    for k, f in enumerate((.75, .95, 1.15)):
        n = max(10, int(round(L * f)))

        def puff(dr, ss, k=k):
            u = n * ss
            blobs = [(.5, .58, .3), (.32, .5, .22), (.66, .42, .24), (.48, .34, .2)][:3 + (k > 0)]
            for bx2, by2, br in blobs:
                dr.ellipse([(bx2 - br) * u - ss, (by2 - br) * u - ss, (bx2 + br) * u + ss, (by2 + br) * u + ss], fill=line + (235,))
            for bx2, by2, br in blobs:
                dr.ellipse([(bx2 - br) * u, (by2 - br) * u, (bx2 + br) * u, (by2 + br) * u], fill=shade + (235,))
            for bx2, by2, br in blobs:
                dr.ellipse([(bx2 - br * .9) * u, (by2 - br) * u, (bx2 + br * .75) * u, (by2 + br * .7) * u], fill=smoke + (240,))
        parts.append(("puff", _soft(n, puff), None))
    for f in (.24, .32):
        n = max(7, int(round(L * f)))

        def spark(dr, ss):
            u = n * ss
            c, w = u / 2, u * .13
            dr.polygon([(c, 0), (c + w, c - w), (u, c), (c + w, c + w), (c, u), (c - w, c + w), (0, c), (c - w, c - w)], fill=col + (255,))
            w2 = w * .55
            dr.polygon([(c, u * .18), (c + w2, c - w2), (u * .82, c), (c + w2, c + w2), (c, u * .82), (c - w2, c + w2), (u * .18, c), (c - w2, c - w2)], fill=hot[:3] + (255,))
            dr.ellipse([c - w, c - w, c + w, c + w], fill=(255, 255, 255, 255))
        parts.append(("spark", _soft(n, spark), None))
    sheet, boxes = pack(parts)
    sheet.save(os.path.join(pw.APP, "ppcm_%s.webp" % pid), lossless=True)
    allp = json.load(open(PARTS)) if os.path.exists(PARTS) else {}
    allp[pid] = {"motion": "exhaust", "len": round(L, 1), "jets": jets, "parts": boxes}
    json.dump(dict(sorted(allp.items())), open(PARTS, "w"), indent=1)
    print("ppcm_%s.webp" % pid, sheet.size, hue, "len", round(L, 1), {k: len(v) for k, v in jets.items()})


def _split_wings(a):
    """a cell's wing masks: the big separate pieces (one or two); faint glow and loose bits go to the nearest wing. One piece
    stays one wing: the wolf's far wing is hidden behind it, and cutting at a neck split a wing through its feathers"""
    solid = a[..., 3] > 60
    some = a[..., 3] > 8
    lab, n = ndi.label(ndi.binary_dilation(solid, iterations=2))
    sz = ndi.sum(solid, lab, range(1, n + 1)) if n else []
    big = [i + 1 for i in np.argsort(sz)[::-1] if sz[i] > max(300, .12 * max(sz))][:2]
    seeds = [lab == k for k in big]
    lab2 = np.zeros(a.shape[:2], int)
    for i, sm in enumerate(seeds):
        lab2[sm & some] = i + 1
    _, idx = ndi.distance_transform_edt(lab2 == 0, return_indices=True)
    near = lab2[idx[0], idx[1]]
    return [(near == i + 1) & some for i in range(len(seeds))]


def flap(pid, only=None):
    d = json.load(open(os.path.join(pw.ROOT, "data", "pet_clothes.json")))
    art = json.load(open(os.path.join(pw.ROOT, "data", "pet_art.json")))
    e = d[pid]
    pet = e["pet"]
    fit = art["pets"][pet]["fit"]
    sleep = fit["cells"].index("sleep")
    allp = json.load(open(PARTS)) if os.path.exists(PARTS) else {}
    old = allp.get(pid, {}) if only is not None else {}
    wings, parts = {}, []
    if only is not None:   # keep the other cells' sprites as they are
        sh = Image.open(os.path.join(pw.APP, "ppcm_%s.webp" % pid)).convert("RGBA")
        for cell, ws in old.get("wings", {}).items():
            if int(cell) == only:
                continue
            wings[cell] = []
            for w in ws:
                b = old["parts"][w["part"]]
                parts.append(("wing", sh.crop((b["x"], b["y"], b["x"] + b["w"], b["y"] + b["h"])), None))
                wings[cell].append(dict(w, part=len(parts) - 1))
    for k, c in enumerate(e["cells"]):
        if k == sleep or (only is not None and c["cell"] != only):
            continue
        a = np.asarray(Image.open(os.path.join(pw.APP, "ppc_%s_%d.webp" % (pid, c["cell"]))).convert("RGBA"))
        px, py = c["pivot"]
        fr = np.asarray(pw.frame_img(pet, c["frame"]))[..., 3] > 128
        an = art["pets"][pet]["anchors"][c["frame"]]["body"]
        ox, oy = an[0] - px, an[1] - py
        ws = []
        for m in _split_wings(a):
            ys, xs = np.nonzero(m)
            dd = np.hypot(xs - px, ys - py)
            q = max(5, len(dd) // 30)
            o = np.argsort(dd)
            root = [round(float(xs[o[:q]].mean()), 1), round(float(ys[o[:q]].mean()), 1)]
            fy, fx = ys + int(round(oy)), xs + int(round(ox))
            ok = (fy >= 0) & (fy < fr.shape[0]) & (fx >= 0) & (fx < fr.shape[1])
            solid = a[ys, xs, 3] > 60
            on = (fr[fy[ok & solid], fx[ok & solid]]).mean() if (ok & solid).any() else 0
            y0, y1, x0, x1 = max(0, ys.min() - 2), ys.max() + 3, max(0, xs.min() - 2), xs.max() + 3
            sp = a[y0:y1, x0:x1].copy()
            sp[..., 3] = np.where(m[y0:y1, x0:x1], sp[..., 3], 0)
            sp[sp[..., 3] == 0] = 0
            ws.append({"img": Image.fromarray(sp), "root": root, "at": [int(x0), int(y0)], "front": bool(on > .08), "px": int(m.sum())})
        if len(ws) == 2:
            fr_ = [w["front"] for w in ws]
            ni = fr_.index(True) if fr_.count(True) == 1 else int(np.argmax([w["px"] for w in ws]))
        else:
            ni = 0
        wings[str(c["cell"])] = []
        for i, w in enumerate(ws):
            parts.append(("wing", w["img"], None))
            wings[str(c["cell"])].append({"part": len(parts) - 1, "root": w["root"], "at": w["at"], "side": "near" if i == ni else "far", "front": w["front"]})
        print(pid, "cell", c["cell"], "frame", c["frame"], [(x["side"], x["front"], x["root"]) for x in wings[str(c["cell"])]])
    sheet, boxes = pack(parts)
    sheet.save(os.path.join(pw.APP, "ppcm_%s.webp" % pid), lossless=True)
    allp[pid] = {"motion": "flap", "wings": dict(sorted(wings.items(), key=lambda t: int(t[0]))), "parts": boxes}
    json.dump(dict(sorted(allp.items())), open(PARTS, "w"), indent=1)
    print("ppcm_%s.webp" % pid, sheet.size, len(boxes), "wings")


if __name__ == "__main__":
    if sys.argv[1] == "prep":
        prep(sys.argv[2], int(sys.argv[3]))
    elif sys.argv[1] == "ring":
        ring(sys.argv[2], sys.argv[3], *[int(v) for v in sys.argv[4:6]], *[float(v) for v in sys.argv[6:10]])
    elif sys.argv[1] == "build":
        mode = sys.argv[3]
        gl = None
        if "--glow" in sys.argv:
            i = sys.argv.index("--glow")
            gl = (float(sys.argv[i + 1]), float(sys.argv[i + 2]), [int(v) for v in sys.argv[i + 3].split(",")])
            del sys.argv[i:i + 4]
        dog = mp = None
        if "--dog" in sys.argv:
            i = sys.argv.index("--dog")
            dog = sys.argv[i + 1]
            del sys.argv[i:i + 2]
        if "--minpx" in sys.argv:
            i = sys.argv.index("--minpx")
            mp = int(sys.argv[i + 1])
            del sys.argv[i:i + 2]
        row = sys.argv[4] if mode == "ring" and len(sys.argv) > 4 else None
        es = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
        build(sys.argv[2], mode, row, es, gl, dog, mp or 30)
    elif sys.argv[1] == "fadebase":
        fade_bases(sys.argv[2], *[float(v) for v in sys.argv[3:5]])
    elif sys.argv[1] == "backonly":
        back_only(sys.argv[2])
    elif sys.argv[1] == "thin":
        thin_cells(sys.argv[2], int(sys.argv[3]))
    elif sys.argv[1] == "clean":
        clean_cells(sys.argv[2])
    elif sys.argv[1] == "pad":
        pad_cells(sys.argv[2], int(sys.argv[3]))
    elif sys.argv[1] == "trim":
        trim_cells(sys.argv[2])
    elif sys.argv[1] == "flap":
        flap(sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else None)
    elif sys.argv[1] == "exhaust":
        exhaust(sys.argv[2])
    elif sys.argv[1] == "glow":
        glow_cells(sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), [int(v) for v in sys.argv[5].split(",")])
