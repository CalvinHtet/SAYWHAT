/* ---------- Cal 2026-12-02: owned banners are viewed first ----------
   Cal: "For the owned banners, swap out "use" for view which opens up a preview screen and then a "use" button there with an x button on
   the top right to return back to the owned banners screen"
   - On the banners you own (the Owned tab of the banners screen, 29zz_v270.js, and the Closet's Banners tab, 29zz_v282.js) each card's
     button is "View" (the one on your card too). View opens a window with your card on that banner, its loop playing (29zz_v213.js), and
     "Use" (or "On your card" when it already is). Use puts it on and closes the window; the x at the top right closes it with nothing
     changed. Either way you are back on the list you were on. */
function v297Owned(c){try{if(c.closest(".qshop.v280"))return true;return typeof V270OWN!=="undefined"&&!!V270OWN}catch(e){return false}}
function v297Paint(){try{[].forEach.call(document.querySelectorAll(".qshop .qs-card.pc-bgc"),function(c){if(!v297Owned(c))return;
      var b=c.querySelector('[data-act="pcuse"],.qs-btn[disabled]');if(!b||b.hasAttribute("data-v297"))return;var id=(c.getAttribute("data-card")||"").replace(/^pcbg_/,"");if(!id)return;
      var n=document.createElement("button");n.type="button";n.className="qs-btn alt";n.setAttribute("data-v297",id);n.textContent="View";b.replaceWith(n)})}catch(e){}}
function v297View(id){var B=pcBy(id),o=pcSt();if(!B||!(id==="studio"||o.own[id]))return;var on=o.bg===id;
  var m=modal('<div class="card box2 v297m"><span class="label">Your banner</span><h2 style="font-size:24px;margin-bottom:2px">'+esc(B[1])+'</h2><div class="v270card">'+pcHtml(pcMe(),V335H,id)+'</div>'
    +'<div class="v297btns">'+(on?'<button type="button" class="btn ghost" disabled>On your card</button>':'<button type="button" class="btn" data-v297use="'+esc(id)+'">Use</button>')+'</div></div>');
  if(m)m.classList.add("v297mm");try{[].forEach.call(m.querySelectorAll("img.calp"),function(im){calHyd(im)});if(typeof v77Scan==="function")v77Scan()}catch(x){}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v297],[data-v297use]");if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.hasAttribute("data-v297")){v297View(b.getAttribute("data-v297"));return}
  var id=b.getAttribute("data-v297use"),o=pcSt();if(id!=="studio"&&!o.own[id])return;o.bg=id;persist();try{socPublish(true)}catch(x){}try{closeModals()}catch(x){}
  try{V231KEEP=window.scrollY}catch(x){}render();try{pop((pcBy(id)||[0,"Banner"])[1]+" is on your card")}catch(x){}},true);
var v297Render=render;render=function(){var r=v297Render.apply(this,arguments);v297Paint();return r};
try{V77SEL+=",#layer .v297m .pcard"}catch(e){}
htabCss("qb-v297-css",".v297m .v270card{display:flex;justify-content:center;margin:10px 0 14px}.v297m .v270card .pcard{width:min(260px,100%);max-width:none}.v297m .v297btns{display:grid}.v297m .v297btns .btn{width:100%}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV297={view:v297View,paint:v297Paint};
