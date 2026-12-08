/* ---------- Cal 2026-12-07: videos behind a window stop ----------
   Cal (via APPROVALS): "will having all of them move at the same time make the game severely lag since the video will always be
   playing?" Measured (rigtest/lead/vidlag.js, CPU slowed 4x): a window opened over the Your allies grid left the grid's five loops
   playing behind it (they are still "on screen" to the banners' observer, 29zz_v213.js), so six decoders ran for the one you could see.
   Now every video outside the topmost window pauses while a window is open (the allies' loops, the banners' loops, a story loop under
   another window) and is handed back to the observer when the window closes, which plays it again if it is on screen. Rafe's hunt
   montage runs its own clips (29zz_v358.js) and is left alone. Nothing on screen changes. */
var V361Q=0;
function v361Tick(){V361Q=0;try{var ms=document.querySelectorAll("#layer .modal"),top=ms.length?ms[ms.length-1]:null;
  [].forEach.call(document.querySelectorAll("video"),function(v){if(v.classList.contains("v358v"))return;var held=v.getAttribute("data-v361")==="1",cover=!!top&&!top.contains(v);
    if(cover&&!held){v.setAttribute("data-v361","1");try{if(typeof V213IO!=="undefined"&&V213IO)V213IO.unobserve(v)}catch(e){}try{v.pause()}catch(e){}}
    else if(!cover&&held){v.removeAttribute("data-v361");try{if(typeof V213IO!=="undefined"&&V213IO&&!(typeof V213RM!=="undefined"&&V213RM))V213IO.observe(v);else{var p=v.play();if(p&&p.catch)p.catch(function(){})}}catch(e){}}})}catch(e){}}
try{new MutationObserver(function(){if(V361Q)return;V361Q=1;Promise.resolve().then(v361Tick)}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV361={tick:v361Tick};
