/* ---------- Cal 2026-12-01/02 (via APPROVALS; docs/specs/2026-12-02_SPEC_parlor_closet.md, section 4 and Cal's answers): the Closet at a glance ----------
   Cal: "make all the clothes that i have bought smaller icons that fit into a row of 4? Remove the equip button and the description for each
   item. Make it so that clicking the icon will just show a checkmark (in my color palette) that indicates it is being worn and clicking it
   again will deselect it and remove that clothing item." "Back should be its own tab once someone purchases their first back item."
   Accessories get sub-tabs Neck, Earrings, Piercings, kept sparse. The slots row with dashed empty boxes: "yes". Long-press toggles Favorite.
   "let's make the option to sell stuff as an option in the street shop and pet shop for the pet items. Banners, poses, and anything from the
   stylist and tattoo parlor cannot be sold" (40%, and the worn/free/starter rules stay).
   - Closet, Me: every piece you own is an icon, 4 a row, in sections that are the tabs (29zz_v181.js): Favorites, Hats, Tops, Bottoms,
     Shoes, Accessories (sub-tabs Neck, Earrings, Piercings, Gloves, Glasses & Masks; only those you own pieces in), Back (only once you own
     a back piece), Face and Hair (their sub-tabs as 29zz_v280.js had them).
   - Tap an icon: worn, with a checkmark in your theme colour (--accent). Tap a worn one: off. Your own starting piece (what you were made
     in) can't be taken off, only swapped, so tapping it says so. A top, bottom, shoes or hair you take off goes back to your own.
     Accessories: the first goes in Accessory 1; from level ECON.accLv a piece for another part of the body goes in Accessory 2; a piece for
     the same part as one you wear swaps with it; with both full, it takes Accessory 2's place. Taking Accessory 1 off moves 2 up.
   - Long-press (half a second, finger or mouse) toggles Favorite: a small star on the icon, and the Favorites tab. The tap does not also fire.
   - Your slots row above the tabs: Hat, Face (glasses, masks), Neck, Top, Gloves, Bottom, Shoes, then Back, Earrings and Piercing once you
     own one, then Accessory 1 and Accessory 2 (from its level). Filled: the piece; open: a dashed box with a faint "+". A tap opens its tab.
   - Sell leaves the Closet (29zz_v280.js cards, 29zz_v282.js banners and pet clothes). It is on an owned piece's card in the Street Shop
     (clothes from a brand) and in the Pet Store (pet clothes): 40% of the market price, after a confirm, never what is worn, never a free
     or starter piece. The Stylist's pieces, the Tattoo Parlor's, banners and poses are never sold. */
var V295SUB={},V295SKIP=false,V295LP={t:0,x:0,y:0};
var V295ACC=[["neck","Neck"],["ear","Earrings"],["pierce","Piercings"],["gloves","Gloves"],["glasses","Glasses & Masks"],["other","More"]];
var V295SEC=[["fav","Favorites"],["hat","Hats"],["top","Tops"],["bottom","Bottoms"],["shoes","Shoes"],["acc","Accessories"],["back","Back"],["face","Face"],["hair","Hair"]];
var V295TAT={a_tattoo:"Face tattoos",a_tatarm:"Arm tattoos",a_tatleg:"Leg tattoos"};
var V295SELLSL={a_hat:1,a_top:1,a_pants:1,a_shoes:1,a_acc:1,a_back:1};
function v295Me(){try{return v280Closet()&&V282TAB==="me"}catch(e){return false}}
function v295Shub(){try{return view==="shop"&&typeof shubOf==="function"?shubOf():""}catch(e){return ""}}
function v295Mine(){return SHOP.filter(function(x){return isRigItem(x)&&S.owned[x[0]]&&itemFits(x)})}
function v295Rig(it){try{return (typeof acc2Slot==="function"?acc2Slot(it):"")||""}catch(e){return ""}}
/* earrings and piercings (the Tattoo Parlor's, when they come): told apart by their slot, rig slot or kind */
function v295Kind(it){var m=it[6]||{},t=[it[1],v295Rig(it),m.kind||"",m.cat||""].join(" ").toLowerCase();
  if(/(^|[\s_])ear/.test(t))return "ear";if(/pierc/.test(t))return "pierce";return ""}
