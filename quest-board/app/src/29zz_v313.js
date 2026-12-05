/* ---------- Heaven and Hell: the eight tops (wired, not launched) ----------
   ROOMS's tops 1-8 (12-03), held with the brand like 29zz_v302.js and 29zz_v312.js until Cal picks the floor. Twice a comparable live
   top before x1.15: live tops sit at a median 1,500, so 3,000; the three jackets (bomber, moto, varsity) 3,200. The bralette, the corset
   and the cloud knit are women's pieces (fo), as painted. Lines follow the art (QA: the corset's crimson lacing is at the back). */
var V313ROWS=[
  ["gx_hh_bomber","Feather-Quilt Bomber",3200,"A cropped pearl-white satin bomber with gold rib trim, a gold zip and quilted feather wings stitched across the back.","hh_bomber",0],
  ["gx_hh_organza","Open Organza Shirt",3000,"A sheer ivory organza shirt worn open, gold buttons and gold feather embroidery at the cuffs and collar.","hh_organza",0],
  ["gx_hh_moto","Scorched Moto Jacket",3200,"A cropped black leather moto with crimson quilted shoulders, an ember-singed glowing hem and blackened-iron zips.","hh_moto",0],
  ["gx_hh_bralette","Gold Harness Bralette",3000,"A pearl-white satin bralette under a thin gold strap harness, gold feather charms where the straps cross.","hh_bralette",1],
  ["gx_hh_corset","Ember-Edge Corset",3000,"A black patent strapless corset with iron busk clasps, glowing ember edging and crimson lacing down the back.","hh_corset",1],
  ["gx_hh_cloudknit","Off-Shoulder Cloud Knit",3000,"A cropped ivory cable knit with gold thread through the cables and an off-shoulder neckline.","hh_cloudknit",1],
  ["gx_hh_harness","Brimstone Chest Harness",3000,"Black leather straps crossing in blackened-iron rings, crimson stitching and a crimson strap round the ribs.","hh_harness",0],
  ["gx_hh_varsity","Split Varsity",3200,"A varsity jacket split down the middle, pearl and gold on one side and black and crimson on the other: a gold feather on the white chest, a black bat wing on the crimson side.","hh_varsity",0]];
(function(){try{V313ROWS.forEach(function(r){if(SHOP.some(function(x){return x[0]===r[0]}))return;var o={gar:r[4],b:"hh"};if(r[5])o.fo=1;SHOP.push([r[0],"a_top",r[1],r[2],1,r[3],o])})}catch(e){}})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV313={rows:function(){return V313ROWS.map(function(r){return r[0]})},own:function(){V313ROWS.forEach(function(r){S.owned[r[0]]=true});persist();render()}};
