/* ---------- Cal 2026-12-01 (via APPROVALS): kept pet auras twinkle on the player card and Town posts ----------
   Cal keeps three pet auras as they are and wants them alive: the slime's Sparkle Ring (ps_sparkle) "must visibly twinkle on the card and board
   posts", and the wolf's Moon Shard Ring (pw_shards) likewise. (The slime's flames become a fire hoop, repainted by ROOMS.)
   On every card that draws a pet (yours, saved looks, posts, other players'), a pet wearing one of these gets a layer of small stars that
   flash in turn over its aura: gold for the Sparkle Ring, icy blue for the shards. Code only, drawn live on each viewer's phone, so other
   people's posts twinkle too. Reduced motion: still. */
var V277TW={ps_sparkle:"gold",pw_shards:"ice"};
var V277PTS=[[8,30],[18,10],[34,4],[66,6],[84,14],[94,34],[90,62],[12,64],[50,0],[4,48]];
var v277Ped=pzPedPic;pzPedPic=function(pet){var h=v277Ped.apply(this,arguments);try{var a=pet&&pet.w&&pet.w.aura,t=a&&V277TW[a];if(t&&h)h=h.replace('<img class="fsh-pet"','<img class="fsh-pet" data-tw="'+t+'"')}catch(e){}return h};
var v277Fit=window.pzFit;window.pzFit=function(im){var r=v277Fit.apply(this,arguments);try{var t=im.getAttribute("data-tw");if(!t)return r;var ov=im.nextElementSibling;
    if(!ov||!ov.classList||!ov.classList.contains("v277tw")){ov=document.createElement("span");ov.className="v277tw v277-"+t;ov.setAttribute("aria-hidden","true");
      ov.innerHTML=V277PTS.map(function(p,i){return '<i style="left:'+p[0]+'%;top:'+p[1]+'%;animation-delay:'+(-(i*.37)).toFixed(2)+'s"></i>'}).join("");im.insertAdjacentElement("afterend",ov)}
    var place=function(){ov.style.left=im.offsetLeft+"px";ov.style.top=im.offsetTop+"px";ov.style.width=im.offsetWidth+"px";ov.style.height=im.offsetHeight+"px"};place();requestAnimationFrame(place)}catch(e){}return r};
htabCss("qb-v277-css",".v277tw{position:absolute;pointer-events:none;z-index:3}.v277tw i{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);opacity:0;animation:v277tw 2.6s ease-in-out infinite}"
  +".v277-gold i{background:radial-gradient(circle,#fff 0 30%,#ffd76a 60%,#ffb547)}.v277-ice i{background:radial-gradient(circle,#fff 0 30%,#bfeaff 60%,#6fd3ff)}"
  +"@keyframes v277tw{0%,100%{opacity:0;transform:scale(.3) rotate(0)}40%{opacity:1;transform:scale(1.15) rotate(25deg)}60%{opacity:.85;transform:scale(.9) rotate(45deg)}80%{opacity:0;transform:scale(.4) rotate(60deg)}}"
  +"@media (prefers-reduced-motion:reduce){.v277tw i{animation:none;opacity:.7;transform:none}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV277={tw:V277TW};
