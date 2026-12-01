/* ---------- Cal 2026-12-01 (UI pass): no profile screen; a settings cog; the sigil screen holds your progress ----------
   Cal: "i would like to remove the need for a profile screen ... Move the photos, into the sigil button. As for the feedback button, plus icon,
   replay tutorial, and reset progress into a new settings menu cogwheel icon that replaces where the current plus icon is on the main board ...
   Now, clicking the profile picture should take you to the screen that you get to after you click on the profile button again"; "i also want to
   combine this sigil, with the exp meter box that is in the profile screen. i want to see a circle that fills up when you are obtaining exp. I
   want to see the streak, freezes, and streak bonus +16%exp. No need for the photo proof percentage and the chest at day 14 info ... Also move
   the Daily quest experience tab into the sigil screen ... I want to have the class at the top, then the daily quest experience box I mentioned
   earlier, and then skills, and then stats, and then relics. I want the skills and stats to be collapsible buttons. As well as Relics" and "change
   the font for the class name into something much more cooler and dramatic, but fitting to the class and the UI palette".
   - Your picture opens your player card (29zz_v269.js) directly; the profile screen is gone.
   - A cog replaces the + on the Board: Settings holds Give feedback, Kind words for coins (when on), Replay tutorial, Reset progress, and the
     version.
   - The sigil screen, top to bottom: your class (its name in a dramatic lettering of the theme's colours), your level and XP with streak,
     freezes and streak bonus (no photo proof, no chest line), the Daily Quest, then Skills, Stats and Relics as sections that open and close,
     then your photos.
   - The Board's sigil carries a ring that fills as you earn XP toward your next level. */
var V273COG='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M10.3 2.8h3.4l.5 2.5a7.6 7.6 0 0 1 1.9 1.1l2.4-.8 1.7 2.9-1.9 1.7a7.7 7.7 0 0 1 0 2.2l1.9 1.7-1.7 2.9-2.4-.8a7.6 7.6 0 0 1-1.9 1.1l-.5 2.5h-3.4l-.5-2.5a7.6 7.6 0 0 1-1.9-1.1l-2.4.8-1.7-2.9 1.9-1.7a7.7 7.7 0 0 1 0-2.2L3.8 8.5l1.7-2.9 2.4.8a7.6 7.6 0 0 1 1.9-1.1z"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
/* ---- your picture opens your card ---- */
charModal=function(){try{pcOpen()}catch(e){}};
/* ---- the cog and Settings ---- */
function v273Cog(){var n=0;try{n=typeof kdOn==="function"&&kdOn()&&kdOwner()?KD.all.length:0}catch(e){}return '<button type="button" class="v67btn v262cog" data-v273="set" aria-label="Settings">'+V273COG+(n?'<i class="v67n">'+n+'</i>':'')+'</button>'}
var v273Strip=stripHtml;stripHtml=function(){var h=v273Strip.apply(this,arguments);
  try{if(h.indexOf("v245wrap")<0||h.indexOf('data-v273="set"')>=0)return h;var d=document.createElement("div");d.innerHTML=h;var R=d.querySelector(".v245wrap .v244R");if(!R)return h;var kd=R.querySelector(".kdbtn"),t=document.createElement("div");t.innerHTML=v273Cog();
    if(kd)kd.replaceWith(t.firstChild);else R.insertBefore(t.firstChild,R.firstChild);
    /* the XP ring on the sigil */
    var sig=d.querySelector(".v245wrap .v238sig");if(sig&&!sig.querySelector(".v273xp"))sig.insertAdjacentHTML("afterbegin",v273Ring());
    h=d.innerHTML}catch(e){}return h};
function v273Frac(){try{var L=effLvl(),a=cum(L),b=cum(L+1);if(!(b>a))return 1;return Math.max(0,Math.min(1,((+S.xp||0)-a)/(b-a)))}catch(e){return 0}}
function v273Ring(){var f=v273Frac(),r=41.3,C=2*Math.PI*r;return '<svg class="v273xp" viewBox="0 0 100 100" aria-label="'+Math.round(f*100)+'% to the next level" role="img"><circle class="v273t" cx="50" cy="50" r="'+r+'"/><circle class="v273f" cx="50" cy="50" r="'+r+'" stroke-dasharray="'+(C*f).toFixed(2)+' '+C.toFixed(2)+'" transform="rotate(-90 50 50)"/></svg>'}
function v273Settings(){try{closeModals()}catch(e){}var kd=false;try{kd=typeof kdOn==="function"&&kdOn()}catch(e){}
  var m=modal('<div class="card box2 v273set"><span class="label">Settings</span><h2 style="font-size:26px">Settings</h2><div class="v273list">'
    +'<button type="button" class="btn ghost" data-v246="open">'+(typeof V246ICON!=="undefined"?V246ICON:"")+'<span>Give feedback</span></button>'
    +(kd?'<button type="button" class="btn ghost" data-kd="open"><b class="v273plus">+</b><span>Kind words for coins</span></button>':'')
    +'<button type="button" class="btn ghost" data-act="tourreplay"><span>Replay tutorial</span></button>'
    +'<button type="button" class="btn ghost v273rst" data-act="rspask"><span>Reset progress</span></button></div>'
    +'<p class="v248ver mono">'+(typeof pnVer==="function"?pnVer(APPV):"")+'</p></div>');if(m)m.classList.add("v273setm")}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-v273="set"]');if(!b)return;e.preventDefault();e.stopPropagation();v273Settings()},true);
