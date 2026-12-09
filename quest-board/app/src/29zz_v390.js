/* ---------- Dungeon-only wearables, phase 2 (docs/specs/2026-12-08_SPEC_dungeons_expansion.md) ----------
   Each dungeon holds 2 pieces you can only find by crawling it (Cal 12-08: "A new dungeon's 8 = 3 armory + 2 wearables + 3 relics").
   V390W lists them per dungeon; V390ROWS are their Shop rows (price 0, b:"dungeon", dungeon:1, never on sale), both filled when Cal
   approves the pieces. A piece counts in its dungeon (treasure chests, the prize row, the Cleared fold, what a crawl can find) only if
   its row and art are in the build and it fits the player: Cal 12-08, a man's character never gets the dresses ("Just like how they dont
   have men's section in a lingerie store"), so fo:1 pieces do not exist for him (and mo:1 ones not for her); his dungeon is Cleared
   without them. Found = owned (the Closet), like the Rift Mask (29d_dungeon.js). */
var V390W={};
var V390ROWS=[];
V390ROWS.forEach(function(r){if(!shopItem(r[0]))SHOP.push(r)});
function v390Ok(id){try{var it=shopItem(id);if(!it||!it[6]||!it[6].dungeon)return false;if(!itemFits(it))return false;
  /* its icon must really be in the build (QA b080c4ac LOW: itemArt falls back to a path that may not exist) */
  var n="icon_"+it[6].gar+".webp";return !!((window.QBART&&QBART[n])||(typeof v355Url==="function"&&v355Url(n)))}catch(e){return false}}
function v390Ids(d){return (V390W[d&&d.id]||[]).filter(v390Ok)}
var v390Wear=v379Wear;v379Wear=function(d){return v390Wear.apply(this,arguments).concat(v390Ids(d))};
var v390Hid=crawlHidden;crawlHidden=function(d){var out=v390Hid.apply(this,arguments);
  try{v390Ids(d).forEach(function(id){if(!S.owned[id]&&!out.some(function(g){return g.kind==="wear"&&g.id===id}))out.push({kind:"wear",id:id})})}catch(e){}return out};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV390={W:V390W,ids:v390Ids,ok:v390Ok};
