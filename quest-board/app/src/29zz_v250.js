/* ---------- Cal 2026-12-01: the Board's sigil, bigger, named, and growing with every job advancement ----------
   "Make the sigil bigger and put the name of the player underneath it in a cool text that matches their UI. Have the sigil change and
   improve with each job advancement. ... Make the changes rooted in the base but dramatic changes that make it look cool."
   Then: "The crown for the sigil is a lot bigger than the sigil itself. Lots of dead space inside. Make the sigil itself bigger and
   don't have any parts of the image overlap one another and cover other things. Perfect fit only." And: the B emblem's letter is small
   in its wreath; "I like how the S looks but it could just be bigger to fit in the dead space".
   - The sigil is 100 px (84 at <=350). The rank emblem sits in an 80 px round window, zoomed per rank so the emblem itself fills it
     (the art has empty margins: the S most). The player's name sits under it in the theme's accent gradient, sized to fit.
   - Each job advancement upgrades one band round the window (radius 40 to 50 of 100); nothing in it crosses anything else:
       1 an inner ring   2 four studs set into gaps in that ring   3 an outer dashed ring that turns   4 the emblem glows and breathes
       5 the outer ring becomes turning light ticks   6 a glint runs round the inner ring   7 wings in place of the laurels (beside it,
       not over it)   8 a crown resting on top of the band   9 everything gilded
   - Movement stops for anyone who asks for reduced motion. */
var V250SZ=100,V250SM=84;
var V250ZOOM={E:1.22,D:1.2,C:1.22,B:1.18,A:1.12,S:1.55};
function v250Tier(){try{return Math.max(0,Math.min(9,(S.gates||[]).length))}catch(e){return 0}}
function v250Rank(){try{return RANKS[rankIdx()].l}catch(e){return "E"}}
function v250Arc(r,a0,a1){var p=function(a){a=(a-90)*Math.PI/180;return (50+r*Math.cos(a)).toFixed(2)+" "+(50+r*Math.sin(a)).toFixed(2)};return "M"+p(a0)+"A"+r+" "+r+" 0 0 1 "+p(a1)}
function v250Deco(t){var h='<svg class="v250deco" viewBox="0 0 100 100" aria-hidden="true">';
  if(t>=1){if(t>=2){[0,90,180,270].forEach(function(a){h+='<path class="v250r1" d="'+v250Arc(43,a+9,a+81)+'"/>'});[0,90,180,270].forEach(function(a){h+='<path class="v250stud" transform="rotate('+a+' 50 50)" d="M50 4l3 3-3 3-3-3z"/>'})}
    else h+='<circle class="v250r1" cx="50" cy="50" r="43"/>'}
  var W=function(x,sp){return '</svg><svg class="v250deco v250sw '+sp+'" viewBox="0 0 100 100" aria-hidden="true">'+x+'</svg><svg class="v250deco" viewBox="0 0 100 100" aria-hidden="true">'};
  if(t>=6)h+=W('<circle class="v250glint" cx="50" cy="50" r="43"/>',"v250s45");
  if(t>=5){var g='<g class="v250ticks">';for(var i=0;i<24;i++){var a=i*Math.PI/12,r1=47.2,r2=i%2?49:50;g+='<path d="M'+(50+r1*Math.cos(a)).toFixed(2)+' '+(50+r1*Math.sin(a)).toFixed(2)+'L'+(50+r2*Math.cos(a)).toFixed(2)+' '+(50+r2*Math.sin(a)).toFixed(2)+'"/>'}g+='</g>';h+=W(g,"v250s40")}
  else if(t>=3)h+=W('<circle class="v250r2" cx="50" cy="50" r="48.5"/>',"v250s26");
  return h+'</svg>'}
