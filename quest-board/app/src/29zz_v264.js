/* ---------- Cal 2026-12-01 (UI pass): the Shop's front ----------
   Cal: "When clicking the shop and we are in the screen that allows you to select between street shop, stylist, interface, and pet store:
   Remove "The Shop" text from the top left. Remove the player banner card and the closet button. Remove the coins as well. Make "The Vault"
   its own square card the same as the others and push everything up to the top. This space should have enough to fill 8 cards. I dont know
   what yet. But for now, make it Street Shop, then Vault, Then Stylist, then pet store, and then interface on the 3rd row on the left."
   - The front is only the doors: a grid of square cards, two a row, in that order (a door that is not open yet is left out), at the top of
     the page; room for four rows. No heading, no character card, no Closet button (the Closet opens from your player card), no coins. */
var V264ORDER=["street","vault","stylist","pets","iface"];
var v264Home=v59Home;v59Home=function(h){var out=v264Home.apply(this,arguments);
  try{var d=document.createElement("div");d.innerHTML=out;var doors={};[].forEach.call(d.querySelectorAll(".shub-sq[data-shub]"),function(b){b.classList.remove("wide");doors[b.getAttribute("data-shub")]=b});
    var grid=d.querySelector(".shub-grid");if(!grid)return out;grid.classList.add("v264grid");grid.innerHTML="";V264ORDER.forEach(function(k){if(doors[k])grid.appendChild(doors[k])});
    [].forEach.call(d.querySelectorAll(".shub-sq.empty,header.qs-top,.shub-me"),function(e){e.remove()});
    var par=grid.parentNode;if(par&&par.firstChild!==grid)par.insertBefore(grid,par.firstChild);
    out=d.innerHTML}catch(e){}return out};
var v264Shop=shopHtml;shopHtml=function(){var h=v264Shop.apply(this,arguments);try{if(typeof SHUB!=="undefined"&&SHUB==="home")h=h.replace('class="qshop','class="qshop v264home')}catch(e){}return h};
htabCss("qb-v264-css",".qshop.v264home>header.qs-top,.qshop.v264home .shub-me{display:none!important}body:has(.qshop.v264home) .zx-coins{display:none!important}"
  +".qshop.v264home{padding-top:max(12px,env(safe-area-inset-top))}.qshop.v264home .v264grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0}"
  +".qshop.v264home .v264grid .shub-sq{width:100%;aspect-ratio:1/1;min-height:0;height:auto;margin:0}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV264={order:V264ORDER};
