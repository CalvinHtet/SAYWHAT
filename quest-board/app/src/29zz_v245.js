/* ---------- Cal 2026-11-30: the framed header (a friend's idea, made better) ----------
   Cal sent a friend's mock-up of the Board's top ("I want the top of the Home Screen board to look like that, but with my changes ...
   My friends sent me his idea which I want to replicate but make better"): one framed panel; the character on the left; the coins over
   a large class sigil wreathed in laurels in the middle; dividers between; gems on the frame. With Cal's own changes on top
   (29zz_v244.js): the kind-words "+", the letters and GOALS in the right column, and no scratch-card button (the Board shows a card
   when it is ready).
   Made better: drawn in code, so it takes the theme's own colours (--accent, --accent2) and stays sharp at any size; a bevelled frame
   with a soft outer glow and a thin inner line; the gems pulse slowly; the laurels are drawn, not a picture; it fits from 320 px up
   (below 350 px the laurels step back and the gaps close). The player card on the left keeps your banner. */
var V245LAUREL='<svg class="v245lau" viewBox="0 0 30 72" aria-hidden="true"><path class="st" d="M24 70C10 58 6 40 10 22 12 14 16 8 22 3"/>'
  +[[11,58,-40],[8,48,-30],[7,38,-18],[8,28,-6],[11,19,8],[15,11,22]].map(function(l){return '<ellipse cx="'+l[0]+'" cy="'+l[1]+'" rx="7" ry="3.2" transform="rotate('+l[2]+' '+l[0]+' '+l[1]+')"/>'}).join("")
  +[[17,62,40],[15,52,32],[14,42,22],[15,32,12],[17,23,2]].map(function(l){return '<ellipse cx="'+l[0]+'" cy="'+l[1]+'" rx="6" ry="2.8" transform="rotate('+l[2]+' '+l[0]+' '+l[1]+')"/>'}).join("")+'</svg>';
var v245Strip=stripHtml;stripHtml=function(){var h=v245Strip.apply(this,arguments);
  try{var d=document.createElement("div");d.innerHTML=h;var st=d.querySelector(".strip");if(!st||st.classList.contains("v245"))return h;
    st.classList.add("v245");var sig=st.querySelector(".v244L .v238sig");
    if(sig&&!sig.parentNode.classList.contains("v245sw")){var w=document.createElement("span");w.className="v245sw";sig.parentNode.insertBefore(w,sig);w.insertAdjacentHTML("beforeend",V245LAUREL);w.appendChild(sig);w.insertAdjacentHTML("beforeend",V245LAUREL.replace('class="v245lau"','class="v245lau r"'))}
    var wrap=document.createElement("div");wrap.className="v245wrap";st.parentNode.insertBefore(wrap,st);wrap.appendChild(st);wrap.insertAdjacentHTML("beforeend",'<i class="v245gem t" aria-hidden="true"></i><i class="v245gem b" aria-hidden="true"></i>');
    h=d.innerHTML}catch(e){}return h};
/* anything the Board puts after the header (the scratch card, the trial row) goes after the frame, not inside it */
function v245Out(h){try{var d=document.createElement("div");d.innerHTML=h;var w=d.querySelector(".v245wrap");if(!w)return h;var mv=[].slice.call(w.children).filter(function(c){return !c.classList.contains("strip")&&!c.classList.contains("v245gem")});
  if(!mv.length)return h;var at=w;mv.forEach(function(c){at.parentNode.insertBefore(c,at.nextSibling);at=c});return d.innerHTML}catch(e){return h}}
