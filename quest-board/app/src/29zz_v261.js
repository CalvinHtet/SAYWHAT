/* ---------- Cal 2026-12-01 (UI pass): the Board's player info strip ----------
   Cal: "On the board page on the top profile info strip, I want the lvl to be where the coins currently are. I want it in this format: LVL 26:
   CALZONE", and "Make this icon and the mail and the goals icon a bit bigger on the main board."
   - The line above the sigil reads "LVL 26: CALZONE" (the name line's own lettering and fit, 29zz_v250.js); the name under the sigil goes.
   - The coins sit under the sigil, where the name was (LEAD's proposal, sent to Cal through APPROVALS; one line to move if he picks
     another spot).
   - The mail, goals and (settings) icons are 44 px (were 36); 40 px under 390 wide, where 44 pushed them past the frame. */
function v261Line(){var nm=(S.char&&S.char.name)||"";var lv=1;try{lv=effLvl()}catch(e){}return "LVL "+lv+": "+nm}
var v261Strip=stripHtml;stripHtml=function(){var h=v261Strip.apply(this,arguments);
  try{if(h.indexOf("v245wrap")<0||h.indexOf("v261lv")>=0)return h;var d=document.createElement("div");d.innerHTML=h;var L=d.querySelector(".v245wrap .v244L");if(!L)return h;
    var cp=L.querySelector(".coinpill"),sw=L.querySelector(".v250sig")||L.querySelector(".v238sig"),nm=d.querySelector(".v245wrap .v250nm");
    var line=nm||document.createElement("div");if(!nm)line.className="v250nm";line.classList.add("v261lv");line.textContent=v261Line();line.setAttribute("title",line.textContent);
    if(sw){L.insertBefore(line,sw);if(cp){cp.classList.add("v261coin");if(sw.nextSibling)L.insertBefore(cp,sw.nextSibling);else L.appendChild(cp)}}
    h=d.innerHTML}catch(e){}return h};
var v261Render=render;render=function(){var r=v261Render.apply(this,arguments);try{var n=document.querySelector(".v245wrap .v261lv");if(n&&typeof v250Fit==="function"){v250Fit(n);requestAnimationFrame(function(){v250Fit(n)})}}catch(e){}return r};
htabCss("qb-v261-css",".v245wrap .v261lv{margin:0 0 4px!important;order:0;contain:inline-size;width:100%;min-width:0}.v245wrap .v244L{min-width:0}.v245wrap .v244L .v261coin{margin-top:6px}"
  +".v245wrap .v244R .ibbtn,.v245wrap .v244R .v246g,.v245wrap .v244R .v262cog{width:44px!important;height:44px!important;min-width:44px}.v245wrap .v244R .ibbtn svg,.v245wrap .v244R .v246g svg,.v245wrap .v244R .v262cog svg{width:22px;height:22px}"
  +"@media (max-width:389px){.v245wrap .v244R .ibbtn,.v245wrap .v244R .v246g,.v245wrap .v244R .v262cog{width:40px!important;height:40px!important;min-width:40px}.v245wrap .v244R{gap:7px!important;padding-left:5px!important}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV261={line:v261Line};
