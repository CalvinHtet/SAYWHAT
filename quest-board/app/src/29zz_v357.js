/* ---------- Cal 2026-12-07: the clock halo visibly spins clockwise ----------
   Cal (via APPROVALS): "I see the clock halo. I like it. Can we have it slightly animated where it spins around the head in a clockwise
   motion?" and "Keep the roman numberals".
   The Clock Tower halo (px_halo, 29zz_v174.js) turned its numeral ring once in 18 s; tipped back 68 degrees it read as still, and its
   inner dotted ring turned the other way. Now the numeral ring goes round once in 8 s, clockwise, and the inner ring follows it,
   clockwise, slower (14 s), so the whole halo reads as one slow clockwise turn. Nothing else changes: the numerals, the tilt, the glow
   and the dust; it is a CSS transform on the GPU (no repaint per frame), and still under reduced motion as before. */
htabCss("qb-v357-css",".v74spin{animation-duration:8s}.v74spin2{animation:v74rot 14s linear infinite}"
  +"@media (prefers-reduced-motion:reduce){.v74spin,.v74spin2{animation:none}}");
