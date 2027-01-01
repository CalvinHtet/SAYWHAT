/* ---------- Cal 2026-12-01 (UI pass): the Street Shop's top, and no white box behind you ----------
   Cal: "Inside the street shop, change the shop button that goes back to previous screen to "return" and move it to the top left. Move the
   coins to the right of the strip that has the character model in it. and move the New brand text to the top right and shift everything up
   a bit to fill the dead space. Move the brand logo and name to the middle top and make it a bit bigger. Remove the text that describes all
   the clothes i currently have on. ... The only thing in this strip should be the character on the left, nothing in the middle, and the
   coins on the right. Once we try something on, it will show the checkout button and the take off button. For the shop areas where the
   player is in a white box, can we make them transparent so that there is no box? Similar to the mockup picture my friend send where the
   player is standing in an open space with a circle underneath him? Do the same for the pet."
   - The Shop's own pages (Street Shop, the Vault, the Stylist): one top row, Return at the left, the brand's logo in the middle, a size
     up, and "New brand in ..." at the right. The separate back bar and the header's coins go.
   - The character strip: you on the left, your coins on the right; while something is tried on, Checkout and Take off sit between.
     The list of what you wear is gone.
   - Wherever the Shop shows you or your pet in a box (this strip, the pet's card), the box is see-through and you stand on a soft
     round shadow. */
var V265PAGES={street:1,vault:1,stylist:1};
var v265Shop=shopHtml;shopHtml=function(){var h=v265Shop.apply(this,arguments);
  try{if(typeof SHUB==="undefined")return h;/* Cal 12-02: "The UI change for the shop only works the first time. When navigating to a new brand, it reverts": tapping a brand tab sets SHUB to "in" (29zz_v149.js), which is no page name; the page is then what shubOf() says */var hub=V265PAGES[SHUB]?SHUB:(SHUB==="in"&&typeof shubOf==="function"?shubOf():"");if(!V265PAGES[hub])return h;var d=document.createElement("div");d.innerHTML=h;var q=d.querySelector(".qshop");if(!q)return h;q.classList.add("v265");
    var hd=q.querySelector("header.qs-top"),back=q.querySelector(".shub-bar .shub-back"),bh=hd&&hd.querySelector("h1"),cd=hd&&hd.querySelector(".qs-cd"),coin=hd&&hd.querySelector(".qs-coin");
    /* the middle: a brand's logo, else the page's own name (the Stylist's header said "The Shop"; the Vault had only its back bar) */
    var bt=q.querySelector(".shub-bar .shub-title"),title=bt?bt.textContent.trim():"";if(bh&&!bh.classList.contains("qs-bh")){bh=null}
    if(!bh&&title){bh=document.createElement("h1");bh.className="v265title";bh.textContent=title}
    var top=document.createElement("div");top.className="v265top";var l=document.createElement("div");l.className="v265l";if(back){back.classList.remove("qs-tab");l.appendChild(back)}var m=document.createElement("div");m.className="v265m";if(bh)m.appendChild(bh);
    var r=document.createElement("div");r.className="v265r";if(cd)r.appendChild(cd);top.appendChild(l);top.appendChild(m);top.appendChild(r);
    if(hd)hd.replaceWith(top);else q.insertBefore(top,q.firstChild);
    var bar=q.querySelector(".shub-bar");if(bar)bar.remove();
    var mir=q.querySelector(".qs-mirror");if(mir){var w=mir.querySelector(".qs-worn");if(w){[].forEach.call(w.querySelectorAll(":scope>small,:scope>b"),function(e){e.remove()})}
      if(coin){coin.classList.add("v265coin");mir.appendChild(coin)}else mir.insertAdjacentHTML("beforeend",coinPillHtml("v265coin"))}
    h=d.innerHTML}catch(e){}return h};
htabCss("qb-v265-css","body:has(.qshop.v265) .zx-coins{display:none!important}.qshop.v265 .v265r .qs-cd{text-shadow:0 1px 3px rgba(0,0,0,.8)}.qshop.v265 .v265top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;margin:0 0 10px;padding-top:max(6px,env(safe-area-inset-top))}"
  +".qshop.v265 .v265l{justify-self:start}.qshop.v265 .v265r{justify-self:end;text-align:right}.qshop.v265 .v265m{justify-self:center;min-width:0}"
  +".qshop.v265 .v265m h1{margin:0;font-size:1.15em;transform:scale(1.15);transform-origin:center top}.qshop.v265 .v265r .qs-cd{display:block;font-size:11px;line-height:1.3;max-width:96px;margin:0}"
  +".qshop.v265 .v265l .shub-back{min-height:36px;padding:0 14px;white-space:nowrap}@media (max-width:360px){.qshop.v265 .v265l .shub-back{padding:0 9px}}.qshop.v265 .v265title{margin:0;font:800 1.3em/1.1 var(--font-head,system-ui);letter-spacing:.08em;text-transform:uppercase;color:var(--shopfg,#fff);text-shadow:0 2px 8px rgba(0,0,0,.6);white-space:nowrap}"
  +".qshop.v265 .qs-mirror{display:flex!important;align-items:center;gap:10px}.qshop.v265 .qs-mirror .qs-worn{flex:1 1 auto;min-width:0;padding-right:0!important;display:flex;align-items:center}"
  +".qshop.v265 .qs-mirror .qs-bask{margin:0!important}.qshop.v265 .qs-mirror .v265coin{flex:none;margin-left:auto}"
  /* no box: see-through, standing on a soft round shadow (the Shop's strip and the pet's card) */
  +".qshop .qs-mirror .qs-glass,.qshop .p2card .qs-glass{background:transparent!important;box-shadow:none!important;border:0!important;position:relative;overflow:visible}"
  +".qshop .qs-mirror .qs-glass::before,.qshop .p2card .qs-glass::before{content:'';position:absolute;left:14%;right:14%;bottom:4%;height:16%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.55),rgba(0,0,0,.25) 55%,transparent);z-index:0;pointer-events:none}"
  +".qshop .qs-mirror .qs-glass>*,.qshop .p2card .qs-glass>*{position:relative;z-index:1}"
  +".qshop .p2hero .p2big{background:transparent!important;position:relative}.qshop .p2hero .p2big::before{content:'';position:absolute;left:22%;right:22%;bottom:6%;height:14%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.55),rgba(0,0,0,.2) 60%,transparent);z-index:0}.qshop .p2hero .p2big>img{position:relative;z-index:1}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV265={pages:V265PAGES};