function v295Cat(it){if(v295Kind(it))return "acc";if(/^a_tat/.test(it[1]))return "face";/* the Tattoo Parlor's arm and leg tattoos (29zz_v296.js) sit with the face tattoos */var c=wdCatOf(it);return c==="head"||c==="neck"||c==="gloves"?"acc":c}
function v295AccSub(it){var k=v295Kind(it);if(k)return k;var z=v295Rig(it);if(/^(glasses|mask)/.test(z))return "glasses";if(/^neck/.test(z))return "neck";if(/^(arms|hands|gloves|wrist)/.test(z))return "gloves";
  var c=wdCatOf(it);return c==="head"?"glasses":c==="neck"?"neck":c==="gloves"?"gloves":"other"}
function v295SubOf(c,it){if(c==="acc")return v295AccSub(it);if(c==="face"||c==="hair")return it[1];return ""}
function v295SubName(c,k){if(V295TAT[k])return V295TAT[k];if(c==="acc"){var a=V295ACC.filter(function(x){return x[0]===k})[0];return a?a[1]:"More"}
  var s=(V280SUB[c]||[]).filter(function(x){return x[0]===k})[0];if(s)return s[1];var g=(typeof SLOTS!=="undefined"?SLOTS:[]).filter(function(x){return x[0]===k})[0];return g?g[1]:"More"}
function v295SubOrder(c){if(c==="acc")return V295ACC.map(function(x){return x[0]});var o=(V280SUB[c]||[]).map(function(x){return x[0]});if(c==="face"){var i=o.indexOf("a_tattoo");o.splice(i<0?o.length:i+1,0,"a_tatarm","a_tatleg")}return o}
/* worn: in its slot, the second accessory, or your own starting piece while nothing else is in that slot */
function v295Cur(sl){var id=S.eq&&S.eq[sl];return id&&S.owned[id]?id:null}
function v295On(it){if(!it||!S.owned[it[0]])return false;var cur=v295Cur(it[1]);if(cur===it[0])return true;if(!cur&&qsOriginal(it))return true;
  if(it[1]==="a_acc"){var q=acc2Item(null);return !!q&&q[0]===it[0]}return false}
function v295Tile(it){var on=v295On(it),fav=!!v280Fav()[it[0]];
  return '<button type="button" class="v295ic'+(on?" on":"")+(fav?" fav":"")+'" data-v295="t" data-id="'+esc(it[0])+'" aria-pressed="'+on+'" aria-label="'+esc(it[2])+(on?", worn":"")+(fav?", favorite":"")+'" title="'+esc(it[2])+'">'
    +qsThumb(it)+(fav?'<i class="v295st" aria-hidden="true">&#9733;</i>':'')+(on?'<i class="v295ck" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12"><path d="M3.2 8.4l3 3 6.6-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></i>':'')+'</button>'}
function v295Rack(mine){var F=v280Fav(),secs={},names={},order=V295SEC.map(function(s){names[s[0]]=s[1];return s[0]});
  var at=function(x){var i=WDSLOT.indexOf(x[1]);return i<0?99:i};
  mine.forEach(function(it){var c=v295Cat(it);if(!names[c]){names[c]=((WDCAT.filter(function(w){return w[0]===c})[0])||[0,"More"])[1];order.push(c)}(secs[c]=secs[c]||[]).push(it)});
  var favs=mine.filter(function(it){return F[it[0]]});if(favs.length)secs.fav=favs;
  return order.filter(function(c){return secs[c]&&secs[c].length}).map(function(c){var its=secs[c].slice().sort(function(a,b){return at(a)-at(b)}),nav="";
    if(c==="acc"||c==="face"||c==="hair"){var keys=[];its.forEach(function(it){var k=v295SubOf(c,it);if(keys.indexOf(k)<0)keys.push(k)});var ord=v295SubOrder(c);
      keys.sort(function(a,b){var x=ord.indexOf(a),y=ord.indexOf(b);return (x<0?99:x)-(y<0?99:y)});
      if(keys.length>1){var sel=keys.indexOf(V295SUB[c])>=0?V295SUB[c]:keys[0];its=its.filter(function(it){return v295SubOf(c,it)===sel});
        nav='<nav class="qs-tabs v295sub" aria-label="'+esc(names[c])+'">'+keys.map(function(k){return '<button type="button" class="qs-tab'+(k===sel?" on":"")+'" data-v295sub="'+c+'" data-s="'+esc(k)+'" aria-pressed="'+(k===sel)+'">'+esc(v295SubName(c,k))+'</button>'}).join("")+'</nav>'}}
    return '<section class="qs-sec v295sec" data-v295c="'+c+'"><h3>'+esc(names[c])+'</h3>'+nav+'<div class="v295grid">'+its.map(v295Tile).join("")+'</div></section>'}).join("")}
