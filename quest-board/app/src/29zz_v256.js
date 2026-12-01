/* ---------- Cal 2026-12-01: the Pet Store's clothes in categories, with the Shop's tabs ----------
   Cal: "categorize the items in the same way as the shop and provide tabs to quick switch between categories".
   A pet's clothes page listed "This drop" and then the pet's own pieces. It now has one section per kind (Hats, Neckwear or the slime's
   Base, Outfits, Auras), each holding this drop's pieces of that kind and then the ones already owned, inside the Shop's rack, so the
   Shop's category tabs (29zz_v181.js) appear: All first, as on a brand's page, stuck under the pet's card while the page scrolls. */
var V256K=[["head","Hats"],["neck","Neckwear"],["base","Base"],["body","Outfits"],["aura","Auras"]];
p2ClothesBase=function(k){var o=p2(),P=o.own[k],C=pzCl(),two=!!(P&&P.evo),tabs=two?'<nav class="qs-tabs p2forms"><button class="qs-tab'+(P2FORM===1?" on":"")+'" data-act="p2ft" data-id="1">I</button><button class="qs-tab'+(P2FORM===2?" on":"")+'" data-act="p2ft" data-id="2">II</button></nav>':"";
  if(two&&P2FORM===2)return tabs+'<p class="qs-note qs-lead">Nothing has been made in this size yet. Check back after the next drop.</p>';
  var drop=pzDrop(k),own=Object.keys(C).filter(function(id){return S.owned&&S.owned["pc_"+id]&&C[id].pet===k&&drop.indexOf(id)<0}).sort();
  var secs=V256K.map(function(g){var L=drop.filter(function(id){return C[id].kind===g[0]}).concat(own.filter(function(id){return C[id].kind===g[0]}));
    return L.length?'<section class="qs-sec"><h3>'+g[1]+'</h3><div class="qs-grid">'+L.map(pzClCard).join("")+'</div></section>':""}).join("");
  return p2TryHead(k)+tabs+'<p class="qs-note qs-lead p2when">Three new pieces of each kind every Tuesday and Thursday at 6 am.'+(P?"":" Yours to buy once a "+esc(PETS[k].name)+" lives with you.")+'</p>'
    +'<div class="qs-rack p2rack">'+(secs||'<p class="qs-empty">Nothing in this drop yet.</p>')+'</div>'};
/* the tabs start on All here too (29zz_v181.js gives All to a brand's page, the Vault and the Closet) */
var v256Cats=v81Apply;v81Apply=function(){var q=document.querySelector(".qshop"),pet=!!(q&&q.querySelector(".p2rack")&&!q.classList.contains("v201v"));if(pet)q.classList.add("v201v");
  try{return v256Cats.apply(this,arguments)}finally{if(pet)q.classList.remove("v201v")}};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV256={html:function(k){return p2ClothesBase(k)},kinds:V256K};
