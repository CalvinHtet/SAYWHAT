/* ---------- Cal 2026-12-02: selling your pet's clothes from the Closet, several at once ----------
   Cal (via APPROVALS): "Add sell to the closet's pet tab. Allow each click on the clothing pieces to select multiple and tally up their sell
   value at the top. Then a review button that opens up a screen where you can click "Sell items (no of items)" and a cancel button, and a
   warning message that sold items have to be rebought at full price when they reappear in the shop".
   - The Closet's Pet tab (29zz_v282.js) gets a Sell button. In sell mode a tap on a piece selects it (a check in your colours) instead of
     putting it on; a bar at the top keeps the count and the total (40% of each piece's price, as everywhere). Pieces a pet is wearing
     can't be picked, and say so.
   - Review opens a window: the pieces, the total, the warning, "Sell items (N)" and Cancel. Selling takes them out of the Closet and pays
     the total once; Cancel goes back with the picks kept. Done leaves sell mode.
   - Only pet clothes: street clothes still sell in the Outlet Mall (29zz_v295.js); banners, poses, Stylist and Parlor pieces never sell. */
var V303ON=0,V303SEL={};
function v303Ok(id){try{var C=pzCl()[id];return !!(C&&S.owned&&S.owned["pc_"+id]&&!v282PcWorn(id)&&v282PcPrice(id)>0)}catch(e){return false}}
function v303Tot(){var n=0,c=0;Object.keys(V303SEL).forEach(function(id){if(V303SEL[id]&&v303Ok(id)){n++;c+=v282PcPrice(id)}else delete V303SEL[id]});return {n:n,c:c}}
function v303Name(id){return (PCNAME[id]||[id])[0]}
function v303Paint(){try{var q=document.querySelector(".qshop.v280.v282p");if(!q){V303ON=0;V303SEL={};return}var rack=q.querySelector(".qs-rack");if(!rack)return;
    var has=[].some.call(rack.querySelectorAll('.qs-card[data-card^="pc_"]'),function(c){return v303Ok(c.getAttribute("data-card").slice(3))});
    var bar=q.querySelector(".v303bar");if(!bar){bar=document.createElement("div");bar.className="v303bar";rack.parentNode.insertBefore(bar,rack)}
    if(!V303ON){bar.innerHTML=has?'<button type="button" class="btn ghost v303go" data-v303="on">Sell pieces</button>':'';q.classList.remove("v303mode")}
    else{var t=v303Tot();q.classList.add("v303mode");
      bar.innerHTML='<div class="v303sum"><b>'+t.n+' selected</b><span><i class="coin"></i>'+t.c.toLocaleString()+'</span></div><div class="v303btns"><button type="button" class="btn" data-v303="review"'+(t.n?'':' disabled')+'>Review</button><button type="button" class="btn ghost" data-v303="off">Done</button></div>'}
    [].forEach.call(rack.querySelectorAll('.qs-card[data-card^="pc_"]'),function(c){var id=c.getAttribute("data-card").slice(3);c.classList.toggle("v303pick",V303ON&&!!V303SEL[id]);c.classList.toggle("v303no",V303ON&&!v303Ok(id));
      [].forEach.call(c.querySelectorAll(".v280sell,.v295sell,[data-v282='sell'],[data-v295='sell']"),function(e){e.remove()})})}catch(e){}}
