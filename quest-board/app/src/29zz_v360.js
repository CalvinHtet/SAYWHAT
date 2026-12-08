/* ---------- Cal 2026-12-07: the Clocktower prizes, second pass ----------
   Cal (via APPROVALS, on the prize clips): "Can be a bit slower. And the lightning aura one looks tacky. Just have the halo and the
   glowing blue aura." Then, on the Keeper's Ring: "I want it to be a tiny bit more dramatic and also add something visible to the
   wearer just like how the halo is there for the yellow one ... Have it be its own entity", and, picking ROOMS's concept 1: "I like the
   shard crown that pulses in and out, opening and increasing the distance between the shards, and then closing in as if it was
   breathing and rotating clockwise. The blue aura breathes and fluxes around the body as it currently is but add a chilling mist that
   emanates from the feet."
   - The Timekeeper's Halo (px_halo) turns once in 12 s (was 8 s, 29zz_v357.js), its inner ring in 20 s. Nothing else on it changes.
   - The Keeper's Ring (px_ring) keeps its aura (29zz_v176.js, v356.js) and adds:
     1. The Shard Crown, drawn in code, floating over the head: eleven ice-crystal shards standing in a ring seen a little from above,
        the ring turning clockwise (seen from above) once in 14 s, and breathing: every 5 s the shards draw apart, the ring widening by
        a third, then close in again. Each shard always shows its face (it turns against the ring); the shards are ROOMS's painted ice crystals
        (px_ring_shard1-9.webp), a pale core glow sits in the middle, blue wisps and sparks lift off it.
     2. A chilling mist at the feet: cold fog rolling out from under the feet to both sides and lifting as it thins, on a soft pool of
        the aura's light, some of it behind the legs and a thinner layer in front.
     The card's stage clips just above the head, so with the Ring on, the figure stands a little smaller (88%, feet where they were)
     and the crown fits over it whole.
   - Silent Storm (px_storm) is cut by Cal. It is Chapter 3's prize and no one can reach Chapter 3 before February 2027; its
     replacement is being designed (a big animated cosmetic, Cal), so the chapter's data is untouched until then. */
