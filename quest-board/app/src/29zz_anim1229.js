/* ---------- ANIM 2026-12-29: painted video effects for the Interface items ----------
   Cal 12-29: "find any animations that are cheaply made such as most of the interface upgrades ... replace them with higher quality and
   professional game animations". Audit and plan: docs/ANIM_AUDIT_1229.md.
   A level-up scene with a painted clip (art/app/anim_<id>.mp4, 720x1280, on black) plays it full screen with screen blending (black
   drops out, light adds), over the scene's own dark tint. The old drawn scene stays as the fallback: no clip in the build, reduced
   motion, a clip that has not started within ANIMWAIT ms, or a clip that errors. The clip is fetched once the scene is equipped (or
   tried in the Shop), so the first level-up does not wait on the network. */
/* Cal 12-29: quick, no long wind-up. Storm Break starts on the strike (1.6 s), Solar Flare is visible from the first frame (1.5 s). */
var ANIMV={sc_storm:"anim_sc_storm.mp4",sc_flare:"anim_sc_flare.mp4"},ANIMDUR={sc_storm:1.6,sc_flare:1.5},ANIMWAIT=700;
function animUrl(id){try{var n=ANIMV[id],D=QBLoft.data;return n&&D&&D.arthash&&D.arthash[n]?D.loft.artBase+n+"?h="+D.arthash[n]:null}catch(e){return null}}
var ANIMRM=false;try{ANIMRM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
var ANIMWARM={};
function animWarm(id){var u=animUrl(id);if(!u||ANIMWARM[u]||ANIMRM)return;ANIMWARM[u]=1;try{fetch(u).catch(function(){ANIMWARM[u]=0})}catch(e){}}
var animScene0=ifScene;
ifScene=function(id){
  var u=id&&animUrl(id);if(!u||ANIMRM)return animScene0.apply(this,arguments);
  var tint=document.createElement("div");tint.className="ifscene "+id+" animtint";tint.setAttribute("aria-hidden","true");var dur=ANIMDUR[id]||3.2;tint.style.animationDuration=dur+"s";
  var v=document.createElement("video");v.className="animfx";v.muted=true;v.defaultMuted=true;v.setAttribute("muted","");v.setAttribute("playsinline","");
  v.setAttribute("webkit-playsinline","");v.setAttribute("aria-hidden","true");v.disablePictureInPicture=true;v.preload="auto";
  var done=false,started=false;
  function end(){if(done)return;done=true;try{v.pause()}catch(e){}v.remove();tint.remove()}
  function fallback(){if(started||done)return;done=true;v.remove();tint.remove();animScene0(id)}
  v.addEventListener("playing",function(){started=true;v.classList.add("on")});
  v.addEventListener("ended",end);v.addEventListener("error",fallback);
  document.body.appendChild(tint);document.body.appendChild(v);v.src=u;
  try{var p=v.play();if(p&&p.catch)p.catch(fallback)}catch(e){fallback()}
  setTimeout(fallback,ANIMWAIT);setTimeout(end,dur*1000+500);
};
var animFx0=applyFx;applyFx=function(){var r=animFx0.apply(this,arguments);try{var s=eqItem("scene");if(s)animWarm(s[0])}catch(e){}return r};
var animTry0=ifTry;ifTry=function(id){try{animWarm(id)}catch(e){}return animTry0.apply(this,arguments)};
htabCss("qb-anim-css","video.animfx{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:61;pointer-events:none;mix-blend-mode:screen;opacity:0;transition:opacity .08s linear}"
  +"video.animfx.on{opacity:1}.ifscene.animtint svg{display:none}.ifscene.animtint{animation-duration:3.2s}"
  /* Solar Flare (batch 3): on the video path the old white disc gives way to a dark warm tint the flare is screened over */
  +".ifscene.sc_flare.animtint{background:none;transform:none;animation:anflt 1.5s linear forwards}@keyframes anflt{0%{background:rgba(24,6,4,0)}12%{background:rgba(24,6,4,.34)}80%{background:rgba(24,6,4,.28)}100%{background:rgba(24,6,4,0)}}"
  /* text under a scene stays readable (Cal 12-29): Storm Break's night tint is lighter and as short as the clip */
  +".ifscene.sc_storm.animtint{animation:anstt 1.6s linear forwards}@keyframes anstt{0%{background:rgba(6,8,30,0)}8%{background:rgba(6,8,30,.48)}80%{background:rgba(6,8,30,.4)}100%{background:rgba(6,8,30,0)}}");
/* ---- bursts (quest ticks, rewards, the Interface bursts): painted flipbooks ----
   A burst with a painted sheet (art/app/anim_bu_<name>[_glow|_core].webp: one row of frames, cut from a HeyGen clip by
   rigtest/anim/sprite.py) plays it once at the tap point with CSS steps(). Light bursts are two layers from one clip, screen-blended:
   the glow mask filled with a colour (the theme's accent for the default burst, a fixed colour for an Interface burst), and the white
   core on top, so one sheet serves every colour. Matter bursts (coins, petals, confetti) are one sheet in colour. The drawn sparks stay:
   until the sheets have loaded, if they fail, and for reduced motion. The size follows the old spark count (14 a tick, 30-60 for big moments). */
var ANIMB={def:{s:"anim_bu_spark",n:22,ms:1000,col:"var(--accent)",lc:"var(--accent);background:color-mix(in srgb,var(--accent) 70%,#1a0b2e)"},bu_star:{s:"anim_bu_spark",n:22,ms:1000,col:"#ffcf5a",lc:"#c98a12"},bu_bolt:{s:"anim_bu_bolt",n:22,ms:1000,col:"#6fc8ff",lc:"#1f6fd6"},bu_coin:{s:"anim_bu_coin",n:22,ms:1000,m:1},bu_petal:{s:"anim_bu_petal",n:22,ms:1000,m:1},bu_confetti:{s:"anim_bu_confetti",n:22,ms:1000,m:1}};
var ANIMBOK={};
function animArt(n){try{var D=QBLoft.data;return D&&D.arthash&&D.arthash[n]?D.loft.artBase+n+"?h="+D.arthash[n]:null}catch(e){return null}}
function animBFiles(d){return d.m?[d.s+".webp"]:[d.s+"_glow.webp",d.s+"_core.webp"]}
function animBReady(d){var f=animBFiles(d),ok=true;f.forEach(function(n){var u=animArt(n);if(!u){ok=false;return}if(ANIMBOK[u]===1)return;ok=false;if(ANIMBOK[u]===undefined){ANIMBOK[u]=0;var im=new Image();im.onload=function(){ANIMBOK[u]=1};im.onerror=function(){ANIMBOK[u]=-1};im.src=u}});return ok}
/* LEAD 12-29, bursts over a light ground: screen blend only brightens, so over a pale card or a day sky the light bursts wash out.
   animLightAt reads what is under the tap (the first opaque colour or gradient); on a light ground they draw with normal blend in a deeper colour. */
function animRgbL(m){var c=[+m[0],+m[1],+m[2]].map(function(v){v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
/* QA 12-29: the backdrop (#deco .bgx) has pointer-events:none, so elementsFromPoint never returns it: read its own colours when the hit test reaches the page */
/* computed colours come as rgb()/rgba() (0-255) or, in WebKit, color(srgb r g b / a) (0-1) */
function animCols(str){var o=[];(String(str||"").match(/rgba?\([^)]*\)|color\(srgb[^)]*\)/g)||[]).forEach(function(c){var v=c.match(/[\d.]+/g).map(Number);if(v.length<3)return;
  if(c.indexOf("color(")===0)v=[v[0]*255,v[1]*255,v[2]*255,v[3]===undefined?1:v[3]];else if(v[3]===undefined)v[3]=1;o.push(v)});return o}
function animBgL(cs){var c=animCols(cs.backgroundColor)[0];if(c&&c[3]>.5)return animRgbL(c);
  var g=cs.backgroundImage;if(g&&/gradient/.test(g)){var t=0,k=0;animCols(g).forEach(function(v){if(v[3]>.5){t+=animRgbL(v);k++}});if(k)return t/k}return null}
function animDecoL(){var d=document.getElementById("deco");if(!d||!document.body.classList.contains("has-bg"))return null;return animBgL(getComputedStyle(d))}
function animLightAt(x,y){try{var es=document.elementsFromPoint(x,y);for(var i=0;i<es.length;i++){var e=es[i];if(e.classList&&(e.classList.contains("animb")||e.classList.contains("spark")))continue;
  if(e===document.body||e===document.documentElement){var dl=animDecoL();if(dl!=null)return dl>.45}
  var v=animBgL(getComputedStyle(e));if(v!=null)return v>.45}var dl2=animDecoL();if(dl2!=null)return dl2>.45}catch(e){}return false}
function animBKey(){var b=IF_TRY||eqItem("burst");return b?b[0]:"def"}
var animBurst0=burst;
burst=function(x,y,n){
  var d=ANIMB[animBKey()];if(!d||ANIMRM||!animBReady(d))return animBurst0.apply(this,arguments);
  var L=document.getElementById("layer")||document.body,sz=Math.round(Math.min(.8*innerWidth,Math.max(170,Math.min(360,110+(n||14)*6)))),e=document.createElement("div");
  var lt=!d.m&&d.lc&&animLightAt(x,y);e.className="animb"+(d.m?" animbm":"")+(lt?" animbl":"");e.setAttribute("aria-hidden","true");
  e.style.cssText="left:"+x+"px;top:"+y+"px;width:"+sz+"px;height:"+sz+"px;--n:"+d.n+";--ms:"+d.ms+"ms";
  var tm="animation-timing-function:steps("+d.n+",jump-none)";
  if(d.m)e.innerHTML='<i style="background-image:url(\''+animArt(d.s+".webp")+'\');'+tm+'"></i>';
  else{var g=animArt(d.s+"_glow.webp"),k=animArt(d.s+"_core.webp");
    e.innerHTML='<i class="c" style="background:'+(lt?d.lc:d.col)+';-webkit-mask-image:url(\''+g+'\');mask-image:url(\''+g+'\');'+tm+'"></i><i class="k" style="-webkit-mask-image:url(\''+k+'\');mask-image:url(\''+k+'\');'+tm+'"></i>'}
  L.appendChild(e);setTimeout(function(){e.remove()},d.ms+80);
};
var animFx1=applyFx;applyFx=function(){var r=animFx1.apply(this,arguments);try{if(!ANIMRM){var d=ANIMB[animBKey()];if(d)animBReady(d)}}catch(e){}return r};
var animTry1=ifTry;ifTry=function(id){try{var d=ANIMB[id];if(d&&!ANIMRM)animBReady(d)}catch(e){}return animTry1.apply(this,arguments)};
htabCss("qb-animb-css",".animb{position:fixed;transform:translate(-50%,-50%);z-index:26;pointer-events:none;mix-blend-mode:screen;animation:animbf var(--ms) linear forwards}.animb.animbm,.animb.animbl{mix-blend-mode:normal}.animb.animbl i.k{opacity:.85}"
  +".animb i{position:absolute;inset:0;background-repeat:no-repeat;background-size:calc(var(--n)*100%) 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;"
  +"-webkit-mask-size:calc(var(--n)*100%) 100%;mask-size:calc(var(--n)*100%) 100%;animation-name:animbx;animation-duration:var(--ms);animation-fill-mode:forwards}"
  +".animb i.k{background:#fff}"
  +"@keyframes animbf{0%,72%{opacity:1}100%{opacity:0}}@keyframes animbx{from{background-position:0 0;-webkit-mask-position:0 0;mask-position:0 0}to{background-position:100% 0;-webkit-mask-position:100% 0;mask-position:100% 0}}"
  /* LEAD 12-29, no full-screen white flashes: Thunderclap's crit flash becomes a blue glow from the centre (was 75% white over everything) */
  +".ifwhite{background:radial-gradient(circle at 50% 45%,rgba(190,225,255,.5),rgba(110,170,255,.16) 42%,transparent 72%)!important}");
/* ---- frames on the Board (LEAD 12-29 code item 1). Frames styled .hero/.now (the profile card) and the Board's status card
   (.v245wrap .strip.v245, 29zz_v245.js) ignored them. On the Board the frame is a ring layer (.v245wrap::before, same bevel) behind the
   card, seen through a 3 px border, with the card's glow recoloured. Each frame moves its own way: Neon hums, Circuit runs a pulse
   along a trace, Royal glints now and then, Ember flows and burns hotter with the streak (--sk, 16_interface.js), Holo turns.
   Reduced motion: the rings stand still. */
var ANFBEV="polygon(16px 0,calc(100% - 16px) 0,100% 16px,100% calc(100% - 16px),calc(100% - 16px) 100%,16px 100%,0 calc(100% - 16px),0 16px)";
(function(){var F=["neon","circuit","royal","ember","holo"],sel=function(t){return F.map(function(f){return "body.fr-"+f+" "+t}).join(",")};
htabCss("qb-anim-frames-css","@property --anfa{syntax:'<angle>';inherits:false;initial-value:0deg}"
  +sel(".v245wrap::before")+"{content:'';position:absolute;inset:0;clip-path:"+ANFBEV+";z-index:0;pointer-events:none}"
  +sel(".v245wrap .strip.v245")+"{background:transparent!important;z-index:1}"
  +sel(".v245wrap .strip.v245::before")+"{inset:3px!important}"
  /* Neon: a bright tube in the theme colour with a slow hum */
  +"body.fr-neon .v245wrap::before{background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 60%,#fff),var(--accent) 40%,color-mix(in srgb,var(--accent) 75%,#fff) 60%,var(--accent));animation:anfhum 3.2s ease-in-out infinite}"
  +"body.fr-neon .v245wrap{filter:drop-shadow(0 0 5px var(--accent)) drop-shadow(0 0 16px color-mix(in srgb,var(--accent) 55%,transparent)) drop-shadow(0 6px 18px rgba(0,0,0,.45))}"
  +"@keyframes anfhum{0%,100%{opacity:1}50%{opacity:.78}}"
  /* Circuit: a dim dashed trace with a bright pulse running round it */
  +"body.fr-circuit .v245wrap::before{background:conic-gradient(from var(--anfa),transparent 0deg,color-mix(in srgb,var(--accent) 50%,transparent) 22deg,#fff 34deg,var(--accent) 38deg,transparent 60deg 360deg),repeating-linear-gradient(90deg,color-mix(in srgb,var(--accent) 55%,transparent) 0 12px,transparent 12px 18px),color-mix(in srgb,var(--accent) 18%,transparent);animation:anfspin 3.6s linear infinite}"
  +"@keyframes anfspin{to{--anfa:360deg}}"
  /* Royal: gold with a glint every few seconds */
  +"body.fr-royal .v245wrap::before{background:linear-gradient(110deg,transparent 42%,rgba(255,255,255,.95) 50%,transparent 58%) 160% 0/300% 100% no-repeat,linear-gradient(135deg,#8a5a12,#ffd77a 28%,#b07a1c 50%,#ffe9a8 72%,#8a5a12);animation:anfglint 4.5s ease-in-out infinite}"
  +"body.fr-royal .v245wrap{filter:drop-shadow(0 0 6px rgba(255,200,87,.55)) drop-shadow(0 0 18px rgba(255,170,40,.3)) drop-shadow(0 6px 18px rgba(0,0,0,.45))}"
  +"@keyframes anfglint{0%,55%{background-position:160% 0,0 0}85%,100%{background-position:-60% 0,0 0}}"
  /* Ember: flowing fire that glows wider and hotter as the streak grows (0-30 days) */
  +"body.fr-ember .v245wrap::before{background:linear-gradient(90deg,#c8260f,#ff7a1f,#ffd36b,#ff5a1a,#c8260f,#ff9a2e,#ffe08a,#c8260f) 0 0/300% 100%;animation:anfflow 3s linear infinite}"
  +"body.fr-ember .v245wrap{filter:drop-shadow(0 0 calc(4px + var(--sk,0)*10px) rgba(255,110,30,calc(.45 + var(--sk,0)*.45))) drop-shadow(0 0 calc(10px + var(--sk,0)*22px) rgba(255,70,20,calc(.2 + var(--sk,0)*.35))) drop-shadow(0 6px 18px rgba(0,0,0,.45))}"
  +"@keyframes anfflow{to{background-position:-150% 0}}"
  /* Holo: rainbow foil turning slowly */
  +"body.fr-holo .v245wrap::before{background:conic-gradient(from var(--anfa),#ff6ad5,#c774e8,#8795e8,#94d0ff,#7cf5c4,#fff3a0,#ff6ad5);animation:anfspin 6s linear infinite}"
  +"body.fr-holo .v245wrap{filter:drop-shadow(0 0 8px rgba(199,116,232,.45)) drop-shadow(0 6px 18px rgba(0,0,0,.45))}"
  +"@media (prefers-reduced-motion:reduce){"+sel(".v245wrap::before")+"{animation:none!important}}")})();
/* ---- windows ease open and closed (LEAD 12-29 code item 2). Before: a window appeared in one frame and vanished in one frame.
   Open: modal() marks the window; its backdrop fades in (.12 s) and the card rises 10 px and settles with a slight overshoot (.15 s);
   it takes taps from the first frame (Cal 12-29: 150 ms or less, nothing blocks input).
   The card moves with the individual translate/scale properties, so cards with their own entrance animation (transform) keep it.
   Close: however a window is removed (mclose, closeModals, m.remove()), an observer on #layer moves the removed node into
   #anghost (outside #layer, so "#layer .modal" lookups no longer see it), strips its ids and data-act, and fades it out (.12 s)
   under any new window, then deletes it. Reduced motion: neither. */
var ANMO_OUT=120;/* Cal 12-29: windows open and close in 150 ms or less and take taps at once */
var anMo0=modal;modal=function(){var m=anMo0.apply(this,arguments);
  try{if(m&&m.classList&&!ANIMRM){m.classList.add("anmo");requestAnimationFrame(function(){requestAnimationFrame(function(){m.classList.add("anmo-in")})})}}catch(e){}return m};
function anMoGhost(n){try{if(!n||n.nodeType!==1||!n.classList.contains("modal")||n.isConnected||ANIMRM)return;
  if(n.classList.contains("qb-held")||n.hidden||n.style.display==="none"||!n.classList.contains("anmo"))return;
  var g=document.getElementById("anghost");if(!g){g=document.createElement("div");g.id="anghost";g.setAttribute("aria-hidden","true");g.inert=true;document.body.appendChild(g)}
  if(n.id)n.removeAttribute("id");[].forEach.call(n.querySelectorAll("[id],[data-act]"),function(e){e.removeAttribute("id");e.removeAttribute("data-act")});
  [].forEach.call(n.querySelectorAll("video,audio"),function(v){try{v.pause()}catch(e){}});
  n.classList.add("anmo-out");g.appendChild(n);setTimeout(function(){if(n.parentNode===g)n.remove()},ANMO_OUT+40)}catch(e){}}
function anMoWatch(){var L=document.getElementById("layer");if(!L||L.__anmo)return !!L;L.__anmo=1;
  new MutationObserver(function(R){R.forEach(function(r){[].forEach.call(r.removedNodes,anMoGhost)})}).observe(L,{childList:true});return true}
if(!anMoWatch())document.addEventListener("DOMContentLoaded",anMoWatch);
htabCss("qb-anim-modal-css","#layer .modal.anmo{animation:anmoIn .12s ease-out both}@keyframes anmoIn{from{opacity:0}}"
  +"#layer .modal.anmo>:first-child{transition:translate .15s cubic-bezier(.2,.9,.3,1.1),scale .15s cubic-bezier(.2,.9,.3,1.1)}"
  +"#layer .modal.anmo:not(.anmo-in)>:first-child{translate:0 10px;scale:.96}"
  +"#anghost{position:fixed;inset:0;z-index:29;pointer-events:none}#anghost .modal{pointer-events:none;animation:anmoOut "+ANMO_OUT+"ms ease-in both}"
  +"#anghost .modal>:first-child{animation:anmoOutC "+ANMO_OUT+"ms ease-in both}"
  +"@keyframes anmoOut{to{opacity:0}}@keyframes anmoOutC{to{translate:0 10px;scale:.96}}"
  +"@media (prefers-reduced-motion:reduce){#layer .modal.anmo,#layer .modal.anmo>:first-child{animation:none;transition:none;translate:none;scale:none}#anghost{display:none}}");
/* ---- Neon Rain backdrop (bg_rain, batch 3). Layer #anrain sits just above #deco and under the app: a painted still of neon light
   behind wet glass (anim_bg_rain.webp, one frame of LEAD's Seedance 2.6 take, the window frame cropped off) with a canvas of falling
   rain on top. Cal 12-29, "perfect loops": no video loop at all (the clip barely moved, and a looping <video> can hitch at the restart
   on iPhone), so the glass stays still and the code rain carries the motion; it never restarts, so there is no seam. Rain: three
   depths at different speeds and lengths, falling top right to bottom left, tinted from the lights (magenta, cyan, violet); a few
   drops slide down the glass with short wet trails. Cheap: device-pixel ratio 1, about 30 fps, at most ~110 streaks, fewer if frames
   run slow, stops while the tab is hidden. Loads only while worn. The CSS stripes stay if the still fails. Reduced motion: still only. */
var ANRAIN={still:"anim_bg_rain.webp"},ANRAINC=["255,79,216","79,227,255","167,123,255","220,235,255"];
function anRainSync(){try{var b=eqItem("bg"),on=b&&b[0]==="bg_rain",L=document.getElementById("anrain");
  if(!on){if(L){if(L.__stop)L.__stop();L.remove()}document.body.classList.remove("anrain-on");return}
  if(L){if(L.__ok)document.body.classList.add("anrain-on");return}var still=animArt(ANRAIN.still);if(!still)return;
  L=document.createElement("div");L.id="anrain";L.setAttribute("aria-hidden","true");L.style.backgroundImage="url('"+still+"')";
  var dc=document.getElementById("deco");if(dc&&dc.parentNode)dc.parentNode.insertBefore(L,dc.nextSibling);else document.body.appendChild(L);
  var im=new Image();im.onload=function(){L.__ok=1;if(L.isConnected)document.body.classList.add("anrain-on")};im.src=still;
  if(ANIMRM)return;
  anRainCanvas(L)}catch(e){}}
function anRainCanvas(L){var c=document.createElement("canvas");L.appendChild(c);var x=c.getContext("2d");if(!x)return;
  var W=0,H=0,D=[],G=[],raf=0,last=0,acc=0,slow=0,cap=1;
  var DEP=[{n:56,v:640,l:26,w:1.2,a:.34},{n:36,v:1000,l:48,w:1.8,a:.55},{n:16,v:1550,l:86,w:2.6,a:.8}],DX=-.26;
  function rs(){W=c.width=Math.max(1,innerWidth);H=c.height=Math.max(1,innerHeight)}
  function drop(d,top){var s=DEP[d];return {d:d,x:Math.random()*(W+120),y:top?-Math.random()*60:Math.random()*H,c:ANRAINC[(Math.random()*ANRAINC.length)|0],v:s.v*(.85+Math.random()*.3)}}
  function seed(){D=[];DEP.forEach(function(s,i){for(var k=0;k<Math.round(s.n*cap);k++)D.push(drop(i))});G=[];for(var k=0;k<4;k++)G.push(glass(true))}
  function glass(any){return {x:16+Math.random()*(W-32),y:any?Math.random()*H:-10-Math.random()*H*.3,r:2.2+Math.random()*2.6,v:30+Math.random()*50,t:Math.random()*9,c:ANRAINC[(Math.random()*3)|0],tr:[]}}
  function frame(t){raf=requestAnimationFrame(frame);var dt=last?Math.min(.1,(t-last)/1000):0;last=t;acc+=dt;if(acc<1/31)return;var st=acc;acc=0;
    var t0=performance.now();x.clearRect(0,0,W,H);x.lineCap="round";
    for(var i=0;i<D.length;i++){var p=D[i],s=DEP[p.d];p.y+=p.v*st;p.x+=p.v*st*DX;if(p.y-s.l>H||p.x<-60){D[i]=drop(p.d,true);continue}
      var g=x.createLinearGradient(p.x,p.y,p.x-s.l*DX,p.y-s.l);g.addColorStop(0,"rgba("+p.c+","+s.a+")");g.addColorStop(1,"rgba("+p.c+",0)");
      x.strokeStyle=g;x.lineWidth=s.w;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-s.l*DX,p.y-s.l);x.stroke()}
    for(var j=0;j<G.length;j++){var q=G[j];q.t+=st;var sp=q.v*(Math.sin(q.t*1.7)>.6?2.4:.35);q.y+=sp*st;q.x+=Math.sin(q.t*2.3)*.25;
      q.tr.push([q.x,q.y]);if(q.tr.length>22)q.tr.shift();if(q.y>H+20){G[j]=glass(false);continue}
      x.strokeStyle="rgba("+q.c+",.16)";x.lineWidth=q.r*.9;x.beginPath();for(var m=0;m<q.tr.length;m++){var a=q.tr[m];m?x.lineTo(a[0],a[1]):x.moveTo(a[0],a[1])}x.stroke();
      var rg=x.createRadialGradient(q.x-q.r*.3,q.y-q.r*.4,0,q.x,q.y,q.r*1.4);rg.addColorStop(0,"rgba(255,255,255,.75)");rg.addColorStop(.45,"rgba("+q.c+",.35)");rg.addColorStop(1,"rgba("+q.c+",0)");
      x.fillStyle=rg;x.beginPath();x.arc(q.x,q.y,q.r*1.4,0,6.283);x.fill()}
    var ms=performance.now()-t0;slow=slow*.9+ms*.1;if(slow>9&&cap>.4){cap-=.2;seed()}}
  rs();seed();addEventListener("resize",rs);raf=requestAnimationFrame(frame);
  L.__stop=function(){cancelAnimationFrame(raf);removeEventListener("resize",rs)}}
var anRainFx=applyFx;applyFx=function(){var r=anRainFx.apply(this,arguments);anRainSync();return r};
htabCss("qb-anim-rain-css","#anrain{position:fixed;inset:0;z-index:0;pointer-events:none;background:#07040c center/cover no-repeat;opacity:.78}"
    +"#anrain canvas{position:absolute;inset:0;width:100%;height:100%}"
  +"body.anrain-on #deco.bg_rain{background-image:none;animation:none}");
/* ---- XP bars fill instead of jumping (code item 3). The Board's level bar (29zz_v376.js) and the monthly chapter gauge (29zz_v368.js)
   are rebuilt from HTML on every render, so their width transition never ran and they jumped. After each render this remembers each
   bar's fill; when the same bar was on screen last render and its fill changed, it slides from the old fill to the new one (.45 s,
   fast out, soft settle) with a light sweep across it. A level-up runs the bar to full (.22 s), then fills the new level from empty (.3 s).
   Not on tab switches or the first render (the bar was not on screen), never blocks taps, reduced motion: the old jump. */
var ANXP={".v376xp>i>b":0,".v368bar>b":0},ANXPL=0;
function anXpRun(){try{if(ANIMRM)return;var lv=0;try{lv=effLvl()}catch(e){}
  for(var q in ANXP){var b=document.querySelector("#app "+q),was=ANXP[q];if(!b){ANXP[q]=0;continue}
    var to=parseFloat(b.style.width);if(isNaN(to))continue;ANXP[q]={w:to};
    if(!was||Math.abs(was.w-to)<.2)continue;var up=q===".v376xp>i>b"&&ANXPL&&lv>ANXPL,from=was.w;
    b.style.transition="none";b.style.width=from+"%";void b.offsetWidth;b.classList.add("anxp");
    if(up){b.style.transition="width .22s cubic-bezier(.4,0,1,1)";b.style.width="100%";
      (function(b,to){setTimeout(function(){if(!b.isConnected)return;b.style.transition="none";b.style.width="0%";void b.offsetWidth;b.style.transition="width .3s cubic-bezier(.15,.85,.25,1)";b.style.width=to+"%"},230)})(b,to)}
    else{b.style.transition="width .45s cubic-bezier(.15,.85,.25,1)";b.style.width=to+"%"}
    (function(b){setTimeout(function(){b.classList.remove("anxp")},up?800:700)})(b)}
  ANXPL=lv}catch(e){}}
var anXpR=render;render=function(){var r=anXpR.apply(this,arguments);(window.queueMicrotask||setTimeout)(anXpRun);return r};
htabCss("qb-anim-xp-css",".v376xp>i>b.anxp,.v368bar>b.anxp{position:relative;overflow:hidden}"
  +".v376xp>i>b.anxp::after,.v368bar>b.anxp::after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.75) 50%,transparent 70%);background-size:220% 100%;animation:anxpsw .6s ease-out both;pointer-events:none}"
  +"@keyframes anxpsw{from{background-position:120% 0}to{background-position:-20% 0}}"
  +"@media (prefers-reduced-motion:reduce){.v376xp>i>b,.v368bar>b{transition:none!important}.v376xp>i>b.anxp::after,.v368bar>b.anxp::after{animation:none;display:none}}");
/* ---- Reward Box reveal (code item 5). Every surprise reward goes through the Reward Box (29zz_v415.js), and opening one showed a
   still box and the amount at once. Now, the way loot-box and chest opens in games read: the box wobbles (.22 s), the lid pops up,
   light rays and a ring burst behind it, eight coin sparks fly out, and the amount counts up from 0 to the exact figure (.5 s) and
   pops; extra finds slide in after. About 0.8 s in all; the Next and Done buttons work from the first frame; "Next box" replays it.
   Reduced motion: the window as it was. */
function anRbReveal(){try{if(ANIMRM)return;var w=document.querySelector("#layer .rbm .rbwin"),big=w&&w.querySelector(".rbbig"),amt=w&&w.querySelector(".rbamt");if(!big||!amt||w.__anrb)return;w.__anrb=1;
  w.classList.add("anrb");var fx=document.createElement("i");fx.className="anrbfx";fx.setAttribute("aria-hidden","true");var h='<i class="anrbray"></i><i class="anrbring"></i>';
  for(var k=0;k<8;k++){var a=(k/8)*Math.PI*2+.3,d=52+(k%3)*12;h+='<i class="anrbsp" style="--dx:'+(Math.cos(a)*d).toFixed(0)+'px;--dy:'+(Math.sin(a)*d*.8-10).toFixed(0)+'px;animation-delay:'+(.22+(k%4)*.02).toFixed(2)+'s"></i>'}
  fx.innerHTML=h;big.insertBefore(fx,big.firstChild);
  var tn=null;for(var n=amt.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&/\d/.test(n.nodeValue)){tn=n;break}
  if(tn){var fin=tn.nodeValue,to=parseInt(fin.replace(/[^\d]/g,""),10)||0,t0=0,D=500,DL=220;
    tn.nodeValue="+0";(function step(t){if(!tn.parentNode)return;if(!t0)t0=t;var e=Math.min(1,Math.max(0,(t-t0-DL)/D));
      if(e>=1){tn.nodeValue=fin;amt.classList.add("anrbpop");return}tn.nodeValue="+"+Math.round(to*(1-Math.pow(1-e,3))).toLocaleString("en-US");requestAnimationFrame(step)})(0);
    requestAnimationFrame(function(t){t0=t});}
}catch(e){}}
var anRbW=typeof rbWin==="function"?rbWin:null;if(anRbW)rbWin=function(open){var r=anRbW.apply(this,arguments);if(open)anRbReveal();return r};
htabCss("qb-anim-rb-css",".rbwin.anrb .rbbig{position:relative}.rbwin.anrb .rbbig .rbic{position:relative;z-index:1;animation:anrbwob .22s ease-in-out both}"
  +"@keyframes anrbwob{0%{rotate:0deg;scale:1}25%{rotate:-7deg;scale:1.06 .94}55%{rotate:6deg;scale:.96 1.05}80%{rotate:-3deg}100%{rotate:0deg;scale:1}}"
  +".rbwin.anrb .rbbig .rbic rect:nth-of-type(2),.rbwin.anrb .rbbig .rbic path{transform-box:view-box;transform-origin:8px 28px;animation:anrblid .4s cubic-bezier(.2,1.4,.4,1) .2s both}"
  +"@keyframes anrblid{from{transform:none}to{transform:translate(-2px,-9px) rotate(-16deg)}}"
  +".anrbfx{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none;z-index:0}"
  +".anrbray{position:absolute;left:-90px;top:-90px;width:180px;height:180px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(255,226,140,.55) 0 9deg,transparent 9deg 30deg);-webkit-mask:radial-gradient(closest-side,#000 25%,transparent);mask:radial-gradient(closest-side,#000 25%,transparent);animation:anrbray 1.6s linear .2s both}"
  +"@keyframes anrbray{0%{opacity:0;rotate:0deg;scale:.4}18%{opacity:1;scale:1}70%{opacity:.7}100%{opacity:0;rotate:50deg;scale:1.1}}"
  +".anrbring{position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:3px solid #ffe08a;box-shadow:0 0 14px #ffc94d;animation:anrbring .45s ease-out .22s both}"
  +"@keyframes anrbring{0%{opacity:0;scale:.3}20%{opacity:1}100%{opacity:0;scale:1.9}}"
  +".anrbsp{position:absolute;left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff6cc,#f0b93e 60%,#a8701a);box-shadow:0 0 6px #ffd36b;opacity:0;animation:anrbsp .6s cubic-bezier(.15,.8,.35,1) both}"
  +"@keyframes anrbsp{0%{opacity:0;translate:0 0;scale:.4}12%{opacity:1;scale:1}75%{opacity:1}100%{opacity:0;translate:var(--dx) var(--dy);scale:.6}}"
  +".rbwin.anrb .rbamt{font-variant-numeric:tabular-nums}.rbwin.anrb .rbamt.anrbpop{animation:anrbpop .3s cubic-bezier(.2,1.6,.4,1) both}"
  +"@keyframes anrbpop{0%{scale:1}40%{scale:1.18;text-shadow:0 0 14px rgba(255,214,110,.8)}100%{scale:1}}"
  +".rbwin.anrb .rbx{animation:anrbx .3s ease-out .55s both}@keyframes anrbx{from{opacity:0;translate:0 6px}to{opacity:1;translate:0 0}}"
  +"@media (prefers-reduced-motion:reduce){.anrbfx{display:none}.rbwin.anrb *{animation:none!important}}");
/* ---- Starfield backdrop (bg_stars, code item 6). It was 8 CSS dots fading in place: nothing travelled (Cal 11-27: backgrounds must
   move, like Tidal). Now a canvas layer #anstars over #deco: three depths of stars drift slowly up and to the left at different speeds
   (parallax, so it reads as moving through space), each twinkling on its own beat, the nearest with a soft glow, tinted white, ice
   blue and pale gold; every 5-11 s a shooting star crosses (.55 s). Nothing restarts (stars wrap off screen), so there is no loop
   seam. No art to load; only while worn; about 30 fps, fewer stars if frames run slow; rAF stops while the tab is hidden.
   Reduced motion: the same stars drawn once, still. */
var ANSTC=["255,255,255","255,255,255","214,228,255","255,236,200"];
function anStarsSync(){try{var b=eqItem("bg"),on=b&&b[0]==="bg_stars",L=document.getElementById("anstars");
  if(!on){if(L){if(L.__stop)L.__stop();L.remove()}document.body.classList.remove("anstars-on");return}if(L){document.body.classList.add("anstars-on");return}
  L=document.createElement("div");L.id="anstars";L.setAttribute("aria-hidden","true");var dc=document.getElementById("deco");
  if(dc&&dc.parentNode)dc.parentNode.insertBefore(L,dc.nextSibling);else document.body.appendChild(L);anStarsCanvas(L);document.body.classList.add("anstars-on")}catch(e){}}
function anStarsCanvas(L){var c=document.createElement("canvas");L.appendChild(c);var x=c.getContext("2d");if(!x)return;
  var W=0,H=0,R=1,P=[],SH=null,nextSh=0,raf=0,last=0,acc=0,slow=0,cap=1,T=0;
  var DEP=[{n:100,r:[.6,1.1],v:6,a:[.45,.8]},{n:50,r:[1,1.7],v:13,a:[.65,1]},{n:16,r:[1.7,2.6],v:26,a:[.85,1],g:1}],DX=-.38,DY=-.92;
  function rs(){var w0=W,h0=H;R=Math.min(2,window.devicePixelRatio||1);W=Math.max(1,innerWidth);H=Math.max(1,innerHeight);c.width=Math.round(W*R);c.height=Math.round(H*R);x.setTransform(R,0,0,R,0,0);
    /* a resize (phone turned) scales the stars to the new size instead of reseeding, so none jump; the canvas resize clears it, so reduced motion redraws once */
    if(P.length&&w0&&h0)P.forEach(function(p){p.x=p.x*W/w0;p.y=p.y*H/h0});if(ANIMRM&&P.length)draw(null)}
  function rnd(a){return a[0]+Math.random()*(a[1]-a[0])}
  function seed(){P=[];var k=Math.max(.6,Math.min(2,W*H/(390*844)))*cap;DEP.forEach(function(s,i){for(var n=0;n<Math.round(s.n*k);n++)P.push({d:i,x:Math.random()*W,y:Math.random()*H,r:rnd(s.r),a:rnd(s.a),f:.6+Math.random()*1.8,ph:Math.random()*6.283,c:ANSTC[(Math.random()*ANSTC.length)|0]})})}
  function draw(st){x.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i],s=DEP[p.d];if(st){p.x+=s.v*DX*st;p.y+=s.v*DY*st;if(p.y<-6){p.y=H+6;p.x=Math.random()*W}if(p.x<-6)p.x=W+6}
      var al=p.a*(st===null?.85:.55+.45*Math.sin(T*p.f+p.ph));if(s.g){var g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*3.2);g.addColorStop(0,"rgba("+p.c+","+al+")");g.addColorStop(.35,"rgba("+p.c+","+(al*.35).toFixed(3)+")");g.addColorStop(1,"rgba("+p.c+",0)");x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r*3.2,0,6.283);x.fill()}
      x.fillStyle="rgba("+p.c+","+al.toFixed(3)+")";if(p.r<1.1)x.fillRect(p.x-p.r/2,p.y-p.r/2,p.r,p.r);else{x.beginPath();x.arc(p.x,p.y,p.r/2,0,6.283);x.fill()}}
    if(SH){SH.t+=st||0;var e=SH.t/.55;if(e>=1)SH=null;else{var hx=SH.x+SH.vx*SH.t,hy=SH.y+SH.vy*SH.t,ln=90*Math.min(1,e*3),al2=e<.7?1:(1-e)/.3,tx=hx-SH.vx/760*ln,ty=hy-SH.vy/760*ln;
      var lg=x.createLinearGradient(hx,hy,tx,ty);lg.addColorStop(0,"rgba(255,255,255,"+(.9*al2).toFixed(3)+")");lg.addColorStop(1,"rgba(200,220,255,0)");x.strokeStyle=lg;x.lineWidth=1.6;x.lineCap="round";x.beginPath();x.moveTo(hx,hy);x.lineTo(tx,ty);x.stroke()}}}
  function frame(t){raf=requestAnimationFrame(frame);var dt=last?Math.min(.1,(t-last)/1000):0;last=t;acc+=dt;if(acc<1/31)return;var st=acc;acc=0;T+=st;
    if(!SH&&T>nextSh){var a=2.4+Math.random()*.5;SH={x:W*(.25+Math.random()*.7),y:H*(.05+Math.random()*.4),vx:Math.cos(a)*760,vy:Math.sin(a)*760,t:0};nextSh=T+5+Math.random()*6}
    var t0=performance.now();draw(st);var ms=performance.now()-t0;slow=slow*.9+ms*.1;if(slow>8&&cap>.4){cap-=.2;seed()}}
  rs();seed();addEventListener("resize",rs);if(ANIMRM){draw(null);L.__stop=function(){removeEventListener("resize",rs)};return}
  nextSh=2+Math.random()*3;raf=requestAnimationFrame(frame);L.__stop=function(){cancelAnimationFrame(raf);removeEventListener("resize",rs)};L.__shoot=function(){nextSh=0};L.__shooting=function(){return !!SH}}
