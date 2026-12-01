/* ---------- Cal 2026-12-02: the Shop's front gets its own title, and the Street Shop is the Outlet Mall ----------
   Cal: "I am still able to scroll in the shop screen. I also want to change this up a bit. Add a "The Shop" unique text up top with its
   own background banner are art in this menu. And change Street Shop to "Outlet Mall". Replace the "new brand in..." with "Shop for
   clothes across various brands of clothing""
   - No scroll when it fits: the Shop's front had the tab bar's room twice (the page's 96 px and the Shop's own 96 px); the front keeps
     only the page's, so it scrolls only on a screen too short for it.
   - At the top: "THE SHOP" in its own lettering (ROOMS's logo, ui_shop_logo.webp, replaces it once it passes QA) over the Shop's own
     painted background (ui_shop_bg.webp, behind the page like the Closet's walk-in closet; a dark gradient until it lands).
   - The Street Shop door reads "Outlet Mall", with "Shop for clothes across various brands of clothing" under it instead of the
     countdown to the next brand; Return from it reads "Return to Outlet Mall" (29zz_v285.js). The "!" for a new brand stays. */
var V298NAME="Outlet Mall",V298SUB="Shop for clothes across various brands of clothing";
function v298Home(){try{return typeof view!=="undefined"&&view==="shop"&&typeof SHUB!=="undefined"&&SHUB==="home"}catch(e){return false}}
function v298Paint(){try{var home=v298Home(),bg=home?v267Art("shop_bg"):null;document.body.classList.toggle("v298on",home);
    if(home)document.body.style.setProperty("--v298bg",bg?"url(\""+bg+"\")":"linear-gradient(180deg,#2a1a3a 0%,#151b31 45%,#0d0b12 100%)");
    var q=document.querySelector(".qshop.v264home");if(q&&!q.querySelector(".v298hd")){var lg=v267Art("shop_logo"),h=document.createElement("div");h.className="v298hd";
      h.innerHTML=lg?'<img class="v298logo" src="'+lg+'" alt="The Shop">':'<h1 class="v298wm">The Shop</h1>';q.insertBefore(h,q.firstChild)}
    var t=document.querySelector('[data-shub="street"]');if(t){var b=t.querySelector(".sq-lab b"),s=t.querySelector(".sq-lab small,small");
      if(b&&b.firstChild&&b.firstChild.nodeType===3&&b.firstChild.nodeValue!==V298NAME)b.firstChild.nodeValue=V298NAME;
      if(s&&s.textContent!==V298SUB)s.textContent=V298SUB;t.setAttribute("aria-label",V298NAME)}}catch(e){}}
var v298Render=render;render=function(){var r=v298Render.apply(this,arguments);v298Paint();return r};
htabCss("qb-v298-css",".qshop.v264home{padding-bottom:0!important}"
  +".qshop.v264home .v298hd{display:flex;justify-content:center;align-items:center;padding:max(10px,env(safe-area-inset-top)) 0 12px}"
  +".qshop.v264home .v298logo{height:64px;width:auto;max-width:80vw;display:block;filter:drop-shadow(0 3px 8px rgba(0,0,0,.6))}"
  +".qshop.v264home .v298wm{margin:0;font:900 38px/1 'Copperplate','Copperplate Gothic Bold','Trajan Pro',Georgia,serif;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;"
  +"background:linear-gradient(180deg,#fff6e0 0%,#f3c98b 45%,#b9783c 58%,#ffe2b0 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 8px rgba(0,0,0,.65))}"
  +"body.v298on #v267bg{display:block!important;position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(8,8,14,.1) 0%,rgba(8,8,14,.45) 40%,var(--bg,#0d0b12) 85%),var(--v298bg) center top/cover no-repeat}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV298={paint:v298Paint};
