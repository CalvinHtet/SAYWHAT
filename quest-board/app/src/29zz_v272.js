/* ---------- Cal 2026-12-01 (UI pass): building and room views ----------
   Cal: "In each of the specific room views for the buildings, just have the coins next to the X. Dont need to have plus button or message
   button. For each of the building room views where you can see all the rooms inside one building, place the coins on the top right and move
   the street button and the name of the building to the top left underneath the season. And then put the name of the building in the middle
   top and use a unique font for each building that is stylized."
   - Room windows (and the Loft's other windows) show only the coins beside the X (coinBar had the + and the mail too).
   - Inside a building: the season stays top left with Street under it; the coins sit top right; the building's name is in the middle at the
     top, each building in its own lettering (The Loft: an italic serif in lavender; Kode Plaza: a hard neon monospace in orange; Calibur Mall:
     a spaced luxury serif in rose gold). */
coinBar=function(){return '<span class="coinbar">'+coinPillHtml()+'</span>'};
var V272FONT={loft:"v272-loft",plaza:"v272-plaza",mall:"v272-mall"};
function v272Paint(){try{var w=document.querySelector(".lfwrap");if(!w)return;var top=w.querySelector(".lfbtop"),old=w.querySelector(".v272name");
    if(!top||typeof LFBSEL==="undefined"||LFBSEL==null){if(old)old.remove();w.classList.remove("v272in");return}w.classList.add("v272in");
    var B=BLD[LFBSEL]||{},nm=top.querySelector("b");if(nm)nm.style.display="none";var cls="v272name "+(V272FONT[B.id]||"v272-loft");
    if(!old||old.textContent!==B.name){if(old)old.remove();var t=document.createElement("div");t.className=cls;t.textContent=B.name||"";w.appendChild(t)}}catch(e){}}
var v272Render=render;render=function(){var r=v272Render.apply(this,arguments);v272Paint();return r};
htabCss("qb-v272-css",".lfwrap.v272in .lfhud{left:auto!important;right:12px!important;top:max(10px,env(safe-area-inset-top))!important}.lfwrap.v272in .lfctl{top:64px!important}"
  +".lfwrap.v272in .lfbtop{top:58px!important;left:12px!important;right:auto!important}"
  +".lfwrap .v272name{position:absolute;left:50%;transform:translateX(-50%);top:calc(max(10px,env(safe-area-inset-top)) + 112px);z-index:6;pointer-events:none;white-space:nowrap;text-align:center}"
  +".lfwrap .v272-loft{font:italic 700 30px/1 Georgia,'Times New Roman',serif;letter-spacing:.02em;background:linear-gradient(180deg,#fff 0%,#e4dcff 45%,#a58cff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 6px rgba(40,20,90,.7))}"
  +".lfwrap .v272-plaza{font:900 28px/1 ui-monospace,'SF Mono',Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:#ffb066;text-shadow:0 0 6px #ff7a1a,0 0 18px rgba(255,122,26,.65),0 2px 0 #4a1d00}"
  +".lfwrap .v272-mall{font:600 26px/1 Didot,'Bodoni 72','Playfair Display',Georgia,serif;letter-spacing:.24em;text-transform:uppercase;background:linear-gradient(180deg,#ffe3ee 0%,#ff9fbf 50%,#d9768f 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 6px rgba(90,20,40,.7))}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV272={paint:v272Paint};
