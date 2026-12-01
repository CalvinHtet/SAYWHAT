/* ---------- Cal 2026-12-01 (via APPROVALS): crawls pay in full whether or not you did your tasks ----------
   Cal: "Crawl income does not need to be reduced if no tasks are not done. Only the building view for the kode plaza and the mall where you
   earn passive income are affected by not doing tasks. Also remove any word of "the town works faster" or anything like that if we have not
   unlocked anything that provides passive income yet."
   - A crawl's coins no longer follow the day's town speed (openMult, the Daily Quest bar): dngClaim runs with it at 100%, so the claim
     window's "The town ran at N% today, so the loot was trimmed" line never shows. Businesses (Kode Plaza, the Mall) still follow it.
   - Until a save owns something that earns passive income (ECON.bizDay rooms built), lines about the town running faster are dropped: the
     hidden chest's "and the town runs 10% faster" and the meter's "the more your rooms earn today". */
var v294Claim=dngClaim;dngClaim=function(){var om=openMult;openMult=function(){return 1};try{return v294Claim.apply(this,arguments)}finally{openMult=om}};
function v294Biz(){try{var B=ECON.bizDay||{};return (S.base&&S.base.slots||[]).some(function(r){return r&&B[r.t]})}catch(e){return true}}
function v294Strip(root){try{if(v294Biz())return;[].forEach.call((root||document).querySelectorAll(".note,.dg-buff,p"),function(p){var t=p.innerHTML;
    var t2=t.replace(/ and the town runs 10% faster\./,".").replace(/Your town runs at the bar's speed: the fuller it is, the more your rooms earn today\. ?/,"");if(t2!==t)p.innerHTML=t2})}catch(e){}}
var v294Render=render;render=function(){var r=v294Render.apply(this,arguments);v294Strip();return r};
try{new MutationObserver(function(){v294Strip(document.getElementById("layer"))}).observe(document.getElementById("layer")||document.body,{childList:true,subtree:true})}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV294={biz:v294Biz};
/* QA FIX (v2.28 batch 1): the Lounge's crawl card still showed "Quest effort N%" (10_app_a.js dngHtml), and the Daily Quest (i) still
   promised room earnings (29zz_v144.js / 29zz_lean.js QBINFO.dq). The effort figure goes (crawls pay in full); for a save with no
   business the Daily Quest line says only what the hidden chest does: "Finding the hidden chest adds 10% XP tomorrow." */
var v294Dng=dngHtml;dngHtml=function(){var h=v294Dng.apply(this,arguments);try{h=h.replace(/ &middot; Quest effort <b>\d+%<\/b>/g,"")}catch(e){}return h};
(function(){try{var D=QBINFO.dq,f=D&&D[1];if(typeof f!=="function")return;
  D[1]=function(){var L=f.apply(this,arguments);try{if(!v294Biz())L=L.map(function(s){return typeof s==="string"&&/rooms earn today/.test(s)?"Finding the hidden chest adds 10% XP tomorrow.":s})}catch(e){}return L}}catch(e){}})();
/* QA LOWs (v2.28 batch 1): the Lounge's help still said "Each ally has one perk" (since crawl parties, 29zz_v284.js, each has four stats);
   and the streak bonus cap counted "has a streakcap special" once, so the class perk (29zz_v288.js) added nothing for a player who also
   has an ally's +5% cap: each streakcap special now adds its 5%. */
try{(ROOMHELP.crawls.pts||[]).forEach(function(p){if(p[0]==="Send someone")p[1]="Tap Crawl on a dungeon and pick who goes. Each ally has four stats, and the arrows show who suits that dungeon. Each can go twice a day."})}catch(e){}
streakCap=function(){var n=0;try{activeBuffs().forEach(function(x){if(x.b&&x.b.special==="streakcap")n++})}catch(e){}return .30+.05*n+(S.cls==="vanguard"?.10:0)+(S.owned&&S.owned.bf_streak?.05:0)};
if(!(window.QB_WEB&&QB_WEB.noTest)){window.__qbV294=window.__qbV294||{};window.__qbV294.cap=function(){return {cap:streakCap(),n:activeBuffs().filter(function(x){return x.b&&x.b.special==="streakcap"}).length}};window.__qbV294.help=function(){return (ROOMHELP.crawls.pts||[]).map(function(p){return p[1]})[0]}}
