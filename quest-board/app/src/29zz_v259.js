/* ---------- Cal 2026-12-01: a dungeon's ally is found by its 10th crawl at the latest ----------
   Cal: "It is quite hard for me to unlock the next ally. Make the allies a guaranteed discovery by the 10th crawl in that dungeon if i have
   not unlocked it yet. Don't add any text such as "guaranteed ally in the next run"."
   - Each dungeon counts the crawls brought home from it (S.dng.dc[id]). On the 10th (or any later one) while its trapped ally (DNPC) is
     still there, that crawl's find is the ally, whatever else it would have been. Nothing on screen says so beforehand.
   - Saves from before this start from the crawl log they still have (the last six crawls, by dungeon name). */
var V259N=10;
function v259Count(){var D=dngInit();if(!D.dc||typeof D.dc!=="object"){D.dc={};try{(D.log||[]).forEach(function(l){var d=DNG.filter(function(q){return q.name===l.d})[0];if(d)D.dc[d.id]=(D.dc[d.id]||0)+1})}catch(e){}}return D.dc}
var v259Find=crawlFind;crawlFind=function(d,r){try{var D=dngInit(),dc=v259Count(),n=(dc[d.id]||0)+1;dc[d.id]=n;
    var ally=DNPC.filter(function(x){return x.d===d.id&&!D.npcs[x.id]})[0];
    if(ally&&n>=V259N&&!(r&&r.npc)){D.dry=0;return dgGive({kind:"ally",id:ally.id})}}catch(e){}
  return v259Find.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV259={find:function(id){var d=DNG.filter(function(q){return q.id===id})[0];return crawlFind(d,{})},count:v259Count};