var v303Render=render;render=function(){var r=v303Render.apply(this,arguments);v303Paint();return r};
function v303Review(){var ids=Object.keys(V303SEL).filter(function(id){return V303SEL[id]&&v303Ok(id)}),t=v303Tot();if(!ids.length)return;
  var m=modal('<div class="card box2 v303m"><span class="label">Sell</span><h2 style="font-size:24px">Sell '+ids.length+' piece'+(ids.length>1?"s":"")+'?</h2>'
    +'<ul class="v303list">'+ids.map(function(id){return '<li><span>'+esc(v303Name(id))+'</span><b><i class="coin"></i>'+v282PcPrice(id).toLocaleString()+'</b></li>'}).join("")+'</ul>'
    +'<p class="v303tot">You get <b><i class="coin"></i> '+t.c.toLocaleString()+'</b></p>'
    +'<p class="note v303warn">Sold pieces have to be bought again at full price when they come back to the shop.</p>'
    +'<div class="v303mb"><button type="button" class="btn" data-v303="sell">Sell items ('+ids.length+')</button><button type="button" class="btn ghost" data-v303="cancel">Cancel</button></div></div>');
  if(m)m.classList.add("v303mm")}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v303]");
  if(!b){/* in sell mode a tap on a pet piece picks it */if(!V303ON)return;var c=e.target.closest&&e.target.closest('.qshop.v282p .qs-card[data-card^="pc_"]');if(!c)return;e.preventDefault();e.stopPropagation();
    var id=c.getAttribute("data-card").slice(3);if(!v303Ok(id)){try{pop(v282PcWorn(id)?"A pet is wearing this. Take it off to sell it.":"This piece can't be sold.")}catch(x){}return}
    if(V303SEL[id])delete V303SEL[id];else V303SEL[id]=1;v303Paint();return}
  e.preventDefault();e.stopPropagation();var a=b.getAttribute("data-v303");
  if(a==="on"){V303ON=1;V303SEL={};v303Paint();return}
  if(a==="off"){V303ON=0;V303SEL={};v303Paint();return}
  if(a==="review"){v303Review();return}
  if(a==="cancel"){try{closeModals()}catch(x){}return}
  if(a==="sell"){var ids=Object.keys(V303SEL).filter(function(id){return V303SEL[id]&&v303Ok(id)}),tot=0;ids.forEach(function(id){tot+=v282PcPrice(id);delete S.owned["pc_"+id]});
    if(!ids.length)return;S.coins+=tot;S.earnedC=(S.earnedC||0)+tot;persist();try{closeModals()}catch(x){}try{qbSnd("buy")}catch(x){}
    V303SEL={};V303ON=0;try{pop("Sold "+ids.length+" piece"+(ids.length>1?"s":"")+": +"+tot.toLocaleString()+" coins")}catch(x){}try{V231KEEP=window.scrollY}catch(x){}render()}},true);
htabCss("qb-v303-css",".qshop .v303bar{margin:4px 0 10px}.qshop .v303bar:empty{display:none}.qshop .v303go{width:100%}"
  +".qshop.v303mode .v303bar{position:sticky;top:calc(env(safe-area-inset-top,0px) + 6px);z-index:32;padding:10px 12px;border-radius:14px;background:rgba(14,16,30,.85);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);display:grid;gap:8px}"
  +".qshop .v303sum{display:flex;justify-content:space-between;align-items:center;font-size:15px}.qshop .v303sum span{font-weight:800}.qshop .v303btns{display:grid;grid-template-columns:1fr 1fr;gap:8px}"
  +".qshop.v303mode .qs-card[data-card^='pc_']{position:relative;cursor:pointer}.qshop.v303mode .qs-card[data-card^='pc_'] .qs-btn{pointer-events:none;opacity:.35}"
  +".qshop.v303mode .qs-card.v303pick{outline:3px solid var(--accent,#ffb347);outline-offset:-3px}.qshop.v303mode .qs-card.v303pick::after{content:'\\2713';position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--accent,#ffb347);color:#140c06;font-weight:900}"
  +".qshop.v303mode .qs-card.v303no{opacity:.45}"
  +".v303m .v303list{list-style:none;margin:10px 0;padding:0;max-height:40vh;overflow:auto}.v303m .v303list li{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid var(--line,#2a2f45)}"
  +".v303m .v303tot{font-size:16px;margin:8px 0}.v303m .v303warn{color:#ffb4a2}.v303m .v303mb{display:grid;gap:8px;margin-top:10px}.v303m .v303mb .btn{width:100%}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV303={on:function(v){V303ON=v?1:0;V303SEL={};v303Paint()},sel:function(){return Object.keys(V303SEL)},tot:v303Tot};
