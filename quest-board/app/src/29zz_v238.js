/* ---------- Cal 2026-11-30: a quieter Board header ----------
   "Where it says songcaller and the sigil in the main board, turn that into just the sigil. Clicking that sigil opens up a new screen.
   Move the song caller card with the skills and the stat graph into that sigil screen. Remove the name and the icon next to the name
   out of the main board. Just have the coins, the class sigil but make it bigger, and the messages, and the scratch card. Also remove
   the version number and syncing message on the top right and replace it with a custom spinning 'saving' icon like they have in video
   games, and move the player card up to fill the dead space. Place the version number inside the player card screen."
   - Header, right of the card: the coins (with the kind-words "+", which belongs to them), then the class sigil (bigger, a button),
     the letters and the scratch card. The name and its logo are gone; an equipped title goes too (it shows on the player card).
     GOALS stays under them (29zz_v167.js).
   - The sigil opens the class screen: the class card with its skills and the Stats card, both moved out of the profile.
   - The version line is gone from the header (a save problem still shows there, in full, on every tab: 29zz_v109.js). While the game
     saves, a small spinning sigil ring turns in the top right corner, as in a video game; it stays at least 0.7 s so it never flickers.
   - The player card window shows the version at its foot. */
var V238RAW=0;
/* the class card: the class banner, or before level 5 the "Class awakening" panel (QA 11-30) */
function v238IsCls(e){if(!e)return false;if(e.matches("section.banner"))return true;var l=e.querySelector(":scope > .label");return !!(l&&/^\s*Class awakening\s*$/i.test(l.textContent))}
var v238Strip=stripHtml;stripHtml=function(){var h=v238Strip.apply(this,arguments);
  try{var d=document.createElement("div");d.innerHTML=h;var err=false;try{err=!!SAVEERR}catch(x){}
    var vl=d.querySelector(".vline");if(vl&&!err)vl.remove();
    var col=d.querySelector(".strip .v9col"),rt=col&&col.querySelector(".right");
    if(col&&rt){[].forEach.call(col.querySelectorAll(".brand,.ttl"),function(e){e.remove()});
      var rk=rt.querySelector(".rankpill"),r1=document.createElement("div"),r2=document.createElement("div");r1.className="v238r v238r1";r2.className="v238r v238r2";
      [].slice.call(rt.children).forEach(function(c){if(c===rk)return;(c.classList.contains("coinpill")||c.classList.contains("kdbtn")||c.classList.contains("updbtn")?r1:r2).appendChild(c)});
      if(rk){var img=rk.querySelector("img"),b=document.createElement("button"),nm=tierName(S.gates.length);b.type="button";b.className="v238sig";b.setAttribute("data-act","v238cls");b.setAttribute("aria-label",nm+": your class, skills and stats");
        if(img){img.removeAttribute("class");b.appendChild(img)}else b.innerHTML=rk.innerHTML;r2.insertBefore(b,r2.firstChild);rk.remove()}
      rt.innerHTML="";rt.appendChild(r1);rt.appendChild(r2);rt.classList.add("v238rt")}
    h=d.innerHTML}catch(e){}
  return h};

/* The class screen. The profile keeps everything else; these two cards live here now. */
function v238Parts(){var out={cls:"",stats:""};V238RAW=1;try{var d=document.createElement("div");d.innerHTML=profileHtml();
    var c=[].slice.call(d.querySelectorAll("section")).filter(v238IsCls)[0];if(c)out.cls=c.outerHTML;
    var s=[].slice.call(d.querySelectorAll("section")).filter(function(e){var t=e.querySelector("h3.label");return t&&/^\s*Stats\s*$/i.test(t.textContent)})[0];if(s)out.stats=s.outerHTML}catch(e){}
  V238RAW=0;return out}
function v238Open(){var p=v238Parts();try{closeModals()}catch(e){}
  modal('<div class="card box2 adv prof v61 v238cls"><div class="prof-body">'+(p.cls||'<section class="card panel"><h3 class="label">'+esc(tierName(S.gates.length))+'</h3></section>')+p.stats+'</div></div>')}
var v238Prof=profileHtml;profileHtml=function(){var h=v238Prof.apply(this,arguments);if(V238RAW)return h;
  try{var d=document.createElement("div");d.innerHTML=h;[].slice.call(d.querySelectorAll("section")).filter(v238IsCls).forEach(function(c){c.remove()});
    [].slice.call(d.querySelectorAll("section")).forEach(function(e){var t=e.querySelector("h3.label");if(t&&/^\s*Stats\s*$/i.test(t.textContent))e.remove()});h=d.innerHTML}catch(e){}
  return h};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-act=v238cls]");if(!b)return;e.preventDefault();e.stopPropagation();v238Open()},true);

