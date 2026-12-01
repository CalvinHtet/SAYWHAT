/* ---------- Cal 2026-12-01 (via APPROVALS): the Vault costs more, holds less, and looks like its own place ----------
   Cal: "make all the prices of the clothes in the vault 20% more expensive since they are randomly selected and out of rotation. In the
   vault cross out the market price and add the 20% marked up price with a red arrow pointing from the old market price to the new marked
   up price so people know it is more expensive. Don't need to include any text explaining this. Remove the text at the top and replace
   with a unique The Vault font and logo on top. ... Replace the text up top about the 4 pieces a category etc, place it under THE VAULT
   font in the top middle and replace the text with "Random items across different brands". Change this to have only 2 items per
   category. 4 is too much. And never have 2 of the same brand in each category. Can have premium brands here but they are 30% more
   expensive."
   - A piece in this week's Vault costs its price x1.2, or x1.3 for a premium brand's piece (30% over its price, not on top of the 20%),
     rounded to 10. The price is written on the piece while it is in the Vault (it._v0 keeps the market price), so the card, try-on, the
     checkout and "need N more" all charge it; the week after, the market price is back. Vault pieces are never on sale (29zz_v243.js).
   - The card shows the market price struck through, a red arrow, then the Vault price. No words about it.
   - Two pieces a category (was four), never two from one brand in a category; at most one premium piece a category, as before. The week's
     draw keeps its order, so a running Vault only loses its later pieces.
   - The top: Return, then "THE VAULT" in its own lettering in the middle, "Random items across different brands" under it. The old line
     about four a category is gone, and the Shop front's tile says the same new line. */
var V287UP=1.2,V287PREM=1.3;
try{V201.perCat=2;V243VC={};V201VC={}}catch(e){}
try{if(ROOMHELP.vault)ROOMHELP.vault.sub="Every Sunday morning, a new mix from across the brands: two pieces in each category, for one week."}catch(e){}
function v287Prem(it){try{return brandFloor(it[6].b)!=="street"}catch(e){return false}}
/* one brand a category */
var v287W=v201VaultW;v201VaultW=function(){var V=v287W.apply(this,arguments);try{if(V._v287)return V;var seen={},list=[],keep={};
    V.list.forEach(function(x){var k=x[0]+"|"+x[2];if(seen[k])return;seen[k]=1;list.push(x);keep[x[1]]=1});V.list=list;V.keep=keep;V._v287=1}catch(e){}return V};
function v287Apply(){try{if(!loaded||!S||!S.created)return;var K={};try{K=v201Vault().keep||{}}catch(e){}
    SHOP.forEach(function(it){var inV=!!K[it[0]]&&+it[3]>0;
      if(it._v0!=null&&!inV){it[3]=it._v0;delete it._v0}
      else if(inV&&it._v0==null&&it._p0==null){it._v0=it[3];it[3]=Math.round(it._v0*(v287Prem(it)?V287PREM:V287UP)/10)*10}})}catch(e){}}
var v287Shop=shopHtml;shopHtml=function(){v287Apply();var h=v287Shop.apply(this,arguments);
  try{if(shopTab===V201ID){h=h.replace(/<p class="qs-note qs-lead">[\s\S]*?<\/p>/,"")}}catch(e){}return h};
var v287Card=qsCard;qsCard=function(it){var h=v287Card.apply(this,arguments);if(it._v0==null)return h;
  var line='<p class="v287pr"><s class="v287old">'+it._v0.toLocaleString()+'</s><i class="v287arr" aria-hidden="true"></i><i class="coin"></i><b>'+it[3].toLocaleString()+'</b></p>';
  return h.replace(/(<(button|span)[^>]*class="qs-btn)/,line+"$1")};
/* the top: the wordmark and the one line */
function v287Paint(){try{var q=document.querySelector(".qshop.v201v");if(q){q.classList.add("v287");
    var t=q.querySelector(".v265title,.shub-title");if(t&&!t.classList.contains("v287wm")){t.classList.add("v287wm");var vl=typeof v267Art==="function"?v267Art("vault_logo"):null;/* ROOMS's wordmark (QA PASS 8a943635), Cal's option A */if(vl){t.innerHTML='<img class="v287logo" src="'+vl+'" alt="The Vault">';t.classList.add("v287img")}else t.textContent="The Vault";
      var w=document.createElement("div");w.className="v287hd";t.parentNode.insertBefore(w,t);w.appendChild(t);w.insertAdjacentHTML("beforeend",'<small class="v287sub">Random items across different brands</small>')}
    [].forEach.call(q.querySelectorAll(".qs-lead"),function(e){e.remove()})}}catch(e){}
  try{var tile=document.querySelector('[data-shub="vault"] small');if(tile&&tile.textContent!=="Random items across different brands")tile.textContent="Random items across different brands"}catch(e){}}
var v287Render=render;render=function(){v287Apply();var r=v287Render.apply(this,arguments);v287Paint();return r};
htabCss("qb-v287-css",".qs-card .v287pr{display:flex;align-items:center;justify-content:center;gap:2px;margin:6px 0 8px;font-size:14px;white-space:nowrap}.qs-card .v287pr b{font-weight:800}.qs-card .v287old{opacity:.6;margin-right:2px}.qs-card .v287arr{display:inline-block;width:18px;height:10px;margin:0 4px;vertical-align:middle;"
  +"background:no-repeat center/contain url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 10'><path d='M1 5h13M10 1l5 4-5 4' fill='none' stroke='%23ff3b3b' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/></svg>\")}"
  +".qshop.v287 .v287wm{display:block;font:900 24px/1 'Copperplate','Copperplate Gothic Bold','Trajan Pro',Georgia,serif!important;letter-spacing:.08em!important;white-space:nowrap;text-transform:uppercase!important;"
  +"background:linear-gradient(180deg,#f7f3ea 0%,#c9cfd8 45%,#7d8794 55%,#e6e9ee 100%);-webkit-background-clip:text;background-clip:text;color:transparent!important;text-shadow:none;filter:drop-shadow(0 2px 6px rgba(0,0,0,.55))}"
  +".qshop.v287 .qs-mirror{background:transparent!important;border:0!important;box-shadow:none!important}"

  +".qshop.v287 .v287hd{display:flex;flex-direction:column;align-items:center;min-width:0}.qshop.v287 .v287hd h1{margin:0}.qshop.v287 .v287wm.v287img{background:none!important;filter:none!important;line-height:0;transform:none!important}.qshop.v287 .v287logo{height:64px!important;width:auto!important;max-width:60vw!important;display:block;margin:0 auto;filter:drop-shadow(0 2px 6px rgba(0,0,0,.6))}.qshop.v287 .v287sub{display:block;text-align:center;font-size:12px;opacity:.8;margin-top:4px;letter-spacing:.02em}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV287={apply:v287Apply,keep:function(){return v201Vault().keep},list:function(){return v201Vault().list}};