/* ---- the sigil screen ---- */
function v273Det(title,inner,open){return inner?'<details class="card panel v273d"'+(open?' open':'')+'><summary><span>'+esc(title)+'</span><i aria-hidden="true"></i></summary><div class="v273b">'+inner+'</div></details>':""}
v238Open=function(){var out={cls:"",hero:"",dq:"",sk:"",stats:"",rel:"",ph:""};V238RAW=1;
  try{var d=document.createElement("div");d.innerHTML=profileHtml();var secs=[].slice.call(d.querySelectorAll("section"));
    var c=secs.filter(v238IsCls)[0];if(c){var sk=c.querySelector(".v61sk");if(sk){var t=sk.querySelector(":scope>h3.label");if(t)t.remove();out.sk=sk.innerHTML;sk.remove()}
      var h3=c.querySelector(".v61clshead h3");if(h3)h3.classList.add("v273cls");out.cls=c.outerHTML}
    var hero=d.querySelector("section.card.hero");if(hero){[].forEach.call(hero.querySelectorAll(".meta > *"),function(x){if(/photo proof/i.test(x.textContent))x.remove()});
      var sl=hero.querySelector(".streakline");if(sl)sl.innerHTML=sl.innerHTML.replace(/\s*Chest at day[\s\S]*$/i,"");out.hero=hero.outerHTML}
    var dq=d.querySelector("section.dq");if(dq)out.dq=dq.outerHTML;
    var st=secs.filter(function(e){var tt=e.querySelector("h3.label");return tt&&/^\s*Stats\s*$/i.test(tt.textContent)})[0];if(st){var tl=st.querySelector("h3.label");if(tl)tl.remove();out.stats=st.innerHTML}
    var rel=d.querySelector(".v61rel");if(rel)out.rel=rel.innerHTML;try{if(typeof v91Section==="function")out.ph=v91Section()}catch(x){}}catch(e){}
  V238RAW=0;try{closeModals()}catch(e){}
  var m=modal('<div class="card box2 adv prof v61 v238cls v273sig"><div class="prof-body">'+(out.cls||'<section class="card panel"><h3 class="label">'+esc(tierName(S.gates.length))+'</h3></section>')
    +out.hero+out.dq+v273Det("Skills",out.sk)+v273Det("Stats",out.stats)+v273Det("Relics",out.rel)+out.ph+'</div></div>');
  try{if(m)[].forEach.call(m.querySelectorAll("img.calp"),function(im){calHyd(im)})}catch(e){}try{var cl=m&&m.querySelector(".v273cls");if(cl){var fit=function(){var fs=parseFloat(getComputedStyle(cl).fontSize)||24,par=cl.parentElement;while(fs>13&&(cl.scrollWidth>cl.clientWidth+1||(par&&par.scrollWidth>par.clientWidth+1))){fs-=1;cl.style.setProperty("font-size",fs+"px","important")}};fit();requestAnimationFrame(fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit)}}catch(e){}try{if(typeof v91Index==="function")v91Index().then(function(){try{v91Paint()}catch(x){}})}catch(e){}return m};
htabCss("qb-v273-css",".v245wrap .v238sig .v273xp{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:visible}"
  +".v245wrap .v273xp circle{fill:none;stroke-width:1.9;vector-effect:non-scaling-stroke}.v245wrap .v273xp .v273t{stroke:color-mix(in srgb,var(--accent) 22%,transparent)}"
  +".v245wrap .v273xp .v273f{stroke:color-mix(in srgb,var(--accent2,var(--accent)) 75%,#fff);stroke-linecap:round;filter:drop-shadow(0 0 2px var(--accent));transition:stroke-dasharray .6s ease}"
  +".v273set .v273list{display:flex;flex-direction:column;gap:10px;margin:12px 0 6px}.v273set .v273list .btn{display:flex;align-items:center;gap:10px;justify-content:flex-start;width:100%;text-align:left}"
  +".v273set .v273plus{font-size:20px;line-height:1;width:18px;text-align:center}.v273set .v273rst{color:#ff8a8a}.v273set .v248ver{text-align:center;opacity:.55;font-size:11px;margin:10px 0 0}"
  +".v273sig details.v273d{padding:0;overflow:hidden}.v273sig details.v273d>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;cursor:pointer;font:700 15px/1.2 var(--font-head,system-ui);letter-spacing:.12em;text-transform:uppercase}"
  +".v273sig details.v273d>summary::-webkit-details-marker{display:none}.v273sig details.v273d>summary i{width:10px;height:10px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .2s;opacity:.7}"
  +".v273sig details.v273d[open]>summary i{transform:rotate(225deg)}.v273sig details.v273d .v273b{padding:0 16px 14px}"
  +".v273sig .v273cls{word-break:normal!important;overflow-wrap:normal!important;hyphens:none!important;font:900 clamp(19px,6vw,26px)/1.08 Georgia,'Times New Roman',serif!important;letter-spacing:.04em;text-transform:uppercase;background:linear-gradient(180deg,#fff 0%,color-mix(in srgb,var(--accent2,var(--accent)) 60%,#fff) 45%,var(--accent) 100%);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--accent) 55%,transparent)) drop-shadow(0 2px 0 rgba(0,0,0,.5))}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV273={open:function(){return v238Open()},settings:v273Settings,frac:v273Frac};
