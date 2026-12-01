/* ---------- Cal 2026-12-01 (UI pass; selling rules via APPROVALS): the Closet ----------
   Cal: "In the closet, remove "The Shop" text on the top left and remove the coins from the top right. I want a special background for this
   as well in the style of how the walk in closet room looks in the loft. Closet should have a better way to organize these tabs. In the Face Tab,
   there should be sub tabs for eye color, tattoos, scars, and "style" which has the different expressions. The hair tab should have style,
   color, and highlights ... "Closet" should be in unique font on the top middle. Remove the "Everything you own etc" text. Remove the
   description of what i am wearing, and replace the character card there with my player card banner." And: "Add a favorite "star" button in
   your closet to allow you to save the ones you like that you can quickly see from a favorites tab. Allow us to sell cosmetics in our closet
   if we don't want them and provide the refund rate of 40% of the market value per sold item" (rules approved: not what you wear, not free
   or starter pieces).
   - Top: Return at the left, "Closet" in its own lettering in the middle; no heading, no coins, no "Everything you own" line. ROOMS's
     walk-in closet painting (ui_closet_bg.webp) fills the page behind once it has passed QA and is in the build.
   - The strip shows your player card (banner, you, your pet) instead of the character and the list of what you wear.
   - Face and Hair have sub-tabs: Face: Eye color, Tattoos, Scars, Makeup, Style (the expressions); Hair: Style, Color, Highlights.
   - Every piece has a star; starred pieces are also in a Favorites tab (S.fav).
   - Every piece you own that you are not wearing and that had a price can be sold for 40% of its price, after a confirm. */
var V280SUB={face:[["a_eyes","Eye color"],["a_tattoo","Tattoos"],["a_scar","Scars"],["a_makeup","Makeup"],["a_cface","Style"]],hair:[["a_hair","Style"],["a_hairc","Color"],["a_hairhi","Highlights"]]},V280SEL={},V280RATE=.4;
try{V265PAGES.closet=1}catch(e){}
var v280Cat=wdCatOf;wdCatOf=function(x){if(x&&x[1]==="a_cface")return "face";if(x&&x[1]==="a_hairhi")return "hair";return v280Cat.apply(this,arguments)};
function v280Fav(){if(!S.fav||typeof S.fav!=="object")S.fav={};return S.fav}
function v280Worn(id){try{var it=shopItem(id);return !!it&&(S.eq[it[1]]===id||S.eq.a_acc2===id)}catch(e){return false}}
/* starter pieces (the everyday basics every character can have, and what you were made in) are never sold */
function v280Starter(it){try{return !!(it&&it[6]&&it[6].basic&&(/^Everyday basic/.test(it[5]||"")||(typeof qsOriginal==="function"&&qsOriginal(it))))}catch(e){return false}}
function v280Price(id){var it=shopItem(id);if(!it||!(+it[3]>0)||v280Starter(it))return 0;var p=it._v0!=null?it._v0:it._p0!=null?it._p0:it[3];/* the market price, not a Vault mark-up or a sale */return Math.floor(p*V280RATE)}
function v280Closet(){return typeof view!=="undefined"&&view==="shop"&&typeof SHUB!=="undefined"&&SHUB==="closet"}
function v280Paint(){try{if(!v280Closet())return;var q=document.querySelector(".qshop");if(!q)return;q.classList.add("v280");
    [].forEach.call(q.querySelectorAll(".qs-lead,.v265coin,.qs-mirror .qs-coin"),function(e){e.remove()});
    var bg=typeof v267Art==="function"?v267Art("closet_bg"):null;document.body.classList.toggle("v280bgon",!!bg);if(bg)document.body.style.setProperty("--v280bg","url(\""+bg+"\")");
    /* the strip: your player card */
    var mir=q.querySelector(".qs-mirror");if(mir&&!mir.querySelector(".v280pc")){mir.innerHTML='<div class="v280pc">'+pcHtml(pcMe(),118)+'</div>';try{[].forEach.call(mir.querySelectorAll("img.calp"),function(im){calHyd(im)});if(typeof v77Scan==="function")v77Scan()}catch(e){}}
    /* stars and Sell on every card */
    var F=v280Fav();[].forEach.call(q.querySelectorAll(".qs-rack .qs-card[data-card]"),function(c){var id=c.getAttribute("data-card");if(c.querySelector(".v280star"))return;
      c.insertAdjacentHTML("afterbegin",'<button type="button" class="v280star'+(F[id]?" on":"")+'" data-v280="fav" data-id="'+esc(id)+'" aria-label="'+(F[id]?"Unfavorite":"Favorite")+'" aria-pressed="'+!!F[id]+'">&#9733;</button>');
      var p=v280Price(id);if(p&&S.owned[id]&&!v280Worn(id))c.insertAdjacentHTML("beforeend",'<button type="button" class="qs-link v280sell" data-v280="sell" data-id="'+esc(id)+'">Sell &middot; <i class="coin"></i>'+p.toLocaleString()+'</button>')});
    /* Favorites: a section of its own, so it gets its tab (29zz_v181.js) */
    var rack=q.querySelector(".qs-rack"),fs=rack&&rack.querySelector(".v280favsec");if(rack){var ids=Object.keys(F).filter(function(id){return F[id]&&S.owned[id]&&rack.querySelector('.qs-sec:not(.v280favsec) .qs-card[data-card="'+id+'"]')});
      if(fs)fs.remove();if(ids.length){var sec=document.createElement("section");sec.className="qs-sec v280favsec";sec.innerHTML='<h3>Favorites</h3><div class="qs-grid"></div>';var g=sec.querySelector(".qs-grid");
        ids.forEach(function(id){var c=rack.querySelector('.qs-sec:not(.v280favsec) .qs-card[data-card="'+id+'"]');if(c)g.appendChild(c.cloneNode(true))});rack.insertBefore(sec,rack.firstChild)}}
    /* Face and Hair sub-tabs */
    [].forEach.call(q.querySelectorAll(".qs-rack>.qs-sec"),function(sec){var t=(sec.querySelector("h3")||{}).textContent||"",key=/^Face/.test(t)?"face":/^Hair/.test(t)?"hair":"";if(!key)return;
      var cards=[].slice.call(sec.querySelectorAll(".qs-card[data-card]")),have=V280SUB[key].filter(function(s){return cards.some(function(c){var it=shopItem(c.getAttribute("data-card"));return it&&it[1]===s[0]})});
      var old=sec.querySelector(".v280sub");if(old)old.remove();if(have.length<2)return;var sel=V280SEL[key]&&have.some(function(s){return s[0]===V280SEL[key]})?V280SEL[key]:have[0][0];
      var nav=document.createElement("nav");nav.className="qs-tabs v280sub";nav.innerHTML=have.map(function(s){return '<button type="button" class="qs-tab'+(s[0]===sel?" on":"")+'" data-v280sub="'+key+'" data-s="'+s[0]+'">'+esc(s[1])+'</button>'}).join("");
      var grid=sec.querySelector(".qs-grid");grid.parentNode.insertBefore(nav,grid);cards.forEach(function(c){var it=shopItem(c.getAttribute("data-card"));c.style.display=it&&it[1]===sel?"":"none"})});
    if(typeof v81Apply==="function")v81Apply()}catch(e){}}
