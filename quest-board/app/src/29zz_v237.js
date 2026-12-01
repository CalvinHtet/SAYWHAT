/* ---------- Cal 2026-11-30: "Remove the back option for the banners. The back doesn't really do much." ----------
   The plain Back view leaves the player card's pose row (29zz_v162.js). A save that chose it is set back to Stand, and other players'
   cards already draw an unknown pose as Stand (pcSafe). Until the new poses come (Cal 11-30: a back view throwing a peace sign,
   petting the pet, ready for battle; docs/specs/2026-11-30_SPEC_faces_poses.md), Stand is the only pose, so the row is not shown. */
delete PCPOSEOK.back;
var v237St=pcSt;pcSt=function(){var o=v237St.apply(this,arguments);if(o&&o.pose==="back")o.pose="stand";return o};
var v237Open=pcOpen;pcOpen=function(){var r=v237Open.apply(this,arguments);
  try{var row=document.querySelector("#layer .pcm .pc-poses");if(row&&row.querySelectorAll(".pc-pose").length<2)row.remove()}catch(e){}return r};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV237={open:function(){pcOpen()},mine:function(){return pcMine()},ok:function(){return Object.keys(PCPOSEOK)},row:function(){return !!document.querySelector("#layer .pcm .pc-poses")}};
