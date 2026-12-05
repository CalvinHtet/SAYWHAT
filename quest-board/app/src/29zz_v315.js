/* ---------- Heaven and Hell: the eight shoes (wired, not launched) ----------
   ROOMS's shoes 1-8 (12-03), held with the brand (29zz_v302.js) until Cal picks the floor. Twice a comparable live pair before x1.15:
   live shoes sit at a median 1,300, so 2,600; the slides 2,400; the thigh-high boots, the showiest, 3,000. The two heels are women's
   pieces (fo), as painted. */
var V315ROWS=[
  ["gx_hh_winghigh","Wing High-Tops",2600,"Pearl-white leather high-tops with small gold feathered wings at the ankles and gold-tipped laces.","hh_winghigh",0],
  ["gx_hh_pearlboot","Pearl Lace-Up Boots",2600,"Ivory lace-up boots to mid-calf with gold speed hooks and feather-embossed shafts.","hh_pearlboot",0],
  ["gx_hh_cloudslide","Cloud-Sole Slides",2400,"Padded ivory slides on a thick pearl sole with a gold chain across each strap.","hh_cloudslide",0],
  ["gx_hh_emberplat","Ember Platform Boots",2600,"Black patent platform boots to mid-calf with crimson laces and a glowing ember crack along each sole.","hh_emberplat",0],
  ["gx_hh_chelsea","Iron-Toe Chelsea Boots",2600,"Black leather Chelsea boots with blackened-iron toe caps, crimson sides and a glowing ember stud at each heel.","hh_chelsea",0],
  ["gx_hh_splitrunner","Split Runners",2600,"Low runners, each two-tone: pearl with gold stitching and black with crimson stitching, mirrored on the pair.","hh_splitrunner",0],
  ["gx_hh_featherheel","Feather Strap Heels",2600,"Pearl strappy heels with a gold feather charm on each ankle strap and gold heel tips.","hh_featherheel",1],
  ["gx_hh_thighboot","Crimson-Heel Thigh-Highs",3000,"Black vinyl thigh-high boots on crimson stiletto heels, blackened-iron buckles up the outer side.","hh_thighboot",1]];
(function(){try{V315ROWS.forEach(function(r){if(SHOP.some(function(x){return x[0]===r[0]}))return;var o={gar:r[4],b:"hh"};if(r[5])o.fo=1;SHOP.push([r[0],"a_shoes",r[1],r[2],1,r[3],o])})}catch(e){}})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV315={rows:function(){return V315ROWS.map(function(r){return r[0]})},own:function(){V315ROWS.forEach(function(r){S.owned[r[0]]=true});persist();render()}};
