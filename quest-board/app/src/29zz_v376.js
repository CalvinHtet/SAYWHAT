/* ---------- Cal 2026-12-07: a level bar under the rank sigil; the coins under the profile banner ----------
   Cal: "The main board screen where it shows our rank and level, i want to see a level bar at the bottom of the rank symbol so we can track
   how much experience we need to level up. Move the coins to the left underneath the profile banner".
   - Under the sigil: a bar that fills toward the next level, with "N XP to Lvl X" under it (or "Level trial ready" while a trial holds
     the level). It replaces the faint ring around the sigil (29zz_v273.js), so progress shows once.
   - The coin pill leaves the sigil column and sits under the profile banner on the left. */
function v376Bar(){var L=1,f=0,left=0,g=null;try{L=effLvl();f=v273Frac();g=gated();left=Math.max(0,Math.ceil(cum(L+1)-(+S.xp||0)))}catch(e){}
  var t=g!==null?"Level trial ready":(L>=MAXL?"Max level":left.toLocaleString()+" XP to level "+(L+1));if(g!==null||L>=MAXL)f=1;
  return '<div class="v376xp" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(f*100)+'" aria-label="'+esc(t)+'"><i><b style="width:'+(f*100).toFixed(1)+'%"></b></i><small>'+esc(t)+'</small></div>'}
var v376Strip=stripHtml;stripHtml=function(){var h=v376Strip.apply(this,arguments);
  try{if(h.indexOf("v245wrap")<0||h.indexOf("v376xp")>=0)return h;var d=document.createElement("div");d.innerHTML=h;var W=d.querySelector(".v245wrap");if(!W)return h;
    var L=W.querySelector(".v244L"),sw=L&&(L.querySelector(".v250sig")||L.querySelector(".v238sig")),cp=L&&L.querySelector(".coinpill"),av=W.querySelector(".who>.avbtn");
    if(sw){var t=document.createElement("div");t.innerHTML=v376Bar();sw.parentNode.insertBefore(t.firstChild,sw.nextSibling)}
    if(cp&&av){var c=document.createElement("div");c.className="v376L";av.parentNode.insertBefore(c,av);c.appendChild(av);cp.classList.remove("v261coin");c.appendChild(cp)}
    h=d.innerHTML}catch(e){}return h};
htabCss("qb-v376-css",".v245wrap .v238sig .v273xp{display:none}"
  +".v245wrap .v376xp{width:min(128px,86%);display:flex;flex-direction:column;align-items:center;gap:3px;margin:2px auto 0}"
  +".v245wrap .v376xp>i{display:block;width:100%;height:7px;border-radius:99px;overflow:hidden;background:color-mix(in srgb,var(--accent) 16%,rgba(0,0,0,.45));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 35%,transparent)}"
  +".v245wrap .v376xp>i>b{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--accent),color-mix(in srgb,var(--accent2,var(--accent)) 75%,#fff));box-shadow:0 0 6px var(--accent);transition:width .6s ease}"
  +".v245wrap .v376xp small{font-size:10.5px;letter-spacing:.04em;opacity:.8;white-space:nowrap;font-variant-numeric:tabular-nums}"
  +".v245wrap .v376L{display:flex;flex-direction:column;align-items:center;gap:6px;flex:0 0 auto;align-self:center}"
  +".v245wrap .v376L .coinpill{margin:0;max-width:108px;font-size:12.5px;padding-top:3px;padding-bottom:3px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV376={bar:v376Bar};