var anStarsFx=applyFx;applyFx=function(){var r=anStarsFx.apply(this,arguments);anStarsSync();return r};
htabCss("qb-anim-stars-css","#anstars{position:fixed;inset:0;z-index:0;pointer-events:none}#anstars canvas{position:absolute;inset:0;width:100%;height:100%}"
  +"body.anstars-on #deco.bg_stars{background-image:none;animation:none}");
/* ---------- 8. Level-up entrance (audit 3: "no flash, number slam or anticipation on the biggest recurring moment") ----------
   CSS only, on the level-up window (the modal holding #lvok): the level number slams in (.34 s, overshoot), a soft gold ring opens
   behind it once, and one glint crosses the picture. All of it is done in .7 s, none of it takes taps (the button works at once),
   no full-screen light (the glint is a narrow band inside the picture, at most 35% white). Reduced motion: none of it. */
htabCss("qb-anim-lvup-css",".modal:has(#lvok) .lvhero h2{animation:anlvslam .34s cubic-bezier(.2,1.5,.4,1) .06s both}"
  +".modal:has(#lvok) .lvhero h2::after{content:\"\";position:absolute;left:50%;top:50%;width:1.6em;height:1.6em;margin:-.8em 0 0 -.8em;border-radius:50%;"
  +"border:2px solid rgba(255,214,140,.85);box-shadow:0 0 18px rgba(255,190,90,.6);pointer-events:none;opacity:0;animation:anlvring .5s ease-out .12s both}"
  +".modal:has(#lvok) .lvhero h2{position:relative}"
  +".modal:has(#lvok) .lvhero::after{content:\"\";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,240,210,.35) 48%,rgba(255,255,255,.2) 52%,transparent 65%);"
  +"background-size:250% 100%;background-repeat:no-repeat;background-position:120% 0;mix-blend-mode:screen;animation:anlvglint .55s ease-out .15s both}"
  +"@keyframes anlvslam{0%{opacity:0;transform:scale(1.7)}60%{opacity:1}100%{opacity:1;transform:scale(1)}}"
  +"@keyframes anlvring{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(2.4)}}"
  +"@keyframes anlvglint{0%{background-position:120% 0}100%{background-position:-20% 0}}"
  +"@media (prefers-reduced-motion:reduce){.modal:has(#lvok) .lvhero h2,.modal:has(#lvok) .lvhero h2::after,.modal:has(#lvok) .lvhero::after{animation:none!important;opacity:1}.modal:has(#lvok) .lvhero h2::after,.modal:has(#lvok) .lvhero::after{display:none}}");
