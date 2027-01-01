"""The hats' hair clip line, shared by tools/items.py and tools/clip_lines.py (LEAD 664d24f3; Cal 11-26: "no weird gaps ... natural").

Per column of a hat layer: under the hat, the hat's lower edge tucked a little under it; past the hat, flat at the brim's height on
that side, never lower, so long hair, a ponytail and hair hanging behind stay whole. src/rig.js fades the hair over a short band above
the line. One height per column, 0..1 of the layer height.
"""
import numpy as np

COLUMNS = 64  # must match CLIP_COLUMNS in src/rig.js


def trim_line(hat, lowest_run=False):
    """lowest_run (items.json "clipLowestRun": true, ROOMS 12-29): in a column where the hat has a gap over 40 px, follow the LOWEST
    run of hat instead of the first, so a piece above the crown (ab_lurebucket's lure) does not lift the line and let the hair between
    it and the crown show. Opt-in per hat only: as a default it changed 94 of 104 hats and stripped the hair from the face opening of
    every hood and balaclava (shots/rooms/1229_fix/clip_lowest_run_*.jpg)."""
    if lowest_run:
        hat = hat.copy()
        for x in np.nonzero(hat.any(axis=0))[0]:
            rows = np.nonzero(hat[:, x])[0]
            gaps = np.nonzero(np.diff(rows) > 40)[0]
            if len(gaps):
                hat[:rows[gaps[-1]] + 1, x] = False
    h, w = hat.shape
    bottom = np.full(w, -1.0)
    for x in np.nonzero(hat.any(axis=0))[0]:
        rows = np.nonzero(hat[:, x])[0]
        gaps = np.nonzero(np.diff(rows) > 40)[0]
        end = rows[gaps[0]] if len(gaps) else rows[-1]
        bottom[x] = end - min(0.25 * (end - rows[0]), 40)
    covered = np.nonzero(bottom >= 0)[0]
    lo, hi = covered.min(), covered.max()
    # the brim's height at each side: the lower edge over the outer eighth of the hat
    span = max(8, (hi - lo) // 8)
    left_y = float(np.median(bottom[lo:lo + span][bottom[lo:lo + span] >= 0]))
    right_y = float(np.median(bottom[hi - span + 1:hi + 1][bottom[hi - span + 1:hi + 1] >= 0]))
    line = np.zeros(w)
    for x in range(w):
        if bottom[x] >= 0:
            line[x] = bottom[x]
        elif x < lo:
            line[x] = left_y
        elif x > hi:
            line[x] = right_y
        else:  # a strap gap inside the hat: the lower of its neighbours
            l = bottom[:x][bottom[:x] >= 0]
            r = bottom[x:][bottom[x:] >= 0]
            line[x] = min(l[-1] if len(l) else 0, r[0] if len(r) else 0)
    edges = np.linspace(0, w, COLUMNS, endpoint=False).astype(int)
    step = w // COLUMNS
    return [round(float(line[e:e + step].min()) / h, 4) for e in edges]



# A hair style with its own line on every clipped hat (items.json clip["<body>_<style>"]; src/look.js falls back to clip[<body>]).
# ROOMS 12-29 (QA 30_ponytail_cut_flat_under_hats, LEAD): her h3 ponytail sits to the viewer's left in both views and came out of the
# hat cut flat at the brim's height. Its line: under the hat the body's line (no hair through the crown); past the hat's left edge it
# meets the hat's outline there and curves down (a quarter ellipse) to the tail's outer edge, so the tail leaves the hat with a
# rounded top. Uncutting those columns instead left a spike with a straight vertical edge beside the hat (shots/rooms/1229_h3/).
STYLE_HAIR = {"f_h3": "f_h3", "m_h7": "m_h7", "m_fr_victor_hair": "m_fr_victor_hair"}  # clip key: hair layer name (<layers>/<name>_<view>.png); m_h7: his wolf cut tufts (QA 33, LEAD 12-31)
# A style whose line is made only on some hats (the rest keep the body's line): his Long hair's flat tufts (QA 38, LEAD 12-31, LOW)
STYLE_ONLY = {"m_fr_victor_hair": {"o_skull", "kp_beanie", "sp_cap", "sm_bandana", "y_bandana", "smk_tails"}}
STYLE_DROP = 0.6               # the curve drops at least this times the tail's width, so it is round where the brim meets the side
STYLE_THIN = 55                # px (layer scale): parts sticking up, thinner than about twice this, are not the hat's edge for the curve
STYLE_KEEP = 0.3               # a side keeps the body's line if that hid under this share of what the curve would
# Hats that close round the head and neck (LEAD 12-31, QA 33: his h7 tufts stood out beside them): past the hat's edge nothing shows
# above the hat's lowest row on that side (the collar); the lengths below it may.
STYLE_CLOSED = {"m_h7": {"o_balaclava", "h_bala", "cr_mohawk"}}  # style key: hats



def _style_side(hat, line, hair, up, right, closed=False):
    h, w = hat.shape
    cols = np.nonzero(hat.any(axis=0))[0]
    edges = np.linspace(0, w, COLUMNS, endpoint=False).astype(int)
    step = w // COLUMNS
    if right:
        k = int(np.searchsorted(edges, cols.max(), "right") - 1)          # the column holding the hat's right edge
        xs = [x for x in range(edges[k], edges[k + 1] if k < COLUMNS - 1 else w) if hat[:, x].any()]
        outer = range(k + 1, COLUMNS)
        xk = edges[k + 1] if k < COLUMNS - 1 else w
    else:
        k = int(np.searchsorted(edges, cols.min(), "right") - 1)          # the column holding the hat's left edge
        xs = [x for x in range(edges[k], edges[k + 1] if k < COLUMNS - 1 else w) if hat[:, x].any()]
        outer = range(k)
        xk = edges[k]
    lo_x, hi_x = (xk, w) if right else (0, xk)
    if closed:  # nothing beside the hat above its collar on this side
        half = hat[:, w // 2:] if right else hat[:, :w // 2]
        y_bot = int(np.nonzero(half.any(axis=1))[0].max())
        return [max(v, round(y_bot / h, 4)) if i in outer or i == k else v for i, v in enumerate(line)]
    y_edge = max(int(np.argmax(hat[:, x])) for x in xs) - up             # the lowest hat top in that column: nothing shows above it
    y_low = max(line[k] * h if line[k] > 0 else y_edge, y_edge)
    band = hair[int(max(0, y_edge)):int(y_low) + 60, xk:] if right else hair[int(max(0, y_edge)):int(y_low) + 60, :xk]
    hx = np.nonzero(band.any(axis=0))[0]
    if not len(hx):
        return line
    x_out = xk + hx.max() if right else hx.min()
    y_low = max(y_low, y_edge + STYLE_DROP * abs(xk - x_out))
    new = list(line)
    new[k] = round(y_edge / h, 4)
    for i in outer:
        t = min(1.0, max(0.0, abs(edges[i] + step / 2 - xk) / max(1, abs(xk - x_out))))
        new[i] = round((y_edge + (y_low - y_edge) * (1 - np.sqrt(1 - t * t))) / h, 4)

    def hidden(ln):  # hair a line hides past the hat on this side
        return sum(int(hair[:int(ln[i] * h), max(lo_x, edges[i]):min(hi_x, edges[i] + step)].sum()) for i in outer if ln[i] > 0)
    if hidden(line) < STYLE_KEEP * hidden(new):  # the body's line barely cut her hair here (gp_bunny, gd_cadet): keep it
        return line
    return new


def style_line(hat, line, hair, up=0, sides="LR", art=None, key=None):
    """hat, hair: alpha masks of the layers (same size); line: the body's line (0..1, after lift); up: the lift in px. Both sides:
    her tail leaves on the left, and on the right a lock by her face leaves the knit beanies (QA, LEAD 12-29)."""
    if not hat.any() or (key in STYLE_ONLY and art not in STYLE_ONLY[key]):
        return list(line)
    body = _hat_body(hat)
    new = list(line)
    for side in sides:
        new = _style_side(body, new, hair, up, side == "R", art in STYLE_CLOSED.get(key, ()))
    return new


def _hat_body(hat, r=STYLE_THIN):
    """The hat without parts sticking up (sm_antenna's antenna ball, QA 12-30: the tail's curve started at the ball and stood up
    as a spike from behind). Eroded by r, the biggest piece kept and grown back by r inside the hat (an opening); of what is
    left out, only pieces that end above the middle of the hat, reach 1.5r past it and are narrower than 0.4 of the hat
    are dropped, so brims, earflaps, the crown's corners and sm_halomask's halo stay. The curve starts at its edge."""
    from scipy import ndimage as nd
    ys, xs = np.nonzero(hat)
    y0, y1, x0, x1 = max(0, ys.min() - r), ys.max() + r + 1, max(0, xs.min() - r), xs.max() + r + 1
    h = hat[y0:y1, x0:x1]
    er = nd.distance_transform_edt(np.pad(h, 1))[1:-1, 1:-1] > r
    lab, n = nd.label(er)
    if not n:
        return hat
    core = lab == np.argmax(nd.sum(er, lab, range(1, n + 1))) + 1
    far = nd.distance_transform_edt(~core)
    core = (far <= r + 3) & h
    cy = np.nonzero(core)[0]
    mid = (cy.min() + cy.max()) / 2
    out, m = nd.label(h & ~core)
    keep = core.copy()
    for i, sl in enumerate(nd.find_objects(out), 1):
        if sl[0].stop - 1 > mid or far[sl][out[sl] == i].max() < 2.5 * r or sl[1].stop - sl[1].start > 0.4 * h.shape[1]:
            keep |= out == i
    body = np.zeros_like(hat)
    body[y0:y1, x0:x1] = keep
    return body
