/* ---------- Cal 2026-12-02: the Outlet Mall's page, less cluttered ----------
   Cal: "The proposed layout where the logo and brand are in the middle top, the other brands cover the text of the page's brand. This still
   looks cluttered. Can we change the category tabs into icons? A hat icon for the hat, glasses icon, mask icon, neck icon for scarves and
   necklaces and all things that go around the neck, a shirt icon, a pants icon, and a shoe icon. And make it a little bit bigger too so its
   easier to click. And for the brand tabs to switch between brands, change them to their respective logos and place them on the right
   side of the screen underneath the coins on the top right. Scrolling down also causes the player strip where the checkout and take off
   buttons are, to turn black. I also want my character to be much bigger on this screen where we tryout clothes so that we can actually
   see what we are putting on them."
   - Brands: the row of brand names is gone; each live brand is its logo (logo_<id>.webp, its name if the logo is missing), stacked on the
     right of your strip under your coins. The brand you are on is ringed.
   - Categories: All, Hats, Glasses, Masks, Necklaces (anything round the neck), Gloves, Tops, Bottoms, Shoes and Back are icons, 48 px
     buttons (the name is read out and shown on a long hover). Glasses & Masks is split in two. Other tabs (the Stylist's, the Parlor's)
     keep their words.
   - You: drawn at 210 px instead of 92 (rendered at that size, not stretched), on the Outlet Mall, the Vault, the Stylist and the Parlor.
   - When the strip sticks while you scroll it is a soft see-through blur over the page, not a black box (29zz_v291.js). */
var V299H=210;
/* you, bigger: the strip's picture is drawn at V299H */
var v299Mir=qsMirror;qsMirror=function(){var ci=calImg;calImg=function(L,p,h,c){return ci.call(this,L,p,(+h>0&&+h<=130)?V299H:h,c)};try{return v299Mir.apply(this,arguments)}finally{calImg=ci}};
/* Glasses & Masks: two sections */
function v299Split(h){try{if(h.indexOf("<h3>Glasses &amp; Masks</h3>")<0&&h.indexOf("<h3>Glasses & Masks</h3>")<0)return h;var d=document.createElement("div");d.innerHTML=h;
    var sec=[].filter.call(d.querySelectorAll("section.qs-sec"),function(s){var t=s.querySelector("h3");return t&&t.textContent==="Glasses & Masks"})[0];if(!sec)return h;
    var grid=sec.querySelector(".qs-grid,.shopgrid");if(!grid)return h;var gl=[],mk=[];
    [].slice.call(grid.children).forEach(function(c){var it=shopItem(c.getAttribute("data-card")||""),z="";try{z=acc2Slot(it)}catch(e){}(z==="mask"?mk:gl).push(c)});
    if(!gl.length||!mk.length){sec.querySelector("h3").textContent=gl.length?"Glasses":"Masks";return d.innerHTML}
    var mkS=document.createElement("section");mkS.className="qs-sec";mkS.innerHTML='<h3>Masks</h3><div class="'+grid.className+'"></div>';mk.forEach(function(c){mkS.lastChild.appendChild(c)});
    sec.querySelector("h3").textContent="Glasses";sec.parentNode.insertBefore(mkS,sec.nextSibling);return d.innerHTML}catch(e){return h}}
