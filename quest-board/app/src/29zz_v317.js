/* ---------- Cal 2026-12-05: every ally can be out on a crawl at once ----------
   Cal: "If I have 4 allies, I want to be able to send them on separate dungeons all at once manually. The send all button does this with
   one button AND chooses the highest success rate for all automatically."
   - Crawls at once (dngSlots, 10_app_a.js) were 1, 2 with the Scout Map, and the whole team only once the Coordinator came (6th ally,
     29zz_v289.js). Now it is the whole team from the first ally: send each free ally to their own dungeon by hand, as many as you have.
     Each ally keeps 2 crawls a day, and a hurt ally still rests. Send All stays the Coordinator's: one tap, best chance for everyone.
   - The Scout Map ("Run two dungeon crawls at once", bf_away) has nothing left to sell, so it leaves the Shop's upgrades. A save that
     bought it keeps it (it still adds its away-trip place, awaySlots) and gets its price back once, in a letter from Cal. */
var v317Slots=dngSlots;dngSlots=function(){var n=v317Slots.apply(this,arguments);
  try{if(typeof V289CAP!=="undefined"&&V289CAP!=null)return n;/* tests that pin the cap */n=Math.max(n,v210Team().length)}catch(e){}return n};
/* off sale: out of the singles line, and (QA a7669181) out of the list sysBuffs reads, or it came back as a line of its own */
try{SYSSINGLE=SYSSINGLE.filter(function(id){return id!=="bf_away"})}catch(e){}
var v317Buffs=sysBuffs;sysBuffs=function(items){return v317Buffs.call(this,(items||[]).filter(function(x){return !x||x[0]!=="bf_away"}))};
/* Cal's "separate dungeons": the crawl screen listed the 3 open dungeons around your level (Cal 11-09: 5 rows in all). It now lists one
   open dungeon per ally, at least 3, still with the 2 locked ones above (dngHtml, 10_app_a.js) */
function v317Open(){var n=3;try{n=Math.max(3,v210Team().length)}catch(e){}return n}
function v317Price(){try{var it=shopItem("bf_away");return it?Math.max(0,Math.round(+(it._v0!=null?it._v0:it[3])||0)):0}catch(e){return 0}}
/* the refund letter: only for a save that owned the Scout Map when this version first ran (S.v317 records it, so a later purchase
   through a test hook never adds a second letter) */
function v317Mark(){try{if(!S||!S.created||S.v317)return;S.v317={had:!!(S.owned&&S.owned.bf_away),d:today()};persist()}catch(e){}}
INBOXGEN.push(function(){v317Mark();try{if(!S.v317||!S.v317.had)return [];var p=v317Price();if(!p)return [];
  return [{id:"v317scout",from:"Cal",d:S.v317.d,subj:"Your Scout Map",coins:p,body:"<p>Every ally can now go on a crawl at the same time, so the Scout Map isn't needed for that any more. Here are the coins you paid for it. You keep the map.</p>"}]}catch(e){return []}});
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV317={slots:function(){return dngSlots()},team:function(){return v210Team().length},price:v317Price,mark:v317Mark,sys:function(){return SYSSINGLE.slice()},open:v317Open};