var V250WING='<svg class="v245lau v250wing" viewBox="0 0 22 56" aria-hidden="true"><path d="M20 50C9 46 3 36 3 24c3 5 7 8 12 9-5-5-8-11-8-18 4 6 8 9 13 10-3-5-4-10-3-16 3 7 4 15 3 26"/></svg>';
var V250CROWN='<svg class="v250crown" viewBox="0 0 40 14" aria-hidden="true"><path d="M3 13L5 3l7 6 8-8 8 8 7-6 2 10z"/><circle cx="20" cy="2.4" r="1.9"/></svg>';
function v250Fit(n){if(!n||!n.isConnected)return;n.style.fontSize="";var fs=parseFloat(getComputedStyle(n).fontSize)||15;while(n.scrollWidth>n.clientWidth+1&&fs>10){fs-=.5;n.style.fontSize=fs+"px"}}
var v250Strip=stripHtml;stripHtml=function(){var h=v250Strip.apply(this,arguments);
  try{if(h.indexOf("v245sw")<0||h.indexOf("v250sig")>=0)return h;var d=document.createElement("div");d.innerHTML=h;var sw=d.querySelector(".v245wrap .v245sw"),sig=sw&&sw.querySelector(".v238sig");if(!sw||!sig)return h;
    var t=v250Tier(),img=sig.querySelector("img");sw.classList.add("v250sig","t"+t);
    if(img){var z=V250ZOOM[v250Rank()]||1.2,win=document.createElement("span");win.className="v250win";img.style.setProperty("--v250z",z);sig.insertBefore(win,img);win.appendChild(img)}
    sig.insertAdjacentHTML("afterbegin",v250Deco(t));if(t>=8)sig.insertAdjacentHTML("beforeend",V250CROWN);
    if(t>=7)[].forEach.call(sw.querySelectorAll(".v245lau"),function(l){var r=l.classList.contains("r");l.outerHTML=V250WING.replace('class="v245lau v250wing"','class="v245lau v250wing'+(r?' r':'')+'"')});
    var nm=(S.char&&S.char.name)||"";if(nm)sw.insertAdjacentHTML("afterend",'<div class="v250nm" title="'+esc(nm)+'">'+esc(nm)+'</div>');
    h=d.innerHTML}catch(e){}return h};
var v250Render=render;render=function(){var r=v250Render.apply(this,arguments);try{var n=document.querySelector(".v245wrap .v250nm");if(n){v250Fit(n);requestAnimationFrame(function(){v250Fit(n)})}}catch(e){}return r};
try{document.fonts&&document.fonts.ready.then(function(){v250Fit(document.querySelector(".v245wrap .v250nm"))})}catch(e){}
function v250Css(S0){var W=Math.round(S0*0.8);return ".v245wrap .v238sig{width:"+S0+"px!important;height:"+S0+"px!important;flex:0 0 "+S0+"px!important;position:relative;overflow:visible;display:grid!important;place-items:center;border-radius:50%}"
  +".v245wrap .v250win{position:relative;z-index:1;width:"+W+"px;height:"+W+"px;border-radius:50%;overflow:hidden;display:block;background:#0b0a14}"
  +".v245wrap .v250win img{position:absolute;left:50%;top:50%;width:"+W+"px!important;height:"+W+"px!important;transform:translate(-50%,-50%) scale(var(--v250z,1.2));border-radius:0!important}"
  +".v245wrap .v250deco{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:0}"
  +".v245wrap .v250crown{position:absolute;left:50%;top:-"+Math.round(S0*0.14)+"px;width:"+Math.round(S0*0.4)+"px;height:"+Math.round(S0*0.14)+"px;transform:translateX(-50%);overflow:visible;pointer-events:none}"
  +".v245wrap .v250sig.t8,.v245wrap .v250sig.t9{margin-top:"+(Math.round(S0*0.14)+2)+"px}"}
