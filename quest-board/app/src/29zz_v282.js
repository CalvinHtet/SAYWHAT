/* ---------- Cal 2026-12-01 (via APPROVALS): the Closet's three top tabs ----------
   Cal asked for "an option to change the banners here as well your pet's clothes"; LEAD proposed three tabs, Me / Banners / Pet. Cal: "Yes."
   - Me: the Closet as it was (29zz_v280.js): your clothes, the sub-tabs, stars, Sell.
   - Banners: the banners you own (and Studio). Use puts one on your card, which shows at the top. One you own and are not using can be sold
     for 40% of its price, after a confirm, like clothes.
   - Pet: your companion at the top, wearing what it wears, then the clothes you own for each of your companions. Put on / Remove for the one
     that is out; a piece it is not wearing can be sold for 40%. No companion yet: a line saying where they come from. */
var V282TAB="me",V282RATE=.4;
function v282Tabs(){var h='<nav class="qs-tabs v282tabs" aria-label="Closet">';[["me","Me"],["banners","Banners"],["pet","Pet"]].forEach(function(t){
    h+='<button type="button" class="qs-tab'+(V282TAB===t[0]?" on":"")+'" data-v282tab="'+t[0]+'" aria-pressed="'+(V282TAB===t[0])+'">'+t[1]+'</button>'});return h+'</nav>'}
function v282BgPrice(id){var B=typeof pcBy==="function"?pcBy(id):null;return B&&id!=="studio"&&+B[2]>0?Math.floor(B[2]*V282RATE):0}
function v282PcPrice(id){var C=pzCl()[id];return C?Math.floor((PC_PRICE[C.kind]||400)*V282RATE):0}
function v282PcWorn(id){var C=pzCl()[id];if(!C)return false;return pzWorn(C.pet)[pzSlot(C.kind)]===id}
function v282Sell(kind,id,p){return '<button type="button" class="qs-link v280sell" data-v282="sell" data-k="'+kind+'" data-id="'+esc(id)+'">Sell &middot; <i class="coin"></i>'+p.toLocaleString()+'</button>'}
function v282Banners(){var o=pcSt(),own=PCBG.filter(function(b){return pcHas(b[0])&&(b[0]==="studio"||o.own[b[0]])});
  return '<section class="qs-sec"><h3>Your banners</h3><div class="qs-grid">'+own.map(function(b){var id=b[0],use=o.bg===id,u=id==="studio"?null:pcThumb(id),p=v282BgPrice(id);
    var btn=use?'<button class="qs-btn ghost" disabled>On your card</button>':'<button class="qs-btn alt" data-act="pcuse" data-id="'+id+'">Use</button>';
    return '<article class="qs-card pc-bgc'+(use?" on":"")+'" data-card="pcbg_'+id+'"><div class="pcard pc-'+id+' mini"'+(u?' style="background-image:url(&quot;'+esc(u)+'&quot;)"':'')+'></div><h4>'+esc(b[1])+'</h4>'+btn+(p&&!use?v282Sell("bg",id,p):'')+'</article>'}).join("")+'</div>'
    +(own.length<2?'<p class="qs-note">More banners are in the Shop, under Interface.</p>':'')+'</section>'}
function v282Pets(){var o=p2(),ks=PET_ORDER.filter(function(k){return o.own[k]});
  if(!ks.length)return '<section class="qs-sec"><p class="qs-note">'+(effLvl()>=PETLV?'No companion yet. Adopt one in the Pet Store.':'No companion yet. Your first one comes at level '+PETLV+', from the Pet Store.')+'</p></section>';
  var C=pzCl(),out="";ks.forEach(function(k){var ids=Object.keys(C).filter(function(id){return C[id].pet===k&&S.owned&&S.owned["pc_"+id]}).sort(function(a,b){return ["head","neck","base","body","aura"].indexOf(C[a].kind)-["head","neck","base","body","aura"].indexOf(C[b].kind)});
    out+='<section class="qs-sec"><h3>'+esc(o.own[k].n||PETS[k].name)+'&rsquo;s clothes</h3>'+(ids.length?'<div class="qs-grid">'+ids.map(function(id){var h=pzClCard(id).replace(/>Put on [^<]+</,'>Put on '+esc(o.own[k].n||PETS[k].name)+'<'),p=v282PcPrice(id);
      return p&&!v282PcWorn(id)?h.replace(/<\/article>$/,v282Sell("pc",id,p)+'</article>'):h}).join("")+'</div>':'<p class="qs-note">Nothing yet. New pieces drop in the Pet Store.</p>')+'</section>'});
  return out}
