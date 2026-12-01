/* ---------- Cal 2026-12-01 (via APPROVALS): you stand on a glowing ring, as in his friend's mockup ----------
   Cal sent a friend's mockup (shots/pending_art/cal_1202/friend_mockup_player_circle.webp): no box behind the character, who stands on
   a softly glowing ring. Earlier (UI pass): "For the shop areas where the player is in a white box, can we make them transparent ...
   circle underneath ... Do the same for the pet." and for the Vault: "make it a transparent background with the player standing in a
   circle like my friend's mockup example."
   - Every Shop page's character strip (Street Shop, Vault, Stylist, Interface, Closet) and the Pet Store's companion: the ring under the
     feet is a lit ellipse (a bright rim, a soft glow, a faint fill) instead of the dark shadow (29zz_v265.js), and the strip's box is see-through on every
     Shop page (the Vault's first, 29zz_v287.js), as in the mockup. */
htabCss("qb-v290-css",
  ".qshop .qs-mirror .qs-glass::before,.qshop .p2card .qs-glass::before,.qshop .p2hero .p2big::before{left:16%!important;right:16%!important;bottom:2%!important;height:15%!important;border-radius:50%!important;"
  +"background:radial-gradient(closest-side,rgba(120,140,255,.28),rgba(120,140,255,.08) 70%,transparent)!important;border:2px solid rgba(150,170,255,.85);"
  +"box-shadow:0 0 14px rgba(120,140,255,.65),0 0 30px rgba(120,140,255,.3),inset 0 0 10px rgba(150,170,255,.45)}"
  +".qshop.v265 .qs-mirror{background:transparent!important;border:0!important;box-shadow:none!important}"
  +".qshop .qs-mirror .qs-glass>*,.qshop .p2hero .p2big>*{position:relative;z-index:1}");
