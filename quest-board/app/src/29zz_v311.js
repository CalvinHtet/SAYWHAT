/* ---------- Cal 2026-12-02: the Board card matches the player card; no doubles in the Closet's slots row ----------
   1. "I want the profile pic on the main board to look like my banner card ... When I edit it and give my pet a pose or my character a
      face, the main board doesn't show it." The header card (v55Av, 29zz_v155.js) drew its own figure: an idle frame (made still by
      29zz_v197.js, swapped for the kept launch picture by 29zz_v185.js, which drops a face) and the pet's plain picture (the pet's pose
      is set only inside pcHtml, 29zz_v300.js). It now takes the figure from the player card itself (pcHtml: the card's pose or face,
      the pet's pose, worn effects), so the two always match. The frame stays the plain size (no data-hi), as QA asked for the header.
   2. "There also seems to be duplicates": the Closet's slots row (29zz_v295.js) shows the body view (Face, Neck, Gloves, Earrings,
      Piercing, Back) and also the two accessory slots, so worn glasses showed under Face and Acc 1. An Acc box now shows only a piece
      the body boxes don't already show; an empty one stays, so a free slot is still visible. */
var v311Av=v55Av;v55Av=function(){var h=v311Av.apply(this,arguments);
  try{var me=pcMe(),H=window.innerWidth<350?78:88,card=pcHtml(me,H);
    var a=card.indexOf('<div class="pc-stage">'),b=card.indexOf('<div class="pc-plate">');if(a<0||b<a)return h;
    var inner=card.slice(a+22,b).replace(/<\/div>\s*$/,"").replace(/ data-hi="[^"]*"/g,"");
    var s=h.indexOf('<span class="pc-stage">'),e=h.lastIndexOf("</button>");if(s<0||e<s)return h;
    return h.slice(0,s)+'<span class="pc-stage">'+inner+'</span>'+h.slice(e)}catch(e2){return h}};
var v311Slots=v295SlotList;v295SlotList=function(mine){var L=v311Slots.apply(this,arguments);
  try{var shown={};L.forEach(function(s){if(s.it&&s.k!=="acc1"&&s.k!=="acc2")shown[s.it[0]]=1});
    return L.filter(function(s){return !((s.k==="acc1"||s.k==="acc2")&&s.it&&shown[s.it[0]])})}catch(e){return L}};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV311={av:function(){return v55Av()},slots:function(){return v295SlotList(v295Mine()).map(function(s){return s.k+":"+(s.it?s.it[0]:"")})}};
