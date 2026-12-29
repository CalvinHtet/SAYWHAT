/* ---------- ANIM 2026-12-29: painted video effects for the Interface items ----------
   Cal 12-29: "find any animations that are cheaply made such as most of the interface upgrades ... replace them with higher quality and
   professional game animations". Audit and plan: docs/ANIM_AUDIT_1229.md.
   A level-up scene with a painted clip (art/app/anim_<id>.mp4, 720x1280, on black) plays it full screen with screen blending (black
   drops out, light adds), over the scene's own dark tint. The old drawn scene stays as the fallback: no clip in the build, reduced
   motion, a clip that has not started within ANIMWAIT ms, or a clip that errors. The clip is fetched once the scene is equipped (or
   tried in the Shop), so the first level-up does not wait on the network. */
var ANIMV={sc_storm:"anim_sc_storm.mp4"},ANIMWAIT=700;
function animUrl(id){try{var n=ANIMV[id],D=QBLoft.data;return n&&D&&D.arthash&&D.arthash[n]?D.loft.artBase+n+"?h="+D.arthash[n]:null}catch(e){return null}}
var ANIMRM=false;try{ANIMRM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
var ANIMWARM={};
function animWarm(id){var u=animUrl(id);if(!u||ANIMWARM[u]||ANIMRM)return;ANIMWARM[u]=1;try{fetch(u).catch(function(){ANIMWARM[u]=0})}catch(e){}}
var animScene0=ifScene;
ifScene=function(id){
  var u=id&&animUrl(id);if(!u||ANIMRM)return animScene0.apply(this,arguments);
  var tint=document.createElement("div");tint.className="ifscene "+id+" animtint";tint.setAttribute("aria-hidden","true");
  var v=document.createElement("video");v.className="animfx";v.muted=true;v.defaultMuted=true;v.setAttribute("muted","");v.setAttribute("playsinline","");
  v.setAttribute("webkit-playsinline","");v.setAttribute("aria-hidden","true");v.disablePictureInPicture=true;v.preload="auto";
  var done=false,started=false;
  function end(){if(done)return;done=true;try{v.pause()}catch(e){}v.remove();tint.remove()}
  function fallback(){if(started||done)return;done=true;v.remove();tint.remove();animScene0(id)}
  v.addEventListener("playing",function(){started=true;v.classList.add("on")});
  v.addEventListener("ended",end);v.addEventListener("error",fallback);
  document.body.appendChild(tint);document.body.appendChild(v);v.src=u;
  try{var p=v.play();if(p&&p.catch)p.catch(fallback)}catch(e){fallback()}
  setTimeout(fallback,ANIMWAIT);setTimeout(end,4200);
};
var animFx0=applyFx;applyFx=function(){var r=animFx0.apply(this,arguments);try{var s=eqItem("scene");if(s)animWarm(s[0])}catch(e){}return r};
var animTry0=ifTry;ifTry=function(id){try{animWarm(id)}catch(e){}return animTry0.apply(this,arguments)};
htabCss("qb-anim-css","video.animfx{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:61;pointer-events:none;mix-blend-mode:screen;opacity:0;transition:opacity .08s linear}"
  +"video.animfx.on{opacity:1}.ifscene.animtint svg{display:none}.ifscene.animtint{animation-duration:3.2s}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbAnim={url:animUrl,map:ANIMV,scene:function(id){ifScene(id)}};
