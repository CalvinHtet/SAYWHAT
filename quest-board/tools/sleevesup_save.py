#!/usr/bin/env python3
"""Sleeves up (Cal 12-31): turns the PNGs rigtest/lead/sleevesup.js baked into art/app/<b>_<top>_up_<view>.webp, the same way as the other
worn art. Run it with the folder that holds them: ~/.venvs/questboard/bin/python tools/sleevesup_save.py <folder>"""
import glob, os, sys
from PIL import Image
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "art", "app")
n = size = 0
for f in sorted(glob.glob(os.path.join(sys.argv[1], "*_up_*.png"))):
    out = os.path.join(APP, os.path.basename(f)[:-4] + ".webp")
    Image.open(f).convert("RGBA").save(out, "WEBP", quality=92, alpha_quality=95, method=6)
    n += 1; size += os.path.getsize(out)
print(n, "pictures,", round(size / 1e6, 1), "MB")