function v282PetTop(){try{var m=petMine();if(!m)return "";var P=p2().own[m.k]||{},w=pzWorn(m.k),sp=null;V258BASE=P.form?1:0;try{sp=pzSprite(m.k,0,w,function(){try{if(v280Closet()&&V282TAB==="pet")render()}catch(x){}})}finally{V258BASE=0}
    return '<div class="p2big v282big">'+(sp?'<img class="p2bigpic" data-pzk="'+esc(pzKey(m.k,0,w))+'" src="'+sp.u+'" alt="">':'')+'</div><h3 class="v282nm">'+esc(P.n||PETS[m.k].name)+'</h3>'}catch(e){return ""}}
function v282Paint(){try{if(!v280Closet())return;var q=document.querySelector(".qshop.v280");if(!q)return;
    if(!q.querySelector(".v282tabs")){var top=q.querySelector(".v265top"),t=document.createElement("div");t.innerHTML=v282Tabs();var nav=t.firstElementChild;if(top&&top.parentNode)top.parentNode.insertBefore(nav,top.nextSibling);else q.insertBefore(nav,q.firstChild)}
    q.classList.toggle("v282b",V282TAB==="banners");q.classList.toggle("v282p",V282TAB==="pet");if(V282TAB==="me")return;
    [].forEach.call(q.querySelectorAll(".qs-wdf,.qs-wdnone,.v281none"),function(e){e.remove()});
    var rack=q.querySelector(".qs-rack");if(rack)rack.innerHTML=V282TAB==="banners"?v282Banners():v282Pets();
    if(V282TAB==="pet"){var mir=q.querySelector(".qs-mirror"),ph=v282PetTop();if(mir&&ph)mir.innerHTML='<div class="v282pet">'+ph+'</div>'}
    try{if(typeof v81Apply==="function")v81Apply();if(typeof v77Scan==="function")v77Scan()}catch(e){}}catch(e){}}
var v282Render=render;render=function(){var r=v282Render.apply(this,arguments);v282Paint();return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v282tab],[data-v282]");if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.hasAttribute("data-v282tab")){V282TAB=b.getAttribute("data-v282tab");render();return}
  var a=b.getAttribute("data-v282"),k=b.getAttribute("data-k"),id=b.getAttribute("data-id");
  if(a==="sell"){var nm,p;if(k==="bg"){var B=pcBy(id);if(!B||!pcSt().own[id]||pcSt().bg===id)return;nm=B[1];p=v282BgPrice(id)}else{var C=pzCl()[id];if(!C||!S.owned["pc_"+id]||v282PcWorn(id))return;nm=(PCNAME[id]||[id])[0];p=v282PcPrice(id)}
    if(!p)return;modal('<div class="card box2 v280m"><span class="label">Sell</span><h2 style="font-size:24px">Sell '+esc(nm)+'?</h2><p class="note">It leaves your Closet for good. You get <b><i class="coin"></i> '+p.toLocaleString()+'</b> (40% of its price).</p>'
      +'<div class="row"><button type="button" class="btn ghost" data-act="mclose">Keep it</button><button type="button" class="btn" data-v282="sellok" data-k="'+k+'" data-id="'+esc(id)+'">Sell</button></div></div>');return}
  if(a==="sellok"){var p2v,nm2;if(k==="bg"){var o=pcSt(),B2=pcBy(id);if(!B2||!o.own[id]||o.bg===id)return;p2v=v282BgPrice(id);nm2=B2[1];delete o.own[id]}
    else{var C2=pzCl()[id];if(!C2||!S.owned["pc_"+id]||v282PcWorn(id))return;p2v=v282PcPrice(id);nm2=(PCNAME[id]||[id])[0];delete S.owned["pc_"+id]}
    if(!p2v)return;S.coins+=p2v;S.earnedC=(S.earnedC||0)+p2v;persist();try{closeModals()}catch(x){}try{qbSnd("buy")}catch(x){}pop("Sold "+nm2+": +"+p2v.toLocaleString()+" coins");try{V231KEEP=window.scrollY}catch(x){}render()}},true);
htabCss("qb-v282-css",".qshop.v280 .v282tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 10px}.qshop.v280 .v282tabs .qs-tab{min-height:38px;font-weight:700}"
  +".qshop.v280 .v282pet{display:flex;flex-direction:column;align-items:center;width:100%;gap:4px}.qshop.v280 .v282big{display:flex;justify-content:center;align-items:flex-end;height:170px}"
  +".qshop.v280 .v282big img{max-height:170px;width:auto;display:block}.qshop.v280 .v282nm{margin:0;font-size:18px}.qshop.v280.v282b .pc-bgc .pcard.mini{aspect-ratio:3/4;width:100%;background-size:cover;background-position:center}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV282={tab:function(k){if(k)V282TAB=k;return V282TAB},bgPrice:v282BgPrice,pcPrice:v282PcPrice};