htabCss("qb-v360-css",".v74spin{animation-duration:12s}.v74spin2{animation:v74rot 20s linear infinite}"
  /* headroom: the figure a little smaller with the crown on, feet where they were */
  +".pc-stage .pc-fig.v360on>img.calp{transform:scale(.88);transform-origin:50% 100%}"
  /* the mist */
  +".v360feet{position:absolute;pointer-events:none}.v360feet.bk{z-index:0}.v360feet.fr{z-index:2;opacity:.62}"
  +".v360feet .pool{position:absolute;left:18%;right:18%;top:30%;bottom:10%;border-radius:50%;background:radial-gradient(closest-side,rgba(215,245,255,.7),rgba(150,120,255,.4) 55%,transparent 100%);filter:blur(3px);animation:v360pool 5s ease-in-out infinite}"
  +".v360feet i{position:absolute;left:50%;bottom:8%;width:46%;height:56%;border-radius:50%;background:radial-gradient(closest-side,rgba(240,252,255,1),rgba(180,220,255,.7) 45%,rgba(140,170,255,.25) 75%,transparent 100%);filter:blur(4px);opacity:0;animation:v360mist 5s ease-out infinite}"
  +"@keyframes v360mist{0%{opacity:0;transform:translate(-50%,0) scale(.35,.3)}18%{opacity:.9}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),var(--dy)) scale(1.5,1.05)}}"
  +"@keyframes v360pool{0%,100%{opacity:.75;transform:scale(.95)}50%{opacity:1;transform:scale(1.05)}}"
  /* the crown: wrapper (glow) > stage (perspective) > tilt > ring (turns) > shard (breathes) > face (turns back) */
  +".v360crown{position:absolute;z-index:2;pointer-events:none;font-size:6px;filter:drop-shadow(0 0 2px rgba(235,250,255,1)) drop-shadow(0 0 7px rgba(120,190,255,.95)) drop-shadow(0 0 16px rgba(90,140,255,.6))}"
  +".v360crown .cs{position:absolute;inset:0;perspective:28em;perspective-origin:50% 0}"
  +".v360crown .ct{position:absolute;left:50%;top:62%;width:0;height:0;transform-style:preserve-3d;transform:rotateX(-14deg)}"
  +".v360crown .cr{position:absolute;transform-style:preserve-3d;animation:v360spin 14s linear infinite}"
  +".v360crown .sh{position:absolute;transform-style:preserve-3d;animation:v360br 5s ease-in-out infinite}"
  +".v360crown .sf{position:absolute;left:-.75em;bottom:0;width:1.5em;height:var(--h);transform-origin:50% 100%;animation:v360face 14s linear infinite}"
  +".v360crown .sf img{position:absolute;left:50%;bottom:0;height:100%;width:auto;max-width:none;transform:translateX(-50%) rotate(var(--lean));transform-origin:50% 100%}.v360crown .sf svg{display:block;width:100%;height:100%;overflow:visible;transform:rotate(var(--lean))}"
  +".v360crown .core{position:absolute;left:30%;right:30%;top:42%;height:34%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(150,215,255,.55) 50%,transparent 100%);filter:blur(2px);animation:v360pool 5s ease-in-out infinite}"
  +".v360crown b{position:absolute;bottom:30%;width:2px;height:2px;border-radius:50%;background:#eafaff;box-shadow:0 0 4px 1px rgba(140,200,255,.9);opacity:0;animation:v360spark 2.6s ease-out infinite}"
  +".v360crown .wp{position:absolute;bottom:34%;width:14%;height:70%;border-radius:50% 50% 40% 40%;background:linear-gradient(to top,rgba(120,180,255,.75),rgba(170,225,255,.45) 50%,transparent);filter:blur(3px);transform-origin:50% 100%;opacity:0;animation:v360wisp 3.4s ease-in-out infinite}"
  +"@keyframes v360wisp{0%{opacity:0;transform:scale(.5,.3) translateY(0)}35%{opacity:.85}100%{opacity:0;transform:scale(.9,1.15) translateY(-18%) skewX(8deg)}}"
  +"@keyframes v360spin{from{transform:rotateY(0)}to{transform:rotateY(-360deg)}}"
  +"@keyframes v360face{from{transform:rotateY(calc(-1 * var(--a)))}to{transform:rotateY(calc(360deg - var(--a)))}}"
  +"@keyframes v360br{0%,100%{transform:rotateY(var(--a)) translateZ(2.7em)}50%{transform:rotateY(var(--a)) translateZ(3.9em)}}"
  +"@keyframes v360spark{0%{opacity:0;transform:translateY(0)}25%{opacity:1}100%{opacity:0;transform:translateY(-3.2em)}}"
  /* the chest */
  +".v360showc{position:absolute;left:29%;width:42%;height:30%;top:0;z-index:2}.v360showf{position:absolute;left:14%;width:72%;top:50%;height:26%}"
  +"@media (prefers-reduced-motion:reduce){.v360feet .pool,.v360feet i,.v360crown .cr,.v360crown .sh,.v360crown .sf,.v360crown .core,.v360crown b,.v360crown .wp{animation:none}.v360feet i:nth-of-type(-n+3){opacity:.5;transform:translate(-50%,0) scale(1.1,.8)}.v360crown .sh{transform:rotateY(var(--a)) translateZ(3.3em)}.v360crown .sf{transform:rotateY(calc(-1 * var(--a)))}.v360crown b{display:none}}");
var V360N=13;
/* ROOMS's painted shards (art/app/px_ring_shard1-9.webp, 3113635e); the drawn shard if one is missing */
function v360Art(n){try{var D=window.QBLoft&&QBLoft.data;return (window.QBART&&QBART[n])||(D&&D.arthash&&D.arthash[n]?D.loft.artBase+n+"?h="+D.arthash[n]:null)}catch(e){return null}}
function v360Shard(){return '<svg viewBox="0 0 20 60" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="v360i" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#d6f3ff"/><stop offset=".75" stop-color="#8fc8ff"/><stop offset="1" stop-color="#4b7fe0"/></linearGradient></defs>'
  +'<path d="M10 0 L17 15 L15 51 L10 60 L5 51 L3 15 Z" fill="url(#v360i)" fill-opacity=".88" stroke="#f2fbff" stroke-width=".7"/>'
  +'<path d="M10 0 L10 60 M3 15 L10 23 L17 15 M5 51 L10 44 L15 51" fill="none" stroke="#ffffff" stroke-width=".5" opacity=".7"/></svg>'}