var v280Render=render;render=function(){var r=v280Render.apply(this,arguments);if(!v280Closet())document.body.classList.remove("v280bgon");v280Paint();return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v280],[data-v280sub]");if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.hasAttribute("data-v280sub")){V280SEL[b.getAttribute("data-v280sub")]=b.getAttribute("data-s");try{V231KEEP=window.scrollY}catch(x){}render();return}
  var id=b.getAttribute("data-id"),a=b.getAttribute("data-v280");
  if(a==="fav"){var F=v280Fav();if(F[id])delete F[id];else F[id]=1;persist();try{V231KEEP=window.scrollY}catch(x){}render();return}
  if(a==="sell"){var it=shopItem(id),p=v280Price(id);if(!it||!p||!S.owned[id]||v280Worn(id))return;
    modal('<div class="card box2 v280m"><span class="label">Sell</span><h2 style="font-size:24px">Sell '+esc(it[2])+'?</h2><p class="note">It leaves your Closet for good. You get <b><i class="coin"></i> '+p.toLocaleString()+'</b> (40% of its price).</p>'
      +'<div class="row"><button type="button" class="btn ghost" data-act="mclose">Keep it</button><button type="button" class="btn" data-v280="sellok" data-id="'+esc(id)+'">Sell</button></div></div>');return}
  if(a==="sellok"){var it2=shopItem(id),p2=v280Price(id);if(!it2||!p2||!S.owned[id]||v280Worn(id))return;delete S.owned[id];var F2=v280Fav();delete F2[id];S.coins+=p2;S.earnedC=(S.earnedC||0)+p2;persist();try{closeModals()}catch(x){}
    try{qbSnd("buy")}catch(x){}pop("Sold "+it2[2]+": +"+p2.toLocaleString()+" coins");try{V231KEEP=window.scrollY}catch(x){}render()}},true);
htabCss("qb-v280-css",".qshop.v280 .v265title{font:italic 700 30px/1 Georgia,'Times New Roman',serif!important;letter-spacing:.04em!important;text-transform:none!important;background:linear-gradient(180deg,#fff 0%,#f1d9b5 55%,#c99a5b 100%);-webkit-background-clip:text;background-clip:text;color:transparent!important}"
  +".qshop.v280 .qs-mirror{display:flex!important;justify-content:center;padding:8px!important;position:static!important}.qshop.v280 .v280pc .pcard{width:156px;max-width:none;margin:0}.qshop.v280 .v280pc .pc-plate small{display:none}"
  +".qshop.v280 .qs-card{position:relative}.qshop.v280 .v280star{position:absolute;top:8px;left:8px;z-index:3;width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(10,12,22,.55);color:rgba(255,255,255,.55);font-size:16px;line-height:1;display:grid;place-items:center;cursor:pointer;padding:0}"
  +".qshop.v280 .v280star.on{color:#ffc857;border-color:#ffc857;text-shadow:0 0 6px rgba(255,200,87,.7)}.qshop.v280 .v280sell{display:block;margin:6px auto 0;font-size:12px;opacity:.85}"
  +".qshop.v280 .v280sub{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px;margin:4px 0 10px;scrollbar-width:none}.qshop.v280 .v280sub .qs-tab{flex:0 0 auto;white-space:nowrap;font-size:12px;min-height:32px}"
  +"body.v280bgon #v267bg{display:block!important;background:linear-gradient(180deg,rgba(8,8,14,.1) 0%,rgba(8,8,14,.4) 38%,var(--bg,#0d0b12) 82%),var(--v280bg) center top/cover no-repeat}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV280={price:v280Price,fav:v280Fav};