var v299Groups=qsGroups;qsGroups=function(){return v299Split(v299Groups.apply(this,arguments))};
/* the icons */
var V299I={
  "All":'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  "Hats":'<path d="M4 15.5c0-5 3.6-8.5 8-8.5s8 3.5 8 8.5"/><path d="M2.5 15.5h19"/><path d="M12 7V5.5"/>',
  "Glasses":'<circle cx="6.5" cy="13.5" r="3.5"/><circle cx="17.5" cy="13.5" r="3.5"/><path d="M10 13c1.2-.9 2.8-.9 4 0"/><path d="M3 13l-1-3M21 13l1-3"/>',
  "Masks":'<path d="M4 8c2.5 1.2 5.2 1.8 8 1.8S17.5 9.2 20 8v4.5c0 3.3-3.6 6-8 6s-8-2.7-8-6z"/><path d="M8 13h8M9 15.5h6"/><path d="M4 9.5L2 8.5M20 9.5l2-1"/>',
  "Necklaces":'<path d="M5 4c0 6 3 10 7 10s7-4 7-10"/><path d="M12 14v1.5"/><path d="M12 15.5l-2.2 2.6L12 21l2.2-2.9z"/>',
  "Gloves":'<path d="M7 21v-6L5 11.5a1.4 1.4 0 0 1 2.4-1.4L9 12V5a1.3 1.3 0 0 1 2.6 0v5.5V3.8a1.3 1.3 0 0 1 2.6 0v6.7V5a1.3 1.3 0 0 1 2.6 0v6V7.4a1.3 1.3 0 0 1 2.6 0V15c0 3-1.5 6-4.5 6z"/>',
  "Tops":'<path d="M8 4l-5 3 2 4 2.5-1.2V20h9V9.8L19 11l2-4-5-3c-.5 1.6-2 2.6-4 2.6S8.5 5.6 8 4z"/>',
  "Bottoms":'<path d="M6 3h12l1 18h-4.5L12 9.5 9.5 21H5z"/><path d="M6 6.5h12"/>',
  "Shoes":'<path d="M3 17V9.5h4.5l1.5 2.5c3 0 6 .7 9 2.2 1.6.8 3 1.8 3 3.3V18H3z"/><path d="M3 18h18M10 12.5l-.8 1.5M13 13l-.8 1.6"/>',
  "Back":'<path d="M7 8a5 5 0 0 1 10 0v12H7z"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8"/><path d="M9 13h6v4H9z"/>'};
var V299ALIAS={"Hat":"Hats","Necklace":"Necklaces","Neck":"Necklaces","Top":"Tops","Bottom":"Bottoms","Shoe":"Shoes","Glove":"Gloves"};
function v299Icons(){try{[].forEach.call(document.querySelectorAll(".qshop .v81cats .v81c"),function(b){if(b.classList.contains("v299ic"))return;var n=b.getAttribute("data-v81")||"",k=V299I[n]?n:V299ALIAS[n];if(!k||!V299I[k])return;
      b.classList.add("v299ic");b.setAttribute("aria-label",n);b.setAttribute("title",n);b.innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+V299I[k]+'</svg>'})}catch(e){}}
/* the brands: logos down the right of your strip, under your coins */
function v299Brands(){try{var q=document.querySelector(".qshop.v265");if(!q)return;var nav=q.querySelector('nav.qs-tabs[aria-label="Shop sections"]'),mir=q.querySelector(".qs-mirror");if(!mir)return;
    var side=mir.querySelector(".v299side");if(!side){side=document.createElement("div");side.className="v299side";mir.appendChild(side)}
    var coin=mir.querySelector(".v265coin");if(coin&&coin.parentNode!==side)side.insertBefore(coin,side.firstChild);
    if(!nav)return;var bs=[].filter.call(nav.querySelectorAll('[data-act="stab"]'),function(b){return BRANDS.some(function(x){return x.id===b.getAttribute("data-v")})});
    if(!bs.length)return;var col=document.createElement("div");col.className="v299brands";col.setAttribute("role","tablist");col.setAttribute("aria-label","Brands");
    bs.forEach(function(b){var id=b.getAttribute("data-v"),br=BRANDS.filter(function(x){return x.id===id})[0],on=b.classList.contains("on"),nm=br?br.name:b.textContent.trim();
      var n=document.createElement("button");n.type="button";n.className="v299b"+(on?" on":"");n.setAttribute("data-act","stab");n.setAttribute("data-v",id);n.setAttribute("aria-label",nm);n.setAttribute("aria-pressed",on?"true":"false");n.title=nm;
      n.innerHTML='<img src="'+brandLogoSrc(id)+'" alt="" onerror="this.parentNode.classList.add(\'v299nl\');this.remove()"><span>'+esc(nm)+'</span>';
      var bang=b.querySelector(".qs-flnew");if(bang)n.appendChild(bang.cloneNode(true));col.appendChild(n)});
    var old=side.querySelector(".v299brands");if(old)old.remove();side.appendChild(col);/* LEAD sweep (v132): keep other tabs in that row (the GM Next drop) */bs.forEach(function(b){b.remove()});if(!nav.querySelector("button"))nav.remove();q.classList.add("v299")}catch(e){}}
