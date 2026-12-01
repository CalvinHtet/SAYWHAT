/* ---------- Cal 2026-12-01 (via APPROVALS): a battery saver ----------
   Cal: "My concern is the platform will lag ... Since this is web based, it shouldn't drain too much battery will it?" LEAD's answer offered a
   switch: Settings (the cog) has "Battery saver: less motion". On, it stops every loop and effect: banner videos show their still painting
   and stop loading, and every moving effect (the sigil's rings, gems, twinkles, interface effects) holds still. Off by default; phones set to
   reduce motion already get the still versions. Kept in the save (S.lowMo). */
function v278On(){try{return !!(S&&S.lowMo)}catch(e){return false}}
function v278Apply(){var on=v278On();document.documentElement.classList.toggle("qb-lowmo",on);try{V213RM=on||!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}catch(e){}
  if(on)[].forEach.call(document.querySelectorAll("video.v213"),function(v){try{v.pause()}catch(e){}})}
var v278Render=render;render=function(){var r=v278Render.apply(this,arguments);v278Apply();return r};
var v278Set=v273Settings;v273Settings=function(){var r=v278Set.apply(this,arguments);try{var L=document.querySelector("#layer .v273set .v273list");if(L&&!L.querySelector(".v278"))L.insertAdjacentHTML("beforeend",'<button type="button" class="btn ghost v278" data-v278="1" aria-pressed="'+v278On()+'"><span>Battery saver: less motion</span><b class="v278s">'+(v278On()?"On":"Off")+'</b></button>')}catch(e){}return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v278]");if(!b)return;e.preventDefault();e.stopPropagation();S.lowMo=!v278On();persist();v278Apply();
  b.setAttribute("aria-pressed",String(v278On()));var s=b.querySelector(".v278s");if(s)s.textContent=v278On()?"On":"Off";try{if(!v278On()&&typeof v213Scan==="function")v213Scan()}catch(x){}},true);
htabCss("qb-v278-css","html.qb-lowmo *,html.qb-lowmo *::before,html.qb-lowmo *::after{animation-play-state:paused!important;transition:none!important}html.qb-lowmo video.v213{display:none!important}html.qb-lowmo .v213on>.v77fx{display:none!important}"
  +".v273set .v278{justify-content:space-between!important}.v273set .v278 .v278s{margin-left:auto;font-size:13px;opacity:.85}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV278={on:v278On};
