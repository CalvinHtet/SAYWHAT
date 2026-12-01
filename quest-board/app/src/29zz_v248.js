/* ---------- Cal 2026-11-30: the profile's top ----------
   "The player banner is too big and falls out of the borders. Remove the coins, class and level from the top. Place the name of the
   class next to the level circle that is right below. Place it above the total exp in a special text."
   - The banner sat 53 px higher than the card's own top (29zz_v205.js, to line it up with the close button); on a phone with a notch the
     window's safe-area padding moves the frame down and the banner ran over the frame's top edge. It now sits inside the frame, a size
     smaller (124 px wide, was 148).
   - The line under the name ("Songcaller · Level 25 · 2,591 coins") is gone: the level is in the ring below and the coins in the header.
   - The class name sits above the XP total, beside the level ring, in the theme's accent: small capitals, spaced, with a soft glow. */
/* QA 11-30 FIX: the name fits rather than being cut with "..."; the font steps down until the whole name fits (the creator allows 16). */
function v248Fit(h){if(!h||!h.isConnected)return;h.style.fontSize="";h.style.whiteSpace="";h.style.overflowWrap="";var over=function(){return h.scrollWidth>h.clientWidth+1},fs=parseFloat(getComputedStyle(h).fontSize)||28;
  /* one line, down to 18 px; then a name with a space wraps at its spaces (never inside a word), from 22 px down to 16; a single long
     word goes on shrinking on one line, down to 12 */
  while(over()&&fs>18){fs-=1;h.style.fontSize=fs+"px"}if(!over())return;
  if(/\s/.test(h.textContent.trim())){h.style.whiteSpace="normal";fs=22;h.style.fontSize=fs+"px";while(over()&&fs>16){fs-=1;h.style.fontSize=fs+"px"}if(!over())return;h.style.whiteSpace=""}
  /* a single long word: down to 16 px on one line, then (QA LOW) it breaks inside the word at 16 px rather than going smaller */
  while(over()&&fs>16){fs-=1;h.style.fontSize=fs+"px"}
  if(over()){h.style.whiteSpace="normal";h.style.overflowWrap="anywhere";h.style.fontSize="16px"}}
var v248Char=charModal;charModal=function(){var m=v248Char.apply(this,arguments);
  try{var id=document.querySelector("#layer .prof .v61id");if(id){var n=id.querySelector(":scope > .note");if(n)n.remove();var h=id.querySelector("h2");v248Fit(h);requestAnimationFrame(function(){v248Fit(h)});setTimeout(function(){v248Fit(h)},300);try{document.fonts.ready.then(function(){v248Fit(h)})}catch(x){}}}catch(e){}return m};
var v248Prof=profileHtml;profileHtml=function(){var h=v248Prof.apply(this,arguments);
  try{if(h.indexOf('class="v61xp"')<0||h.indexOf("v248cls")>=0)return h;var nm=esc(tierName(S.gates.length));if(!nm)return h;
    h=h.replace('<div class="v61xp">','<div class="v61xp"><div class="v248cls'+(nm.length>13?' long':'')+'">'+nm+'</div>')}catch(e){}return h};
htabCss("qb-v248-css",".prof.v61 .v61top{margin-top:4px!important}"
  +".prof.v61 .v61ban,.prof.v61 .v61ban .pcard{width:124px!important}"
  +".prof.v61 .v61id h2{padding-right:0;white-space:nowrap;overflow-wrap:normal;overflow:hidden;text-overflow:clip;word-break:normal;hyphens:none;font-size:clamp(20px,6.4vw,28px);line-height:1.1;max-width:100%}"
  +"@media (max-width:350px){.prof.v61 .v61id h2{font-size:18px}.prof.v61 .v61ban,.prof.v61 .v61ban .pcard{width:108px!important}}"
  +".prof.v61 .v248cls{font:800 12px/1.25 var(--font-head,system-ui);letter-spacing:.14em;text-transform:uppercase;margin:0 0 4px;"
    +"background:linear-gradient(90deg,var(--accent),var(--accent2,var(--accent)));-webkit-background-clip:text;background-clip:text;color:transparent;"
    +"filter:drop-shadow(0 0 6px color-mix(in srgb,var(--accent) 55%,transparent))}"
  +".prof.v61 .v248cls.long{font-size:11px;letter-spacing:.06em}");
/* Cal 11-30: "I also don't see the version number in the profile screen like I asked." It was at the foot of the player card window
   (29zz_v238.js); the profile shows it too, at its foot, small and quiet. */
var v248Ver=charModal;charModal=function(){var m=v248Ver.apply(this,arguments);
  try{var c=document.querySelector("#layer .prof.v61");if(c&&!c.querySelector(".v248ver"))c.insertAdjacentHTML("beforeend",'<p class="v248ver mono">'+pnVer(APPV)+'</p>')}catch(e){}return m};
htabCss("qb-v248b-css",".prof .v248ver{text-align:center;margin:14px 0 2px;font-size:11px;opacity:.55}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV248={open:function(){charModal()}};
