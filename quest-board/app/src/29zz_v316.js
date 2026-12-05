/* ---------- Heaven and Hell: the eight gloves and arm pieces (wired, not launched) ----------
   ROOMS's gloves 1-8 (12-04), held with the brand (29zz_v302.js) until Cal picks the floor. Accessories worn on the arms (slot arms):
   twice a comparable live piece before x1.15, so 1,800 (median 900); the obsidian bracers, the biggest, 2,000. */
var V316ROWS=[
  ["gx_hh_satinglove","Feather Satin Gloves",1800,"Short pearl-white satin gloves with a gold feather on the back of each hand and two pearl buttons at the wrist.","hh_satinglove"],
  ["gx_hh_feathercuff","Gold Feather Cuffs",1800,"Wide gold cuffs of layered feathers round each wrist, a pearl set in each.","hh_feathercuff"],
  ["gx_hh_wingband","Folded-Wing Armbands",1800,"Gold upper-arm bands shaped as small folded wings.","hh_wingband"],
  ["gx_hh_claw","Ember Claw Gloves",1800,"Black leather gloves with crimson-lacquered pointed fingertips and ember-orange stitching up the back.","hh_claw"],
  ["gx_hh_bracer","Obsidian Bracers",2000,"Black obsidian-plate forearm bracers with glowing ember seams and crimson buckled straps.","hh_bracer"],
  ["gx_hh_shackle","Broken Shackle Cuffs",1800,"Blackened-iron wrist cuffs with a crimson gem rivet and one broken chain link hanging.","hh_shackle"],
  ["gx_hh_armsleeve","Laced Arm Sleeves",1800,"Sheer black mesh sleeves from wrist to upper arm, crimson cord criss-crossed down the outer arm.","hh_armsleeve"],
  ["gx_hh_splitglove","Split Gloves",1800,"A pearl-white satin glove with gold stitching on one hand, a black leather glove with crimson pointed tips on the other.","hh_splitglove"]];
(function(){try{V316ROWS.forEach(function(r){if(SHOP.some(function(x){return x[0]===r[0]}))return;SHOP.push([r[0],"a_acc",r[1],r[2],1,r[3],{gar:r[4],b:"hh"}])})}catch(e){}})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV316={rows:function(){return V316ROWS.map(function(r){return r[0]})},own:function(){V316ROWS.forEach(function(r){S.owned[r[0]]=true});persist();render()}};