/* the slots row: what each part of the body wears now */
function v295Box(it){var s=it[1];if(s==="a_hat")return "hat";if(s==="a_top")return "top";if(s==="a_pants")return "bottom";if(s==="a_shoes")return "shoes";var c=v295Cat(it);if(c==="back")return "back";
  if(c==="acc"){var k=v295AccSub(it);return k==="glasses"?"face":k==="other"?"":k}return ""}
function v295SlotList(mine){var worn=mine.filter(v295On),pick=function(k){return worn.filter(function(it){return v295Box(it)===k})[0]||null},has=function(k){return mine.some(function(it){return v295Box(it)===k})};
  var a1=v295Cur("a_acc")?shopItem(v295Cur("a_acc")):null,a2=acc2Item(null),L=[];
  var add=function(k,n,it,sec,sub){L.push({k:k,n:n,it:it,sec:sec,sub:sub||""})};
  add("hat","Hat",pick("hat"),"hat");add("face","Face",pick("face"),"acc","glasses");add("neck","Neck",pick("neck"),"acc","neck");add("top","Top",pick("top"),"top");
  add("gloves","Gloves",pick("gloves"),"acc","gloves");add("bottom","Bottom",pick("bottom"),"bottom");add("shoes","Shoes",pick("shoes"),"shoes");
  if(has("back"))add("back","Back",pick("back"),"back");if(has("ear"))add("ear","Earrings",pick("ear"),"acc","ear");if(has("pierce"))add("pierce","Piercing",pick("pierce"),"acc","pierce");
  add("acc1","Acc 1",a1&&itemFits(a1)?a1:null,"acc",a1?v295AccSub(a1):"");
  if(effLvl()>=ECON.accLv)add("acc2","Acc 2",a2,"acc",a2?v295AccSub(a2):"");
  return L}
function v295Slots(mine){return '<div class="v295slots" role="group" aria-label="Your slots">'+v295SlotList(mine).map(function(s){
    return '<button type="button" class="v295sl'+(s.it?"":" empty")+'" data-v295="slot" data-k="'+s.k+'" aria-label="'+esc(s.n.replace(/^Acc /,"Accessory "))+(s.it?": "+esc(s.it[2]):": open")+'"><span class="v295bx">'+(s.it?qsThumb(s.it):'<i aria-hidden="true">+</i>')+'</span><small>'+esc(s.n)+'</small></button>'}).join("")+'</div>'}
