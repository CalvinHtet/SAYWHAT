/* ---------- Cal 2026-12-01 (UI pass): finds you can see, and one simple Relics screen ----------
   Cal: "I think there is a lot of redundancies here because there is milestone relics which have an icon for each one, but then the relic
   collection which just has little diamond icons. There has to be a way to simplify this and not have so many windows. In the dungeon crawl
   menu, there are also trophies at the bottom but no picture of the trophy. Please put the picture of the trophy there next to each item
   found on a crawl and then remove the trophies tab from the relics menu."
   - The Lounge: under each dungeon, its treasures. A found one shows its picture (the trophy piece, the ally you rescued, the Rift Mask), named
     on hover and for screen readers; one still hidden is a lit chest (29zz_v214.js drew dark chests for found ones).
   - Relics: one screen, one grid, "Your relics": every relic you have, milestone or collection, each with its picture, then one line with how
     many are still to find. No Trophies tab (the pieces show in the Lounge and on display in the Armory), and no rows of locked "?" tiles. */
function v281Ally(n){try{var art=window.QBART&&QBART["ui_ally_"+n.id+".webp"];if(art)return '<img class="v281ic" src="'+art+'" alt="">';var L=typeof v210Look==="function"?v210Look("a:"+n.id):null;if(L)return '<span class="v281ic v281fig">'+calImg(L,"still",58,"")+'</span>'}catch(e){}return '<span class="v281ic v281ch0">&#9733;</span>'}
v214Chests=function(d){try{var D=dngInit(),out=[];
    (DGLOOT[d.id]||[]).forEach(function(L){L[1].forEach(function(id){var T=TSETS[L[0]],p=T&&T.pieces.filter(function(x){return x.id===id})[0];out.push(dgHas(L[0],id)?{n:p?p.name:"",h:dgIcon(L[0],id)}:null)})});
    DNPC.forEach(function(n){if(n.d===d.id)out.push(D.npcs[n.id]?{n:n.name,h:v281Ally(n)}:null)});
    if(DGWEAR.from.indexOf(d.id)>=0){var it=shopItem(DGWEAR.id);out.push(S.owned[DGWEAR.id]&&it?{n:it[2],h:'<img class="v281ic" src="'+itemArt(it)+'" alt="">'}:null)}
    if(!out.length)return "";var left=out.filter(function(x){return !x}).length;
    return '<span class="v214ch v281row" aria-label="'+left+' of '+out.length+' treasures still hidden">'+out.sort(function(a,b){return (a?0:1)-(b?0:1)}).map(function(x){return x?'<span class="v281f" title="'+esc(x.n)+'" aria-label="Found: '+esc(x.n)+'">'+x.h+'</span>':'<i class="v214c lit"></i>'}).join("")+'</span>'}catch(e){return ""}};
/* Relics: one grid */
var v281Tr=trophyHtml;trophyHtml=function(){try{DGTAB="relics"}catch(e){}var h=v281Tr.apply(this,arguments);
  try{var d=document.createElement("div");d.innerHTML=h;var tabs=d.querySelector(".dg-tabs");if(tabs)tabs.remove();
    var items=[],left=0,secs=[].slice.call(d.querySelectorAll("section"));
    secs.forEach(function(sec){var lab=(sec.querySelector("h3.label")||{}).textContent||"";
      if(/^Milestone relics/i.test(lab)){[].forEach.call(sec.querySelectorAll(".dg-pc:not(.lock)"),function(x){items.push(x.outerHTML)});var m=/(\d+) more to discover/.exec(sec.textContent);if(m)left+=+m[1];sec.remove()}
      else if(/^Relic collection/i.test(lab)){[].forEach.call(sec.querySelectorAll(".r2:not(.lock)"),function(x){items.push('<div class="dg-pc v281r2">'+x.innerHTML+'</div>')});left+=sec.querySelectorAll(".r2.lock").length;sec.remove()}});
    var grid='<section class="card panel v281rel"><h3 class="label">Your relics &middot; '+items.length+'</h3>'+(items.length?'<div class="dg-grid">'+items.join("")+'</div>':'<p class="note">Nothing yet. Relics come from milestones and crawl chests.</p>')+(left?'<p class="note">'+left+' more to find.</p>':'')+'</section>';
    d.insertAdjacentHTML("afterbegin",grid);var back=d.querySelector(".zx-back");if(back)d.insertBefore(back,d.firstChild);h=d.innerHTML}catch(e){}return h};
htabCss("qb-v281-css",".v281row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.v281row .v281f{width:34px;height:34px;border-radius:9px;background:rgba(255,255,255,.06);border:1px solid rgba(255,210,122,.35);display:grid;place-items:center;overflow:hidden}"
  +".v281row .v281ic{max-width:30px;max-height:30px;object-fit:contain;display:block}.v281row .v281ic.dg-ic,.v281row .dg-ic{width:30px!important;height:30px!important;font-size:16px}.v281row .v281fig{width:30px;height:30px;overflow:hidden;display:flex;justify-content:center;align-items:flex-start}.v281row .v281fig img{height:66px!important;width:auto!important;margin-top:-2px}"
  +".v281rel .v281r2 b{display:block}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV281={chests:function(id){return v214Chests(DNG.filter(function(d){return d.id===id})[0])}};