function v360Crown(){var h='<span class="core"></span><span class="cs"><span class="ct"><span class="cr">';
  for(var i=0;i<V360N;i++){var a=(i*360/V360N).toFixed(1),tall=[4.6,3.2,3.9,2.8,4.3,3.4,5,3,4.1,2.9,3.7,3.1,4.4][i%13],lean=((i*37)%11-5)*1.6;
    var pu=v360Art("px_ring_shard"+(i%9+1)+".webp");
    h+='<span class="sh" style="--a:'+a+'deg"><span class="sf" style="--a:'+a+'deg;--h:'+tall+'em;--lean:'+lean.toFixed(1)+'deg">'+(pu?'<img src="'+esc(pu)+'" alt="" draggable="false">':v360Shard())+'</span></span>'}
  h+='</span></span></span>';for(var w=0;w<5;w++)h+='<i class="wp" style="left:'+(22+w*12)+'%;animation-delay:-'+(w*.68).toFixed(2)+'s"></i>';for(var k=0;k<7;k++)h+='<b style="left:'+(30+k*6.5)+'%;animation-delay:-'+(k*.37).toFixed(2)+'s"></b>';return h}
function v360Feet(){var h='<span class="pool"></span>';for(var i=0;i<10;i++){var side=i%2?1:-1,dx=side*(38+(i*13)%30),dy=-(8+(i*7)%22);
    h+='<i style="--dx:'+dx+'%;--dy:'+dy+'%;animation-delay:-'+(i*.5).toFixed(2)+'s"></i>'}return h}
var v360Wear=v74Wear;v74Wear=function(h,fx){h=v360Wear.apply(this,arguments);if(fx!=="px_ring")return h;
  return h.replace(/<span class="fsh-fig pc-fig v76on" data-fx="px_ring">/,'<span class="fsh-fig pc-fig v76on v360on" data-fx="px_ring"><span class="v360feet bk" aria-hidden="true">'+v360Feet()+'</span><span class="v360feet fr" aria-hidden="true">'+v360Feet()+'</span><span class="v360crown" aria-hidden="true">'+v360Crown()+'</span>')};
/* placed on the drawn figure, in the card's own pixels (the card may be scaled, 29zz_v356.js) */
function v360Place(im){try{var f=im.closest(".pc-fig.v76on");if(!f)return;var c=f.querySelector(".v360crown"),fts=f.querySelectorAll(".v360feet");if(!c&&!fts.length)return;
    var R=im.getBoundingClientRect(),F=f.getBoundingClientRect();if(R.height<10||!f.offsetWidth)return;var b=v64Box(im);if(!b)return;
    var s=F.width/f.offsetWidth||1,L=(R.left-F.left)/s,T=(R.top-F.top)/s,W=R.width/s,H=R.height/s,w=(b[2]-b[0])*W,cx=L+(b[0]+b[2])/2*W,top=T+b[1]*H,bot=T+b[3]*H;
    /* the crown: its shards stand on a line at 62% of its box, which floats a little over the hair; if the stage would clip it
       (QA crown360), it settles lower, and only then gets smaller */
    if(c){var cw=Math.max(20,w*.7),ch=cw*.66,st=f.closest(".pc-stage")||f,lim=(st.getBoundingClientRect().top-F.top)/s+2,y=top-ch*.7;
      if(y<lim){y=Math.max(lim,top-ch*.58);if(y>top-ch*.58+.5){}if(lim>top-ch*.58){ch=Math.max(12,(top-lim)/.58);cw=ch/.6;y=top-ch*.58}}
      c.style.width=cw.toFixed(1)+"px";c.style.height=ch.toFixed(1)+"px";c.style.fontSize=(cw/10).toFixed(2)+"px";c.style.left=(cx-cw/2).toFixed(1)+"px";c.style.top=y.toFixed(1)+"px"}
    var fw=Math.max(40,w*1.7),fh=fw*.42;[].forEach.call(fts,function(ft){ft.style.width=fw.toFixed(1)+"px";ft.style.height=fh.toFixed(1)+"px";ft.style.left=(cx-fw/2).toFixed(1)+"px";ft.style.top=(bot-fh*.78).toFixed(1)+"px"})}catch(e){}}
var v360P=v76Place;v76Place=function(im){var r=v360P.apply(this,arguments);v360Place(im);return r};
var v360Stage=v74Stage;v74Stage=function(id){var h=v360Stage.apply(this,arguments);if(id!=="px_ring")return h;
  return h.replace(/<\/span>$/,'<span class="v360feet v360showf" aria-hidden="true">'+v360Feet()+'</span><span class="v360crown v360showc" aria-hidden="true">'+v360Crown()+'</span></span>')};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV360={crown:v360Crown,place:function(){[].forEach.call(document.querySelectorAll(".pc-fig.v76on img.calp"),v76Place)}};
/* the chest's line says what the Ring now gives (shown only once the chest is open) */
try{V74PRIZE.forEach(function(p){if(p.id==="px_ring")p.line="A crown of ice shards that breathes over your head, an aura that rises off you, and a cold mist at your feet."})}catch(e){}