var v245Board=boardHtml;boardHtml=function(){return v245Out(v245Board.apply(this,arguments))};
var V245BEV="polygon(16px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 16px),calc(100% - 16px) 100%,16px 100%,0 calc(100% - 16px),0 16px)";
htabCss("qb-v245-css",
  ".v245wrap{position:relative;margin:4px 0 14px;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--accent) 45%,transparent)) drop-shadow(0 6px 18px rgba(0,0,0,.45))}"
  /* the frame: an accent gradient cut to a bevel, the panel inset 2 px inside it, and a thin second line 5 px in */
  +".v245wrap .strip.v245{position:relative;border:0!important;padding:14px 12px!important;clip-path:"+V245BEV+";background:linear-gradient(135deg,var(--accent2,var(--accent)),var(--accent) 45%,var(--accent2,var(--accent)))!important}"
  +".v245wrap .strip.v245::before{content:'';position:absolute;inset:2px;clip-path:"+V245BEV+";background:radial-gradient(120% 90% at 50% 0%,color-mix(in srgb,var(--accent) 14%,var(--surface,#14121c)) 0%,var(--surface,#14121c) 55%,color-mix(in srgb,var(--bg,#0b0a10) 70%,var(--surface,#14121c)) 100%);z-index:0}"
  +".v245wrap .strip.v245::after{content:'';position:absolute;inset:6px;clip-path:"+V245BEV+";border:1px solid color-mix(in srgb,var(--accent) 35%,transparent);border-radius:2px;pointer-events:none;z-index:0;"
    +"-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;padding:1px;background:color-mix(in srgb,var(--accent) 40%,transparent)}"
  +".v245wrap .strip.v245 > *{position:relative;z-index:1}"
  +".v245wrap .strip.v245 .who{display:flex;align-items:center;gap:0;width:100%}"
  +".v245wrap .strip.v245 .v9col{flex:1;min-width:0;align-self:stretch;display:flex;align-items:stretch}"
  +".v245wrap .strip.v245 .right.v244rt{flex:1;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:space-between;gap:0!important;width:100%}"
  /* the middle: coins over the sigil, laurels either side; dividers that fade at both ends */
  +".v245wrap .v244L{flex:1;align-items:center!important;justify-content:center;gap:8px!important;padding:0 8px;position:relative}"
  +".v245wrap .v244R{align-items:center!important;justify-content:center;gap:9px!important;padding:0 2px 0 12px;position:relative}"
  +".v245wrap .v244L::before,.v245wrap .v244R::before{content:'';position:absolute;left:0;top:8%;bottom:8%;width:1px;background:linear-gradient(transparent,color-mix(in srgb,var(--accent) 55%,transparent),transparent)}"
  +".v245wrap .v244L::before{left:6px}"
  +".v245wrap .v245sw{display:flex;align-items:center;justify-content:center;gap:2px}"
  +".v245wrap .v245lau{width:17px;height:44px;flex:none;fill:color-mix(in srgb,var(--accent) 75%,#fff 0%);opacity:.85}.v245wrap .v245lau .st{fill:none;stroke:color-mix(in srgb,var(--accent) 75%,transparent);stroke-width:1.6}"
  +".v245wrap .v245lau.r{transform:scaleX(-1)}"
  +".v245wrap .v238sig{width:60px!important;height:60px!important;flex:0 0 60px!important;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--accent) 55%,transparent))}.v245wrap .v238sig img{width:60px!important;height:60px!important}"
  +".v245wrap .v244L .coinpill{margin:0}"
  +".v245wrap .v244R [data-v67='goals']{font-size:11.5px;letter-spacing:.06em;padding:6px 10px;gap:5px;min-height:32px;white-space:nowrap}.v245wrap .v244R [data-v67='goals'] .v67ic{display:none}"
  /* the gems on the frame, top and bottom centre */
  +".v245wrap .v245gem{position:absolute;left:50%;width:13px;height:13px;z-index:2;transform:translate(-50%,-50%) rotate(45deg);background:linear-gradient(135deg,#fff 0%,var(--accent2,var(--accent)) 35%,var(--accent) 100%);border:1.5px solid color-mix(in srgb,var(--accent) 60%,#000);box-shadow:0 0 10px var(--accent);animation:v245gem 3.2s ease-in-out infinite}"
  +".v245wrap .v245gem.t{top:1px}.v245wrap .v245gem.b{top:calc(100% - 1px)}"
  +"@keyframes v245gem{0%,100%{box-shadow:0 0 6px var(--accent)}50%{box-shadow:0 0 16px var(--accent)}}"
  +"@media (prefers-reduced-motion:reduce){.v245wrap .v245gem{animation:none}}"
  /* the save sigil (29zz_v238.js) tucks into the frame's cut top-right corner instead of sitting on its edge */
  +"#v238save{top:calc(env(safe-area-inset-top,0px) + 2px)!important;right:2px!important;width:24px!important;height:24px!important}"
  +"@media (max-width:350px){.v245wrap .v245lau{width:11px;height:32px}.v245wrap .v238sig{width:50px!important;height:50px!important;flex-basis:50px!important}.v245wrap .v238sig img{width:50px!important;height:50px!important}.v245wrap .v244R{padding-left:8px}.v245wrap .strip.v245{padding:12px 8px!important}.v245wrap .strip.v245 .avbtn.pcav{width:88px!important;min-width:88px!important;flex:0 0 88px!important;height:auto!important;aspect-ratio:3/4}.v245wrap .v244L{padding:0 2px 0 8px}.v245wrap .v244R{padding-left:6px}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV245={on:function(){return !!document.querySelector(".v245wrap .strip.v245")}};