/* ---------- 9. Daily Quest chest window (audit 3: "static modal") ----------
   CSS only on .dqc: the chest picture pops in with a small wobble and a gold glow that settles (.5 s), the line under it (coins, or
   "+1 Reward Box" while the Reward Box is on: the full reveal then plays when the box is opened) slams in like the level number.
   Taps are never held; reduced motion: none. */
htabCss("qb-anim-dqc-css",".dqc .dg-gift,.dqc .dq-hid{animation:andqpop .5s cubic-bezier(.2,1.4,.4,1) both}"
  +".dqc h3{animation:anlvslam .34s cubic-bezier(.2,1.5,.4,1) .12s both}"
  +"@keyframes andqpop{0%{opacity:0;transform:scale(.55) rotate(-6deg);filter:drop-shadow(0 0 0 rgba(255,200,90,0))}45%{opacity:1;transform:scale(1.08) rotate(3deg);filter:drop-shadow(0 0 22px rgba(255,200,90,.85))}"
  +"70%{transform:scale(.98) rotate(-1.5deg)}100%{opacity:1;transform:none;filter:drop-shadow(0 0 8px rgba(255,200,90,.35))}}"
  +"@media (prefers-reduced-motion:reduce){.dqc .dg-gift,.dqc .dq-hid,.dqc h3{animation:none!important}}");
