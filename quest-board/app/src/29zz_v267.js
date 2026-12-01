/* ---------- Cal 2026-12-01 (UI pass): Training, the Lounge and the Town Hall as spaces of their own ----------
   Cal: "I want this training menu to have its own banner that has a gradient background that blends into the screen. i want it to look
   different from the current UI and be its own space just like the shop"; "Add a special "The Lounge" text to the top along with its own logo
   and background banner that fills the background of the screen, but is not too distracting"; "i want the Town hall to have a special logo for
   the town hall on the top middle just like the shop brands. No text underneath though. i just want it to say TOWN HALL and a unique logo of
   some kind and have the background picture of the town hall to extend out to the rest of the page so it looks like a new space."
   - Each of the three opens on its own banner: its logo at the top middle (ROOMS's ui_<space>_logo.webp), and its painting filling the page
     behind everything (ui_<space>_bg.webp, on its own fixed layer: body::before is the interface grid's), held still and fading into the page so the cards read.
   - Until ROOMS's paintings land, the banner is the space's name in its own lettering over its own gradient. */
var V267SP={train:{k:"training",t:"Training",g:"radial-gradient(120% 70% at 50% 0%,#ff5a3c 0%,#7a1e2c 38%,#1a0d14 72%,var(--bg,#0d0b12) 100%)",f:"900 34px/1 var(--font-head,system-ui)",ls:".18em"},
  away:{k:"lounge",t:"The Lounge",g:"radial-gradient(120% 70% at 50% 0%,#c08a3e 0%,#4a2c1a 40%,#160f0c 74%,var(--bg,#0d0b12) 100%)",f:"italic 800 34px/1 Georgia,'Times New Roman',serif",ls:".06em"},
  hall:{k:"townhall",t:"Town Hall",g:"radial-gradient(120% 70% at 50% 0%,#5aa0ff 0%,#24406e 40%,#0f1424 74%,var(--bg,#0d0b12) 100%)",f:"800 32px/1 var(--font-head,system-ui)",ls:".22em"}};
function v267Art(n){try{var D=window.QBLoft&&QBLoft.data,f="ui_"+n+".webp";return (window.QBART&&QBART[f])||(D&&D.arthash&&D.arthash[f]?D.loft.artBase+f+"?h="+D.arthash[f]:null)}catch(e){return null}}
function v267Paint(){try{var sp=typeof view!=="undefined"?V267SP[view]:null,app=document.getElementById("app"),old=document.querySelector("#app>.v267sp");
    document.body.classList.toggle("v267on",!!sp);document.body.style.removeProperty("--v267bg");var bel=document.getElementById("v267bg");if(!bel){bel=document.createElement("div");bel.id="v267bg";bel.setAttribute("aria-hidden","true");document.body.insertBefore(bel,document.body.firstChild)}if(!sp||!app){if(old)old.remove();return}
    var logo=v267Art(sp.k+"_logo"),bg=v267Art(sp.k+"_bg");if(bg)document.body.style.setProperty("--v267bg","url(\""+bg+"\")");else document.body.style.setProperty("--v267bg",sp.g);
    var key=sp.k+"|"+(logo||"")+"|"+(bg||"");if(old&&old.getAttribute("data-k")===key)return;if(old)old.remove();
    var el=document.createElement("header");el.className="v267sp v267-"+sp.k;el.setAttribute("data-k",key);
    el.innerHTML=logo?'<img class="v267logo" src="'+esc(logo)+'" alt="'+esc(sp.t)+'">':'<h1 class="v267t" style="font:'+sp.f+';letter-spacing:'+sp.ls+'">'+esc(sp.t)+'</h1>';
    app.insertBefore(el,app.firstChild)}catch(e){}}
var v267Render=render;render=function(){var r=v267Render.apply(this,arguments);v267Paint();return r};
htabCss("qb-v267-css","#v267bg{display:none}body.v267on #v267bg{display:block;position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(8,8,14,.05) 0%,rgba(8,8,14,.35) 38%,var(--bg,#0d0b12) 82%),var(--v267bg) center top/cover no-repeat}"
  +"#app>.v267sp{display:flex;justify-content:center;align-items:center;min-height:96px;padding:max(14px,env(safe-area-inset-top)) 12px 10px;margin:0 0 6px;text-align:center}"
  +"#app>.v267sp .v267logo{max-width:min(78vw,340px);max-height:110px;object-fit:contain;filter:drop-shadow(0 4px 14px rgba(0,0,0,.6))}"
  +"#app>.v267sp .v267t{margin:0;text-transform:uppercase;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.35),0 0 24px color-mix(in srgb,var(--accent) 60%,transparent)}"
  +"#app>.v267-training .v267t{background:linear-gradient(180deg,#fff 0%,#ffd2b8 55%,#ff7a4d 100%);-webkit-background-clip:text;background-clip:text;color:transparent}"
  +"#app>.v267-lounge .v267t{background:linear-gradient(180deg,#fff3dc 0%,#e7b66a 60%,#b07a35 100%);-webkit-background-clip:text;background-clip:text;color:transparent;text-transform:none}"
  +"#app>.v267-townhall .v267t{background:linear-gradient(180deg,#fff 0%,#cfe3ff 55%,#7fb0ff 100%);-webkit-background-clip:text;background-clip:text;color:transparent}"
  +"body.v267on #app>.card,body.v267on #app>section.card{backdrop-filter:blur(2px)}"
  /* the Town Hall's old heading card (29g_town.js hallHtml: "Town hall", "Post your look...") gives way to the logo: no text under it */
  +"body.v267on .tw-hall{display:none!important}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV267={paint:v267Paint,art:v267Art,spaces:V267SP};
