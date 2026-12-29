/* ---------- Cal 2026-12-01 (UI pass): Return buttons, The Lounge, the Town meter's line ----------
   Cal: "instead of "Board" or any other sub menu button that leads to the previous menu, please replace with "Return to Board" or "Return to
   shop" etc."; "Inside the street shop, change the shop button that goes back to previous screen to "return""; "For the crawls tab, change
   this text to "The Lounge""; and the Town meter's info: "Everyone fills this meter together every week by completing tasks. Once full,
   every participating player receives a reward!"
   - Back buttons read "Return to Board" (screens off the tab bar), "Return" (inside the Shop: its own screens all lead back to the Shop's
     front) and "Return to Inbox" (a letter). Set after every draw, wherever the button was written.
   - The Crawls tab is "The Lounge" everywhere it is named: the tab bar, its Board tile, its tour and help titles. The dungeons inside
     keep their names.
   - The meter's (i) says Cal's line. */
try{AREAS.forEach(function(a){if(a[0]==="away")a[1]="The Lounge"});if(typeof NAVSHORT!=="undefined")NAVSHORT.away="Lounge";
  if(typeof ZXHUB!=="undefined")ZXHUB.forEach(function(z){if(z[0]==="away"){z[1]="The Lounge";z[2]="Your allies and their crawls"}});
  if(typeof ROOMHELP!=="undefined"&&ROOMHELP.crawls)ROOMHELP.crawls.t="The Lounge";if(typeof QBINFO!=="undefined"&&QBINFO.crawl)QBINFO.crawl[0]="The Lounge";
  if(typeof TOURS!=="undefined")TOURS.forEach(function(T){(T.steps||[]).forEach(function(s){try{if(s.t==="Dungeon Crawls")s.t="The Lounge"}catch(e){}})})}catch(e){}
var V262METER="Everyone fills this meter together every week by completing tasks. Once full, every participating player receives a reward!";
try{QBINFO.meter=["Town meter",[V262METER]]}catch(e){}
function v262Labels(root){try{root=root||document;
    [].forEach.call(root.querySelectorAll(".zx-back"),function(b){var t=b.closest(".v268top")?"Return":"Return to Board";if(b.textContent!==t)b.textContent=t});
    [].forEach.call(root.querySelectorAll(".shub-back"),function(b){if(b.textContent!=="Return")b.textContent="Return"});
    [].forEach.call(root.querySelectorAll(".ibback"),function(b){if(b.textContent!=="\u2190 Back"){b.textContent="\u2190 Back";b.setAttribute("aria-label","Back to Inbox")}})}catch(e){}}
var v262Render=render;render=function(){var r=v262Render.apply(this,arguments);v262Labels();return r};
try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].addedNodes&&ms[i].addedNodes.length){v262Labels();return}}}).observe(document.getElementById("layer")||document.body,{childList:true,subtree:true})}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV262={labels:v262Labels,meter:V262METER};
