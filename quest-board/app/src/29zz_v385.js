/* ---------- QA a1a7e3ca MED (12-08): with 13 dungeons, the list window pushed the low ones off too early ----------
   The open places on Dungeon Crawls (10_app_a.js) are one per ally, at least 3 (29zz_v317.js). With 6 more dungeons a team of 3 lost the
   Mossy Cellar by Lv 20 and the Forgotten Metro by Lv 40, so Rafe (Sable's 5th Cellar crawl, 29zz_v379.js) and Pip (the Metro rescue) could
   not be reached, while the new dungeons, with nothing to find until ROOMS's art lands (29zz_v382.js), took places. Now each dungeon is:
   - "fold": every treasure found, in the Cleared fold (29zz_v381.js), no place;
   - "free": nothing to find yet (coins only): shown only while places are left, and takes none (QA b60b6789 NIT);
   - "pin":  someone still to find there (a trapped ally, Nova or Theo, or Rafe in the Cellar until he joins): always shown, takes a place;
   - "open": the rest, while places are left. */
function v385Slot(d){try{if(typeof v381Cleared==="function"&&v381Cleared(d.id))return "fold";
    var H=crawlHidden(d);if(H.some(function(g){return g.kind==="ally"||g.kind==="team"}))return "pin";
    if(d.id==="cellar"&&typeof TEAM!=="undefined"&&TEAM.rafe&&!teamHas("rafe"))return "pin";
    if(!H.length)return "free";return "open"}catch(e){return "open"}}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV385={slot:function(id){var d=DNG.filter(function(q){return q.id===id})[0];return d?v385Slot(d):null}};