/* the Me tab's rack is ours; the row of slots goes in above it (29zz_v181.js puts the tabs between) */
var v295WdRack=wdRack;wdRack=function(mine){if(v295Me())try{return v295Rack(mine)}catch(e){}return v295WdRack.apply(this,arguments)};
var v295Shop=shopHtml;shopHtml=function(){var h=v295Shop.apply(this,arguments);try{if(v295Me()&&h.indexOf("v295grid")>=0){var i=h.indexOf('<div class="qs-rack">');if(i>=0)h=h.slice(0,i)+v295Slots(v295Mine())+h.slice(i)}}catch(e){}return h};
var v295Render=render;render=function(){var r=v295Render.apply(this,arguments);try{if(v295Me()){var q=document.querySelector(".qshop.v280");if(q){q.classList.add("v295");[].forEach.call(q.querySelectorAll(".qs-rack .v280sell,.qs-rack .v280star"),function(e){e.remove()})}}}catch(e){}return r};
function v295Keep(){try{V231KEEP=window.scrollY}catch(e){}}
function v295Tap(id){var it=shopItem(id);if(!it||!S.owned[id]||!itemFits(it))return;var sl=it[1],nm=it[2];
  if(v295On(it)){
    if(sl==="a_acc"&&v295Cur("a_acc")!==id){delete S.eq.a_acc2;v295Keep();persist();render();return}
    if(v295Cur(sl)!==id){pop("That's your own "+(sl==="a_hair"?"hair":sl==="a_pants"?"bottom":sl==="a_shoes"?"pair":sl==="a_top"?"top":"look")+". Pick another to swap it.");return}
    if(sl==="a_acc"){delete S.eq.a_acc;var q2=S.eq.a_acc2&&S.owned[S.eq.a_acc2]?shopItem(S.eq.a_acc2):null;delete S.eq.a_acc2;if(q2)S.eq.a_acc=q2[0];v295Keep();persist();render();return}
    v295Keep();unequip(sl);return}
  if(sl!=="a_acc"){v295Keep();equip(id);return}
  /* an accessory: a second one only from its level, never two on the same part of the body */
  if(!v295Cur("a_acc")&&S.eq.a_acc2){if(S.owned[S.eq.a_acc2])S.eq.a_acc=S.eq.a_acc2;delete S.eq.a_acc2}
  var a1=v295Cur("a_acc")?shopItem(S.eq.a_acc):null,two=effLvl()>=ECON.accLv,msg="";
  if(!a1)S.eq.a_acc=id;
  else if(!two||acc2Slot(a1)===acc2Slot(it)){S.eq.a_acc=id;msg=a1[2]+" off, "+nm+" on"+(two?"":". A second accessory opens at level "+ECON.accLv)}
  else{var a2=acc2Item(null);if(a2&&acc2Slot(a2)!==acc2Slot(it))msg=a2[2]+" off, "+nm+" on";if(acc2Ok(it))S.eq.a_acc2=id;else{S.eq.a_acc=id;msg=a1[2]+" off, "+nm+" on"}}
  v295Keep();persist();render();if(msg)pop(msg)}
function v295Fav(id){var F=v280Fav(),it=shopItem(id);if(!it||!S.owned[id])return;if(F[id])delete F[id];else F[id]=1;persist();try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
  v295Keep();render();pop(F[id]?it[2]+" added to Favorites":it[2]+" taken out of Favorites")}
function v295Go(k){var s=v295SlotList(v295Mine()).filter(function(x){return x.k===k})[0];if(!s)return;var nm=(V295SEC.filter(function(x){return x[0]===s.sec})[0]||[0,""])[1];
  if(s.sub)V295SUB[s.sec]=s.sub;try{V81SEL[v81Key()]=nm}catch(e){}v295Keep();render();
  try{var r=document.querySelector(".qshop .qs-rack");if(r&&r.getBoundingClientRect().top>window.innerHeight-140){var n=document.querySelector(".qshop .v81cats"),y=r.getBoundingClientRect().top+window.scrollY-(n?n.offsetHeight+(parseFloat(n.style.top)||6):0)-8;window.scrollTo(0,Math.max(0,y))}}catch(e){}}
/* long-press: Favorite; the tap that ends it does nothing */
document.addEventListener("pointerdown",function(e){V295SKIP=false;var b=e.target.closest&&e.target.closest(".v295ic");clearTimeout(V295LP.t);V295LP.t=0;if(!b||e.button>0)return;
  V295LP.x=e.clientX;V295LP.y=e.clientY;var id=b.getAttribute("data-id");V295LP.t=setTimeout(function(){V295LP.t=0;V295SKIP=true;v295Fav(id)},500)},true);
