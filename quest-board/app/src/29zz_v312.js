/* ---------- Heaven and Hell: the head, neck and hat pieces (wired, not launched) ----------
   ROOMS painted them after the six required pieces (29zz_v302.js); QA passed all 18 (12-03). Like the first six they are held with the
   brand (zxHeld until V302START): rows exist for wear-tests and nothing sells them until Cal picks the floor and the day.
   Prices are twice a comparable live piece before the economy's x1.15 (Cal: "2 times more expensive"): live glasses, masks, necklaces
   and hats sit at a median 900, so 1,800; the showiest two (the crown, the feather collar) 2,000; the three face paints 1,600.
   Names and lines are ROOMS's; hh_ribbon takes hh_fang's place (the image filter refused the fang choker, LEAD's OK 12-02). */
var V312ROWS=[
  ["gx_hh_seraph","a_acc","Seraph Shield Shades",1800,"A pearl-white shield frame, a pale-gold mirror lens and a gold feather at each arm's tip.","hh_seraph"],
  ["gx_hh_rimless","a_acc","Feather-Charm Rimless",1800,"Champagne-gold aviator lenses with no rims and a gold feather charm hanging from the hinge.","hh_rimless"],
  ["gx_hh_horncat","a_acc","Horned Cat-Eyes",1800,"Glossy black cat-eye frames with upswept horn points and crimson lenses.","hh_horncat"],
  ["gx_hh_splitrect","a_acc","Split Rectangle Shades",1800,"One black frame with a crimson lens, one pearl-white frame with a gold lens, a polished gold bridge.","hh_splitrect"],
  ["gx_hh_pearltear","a_acc","Pearl Tear Line",1600,"A curved line of small pearls under both eyes sweeping to the temple, a gold fleck at each end.","hh_pearltear"],
  ["gx_hh_emberpaint","a_acc","Ember Crack Paint",1600,"Thin ember-orange lava cracks edged in black from the jaw up to the eye, a crimson glow at the eye.","hh_emberpaint"],
  ["gx_hh_devilliner","a_acc","Devil Point Liner",1600,"Black liner flicked into long points toward the temples, a crimson lower line and a small crimson diamond.","hh_devilliner"],
  ["gx_hh_feathermask","a_acc","Gilded Feather Mask",1800,"A champagne-gold satin eye mask with gold piping round the eyes and gold feather fans on the cheekbones.","hh_feathermask"],
  ["gx_hh_featherchoker","a_acc","Feather Drop Choker",1800,"A pearl-white satin band set with pearls, a gold feather pendant at the throat.","hh_featherchoker"],
  ["gx_hh_feathercollar","a_acc","Gold Feather Collar",2000,"A flat collar of overlapping polished gold feathers on the collarbones, a pearl at the centre.","hh_feathercollar"],
  ["gx_hh_shard","a_acc","Obsidian Shard Pendant",1800,"A heavy blackened-iron chain and a faceted obsidian shard with a glowing crimson core.","hh_shard"],
  ["gx_hh_ribbon","a_acc","Crimson Ribbon Drop",1800,"A crimson velvet ribbon with a gold bead and a small obsidian teardrop, tied in a bow at the back.","hh_ribbon"],
  ["gx_hh_quiltcap","a_hat","Feather-Quilt Cap",1800,"A pearl-white diamond-quilted cap, a gold-piped brim and a gold feather on each side.","hh_quiltcap"],
  ["gx_hh_wingvisor","a_hat","Gold Wing Visor",1800,"A pearl-white wraparound visor with a pale-gold see-through brim and small gold wings at the temples.","hh_wingvisor"],
  ["gx_hh_crown","a_hat","Brimstone Crown",2000,"A low blackened-iron circlet with jagged points, a crimson stone in each and an ember glow at the base.","hh_crown"],
  ["gx_hh_bucket","a_hat","Feather-Brim Bucket",1800,"An ivory satin bucket hat, the brim edged in small white feathers tipped gold.","hh_bucket"],
  ["gx_hh_beanie","a_hat","Ember-Stitch Beanie",1800,"A black rib beanie with an oxblood cuff, a jagged ember-orange zigzag stitch and an obsidian spike stud.","hh_beanie"],
  ["gx_hh_splitcap","a_hat","Split Fitted Cap",1800,"A flat-brim cap split down the middle: pearl-white satin with gold piping, black patent with crimson piping.","hh_splitcap"]];
(function(){try{V312ROWS.forEach(function(r){if(SHOP.some(function(x){return x[0]===r[0]}))return;SHOP.push([r[0],r[1],r[2],r[3],1,r[4],{gar:r[5],b:"hh"}])})}catch(e){}})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV312={rows:function(){return V312ROWS.map(function(r){return r[0]})},own:function(){V312ROWS.forEach(function(r){S.owned[r[0]]=true});persist();render()}};
