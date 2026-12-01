/* ---------- Cal 2026-12-01: a saved look is a snapshot of the whole card ----------
   Cal: "The saved looks is also changing dynamically based on what my current look and face is. So the template page is not working as
   expected and not properly saving a snapshot of the one I save. The pet is also not visible in this player card. Make sure it saves the
   whole player card, including the pet."
   A look (29zz_v242.js) kept only what was worn (S.eq) and the banner; its picture borrowed today's face, pose and the rest from the
   current card, and left the pet out. A look saved now keeps the whole card as it was: the drawn look, the banner, the pose and face,
   and the pet with its clothes. Its picture is drawn from that and nothing else, and Wear puts all of it back that you still own (the
   pet's clothes too, when that pet is the one out). Looks saved before this keep their clothes and banner and now show the pet that is
   out; they become full snapshots the next time they are saved. */
function v263Snap(){var me=pcMe(),c=Object.assign({},pcMine()||{}),pet=null;try{pet=pzMyPet()}catch(e){}
  return {eq:v242Eq(),bg:c.bg||"studio",card:{bg:c.bg||"studio",pose:c.pose||"",face:c.face||"",r:c.r,c:c.c},look:JSON.parse(JSON.stringify(me.look||{})),pet:pet?JSON.parse(JSON.stringify(pet)):null,lv:me.lv,t:Date.now()}}
v242Save=function(){var list=v242List();if(list.length>=V242MAX){pop("Eight looks saved. Delete one to save another.");return}
  list.push(v263Snap());persist();pop("Saved as look "+list.length);v242Paint()};
var v263Card=v242Card;v242Card=function(L,H){try{if(L&&L.look&&L.card){var me=pcMe(),p={id:me.id,me:0,name:me.name,look:L.look,lv:me.lv,pet:L.pet||null,card:Object.assign({},L.card)};
      return pcHtml(p,H,L.bg||L.card.bg||"studio")}
    /* an older look: its clothes and banner, with the pet that is out */
    var keep=S.eq;try{S.eq=Object.assign({},L.eq||{});var m2=pcMe();return pcHtml(m2,H,L.bg||"studio")}finally{S.eq=keep}}catch(e){}return v263Card.apply(this,arguments)};
var v263Wear=v242Wear;v242Wear=function(i){var L=v242List()[i];var r=v263Wear.apply(this,arguments);
  try{if(L&&L.card){var o=pcSt();if(L.card.pose&&(typeof PCPOSEOK==="undefined"||PCPOSEOK[L.card.pose]))o.pose=L.card.pose;else delete o.pose;
      if(L.card.face&&typeof v247Ok==="function"&&v247Ok(L.card.face))o.face=L.card.face;else delete o.face;
      var m=petMine();if(L.pet&&m&&L.pet.k===m.k&&L.pet.w){var C=pzCl();Object.keys(L.pet.w).forEach(function(sl){var id=L.pet.w[sl];if(id&&C[id]&&S.owned&&S.owned["pc_"+id])pzSetWear(m.k,sl,id)})}
      persist();try{socPublish(true)}catch(e){}render();v242Paint()}}catch(e){}return r};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV263={snap:v263Snap};