document.addEventListener("pointermove",function(e){if(V295LP.t&&Math.abs(e.clientX-V295LP.x)+Math.abs(e.clientY-V295LP.y)>10){clearTimeout(V295LP.t);V295LP.t=0}},true);
["pointerup","pointercancel"].forEach(function(n){document.addEventListener(n,function(){clearTimeout(V295LP.t);V295LP.t=0;if(V295SKIP)setTimeout(function(){V295SKIP=false},450)},true)});
window.addEventListener("scroll",function(){if(V295LP.t){clearTimeout(V295LP.t);V295LP.t=0}},{passive:true});
document.addEventListener("contextmenu",function(e){if(e.target.closest&&e.target.closest(".v295ic,.v295sl"))e.preventDefault()},true);
/* Sell: the Street Shop (clothes from a brand) and the Pet Store (pet clothes); 40% of the market price (29zz_v280.js, 29zz_v282.js) */
function v295CanSell(it){try{if(!it||!S.owned[it[0]]||!V295SELLSL[it[1]])return false;var m=it[6]||{};if(m.basic||m.b==="basics"||/parlor|tattoo|stylist/i.test(m.b||"")||!m.gar)return false;
    if(v295On(it)||v280Worn(it[0]))return false;return v280Price(it[0])>0}catch(e){return false}}
function v295PcWorn(id){var C=pzCl()[id];if(!C)return false;var sl=pzSlot(C.kind);return [C.pet,"pluto","chopstick"].some(function(w){try{return pzWorn(w)[sl]===id}catch(e){return false}})}
function v295PcCan(id){try{return !!(pzCl()[id]&&S.owned["pc_"+id]&&!v295PcWorn(id)&&v282PcPrice(id)>0)}catch(e){return false}}
function v295SellBtn(a,id,p){return '<button type="button" class="qs-link v295sell" data-v295="'+a+'" data-id="'+esc(id)+'">Sell &middot; <i class="coin"></i>'+p.toLocaleString()+'</button>'}
var v295Card=qsCard;qsCard=function(it){var h=v295Card.apply(this,arguments);try{if(v295Shub()==="street"&&v295CanSell(it))h=h.replace(/<\/article>\s*$/,v295SellBtn("sell",it[0],v280Price(it[0]))+'</article>')}catch(e){}return h};
var v295PzCard=pzClCard;pzClCard=function(id){var h=v295PzCard.apply(this,arguments);try{if(v295Shub()==="pets"&&v295PcCan(id))h=h.replace(/<\/article>\s*$/,v295SellBtn("psell",id,v282PcPrice(id))+'</article>')}catch(e){}return h};
/* no Sell in the Closet's Banners and Pet tabs */
function v295NoSell(h){return String(h).replace(/<button[^>]*data-v282="sell"[^>]*>[\s\S]*?<\/button>/g,"")}
var v295Bn=v282Banners;v282Banners=function(){return v295NoSell(v295Bn.apply(this,arguments))};
var v295Pt=v282Pets;v282Pets=function(){return v295NoSell(v295Pt.apply(this,arguments))};
function v295Ask(a,id,nm,p){modal('<div class="card box2 v280m"><span class="label">Sell</span><h2 style="font-size:24px">Sell '+esc(nm)+'?</h2><p class="note">It leaves your Closet for good. You get <b><i class="coin"></i> '+p.toLocaleString()+'</b> (40% of its price).</p>'
  +'<div class="row"><button type="button" class="btn ghost" data-act="mclose">Keep it</button><button type="button" class="btn" data-v295="'+a+'" data-id="'+esc(id)+'">Sell</button></div></div>')}
function v295Sold(nm,p){S.coins+=p;S.earnedC=(S.earnedC||0)+p;persist();try{closeModals()}catch(x){}try{qbSnd("buy")}catch(x){}pop("Sold "+nm+": +"+p.toLocaleString()+" coins");v295Keep();render()}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v295],[data-v295sub]");if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.hasAttribute("data-v295sub")){V295SUB[b.getAttribute("data-v295sub")]=b.getAttribute("data-s");v295Keep();render();return}
  var a=b.getAttribute("data-v295"),id=b.getAttribute("data-id");
  if(a==="t"){if(V295SKIP){V295SKIP=false;return}v295Tap(id);return}
  if(a==="slot"){v295Go(b.getAttribute("data-k"));return}
  if(a==="sell"){var it=shopItem(id);if(v295CanSell(it))v295Ask("sellok",id,it[2],v280Price(id));return}
  if(a==="sellok"){var it2=shopItem(id);if(!v295CanSell(it2))return;var p=v280Price(id);delete S.owned[id];delete v280Fav()[id];v295Sold(it2[2],p);return}
  if(a==="psell"){if(v295PcCan(id))v295Ask("psellok",id,(PCNAME[id]||[id])[0],v282PcPrice(id));return}
  if(a==="psellok"){if(!v295PcCan(id))return;var p2=v282PcPrice(id);delete S.owned["pc_"+id];v295Sold((PCNAME[id]||[id])[0],p2)}},true);
