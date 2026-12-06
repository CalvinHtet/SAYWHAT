/* ---------- Cal 2026-12-05: "the headphones is not on correctly" (the slime's Glow Headphones, ps_phones) ----------
   The piece is painted turned to the side (one cup face-on, the other edge-on) and one upright cell serves every upright pose, so on a
   slime that faces you it is never right: on Sit (frame 4) it hangs off the right side, on Crying (7) a cup covers an eye, on the idle
   (0) the band crosses in front of the left ear. Moving or scaling it was tried (LEAD, 12-05) and does not fix the angle.
   So until ROOMS repaints it facing front, it is not sold: no brand page lists it (v300Half), so no drop shows it. A save that owns
   it keeps it and can still wear it (the Closet, and its brand's page lists pieces you own). V332HOLD's row comes out with the new art. */
/* ROOMS repainted ps_phones front-on with its own cells for the sit, stretch, sad and flat frames (fafca182, headFrames from 62397103);
   QA fe30845f PASS, so it is sold again. V332HOLD stays for pieces held for Cal (the slime tops, 29zz_v339.js). */
var V332HOLD={};
var v332Half=v300Half;v300Half=function(){return v332Half.apply(this,arguments).filter(function(id){return !V332HOLD[id]})};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV332={none:function(k,c){return v332None(k,c)},hold:V332HOLD,half:function(){return v300Half.apply(this,arguments)},show:function(bid,pet,cat){var e=v300Live().filter(function(x){return x.id===bid})[0];return e?v300Show(e,pet,cat):null}};
/* Cal 12-05: the slime's shirts are cut (29zz_v329.js batch 1205c) until ROOMS paints slime tops. While no brand has a shirt for a pet,
   its Shirt section says so plainly, not "Try another brand" (no other brand has one either). */
function v332None(k,cat){try{return !V300B.some(function(b){return b.ids.some(function(id){return v300Pet(id)===k&&v300Cat(id)===cat&&!V332HOLD[id]})})}catch(e){return false}}
var v332Clothes=p2ClothesBase;p2ClothesBase=function(k){var h=v332Clothes.apply(this,arguments);
  try{if(PETS[k]&&v332None(k,"body")){var P=p2().own[k],nm=esc(P?P.n:PETS[k].name);
      h=h.replace(/(<section class="qs-sec v300sec" data-v300c="body"><h3>[^<]*<\/h3>)<p class="qs-empty v300none">[^<]*<\/p>/,'$1<p class="qs-empty v300none">No shirts for '+nm+' yet. New tops made for its shape are on the way.</p>')}}catch(e){}return h};
