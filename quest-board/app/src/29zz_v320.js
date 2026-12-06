/* ---------- Cal 2026-12-05: pets wear three things, no necklaces ----------
   Cal: "For the pets, there should only be 3 equippable item slots. Anything more gets too cluttered. No Necklaces. I want a hat
   category, a shirt category, and an aura category that contains jetpacks or wings or dynamic auras that are animated."
   - Slots: hat (head), shirt (body) and aura. The neck slot is gone. The Pet Store's categories read Hat, Shirt, Aura (29zz_v300.js).
   - The slime's base pieces (belts, its ruffle collar, its scarf) were worn in the neck slot; they are shirt pieces now.
   - The jetpack and the wings (ps_jetpack, ps_wings) are aura pieces now. They are still drawn where they were painted (on the body,
     over the pet: pzPlace below), only worn in the aura slot. Their pieces' kind reads "wing" so every pzSlot(kind) caller agrees.
   - Necklaces and collars (kind "neck": the wolf's, the wyvern's and the dogs') leave the store and the Closet. A save that owned any
     gets their current price back once, in a letter from Cal, and they come off; the auras with parts keep moving (29zz_v306.js).
   - A save, a saved look or another player's card that still has the old slots is read into the new ones (pzSetWear, pzSafePet). */
var V320WING={ps_jetpack:1,ps_wings:1},V320WINGRE=/^p[a-z]_(jetpack|wings)$/;/* ROOMS's wolf and wyvern jetpacks and wings (pw_/pv_) join by name when their art lands */
var v320Cl=pzCl;pzCl=function(){var C=v320Cl.apply(this,arguments);try{if(C&&!C.__v320&&Object.keys(C).length){Object.keys(C).forEach(function(id){if((V320WING[id]||V320WINGRE.test(id))&&C[id].kind==="body")C[id].kind="wing"});
  Object.defineProperty(C,"__v320",{value:1,enumerable:false})}}catch(e){}return C};
pzSlot=function(kind){return kind==="base"?"body":kind==="wing"?"aura":kind};
try{PC_PRICE.wing=PC_PRICE.body}catch(e){}/* what they cost as body pieces (the economy's x1.15 runs after this file) */
/* a wing piece is placed as the body piece it was painted as, once, over the pet (no back half) */
var v320Place=pzPlace;pzPlace=function(id,who,f,fi,back){var it=pzCl()[id];if(!it||it.kind!=="wing")return v320Place.apply(this,arguments);if(back)return null;
  it.kind="body";try{return v320Place.apply(this,arguments)}finally{it.kind="wing"}};
/* the store: Hat, Shirt, Aura; neck pieces in none of them */
try{V300CATS.forEach(function(c){if(c[0]==="body")c[1]="Shirt"})}catch(e){}
var v320Cat=v300Cat;v300Cat=function(id){var k=v300Kind(id);if(k==="neck")return "";if(k==="wing"||V320WING[id]||V320WINGRE.test(id))return "aura";return v320Cat.apply(this,arguments)};
/* wearing: the slot always comes from the piece, and nothing goes on a neck */
function v320Slot(id){var c=id&&pzCl()[id];return c?pzSlot(c.kind):""}
var v320Set=pzSetWear;pzSetWear=function(who,slot,id){if(id){var s=v320Slot(id);if(!s||s==="neck")return;slot=s}else if(slot==="neck")return;return v320Set.call(this,who,slot,id)};
/* someone else's card (or an old saved look): each piece of theirs in its new slot, the first one wins a slot, necklaces dropped */
var v320Safe=pzSafePet;pzSafePet=function(p){try{if(p&&typeof p==="object"&&p.w&&typeof p.w==="object"&&PETS[p.k]){var C=pzCl(),w={};
    ["head","aura","body","neck"].forEach(function(s){var id=p.w[s];if(typeof id!=="string"||!C[id]||C[id].pet!==p.k)return;var t=pzSlot(C[id].kind);if(t==="neck"||w[t])return;w[t]=id});
    p=Object.assign({},p,{w:w})}}catch(e){}return v320Safe.call(this,p)};
/* the save, once: worn pieces moved to their new slots, necklaces off and refunded (S.v320 records it) */
function v320Fix(o){if(!o||typeof o!=="object")return;var C=pzCl();Object.keys(o).forEach(function(who){var w=o[who];if(!w||typeof w!=="object")return;
  var b=w.body;if(b&&C[b]&&C[b].kind==="wing"){delete w.body;if(!w.aura)w.aura=b}
  var n=w.neck;delete w.neck;if(n&&C[n]&&C[n].kind==="base"&&!w.body)w.body=n})}
function v320Neck(){var C=pzCl();return Object.keys(C).filter(function(id){return C[id].kind==="neck"})}
function v320Mark(){try{if(!S||!S.created||S.v320)return;var C=pzCl();if(!Object.keys(C).length)return;/* the clothes data isn't in yet */
  v320Fix(S.petw);v320Fix(S.dogw);
  var had=v320Neck().filter(function(id){return S.owned&&S.owned["pc_"+id]}),each=+(PC_PRICE.neck)||0;
  had.forEach(function(id){delete S.owned["pc_"+id]});
  S.v320={had:had,c:had.length*each,d:today()};if(S.v320.c){S.coins=(S.coins||0)+S.v320.c;S.spent=Math.max(0,(S.spent||0)-S.v320.c)}persist()}catch(e){}}
/* the letter says what was paid back; the coins were added with the fix above (so a letter read twice never pays twice) */
INBOXGEN.push(function(){v320Mark();try{var R=S.v320;if(!R||!R.c)return [];var n=R.had.length;
  return [{id:"v320neck",from:"Cal",d:R.d,subj:"Your pet's "+(n>1?"necklaces":"necklace"),coins:0,
    body:"<p>Pets now wear three things: a hat, a shirt and an aura. Necklaces are gone, so I took "+(n>1?"your "+n+" off and put":"yours off and put")+" <b>"+R.c.toLocaleString()+" coins</b> back in your purse, what "+(n>1?"they":"it")+" cost.</p>"}]}catch(e){return []}});
setTimeout(function v320Go(){try{if(typeof loaded==="undefined"||!loaded||!S||!S.created)return setTimeout(v320Go,2000);v320Mark();if(!S.v320)setTimeout(v320Go,3000)}catch(e){}},2000);
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV320={slot:pzSlot,neck:v320Neck,mark:v320Mark,fix:v320Fix,cat:function(id){return v300Cat(id)},cats:function(){return V300CATS.map(function(c){return c.slice()})},wear:function(who,id){pzSetWear(who,"body",id)},safe:function(q){return pzSafePet(q)},price:function(k){return PC_PRICE[k]},mail:function(){var o=[];INBOXGEN.forEach(function(g){try{o=o.concat(g()||[])}catch(e){}});return o.map(function(m){return m.id})}};
