"""Usage (from quest-board/): python tools/armtrim.py <id>, then tools/pack.py, tools/items.py, build.py and a wear test.

armtrim.py <id>: o_vest recipe (QA 3a67c4a0). Clears a sleeveless top's pixels that lie over the arms in the base pose
(skinArms mask +10 px) and outside the torso (+6 px), so the rig keeps the arms as their own rigid layer (cover <= armsCoverMax 0.15)
and nothing rides the arm bones. Her: pixels on the torso and off the arm come back from the original, so the far strap and
armhole stay whole over her undershirt. Originals backed up to art/layers/_trim_bak/<id>/ on first run (re-runs start from them).
Only for truly sleeveless tops: a top with sleeves, a shrug or caps (y_tube) belongs on the full base, so check the line first."""
import os, sys, shutil, numpy as np
from PIL import Image
from scipy import ndimage as ndi
i=sys.argv[1]; B=f'art/layers/_trim_bak/{i}'; os.makedirs(B,exist_ok=True)
def cover(T,A):
  w=96; h=round(96*A.shape[0]/A.shape[1]); r=lambda m: np.asarray(Image.fromarray((m*255).astype(np.uint8)).resize((w,h)))>128
  a,t=r(A),r(T); return (a&t).sum()/a.sum()
for s in 'mf':
  for v in ('front','back'):
    p=f'art/layers/{s}_{i}_{v}.png'; b=f'{B}/{s}_{i}_{v}.png'
    if not os.path.exists(b): shutil.copy(p,b)
    o=np.asarray(Image.open(b).convert('RGBA')); a=o.copy()
    arm=np.asarray(Image.open(f'art/layers/{s}_basearms_{v}.png').convert('RGBA'))[...,3]>20
    tor=np.asarray(Image.open(f'art/layers/{s}_basetorso_{v}.png').convert('RGBA'))[...,3]>20
    before=cover(o[...,3]>128,arm)
    cut=ndi.binary_dilation(arm,iterations=10)|~ndi.binary_dilation(tor,iterations=6)
    a[cut&(a[...,3]>0),3]=0
    if s=='f':
      back=(o[...,3]>0)&tor&~arm&(a[...,3]==0); a[back]=o[back]
    m=a[...,3]>20; lab,n=ndi.label(m,np.ones((3,3))); sz=ndi.sum(m,lab,range(1,n+1))
    a[~np.isin(lab,[j+1 for j,x in enumerate(sz) if x>=0.02*sz.max()]),3]=0
    Image.fromarray(a).save(p); print(s,v,i,'cover %.3f -> %.3f'%(before,cover(a[...,3]>128,arm)),'cleared',int((o[...,3]>0).sum()-(a[...,3]>0).sum()))
