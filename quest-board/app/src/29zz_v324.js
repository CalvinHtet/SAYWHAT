/* ---------- 2026-12-05: the wolf's and the wyvern's jetpacks and wings (ROOMS), and a pack never hides a jetpack ----------
   1. Cal 12-05 asked for an Aura category with "jetpacks or wings". ROOMS painted one jetpack and one pair of wings each for the wolf
      and the wyvern (pet_clothes.json, QA-passed with their art). They get their names here and join their brand like any piece;
      29zz_v320.js already wears a p?_jetpack / p?_wings piece in the aura slot.
   2. QA LOW (12-05): the slime's backpack or shell (shirt slot) drawn over the jetpack hid its tank, leaving only the jets. A back
      piece and a jetpack now replace each other: putting one on takes the other off. */
/* 1 */
var V324NAMES=[["pw_jetpack","wolf","body","Boiler Pack","A brass boiler jetpack on its back, copper pipes, two short orange flame jets.","emberworks"],
  ["pw_wings","wolf","body","Glacier Wings","Two pale ice-blue feathered wings on its back, silver tips.","frostbound"],
  ["pv_jetpack","wyvern","body","Night Runner","A graphite twin-thruster jetpack, one white racing stripe, short blue flame jets.","highline"],
  ["pv_wings","wyvern","body","Candle Lace Wings","A second pair of black lace wings above its own, thin gold edges.","velvethour"]];
(function(){V324NAMES.forEach(function(r){
    try{if(!PCNAME[r[0]]){try{V234ADDED[r[0]]=1}catch(e){}PCNAME[r[0]]=[r[3],r[4]];if(PCNAME_ADD[r[1]]&&PCNAME_ADD[r[1]].indexOf(r[0])<0)PCNAME_ADD[r[1]].push(r[0]);PCNAME_KIND[r[0]]=r[2]}
      var b=V300BY[r[5]];if(b&&b.ids.indexOf(r[0])<0){b.ids.push(r[0]);V300OF[r[0]]=b.id}}catch(e){}})})();
/* 2 */
var V324BACK={ps_pack:1,ps_shell:1,pv_pack:1},V324JET=/^p[a-z]_jetpack$/;
var v324Set=pzSetWear;pzSetWear=function(who,slot,id){var r=v324Set.apply(this,arguments);
  try{if(id&&(V324BACK[id]||V324JET.test(id))){var w=pzWorn(who);if(V324BACK[id]&&V324JET.test(w.aura||""))v324Set.call(this,who,"aura",null);
      else if(V324JET.test(id)&&V324BACK[w.body||""])v324Set.call(this,who,"body",null)}}catch(e){}return r};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV324={names:V324NAMES,of:function(id){return V300OF[id]||""},worn:function(who){return Object.assign({},pzWorn(who))}};