htabCss("qb-v295-css",".qshop.v280 .v295slots{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px 6px;margin:2px 0 8px;padding:10px 8px 8px;border-radius:14px;background:rgba(11,14,26,.62);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}"
  +".v295sl{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;padding:0;margin:0;background:none;border:0;color:#f4f1ea;cursor:pointer;font:inherit;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}"
  +".v295sl .v295bx{width:100%;aspect-ratio:1;border-radius:10px;border:1px solid rgba(255,255,255,.28);background:#f6f2ea;display:grid;place-items:center;overflow:hidden;box-sizing:border-box}"
  +".v295sl.empty .v295bx{border:1.5px dashed rgba(255,255,255,.42);background:rgba(255,255,255,.04)}.v295sl.empty .v295bx i{font-style:normal;font-size:20px;line-height:1;color:rgba(255,255,255,.4)}"
  +".v295sl small{font-size:10px;line-height:1.15;opacity:.85;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
  +".v295sl .qs-img,.v295ic .qs-img{width:100%!important;height:100%!important;aspect-ratio:auto!important;margin:0!important;padding:0!important;border:0!important;outline:0!important;border-radius:0!important;background:transparent!important;flex:none!important}"
  +".v295sl .qs-img img,.v295ic .qs-img img{width:86%;height:86%;object-fit:contain;pointer-events:none;-webkit-user-drag:none}.v295sl .qs-mark,.v295ic .qs-mark{display:none!important}"
  +".qshop.v280 .v295grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}"
  +".v295ic{position:relative;aspect-ratio:1;min-width:0;padding:0;margin:0;border-radius:12px;border:2px solid transparent;background:#f6f2ea;box-shadow:0 2px 6px rgba(0,0,0,.25);cursor:pointer;display:grid;place-items:center;overflow:hidden;box-sizing:border-box;"
  +"-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}"
  +".v295ic.on{border-color:var(--accent,#7c5cff);box-shadow:0 0 0 1px var(--accent,#7c5cff),0 2px 8px rgba(0,0,0,.3)}"
  +".v295ic .v295ck{position:absolute;top:4px;right:4px;width:20px;height:20px;border-radius:50%;background:var(--accent,#7c5cff);color:#fff;display:grid;place-items:center;box-shadow:0 1px 3px rgba(0,0,0,.4);pointer-events:none}"
  +".v295ic .v295st{position:absolute;top:3px;left:5px;font-style:normal;font-size:14px;line-height:1;color:#ffc857;text-shadow:0 0 2px #3a2a00,0 0 5px rgba(255,200,87,.8);pointer-events:none}"
  +".qshop.v280 .v295sub{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px;margin:4px 0 10px;scrollbar-width:none}.qshop.v280 .v295sub::-webkit-scrollbar{display:none}.qshop.v280 .v295sub .qs-tab{flex:0 0 auto;white-space:nowrap;font-size:12px;min-height:32px}"
  +".qs-card .v295sell{display:flex;align-items:center;justify-content:center;gap:5px;margin:8px auto 0;font-size:12px;opacity:.9}.qs-card .v295sell .coin{margin:0}"
  +"@media (min-width:641px){.qshop.v280 .v295slots{grid-template-columns:repeat(auto-fill,minmax(58px,1fr))}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV295={tap:v295Tap,fav:v295Fav,on:function(id){return v295On(shopItem(id))},slots:function(){return v295SlotList(v295Mine()).map(function(s){return s.k+":"+(s.it?s.it[0]:"")})},
  canSell:function(id){return v295CanSell(shopItem(id))},pcCan:v295PcCan,kind:function(id){var it=shopItem(id);return it?v295Cat(it)+"/"+v295SubOf(v295Cat(it),it)+"/"+v295Box(it):null},go:v295Go,sub:V295SUB};
