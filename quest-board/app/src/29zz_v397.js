/* ---------- Cal 2026-12-09: one Accessories tab, and every Shop tab row fits on one line ----------
   Cal (via APPROVALS): "in the shop, please merge all the accessories together into one tab so that the category tabs no longer scroll
   left and right but are placed neatly onto a single row instead."
   - A brand's page, the Closet and the Vault: Hats, Glasses, Masks, Necklaces, Gloves (and any other accessory section) become one
     Accessories tab, where the first of them was. It shows every accessory section with its own heading, so each kind is easy to find.
     The row is then All, Accessories, Tops, Bottoms, Shoes.
   - Every tab row (those icons, and the Stylist's and Tattoo Parlor's words) shares the row's width: no left/right scrolling at 390 or
     320. Long words break with a hyphen (High-lights, Ex-pres-sions). */
var V397ACC=/^(hats?|glasses|masks?|necklaces?|neck|gloves?|back|bags?|earrings?|rings?|jewel(ry|lery)|watch(es)?|belts?|chains?|bracelets?|scarf|scarves|accessories|acc)$/i;
var V397ON={};/* page key -> the Accessories tab is chosen (V81SEL holds "All" then, so the old code shows every section) */
var V397SHY={"Highlights":"High&shy;lights","Expressions":"Ex&shy;pres&shy;sions","Piercings":"Pierc&shy;ings","Hair color":"Hair color","Eye color":"Eye color"};
/* QA f44344b5 NIT: a hat over glasses, since the tab holds hats, glasses, masks and gloves as well as jewellery */
var V397IC='<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 14.5C5.5 9 8.3 5.5 12 5.5s6.5 3.5 6.5 9"/><path d="M5.6 12.4h12.8"/><path d="M2.5 15.2c3 1.6 16 1.6 19 0"/><circle cx="8.3" cy="19.6" r="1.6"/><circle cx="15.7" cy="19.6" r="1.6"/><path d="M9.9 19.6h4.2"/></svg>';
function v397Apply(){try{if(typeof view==="undefined"||view!=="shop")return;var nav=document.querySelector(".qshop .v81cats");if(!nav)return;var k=v81Key();
    var bs=[].slice.call(nav.querySelectorAll(".v81c[data-v81]")),hasAll=bs.some(function(b){return b.getAttribute("data-v81")==="All"});
    var acc=bs.filter(function(b){return V397ACC.test((b.getAttribute("data-v81")||"").trim())});
    /* one accessory section alone gets the icon too when it is called Accessories: the word spilled out of its tab (LEAD 12-31) */
    var btn=nav.querySelector(".v397acc");if(btn||(hasAll&&(acc.length>=2||(acc.length===1&&/^acc(essories)?$/i.test((acc[0].getAttribute("data-v81")||"").trim()))))){
      if(!btn){btn=document.createElement("button");btn.type="button";btn.className="qs-tab v81c v299ic v397acc";btn.setAttribute("data-v397","acc");btn.setAttribute("aria-label","Accessories");btn.title="Accessories";
        btn.innerHTML=V397IC+'<span class="v397lb">Accessories</span>';nav.insertBefore(btn,acc[0])}
      acc.forEach(function(b){b.remove()});
      var on=!!V397ON[k];btn.classList.toggle("on",on);btn.setAttribute("aria-pressed",on?"true":"false");
      if(on){[].forEach.call(nav.querySelectorAll(".v81c[data-v81]"),function(b){b.classList.remove("on")});
        var rack=document.querySelector(".qshop .qs-rack");if(rack)[].forEach.call(rack.children,function(s){if(!s.classList||!s.classList.contains("qs-sec"))return;var h=s.querySelector("h3"),n=h?h.textContent.trim():"";
          s.classList.toggle("v81off",!V397ACC.test(n));s.classList.remove("v81sec")})}}
    else delete V397ON[k];
    /* words: share the row, break long words */
    [].forEach.call(nav.querySelectorAll(".v81c:not(.v299ic)"),function(b){if(b.getAttribute("data-v397w"))return;var t=b.textContent.trim();if(V397SHY[t])b.innerHTML=V397SHY[t];b.setAttribute("data-v397w","1")});
    nav.classList.add("v397row");nav.classList.toggle("v397ic",!!nav.querySelector(".v299ic"))}catch(e){}}
var v397A0=v81Apply;v81Apply=function(){var r=v397A0.apply(this,arguments);v397Apply();return r};
var v397R0=render;render=function(){var r=v397R0.apply(this,arguments);try{if(view!=="shop")V397ON={};v397Apply()}catch(e){}return r};
/* the Accessories tab: show "All" underneath, then keep only the accessory sections; any other tab clears it (runs before 29zz_v181's) */
window.addEventListener("click",function(e){try{var t=e.target.closest&&e.target.closest(".qshop .v81cats [data-v397],.qshop .v81cats [data-v81]");if(!t)return;var k=v81Key();
  if(t.getAttribute("data-v397")==="acc"){e.preventDefault();e.stopPropagation();V397ON[k]=1;V81SEL[k]="All";v81Apply();
    try{var n=document.querySelector(".qshop .v81cats"),r=document.querySelector(".qshop .qs-rack");if(n&&r){var y=r.getBoundingClientRect().top+window.scrollY-n.offsetHeight-(parseFloat(n.style.top)||6)-8;if(window.scrollY>y)window.scrollTo(0,Math.max(0,y))}}catch(x){}}
  else delete V397ON[k]}catch(x){}},true);
htabCss("qb-v397-css",
  ".qshop nav.v81cats.v397row{overflow-x:hidden!important;flex-wrap:nowrap!important;justify-content:stretch!important;gap:6px!important}"
  +".qshop nav.v81cats.v397row .qs-tab.v81c{flex:1 1 0!important;min-width:0!important;max-width:none}"
  +".qshop nav.v81cats.v397row.v397ic .qs-tab.v81c.v299ic{width:auto!important;min-width:0!important;max-width:72px}"
  +".qshop nav.v81cats.v397row.v397ic{justify-content:space-between!important}"
  +".qshop nav.v81cats.v397row .qs-tab.v81c:not(.v299ic){white-space:normal!important;overflow-wrap:normal;hyphens:manual;-webkit-hyphens:manual;font-size:12.5px;line-height:1.15;padding:7px 4px!important;text-align:center;display:flex;align-items:center;justify-content:center;min-height:44px}"
  +"@media (max-width:360px){.qshop nav.v81cats.v397row .qs-tab.v81c:not(.v299ic){font-size:11.5px;letter-spacing:0}}"
  +".qshop .v397acc .v397lb{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.qshop .v397acc{position:relative}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV397={apply:v397Apply,on:function(){return V397ON},ACC:V397ACC};
