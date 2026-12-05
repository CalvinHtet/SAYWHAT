/* ---------- Heaven and Hell: the eight bottoms (wired, not launched) ----------
   ROOMS's bottoms 1-8 (12-03), held with the brand (29zz_v302.js) until Cal picks the floor. Twice a comparable live bottom before
   x1.15: live bottoms sit at a median 1,200, so 2,400; the shorts and the two minis 2,200, the lace-up leathers and the garter mini's
   stockings make those the showiest at 2,600. The two minis are women's pieces (fo), as painted. */
var V314ROWS=[
  ["gx_hh_pleatmini","Pearl Pleat Mini",2200,"A pearl-white pleated satin mini with a gold chain belt and gold feather charms all round the hem.","hh_pleatmini",1],
  ["gx_hh_widelegs","Feather-Climb Wide-Legs",2400,"Ivory satin wide-leg trousers with a gold side stripe and gold feather embroidery climbing one leg.","hh_widelegs",0],
  ["gx_hh_biker","Gold-Panel Biker Shorts",2200,"Pearl-white satin biker shorts with a gold quilted feather panel down each outer thigh.","hh_biker",0],
  ["gx_hh_parachute","Cloud Parachute Pants",2400,"Ivory nylon parachute pants with gold ankle toggles and a pale-gold quilted feather panel on each knee.","hh_parachute",0],
  ["gx_hh_cargo","Ember-Strap Cargos",2400,"Black satin cargos with crimson buckle straps across each thigh and glowing ember-orange pocket zips.","hh_cargo",0],
  ["gx_hh_laceup","Lace-Up Low-Rise Leathers",2600,"Black low-rise leather trousers laced up one outer leg with crimson cord through iron eyelets.","hh_laceup",0],
  ["gx_hh_splitjeans","Split Jeans",2400,"Straight jeans split down the middle: bleached pearl with gold stitching, black with crimson stitching.","hh_splitjeans",0],
  ["gx_hh_gartermini","Garter Vinyl Mini",2600,"A black vinyl mini with crimson garter straps to sheer smoky thigh-highs topped in ember orange.","hh_gartermini",1]];
(function(){try{V314ROWS.forEach(function(r){if(SHOP.some(function(x){return x[0]===r[0]}))return;var o={gar:r[4],b:"hh"};if(r[5])o.fo=1;SHOP.push([r[0],"a_pants",r[1],r[2],1,r[3],o])})}catch(e){}})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV314={rows:function(){return V314ROWS.map(function(r){return r[0]})},own:function(){V314ROWS.forEach(function(r){S.owned[r[0]]=true});persist();render()}};
