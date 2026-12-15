/* ---- v400: mouth piercings on faces that open the mouth (QA 14808670, cosmetics sweep MED) ----
   The lip, septum and mouth-corner piercings (p2, p3, p6, p7, p8, p11, and p12's chain) are painted for the closed default mouth. The
   card faces smile, cry, shock, love and wink open the mouth around that spot and angry drops it below, so the ring floated over the
   teeth or in the air. Those faces, and the stretch's yawn, now draw the pierce slot as pierce_open (src/look.js): the same piece for a
   brow or nose stud, nothing for a mouth piercing. troubled, blank and fierce keep the mouth closed where the ring sits, so they draw it. */
var V400OPEN={smile:1,cry:1,angry:1,shock:1,love:1,wink:1};
/* Cal 12-15 (option B): the mouth piercings follow the face: each of those faces draws pierce_<face> (src/look.js), the piece moved onto
   that face's lip; pierce_open (hide) stays as the fallback (V400FOLLOW=0) */
var V400FOLLOW=1;
(function reg(n){var P=window.QBLoft&&QBLoft.poses;if(!P||!P.idle||(!P.fxp_smile&&(n||0)<40)){setTimeout(function(){reg((n||0)+1)},300);return}
  Object.keys(P).forEach(function(k){var p=P[k];if(!p||!p.swap)return;var f=p.swap.face||"";
    if(f==="faceYawn"||(/^fx_/.test(f)&&V400OPEN[f.slice(3)]))p.swap.pierce=V400FOLLOW?"pierce_"+(f==="faceYawn"?"yawn":f.slice(3)):"pierce_open"})})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV400={open:V400OPEN,swaps:function(){var P=QBLoft.poses,o={};Object.keys(P).forEach(function(k){if(P[k]&&P[k].swap&&P[k].swap.pierce)o[k]=P[k].swap.pierce});return o}};