/* ---------- 10. Critical hit (audit 3: "the same burst x30; no crit identity") ----------
   At the tap (the last pointer-down; the screen's middle without one): a gold shock ring and a second thinner one, a "CRIT x1.5"
   stamp that slams in and rises away, and the tapped task row (found again by its id after the Board redraws) kicks 3 px for .18 s. All done in .65 s, pointer-events none (taps are
   never held), no full-screen light. Off with the burst effect switched off (fxOn("burst")) and with reduced motion; the toast still
   says CRITICAL HIT. */
var ANCRIT={x:null,y:null,t:0,row:null};
document.addEventListener("pointerdown",function(e){ANCRIT.x=e.clientX;ANCRIT.y=e.clientY;ANCRIT.t=Date.now();var t=e.target&&e.target.closest?e.target.closest("[data-id]"):null;ANCRIT.row=t?t.getAttribute("data-id"):null},true);
function anCrit(){try{if(ANIMRM||(typeof fxOn==="function"&&!fxOn("burst")))return;
  var fresh=Date.now()-ANCRIT.t<1500,x=fresh&&ANCRIT.x!=null?ANCRIT.x:innerWidth/2,y=fresh&&ANCRIT.y!=null?ANCRIT.y:innerHeight/2;
  x=Math.max(70,Math.min(innerWidth-70,x));y=Math.max(60,y);
  var d=document.createElement("div");d.className="ancrit";d.style.left=x+"px";d.style.top=y+"px";
  d.innerHTML='<i></i><i></i><b>CRIT <small>\u00d71.5</small></b>';document.body.appendChild(d);setTimeout(function(){d.remove()},700);
  var id=fresh&&ANCRIT.row;if(id)requestAnimationFrame(function(){var k=document.querySelector('[data-act="toggle"][data-id="'+String(id).replace(/"/g,"")+'"]'),r=k&&k.closest(".q");if(!r)return;r.classList.add("ancritkick");setTimeout(function(){r.classList.remove("ancritkick")},260)})}catch(e){}}
var anCritDone=ifOnDone;ifOnDone=function(crit){var o=anCritDone.apply(this,arguments);if(crit)anCrit();return o};
htabCss("qb-anim-crit-css",".ancrit{position:fixed;width:0;height:0;z-index:9500;pointer-events:none}"
  +".ancrit i{position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:3px solid #ffd36b;box-shadow:0 0 14px rgba(255,190,70,.7),inset 0 0 10px rgba(255,210,120,.5);opacity:0;animation:ancring .5s cubic-bezier(.15,.7,.3,1) forwards}"
  +".ancrit i+i{border-width:1.5px;border-color:#fff3d0;animation-delay:.07s;animation-duration:.55s}"
  +".ancrit b{position:absolute;left:0;top:-58px;transform:translateX(-50%);white-space:nowrap;font:900 22px/1 var(--font-display,inherit);letter-spacing:.06em;color:#ffe08a;"
  +"text-shadow:0 0 10px rgba(255,170,40,.85),0 2px 0 #8a4b00,0 3px 6px rgba(0,0,0,.6);animation:ancstamp .65s cubic-bezier(.2,1.4,.4,1) forwards}"
  +".ancrit b small{font-size:.72em;color:#fff4cf}"
  +"@keyframes ancring{0%{opacity:.95;transform:scale(.25)}100%{opacity:0;transform:scale(1.9)}}"
  +"@keyframes ancstamp{0%{opacity:0;transform:translateX(-50%) scale(1.8)}22%{opacity:1;transform:translateX(-50%) scale(1)}70%{opacity:1;transform:translate(-50%,-10px) scale(1)}100%{opacity:0;transform:translate(-50%,-26px) scale(.96)}}"
  +".ancritkick{animation:anckick .18s ease-out}@keyframes anckick{0%{transform:translateX(0)}25%{transform:translateX(-3px)}55%{transform:translateX(3px)}100%{transform:none}}"
  +"@media (prefers-reduced-motion:reduce){.ancrit,.ancritkick{animation:none!important;display:none}}");
/* ---------- 11. Living Legend title glint (audit 1: "constant linear sweep instead of an eased glint") ----------
   The gold title keeps a still metallic gradient; a narrow white glint crosses it eased (.9 s) and then rests for 2.7 s, like a
   catch of light, instead of the whole gradient sliding at a constant speed. Reduced motion: the still gold only. */
htabCss("qb-anim-legend-css","body .ttlx.tt_legend{background:linear-gradient(100deg,transparent 40%,rgba(255,255,255,.95) 50%,transparent 60%) 160% 0/250% 100% no-repeat,"
  +"linear-gradient(180deg,#ffe9a3,#d9a441 48%,#9c6b1c 52%,#e8c06a);-webkit-background-clip:text;background-clip:text;color:transparent;animation:anlegend 3.6s ease-in-out infinite}"
  +"@keyframes anlegend{0%{background-position:160% 0,0 0}25%,100%{background-position:-60% 0,0 0}}"
  +"@media (prefers-reduced-motion:reduce){body .ttlx.tt_legend{animation:none}}");
/* ---------- 12. Duel, kudos and renown banners (audit 3: "toast only"; Cal: "the popup notification banners should still slide in from the top") ----------
   These moments came as the plain message pill above the bottom bar. Now, when the message queue (29zz_v254.js) is about to show one,
   it becomes a top banner in the gain bar's style (29zz_v414.js, not changed): a small icon, a title and the same line. It slides down in
   .35 s, stays 2.5 s and slides back up; taps pass through. A win, a kept pact, kudos and a renown rank get a gold edge and one glint;
   a loss is plain and kind (no gold, no glint). One banner at a time: a new one waits its turn and waits for the gain bar to leave;
   if a gain bar comes down while one is showing, this one leaves early. At most two (showing + waiting): any more stay as the normal
   pill. The pill is never shown as well. Every other message is unchanged. Reduced motion: no slide, no glint. */
var ANMB={q:[],cur:null,run:0,idle:0,quiet:1};
function anMoment(t){t=String(t||"");var m;
  if((m=/^Renown (\d+)(?:\. (.+))?$/.exec(t)))return{k:"renown",g:1,h:"Renown "+m[1],l:m[2]||"A new Renown rank"};
  if(/ liked your note: \+/.test(t))return{k:"kudos",g:1,h:"Kudos",l:t};
  if(/^You beat |^You won the challenge with /.test(t))return{k:"duel",g:1,h:"Duel won",l:t};
  if(/ won the challenge(, [\d,]+ to [\d,]+|\. You owe them: .+)?$| won at .+, [\d,]+ to [\d,]+\. You owe /.test(t))return{k:"duel",g:0,h:"Good fight",l:t};
  if(/^A tie with |^A draw with /.test(t))return{k:"duel",g:0,h:"Dead even",l:t};
  if((m=/^Gym Pact with .+?: (you both made it|you made it|they made it|neither of you made it)/.exec(t))){var w=/^you/.test(m[1]);return{k:"duel",g:w?1:0,h:w?"Pact kept":"Good fight",l:t}}
  return null}
var ANMBIC={duel:'<path d="M5 4l9 9M4 6l2-2M12 15l3-3M19 4l-9 9M20 6l-2-2M12 15l-3-3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M6 17l-2 3M18 17l2 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  kudos:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor"/>',
  renown:'<path d="M4 17l-1-10 5 4 4-6 4 6 5-4-1 10z" fill="currentColor"/><rect x="4" y="18" width="16" height="2.5" rx="1" fill="currentColor"/>'};
function anGainUp(){try{return typeof V414!=="undefined"&&V414&&V414.el&&V414.el.isConnected}catch(e){return false}}
/* QA 19b06eec MEDs (Cal 12-01: every message long enough to read, one at a time): the hold is the message queue's own reading time
   (v254Dur, 2.4 to 6.5 s by length); banners and pills take turns (the pill queue waits while a banner is up or waiting, and a banner
   starts only once no pill is showing); a banner a gain bar cut short goes back to the front and plays its full time once the gain
   bar has gone (up to 3 times). At most two banners per run of messages (a run ends after 1.5 s with neither a banner nor a pill showing); more moments
   in the same run stay pills, in their turn. */
function anPillUp(){try{return typeof V254CUR!=="undefined"&&V254CUR&&!V254CUR.done}catch(e){return false}}
function anMbHold(o){try{return Math.max(2400,typeof v254Dur==="function"?v254Dur(o.h+" "+o.l,0):2500)}catch(e){return 2500}}
function anMbNext(){if(ANMB.cur)return;if(!ANMB.q.length){if(typeof V254Q!=="undefined"&&V254Q.length)setTimeout(function(){if(!ANMB.cur&&!ANMB.q.length&&!anPillUp()&&V254Q.length)v254Next()},150);else{ANMB.quiet=1;ANMB.idle=Date.now()}return}
  if(anGainUp()||anPillUp()){setTimeout(anMbNext,200);return}
  var o=ANMB.q.shift(),el=document.createElement("div");el.className="anmb anmb-"+o.k+(o.g?" good":"");el.setAttribute("role","status");el.setAttribute("aria-live","polite");
  el.innerHTML='<div class="anmbin"><svg class="anmbic" viewBox="0 0 24 24" aria-hidden="true">'+ANMBIC[o.k]+'</svg><div class="anmbtx"><b></b><span></span></div></div>';
  el.querySelector("b").textContent=o.h;el.querySelector("span").textContent=o.l;document.body.appendChild(el);
  var hold=anMbHold(o),me={el:el,done:0,o:o,at:Date.now()};ANMB.cur=me;var H=document.documentElement;
  requestAnimationFrame(function(){requestAnimationFrame(function(){if(!el.isConnected)return;el.classList.add("in");try{H.style.setProperty("--gbh",Math.ceil(el.getBoundingClientRect().height)+"px");H.classList.add("gbnon")}catch(e){}})});
  var end=function(cut){if(me.done)return;me.done=1;clearTimeout(me.t);clearInterval(me.w);el.classList.remove("in");if(!anGainUp())H.classList.remove("gbnon");
    if(cut&&Date.now()-me.at<hold&&(o.re||0)<3){o.re=(o.re||0)+1;ANMB.q.unshift(o)}
    setTimeout(function(){el.remove();if(ANMB.cur===me)ANMB.cur=null;anMbNext()},ANIMRM?0:400)};
  me.end=end;me.t=setTimeout(function(){end(false)},hold+350);me.w=setInterval(function(){if(anGainUp())end(true)},200)}
function anMbInstall(){if(typeof v254Next!=="function"||typeof V254Q==="undefined"||anMbInstall.on)return!!anMbInstall.on;anMbInstall.on=1;
  var base=v254Next;v254Next=function(){try{var busy=ANMB.cur||ANMB.q.length;if(!busy&&ANMB.quiet&&Date.now()-(ANMB.idle||0)>1500)ANMB.run=0;
      if(V254Q.length){var o=anMoment(V254Q[0]);if(o&&(ANMB.run||0)<2){V254Q.shift();ANMB.run=(ANMB.run||0)+1;ANMB.q.push(o);busy=1;
          while(V254Q.length&&ANMB.run<2){var o2=anMoment(V254Q[0]);if(!o2)break;V254Q.shift();ANMB.run++;ANMB.q.push(o2)}}}
      if(busy){ANMB.quiet=0;try{V254CUR=null}catch(e){}anMbNext();return}}catch(e){}
    var r=base.apply(this,arguments);try{if(anPillUp())ANMB.quiet=0;else if(!ANMB.quiet){ANMB.quiet=1;ANMB.idle=Date.now()}}catch(e){}return r};return true}
(function w(n){if(!anMbInstall()&&n<600)setTimeout(function(){w(n+1)},100)})(0);
htabCss("qb-anim-mb-css",".anmb{position:fixed;left:0;right:0;top:0;z-index:8990;pointer-events:none;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 12px;overflow:hidden;"
  +"background:linear-gradient(180deg,rgba(12,14,28,.97),rgba(16,20,40,.94));border-bottom:1px solid #3d4466;box-shadow:0 6px 18px rgba(0,0,0,.45);transform:translateY(-105%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}"
  +".anmb.in{transform:none}.anmb.good{border-bottom:1.5px solid #c9a24a;box-shadow:0 6px 18px rgba(0,0,0,.45),0 1px 14px rgba(240,190,80,.25)}"
  +".anmbin{display:flex;align-items:center;justify-content:center;gap:12px;max-width:520px;margin:0 auto}"
  +".anmbic{flex:none;width:30px;height:30px;padding:6px;border-radius:50%;color:#aeb6d8;background:rgba(255,255,255,.06);box-sizing:border-box;overflow:visible}"
  +".anmb.good .anmbic{color:#f6dc8e;background:radial-gradient(circle,rgba(246,200,90,.28),rgba(246,200,90,.06));box-shadow:0 0 0 1px rgba(240,200,110,.45)}"
  +".anmbtx{min-width:0;text-align:left}.anmbtx b{display:block;font:700 16px/1.2 system-ui,-apple-system,sans-serif;color:#e4e7f5;letter-spacing:.01em}.anmb.good .anmbtx b{color:#f6dc8e}"
  +".anmbtx span{display:block;margin-top:2px;font:500 12.5px/1.3 system-ui,-apple-system,sans-serif;color:#c3c7dc;overflow-wrap:anywhere}"
  +".anmb.good::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(255,235,170,.22) 50%,transparent 60%) 160% 0/250% 100% no-repeat;animation:anmbglint .8s ease-in-out .4s both}"
  +"@keyframes anmbglint{to{background-position:-60% 0}}"
  +"@media (prefers-reduced-motion:reduce){.anmb{transition:none}.anmb.good::after{animation:none;display:none}}");
/* ---------- 13. City Skyline and Your Skyline: a painted skyline (audit 1: "clip-art rectangles; looks like a placeholder") ----------
   The flat SVG rectangles become one painted skyline in three lights (ui_bgcity_day / _dusk / _night.webp, Higgsfield, Cal 12-29), the
   same rooftops in each: City Skyline shows dusk; Your Skyline follows its own clock (day, dusk, night: L.dark under .15 = day, over .4
   = night, as its gradient already does). The painting sits in the same strip at the bottom, its sky fading out at the top into the
   page (or Your Skyline's gradient; that strip was drawn at the top behind the header before, see the CSS note). If the art is missing the old rectangles stay (html.ancity only once all three are found). */
function anCityArt(n){var f="ui_bgcity_"+n+".webp";try{if(window.QBART&&QBART[f])return QBART[f];var D=QBLoft.data;if(D&&D.arthash&&D.arthash[f])return D.loft.artBase+f+"?h="+D.arthash[f]}catch(e){}return ""}
function anCitySet(){var H=document.documentElement;if(H.classList.contains("ancity"))return true;var u={};
  ["day","dusk","night"].forEach(function(n){u[n]=anCityArt(n)});if(!u.day||!u.dusk||!u.night)return false;
  ["day","dusk","night"].forEach(function(n){H.style.setProperty("--anc-"+n,'url("'+u[n]+'")')});H.classList.add("ancity");return true}
(function w(n){if(!anCitySet()&&n<120)setTimeout(function(){w(n+1)},1000)})(0);
if(typeof ifBackdrop==="function"){var anCityBd=ifBackdrop;ifBackdrop=function(){var r=anCityBd.apply(this,arguments);try{anCitySet();var dc=document.getElementById("deco");
    if(dc&&/\bbg_skyline\b/.test(dc.className)){var L=lfLS();dc.classList.toggle("sk-day",!(L.dark>.15))}}catch(e){}return r}}
htabCss("qb-anim-city-css","html.ancity .bgx.bg_city{background:var(--anc-dusk) center bottom/cover no-repeat!important;-webkit-mask-image:linear-gradient(to top,#000 58%,transparent);mask-image:linear-gradient(to top,#000 58%,transparent)}"
  +"html.ancity .bgx.bg_skyline:after{background:var(--anc-dusk) center bottom/cover no-repeat!important;-webkit-mask-image:linear-gradient(to top,#000 58%,transparent);mask-image:linear-gradient(to top,#000 58%,transparent)}"
  /* old bug: .bgx.bg_skyline:after{inset:0} (index.html) beat .bg_skyline:after{top:auto;bottom:64px}, so Your Skyline's strip was always
     drawn at the very top, hidden behind the header card; it now sits at the bottom like City Skyline's (previews: bottom 0) */
  +"html.ancity .bgx.bg_skyline:after{top:auto;bottom:64px;height:200px}html.ancity .if-screen .bg_skyline:after,html.ancity .thumb .bg_skyline:after{bottom:0}"
  +"html.ancity .bgx.bg_skyline.sk-day:after{background-image:var(--anc-day)!important}html.ancity .bgx.bg_skyline.sk-night:after{background-image:var(--anc-night)!important}");
/* ---------- 14. Holo Frame foil (audit: "a flat CSS rainbow; reads cheap next to the painted frames") ----------
   The Holo Frame's ring (section 3) gets a painted holographic foil (ui_holofoil.webp, a seamless tile, Higgsfield 12-29) that drifts
   one whole tile per 6 s turn, so the loop has no seam, under a soft light sweep that turns as before. Until the tile is found
   (html.anfoil), and if it never is, the plain rainbow stays. Reduced motion: section 3's rule stops it, foil standing still. */
(function w(n){var H=document.documentElement,u="";try{u=(window.QBART&&QBART["ui_holofoil.webp"])||"";if(!u){var D=QBLoft.data;if(D&&D.arthash&&D.arthash["ui_holofoil.webp"])u=D.loft.artBase+"ui_holofoil.webp?h="+D.arthash["ui_holofoil.webp"]}}catch(e){}
  if(u){H.style.setProperty("--anfoil",'url("'+u+'")');H.classList.add("anfoil")}else if(n<120)setTimeout(function(){w(n+1)},1000)})(0);
htabCss("qb-anim-foil-css","html.anfoil body.fr-holo .v245wrap::before{background:conic-gradient(from var(--anfa),rgba(255,255,255,0) 0deg,rgba(255,255,255,.55) 30deg,rgba(255,255,255,0) 70deg 360deg),var(--anfoil) 0 0/120px 120px repeat;animation:anfoil 6s linear infinite}"
  +"@keyframes anfoil{from{--anfa:0deg;background-position:0 0,0 0}to{--anfa:360deg;background-position:0 0,120px 120px}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbAnim={xp:ANXP,mb:ANMB,moment:anMoment,mbOn:function(){return!!anMbInstall.on},gain:function(x,c){qToast(x,c,1,[])},crit:function(){anCrit()},critState:ANCRIT,url:animUrl,map:ANIMV,bursts:ANIMB,scene:function(id){ifScene(id)},burst:function(x,y,n){burst(x,y,n)},ready:function(k){return animBReady(ANIMB[k||"def"])},modal:function(h){return modal(h)},rain:ANRAIN,close:function(){closeModals()}};