/* The version, at the foot of the player card window */
var v238PcOpen=pcOpen;pcOpen=function(){var r=v238PcOpen.apply(this,arguments);
  try{var m=document.querySelector("#layer .pcm");if(m&&!m.querySelector(".v238ver"))m.insertAdjacentHTML("beforeend",'<p class="v238ver mono">'+pnVer(APPV)+'</p>')}catch(e){}return r};

/* The saving sigil: shown from the moment a save is asked for until the cloud says it is in (or it fails, or 6 s pass), and while the
   game syncs at launch. Fixed in the top right corner, over every tab; it never takes a tap. */
var V238SV={on:0,t0:0,shown:0,tick:null};
function v238SaveEl(){var el=document.getElementById("v238save");if(!el&&document.body){el=document.createElement("div");el.id="v238save";el.setAttribute("aria-hidden","true");
    el.innerHTML='<svg viewBox="0 0 40 40"><g class="v238ring">'+[0,1,2,3,4,5,6,7].map(function(i){return '<path d="M20 3.5a16.5 16.5 0 0 1 '+(16.5*Math.sin(Math.PI/4)).toFixed(2)+' '+(16.5-16.5*Math.cos(Math.PI/4)).toFixed(2)+'" transform="rotate('+(i*45)+' 20 20)" style="opacity:'+(0.25+0.75*i/7).toFixed(2)+'"/>'}).join("")+'</g><path class="v238gem" d="M20 13l7 7-7 7-7-7z"/></svg>';
    document.body.appendChild(el)}return el}
function v238Show(on){var el=v238SaveEl();if(!el)return;if(on){V238SV.shown=Date.now();el.classList.add("on")}else el.classList.remove("on")}
function v238Watch(){clearInterval(V238SV.tick);V238SV.tick=setInterval(function(){var done=false,now=Date.now();
    try{var sync=document.documentElement.classList.contains("qb-sync");if(!sync&&!saveFn&&(!db||(SAVEOK&&SAVEOK>=V238SV.t0)||SAVEERR))done=true}catch(e){done=true}
    if(now-V238SV.t0>6000)done=true;
    if(done&&now-V238SV.shown>=700){clearInterval(V238SV.tick);V238SV.tick=null;V238SV.on=0;v238Show(false)}},120)}
function v238Start(){V238SV.t0=Date.now();V238SV.on=1;v238Show(true);v238Watch()}
var v238Persist=persist;persist=function(){var r=v238Persist.apply(this,arguments);try{if(loaded&&!newerSeen)v238Start()}catch(e){}return r};
(function(){var chk=function(){try{if(document.documentElement.classList.contains("qb-sync")){if(!V238SV.on)v238Start();setTimeout(chk,400)}}catch(e){}};setTimeout(chk,0)})();

htabCss("qb-v238-css",
  ".strip .v9col .right.v238rt{display:flex;flex-direction:column;align-items:flex-start!important;justify-content:flex-start;gap:10px}"
  +".v238r{display:flex;align-items:center;gap:8px;flex-wrap:nowrap}"
  +".v238sig{width:52px;height:52px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;flex:0 0 52px;display:grid;place-items:center;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}"
  +".v238sig img{width:52px;height:52px;border-radius:50%;display:block}"
  +".v238sig:active{transform:scale(.94)}.v238r .coinpill{margin:0}"
  +".v238ver{text-align:center;margin:12px 0 0;font-size:11px;opacity:.55}"
  +".v238cls .prof-body{padding-top:4px}"
  +"#v238save{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:12px;width:30px;height:30px;z-index:60;pointer-events:none;opacity:0;transform:scale(.7);transition:opacity .25s,transform .25s}"
  +"#v238save.on{opacity:.95;transform:scale(1)}"
  /* QA 11-30: over a window it sat on the window's X; the corner is the window's, so it waits until the window closes */
  +"body:has(#layer .modal:not(.v235hold)) #v238save,body:has(#layer .coachscr) #v238save{opacity:0!important}"
  +"#v238save svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--acc,#ff8a3d) 60%,transparent))}"
  +"#v238save .v238ring{transform-origin:20px 20px;animation:v238spin .9s steps(8) infinite}"
  +"#v238save .v238ring path{fill:none;stroke:var(--acc,#ff8a3d);stroke-width:4;stroke-linecap:round}"
  +"#v238save .v238gem{fill:var(--acc,#ff8a3d);transform-origin:20px 20px;animation:v238gem 1.8s ease-in-out infinite}"
  +"@keyframes v238spin{to{transform:rotate(360deg)}}@keyframes v238gem{0%,100%{transform:scale(.7);opacity:.7}50%{transform:scale(1);opacity:1}}"
  +"@media (prefers-reduced-motion:reduce){#v238save .v238ring,#v238save .v238gem{animation-duration:3s}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV238={open:v238Open,parts:v238Parts,save:function(){return V238SV.on},start:v238Start,pc:function(){pcOpen()}};