htabCss("qb-v250-css",v250Css(V250SZ)
  +".v245wrap .v250deco *{vector-effect:non-scaling-stroke}"
  +".v245wrap .v250r1{fill:none;stroke:var(--accent);stroke-width:1.8;stroke-linecap:round;opacity:.9}"
  +".v245wrap .v250stud{fill:var(--accent2,var(--accent))}"
  +".v245wrap .v250r2{fill:none;stroke:var(--accent2,var(--accent));stroke-width:1.4;stroke-dasharray:3 5;opacity:.85}"
  +".v245wrap .v250ticks path{stroke:color-mix(in srgb,var(--accent2,var(--accent)) 70%,#fff);stroke-width:1.6;stroke-linecap:round;opacity:.8}.v245wrap .v250ticks{}"
  +".v245wrap .v250glint{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-dasharray:14 256;filter:drop-shadow(0 0 3px var(--accent))}"
  +".v245wrap .v250wing{width:22px;height:56px;flex:0 0 22px}.v245wrap .v250wing path{fill:none;stroke:var(--accent);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 3px color-mix(in srgb,var(--accent) 70%,transparent))}"
  +".v245wrap .v250crown path{fill:var(--accent2,var(--accent))}.v245wrap .v250crown circle{fill:#fff;filter:drop-shadow(0 0 3px var(--accent))}"
  /* QA FIX (dff0fa32): the pulse animated box-shadow, a repaint every frame; the glow is now a still shadow on its own layer that only fades */
  +".v245wrap .v250sig:is(.t4,.t5,.t6,.t7,.t8,.t9) .v238sig::before{content:'';position:absolute;left:10%;top:10%;width:80%;height:80%;border-radius:50%;z-index:0;pointer-events:none;box-shadow:0 0 14px var(--accent);opacity:.35;will-change:opacity;animation:v250pulse 3.4s ease-in-out infinite}"
  +".v245wrap .v250sig.t9 .v250r1,.v245wrap .v250sig.t9 .v250wing path{stroke:#ffb547}.v245wrap .v250sig.t9 .v250crown path,.v245wrap .v250sig.t9 .v250stud{fill:#ffb547}.v245wrap .v250sig.t9 .v250ticks path{stroke:#ffd890}"
  +".v245wrap .v250sw{will-change:transform;animation:v250spin linear infinite}.v245wrap .v250s26{animation-duration:26s}.v245wrap .v250s40{animation-duration:40s}.v245wrap .v250s45{animation-duration:4.5s}"
  /* the header frame's two gems (29zz_v245.js) pulsed box-shadow, a restyle every frame (61/s with the Board open, 5/s without): a still
     glow on their own layer that only fades */
  +".v245wrap .v245gem{animation:none!important;box-shadow:0 0 6px var(--accent)!important}.v245wrap .v245gem::after{content:'';position:absolute;inset:-1px;box-shadow:0 0 14px var(--accent);opacity:.2;will-change:opacity;animation:v250gem 3.2s ease-in-out infinite;pointer-events:none}"
  +"@keyframes v250gem{0%,100%{opacity:.2}50%{opacity:1}}"
  +"@keyframes v250spin{to{transform:rotate(360deg)}}"
  +"@keyframes v250pulse{0%,100%{opacity:.35}50%{opacity:1}}"
  +".v245wrap .v250nm{max-width:100%;overflow:hidden;white-space:nowrap;text-align:center;margin-top:6px;font:800 15px/1.15 var(--font-head,system-ui);letter-spacing:.14em;text-transform:uppercase;"
    +"background:linear-gradient(90deg,var(--accent),var(--accent2,var(--accent)),var(--accent));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--accent) 55%,transparent))}"
  +".v245wrap .v244L{gap:6px!important;padding-top:4px;padding-bottom:4px}"
  +"@media (max-width:350px){"+v250Css(V250SM)+".v245wrap .v250wing{width:16px;height:42px;flex-basis:16px}.v245wrap .v245lau{width:12px;height:34px}.v245wrap .v250nm{font-size:13px;letter-spacing:.1em}}"
  +"@media (prefers-reduced-motion:reduce){.v245wrap .v245gem::after,.v245wrap .v250sw,.v245wrap .v250sig .v238sig::before{animation:none!important}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV250={tier:v250Tier,rank:v250Rank};
