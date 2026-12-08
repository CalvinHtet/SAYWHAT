/* ---------- Cal 2026-12-07: Rafe's hunt montage moves ----------
   Cal: animate the story's action scenes (fighting, relic discovery, treasure, cutscenes; via APPROVALS), and he wants to see them in
   the game. ROOMS made a 3 s clip for each of the 16 montage pictures (art/app/ui_hunt<n>_<k>.mp4, 720x1280, 24 fps, no sound; commit
   967d32d2), whose first frame is the still. In the montage (rfMontage, 29zz_v310.js: full screen, each picture 4 s, a tap moves on,
   Skip ends it) a picture with a clip now plays it once from the start when its turn comes, muted and inline, and holds on its last
   frame for the rest of the 4 s; the still is its poster, so nothing jumps, and if the clip cannot play the still stays. The still's
   slow zoom is for stills only. Reduced motion: the still, as before. */
function v358Vid(k,j){try{var D=window.QBLoft&&QBLoft.data,n="ui_hunt"+k+"_"+(j+1)+".mp4";return D&&D.arthash&&D.arthash[n]?D.loft.artBase+n+"?h="+D.arthash[n]:null}catch(e){return null}}
var v358Frame=rfFrame;rfFrame=function(k,j){var h=v358Frame.apply(this,arguments);try{var u=v358Vid(k,j),rm=typeof V213RM!=="undefined"&&V213RM;if(!u||rm)return h;
    var m=/<img src="([^"]*)" alt="">/.exec(h);if(!m)return h;
    return h.replace(m[0],m[0].replace('<img ','<img class="v358still" ')+'<video class="v358v" muted playsinline webkit-playsinline preload="auto" disablepictureinpicture aria-hidden="true" poster="'+m[1]+'" src="'+esc(u)+'"></video>')}catch(e){return h}};
/* play the picture whose turn it is, from the start; stop the others */
function v358Sync(el){try{[].forEach.call(el.querySelectorAll(".rfm-f"),function(f){var v=f.querySelector("video.v358v");if(!v)return;
    if(f.classList.contains("on")){if(!v._v358on){v._v358on=1;try{v.currentTime=0}catch(e){}v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){f.classList.add("v358off")})}}
    else if(v._v358on){v._v358on=0;try{v.pause()}catch(e){}}})}catch(e){}}
var v358Mont=rfMontage;rfMontage=function(k,done){var r=v358Mont.apply(this,arguments);try{var all=document.querySelectorAll("#layer .rfm"),el=all[all.length-1];if(el){
    [].forEach.call(el.querySelectorAll("video.v358v"),function(v){v.addEventListener("error",function(){var f=v.closest(".rfm-f");if(f)f.classList.add("v358off")})});
    new MutationObserver(function(){v358Sync(el)}).observe(el,{subtree:true,attributes:true,attributeFilter:["class"]});v358Sync(el)}}catch(e){}return r};
try{if(window.__qbSide&&window.__qbSide.hunt)window.__qbSide.hunt.montage=function(k,d){return rfMontage(k,d)}}catch(e){}
htabCss("qb-v358-css",".rfm-f video.v358v{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}"
  +".rfm-f img.v358still{visibility:hidden}.rfm-f.v358off video.v358v{display:none}.rfm-f.v358off img.v358still{visibility:visible}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV358={vid:v358Vid};
