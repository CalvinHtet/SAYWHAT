/* ---------- Cal 2026-12-07: a dungeon someone is crawling leaves the list ----------
   Cal (screenshot of the Lounge): "When you send someone on a crawl, don't show the dungeon's info that the person on the crawl is
   doing. It's too cluttered."
   The crawl's own card at the top (who, where, back in N min, Claim) already says it all, so the dungeon's card below (its line, level,
   time, coins, chests and 29zz_v330.js's "X is down here" note) goes until that crawl is claimed; then it comes back with its Crawl
   button. Sending to it is still refused by 29zz_v330.js (Send All, a party, a stale button). */
function v350Strip(h){try{if(h.indexOf("v330busy")<0)return h;var t=document.createElement("template");t.innerHTML=h;
    [].forEach.call(t.content.querySelectorAll(".v330busy"),function(n){var c=n.closest(".dng");if(c&&!c.classList.contains("run"))c.remove()});
    return t.innerHTML}catch(e){return h}}
var v350Html=dngHtml;dngHtml=function(){return v350Strip(v350Html.apply(this,arguments))};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV350={strip:v350Strip};
