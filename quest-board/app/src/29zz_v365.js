/* ---------- Cal 2026-12-07 (via APPROVALS): a "!" for new kind words ----------
   Cal: "in my settings tab, the messages from players where I give them coins does not show me an exclamation icon so i am not sure
   when someone is typing me a message."
   Why: kind words (29v_kudos.js) are fetched 4 s after launch and then every 3 minutes, and kdPaint repaints only the old "+" button,
   which 29zz_v273.js moved into Settings (the cog). The cog's count was drawn only on a full redraw, so a note that came in while
   the app was open showed nothing; and the "Kind words for coins" row inside Settings never had a mark.
   Now, for Cal (the owner) only:
   - After every fetch, the cog's count and the open Settings window are repainted at once.
   - The Settings row shows a red "!" with the number of notes waiting, until each is answered.
   - Coming back to the app (switching back from another app or the lock screen) fetches again, at most once every 30 s, so a note
     shows within moments of reopening rather than up to 3 minutes later. */
var V365LAST=0,V365FAKE=0;
var v365On=kdOn;kdOn=function(){return V365FAKE?true:v365On.apply(this,arguments)};/* the fakes are for the test hook only: a local page has no social login */
var v365Owner=kdOwner;kdOwner=function(){return V365FAKE?true:v365Owner.apply(this,arguments)};
function v365N(){try{return typeof kdOn==="function"&&kdOn()&&kdOwner()?KD.all.length:0}catch(e){return 0}}
function v365Badge(){var n=v365N();return n?'<i class="v365n" aria-label="'+n+' new">!'+(n>1?' '+n:'')+'</i>':''}
function v365Fix(){try{var c=document.querySelector(".v262cog[data-v273='set']");if(c){var t=document.createElement("div");t.innerHTML=v273Cog();if(t.firstChild&&c.outerHTML!==t.firstChild.outerHTML)c.replaceWith(t.firstChild)}
    var r=document.querySelector("#layer .v273set [data-kd='open']");if(r){var old=r.querySelector(".v365n"),h=v365Badge();if(old)old.remove();if(h)r.insertAdjacentHTML("beforeend",h);r.classList.toggle("v365has",!!h)}}catch(e){}}
var v365Paint=kdPaint;kdPaint=function(){var r=v365Paint.apply(this,arguments);v365Fix();return r};
var v365Set=v273Settings;v273Settings=function(){var r=v365Set.apply(this,arguments);v365Fix();return r};
function v365Wake(){try{if(document.hidden||!kdOn()||!kdOwner())return;var now=Date.now();if(now-V365LAST<30000)return;V365LAST=now;kdLoad()}catch(e){}}
document.addEventListener("visibilitychange",v365Wake);window.addEventListener("focus",v365Wake);window.addEventListener("pageshow",v365Wake);
htabCss("qb-v365-css",".v273set [data-kd='open']{position:relative}.v273set [data-kd='open'] .v365n{margin-left:auto;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#ff4d5e;color:#fff;font:800 12px/20px var(--font-body,system-ui);font-style:normal;text-align:center;flex:none}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV365={fake:function(on,notes){V365FAKE=on?1:0;if(notes)KD.all=notes;kdPaint();return v365N()},fix:v365Fix,n:v365N};
