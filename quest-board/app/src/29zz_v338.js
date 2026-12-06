/* ---------- LEAD 12-05 (Cal: "Navigating to different tabs is also lagging a bit"): the Shop's home screen ----------
   Measured (Chromium, 390 wide, late save): opening the Shop ran about 24 ms of script, three times any other tab. Most of it was thrown
   away: the home screen (29zz_v149.js) is built from the Street page's header, countdown and dev line, but the Street page under it was
   built in full first, the newest brand's whole rack (qsGroups and its section splitters, 29zz_v207.js and 29zz_v299.js, each parsing
   the rack into a DOM) and the character mirror twice (in the rack and in the home's own corner, which 29zz_v264.js then removes).
   While the home screen is drawn, the rack and the mirror are now left empty; every other screen draws them as before. V338.on=0
   puts it back (the test compares the two). */
var V338={on:1},V338HOME=0;
var v338Shop=shopHtml;shopHtml=function(){var home=V338.on&&typeof SHUB!=="undefined"&&SHUB==="home";if(!home)return v338Shop.apply(this,arguments);
  V338HOME++;try{return v338Shop.apply(this,arguments)}finally{V338HOME--}};
var v338Groups=qsGroups;qsGroups=function(){return V338HOME?"":v338Groups.apply(this,arguments)};
var v338Mirror=qsMirror;qsMirror=function(){return V338HOME?"":v338Mirror.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV338={cfg:V338,html:function(){return shopHtml()}};