var v299Render=render;render=function(){var r=v299Render.apply(this,arguments);v299Brands();v299Icons();return r};
htabCss("qb-v299-css",
  /* you, bigger */
  ".qshop.v265 .qs-mirror{align-items:flex-end!important;gap:8px!important;padding:6px 8px!important}.qshop.v265 .qs-mirror .qs-glass{flex:0 0 auto;width:auto!important;height:auto!important;min-height:0!important;padding:0!important}"
  +".qshop.v265 .qs-mirror .qs-glass img.calp{height:"+V299H+"px!important;width:auto!important;max-width:none!important;display:block}"
  +".qshop.v265 .qs-mirror .qs-glass::before{left:10%!important;right:10%!important}"
  +".qshop.v265 .qs-mirror .qs-worn{order:3;flex:1 1 100%!important}.qshop.v265 .qs-mirror{flex-wrap:wrap}"
  /* QA 320 px: the strip is a grid, so the coins and logos stay beside you on any width (they wrapped under you at 320) */
  +".qshop.v265 .qs-mirror{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:end}.qshop.v265 .qs-mirror .qs-glass{grid-column:1;grid-row:1;justify-self:center}"
  +".qshop.v265 .qs-mirror .v299side{grid-column:2;grid-row:1}.qshop.v265 .qs-mirror .qs-worn{grid-column:1/-1;grid-row:2}"
  +"@media (max-width:360px){.qshop.v265 .qs-mirror .qs-glass img.calp{height:176px!important}.qshop.v265 .v299b{width:88px}.qshop.v265 .v299brands{max-height:146px}.qshop .qs-card .qs-btn{white-space:nowrap;font-size:13px;padding-left:6px;padding-right:6px;letter-spacing:0}.qshop.v265 .v265r .qs-cd{font-size:9.5px;max-width:78px;letter-spacing:0}}"
  /* the right column: coins, then the brands */
  +".qshop.v265 .v299side{margin-left:auto;align-self:stretch;display:flex;flex-direction:column;align-items:flex-end;gap:8px;min-width:0}"
  +".qshop.v265 .v299side .v265coin{margin:0!important}"
  +".qshop.v265 .v299brands{display:flex;flex-direction:column;gap:6px;align-items:flex-end;max-height:"+(V299H-30)+"px;overflow-y:auto;scrollbar-width:none}.qshop.v265 .v299brands::-webkit-scrollbar{display:none}"
  +".qshop.v265 .v299b{position:relative;display:grid;place-items:center;width:clamp(96px,30vw,128px);height:48px;padding:4px 8px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(10,12,22,.55);cursor:pointer;color:#fff}"
  +".qshop.v265 .v299b img{max-width:100%;max-height:38px;object-fit:contain;display:block;filter:drop-shadow(0 1px 3px rgba(0,0,0,.6))}.qshop.v265 .v299b span{display:none;font:800 12px/1.1 var(--font-head,system-ui);letter-spacing:.04em;text-transform:uppercase}"
  +".qshop.v265 .v299b.v299nl span{display:block}.qshop.v265 .v299b.on{border:2px solid var(--accent,#ffb347);box-shadow:0 0 12px rgba(255,179,71,.45);background:rgba(10,12,22,.75)}"
  +".qshop.v265 .v299b .qs-flnew{position:absolute;top:-6px;right:-6px}"
  /* the brand header in the middle: centred, the tagline kept inside */
  +".qshop.v265 .v265m{text-align:center}.qshop.v265 .v265m h1.qs-bh,.qshop.v265 .v265m .qs-bh{text-align:center;display:flex;flex-direction:column;align-items:center;max-width:56vw}.qshop.v265 .v265m small,.qshop.v265 .v265m .qs-bsub{display:block;text-align:center;white-space:normal;letter-spacing:.12em}"
  /* the category icons */
  +".qshop .v81cats .v81c.v299ic{width:52px;height:48px;min-width:52px;padding:0;display:grid;place-items:center;border-radius:14px}.qshop .v81cats .v81c.v299ic svg{display:block}"
  +".qshop .v81cats{gap:8px!important;padding:6px!important}"
  /* stuck: a soft blur, not black */
  +".qshop .qs-mirror.v291stuck{background:rgba(14,16,30,.58)!important;-webkit-backdrop-filter:blur(22px) saturate(1.2)!important;backdrop-filter:blur(22px) saturate(1.2)!important;box-shadow:0 8px 0 0 rgba(14,16,30,.0),0 10px 24px rgba(0,0,0,.25)!important}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV299={brands:v299Brands,icons:v299Icons,H:V299H};
