/* ---------- Cal 2026-12-07: Chapter 3 is the Demon Gate, its prize the Monarch Earrings ----------
   Cal: "Earrings and i want it to be dark themed like [a manhwa hero]'s purple and black aura. Monarch Earrings. The quest could be a
   mysterious demon gate opened up in the middle of town that is drawing you in. You start climbing the tower and it requires 100 tasks
   to complete." Then, on the aura (to ROOMS): "i want the black smoke/flames near his feet. The aura around him should ebb and flow, and
   the demonic eyes should all be in his shadow on the bottom near his feet". Story beats and letters as drafted: "Yes".
   - Chapter 3 (CH[2]) replaces The Storm Over the Tower (Silent Storm, px_storm, cut by Cal 12-07 as tacky; nobody could reach it before
     February 2027). Its goal is 100 tasks (29zz_v368.js V368GOAL, one setting; Cal may raise it). Ten floor beats live in 29zz_v368.js.
   - The prize px_monarch, worn on the player card like the other chapter prizes:
     * around the figure, a purple-black haze that ebbs and flows (swells and settles every few seconds), never rising;
     * at the feet, a dark shadow pool; a low ring of black flame lies on the floor around it (ROOMS px_mon_ring), with eight flame licks
       on its rim (px_mon_lick1-8) swelling and receding out of step like a tide, four behind the figure and four in front;
     * inside the shadow, pairs of blue eyes (px_mon_eye1-12) open, hold and close at their own times, as if waiting to be called.
     CSS only, no video. Reduced motion: still, with a few eyes open.
   - The earrings themselves (ROOMS's Earring B, the ear piece) are a worn item that comes with the chest once ROOMS's wear-test passes
     QA; until then the prize is the aura.
   - Real-world lean: docs/REFERENCES.md (the look of a manhwa hero's shadow aura). No names or logos from it in the game. */
(function(){try{var i=-1;CH.forEach(function(c,k){if(c.n===3)i=k});var c3={n:3,title:"The Demon Gate",from:"M.",prize:"px_monarch",goal:100,texts:[
    {body:'<p>Something has opened in the town square. A tall black rip in the air, edged in purple, humming low enough that you feel it in your teeth.</p><p>People walk the long way around it now. You keep finding yourself standing in front of it.</p><p>There&rsquo;s a tower on the other side. Somebody has to climb it.</p><p>&mdash; M.</p>',
     found:'<p>At the top of the tower there was a throne, and nothing on it but a small black case. It&rsquo;s cold to the touch, and it&rsquo;s yours.</p>'},
    {body:'<p>Nobody reached the top last month.</p><p>The gate is still there, and it&rsquo;s wider. At night you can hear something on the other side, climbing down.</p><p>Go up before it gets here.</p><p>&mdash; M.</p>',
     found:'<p>Whatever was climbing down met you halfway and stepped aside. At the top, on the arm of the throne, a small black case was waiting.</p>'},
    {body:'<p>The gate&rsquo;s shadow covers half the square now, even at noon. Pigeons won&rsquo;t land in it.</p><p>Somebody has to go up while there&rsquo;s still a square left.</p><p>&mdash; M.</p>',
     found:'<p>The higher you climbed, the quieter the tower got. At the top, a small black case sat on the throne&rsquo;s arm, as if it had been left for you.</p>'}]};
    if(i>=0)CH[i]=c3;else CH.push(c3);
    for(var j=V74PRIZE.length-1;j>=0;j--)if(V74PRIZE[j].id==="px_storm"||V74PRIZE[j].id==="px_monarch")V74PRIZE.splice(j,1);
    V74PRIZE.push({id:"px_monarch",name:"Monarch Earrings",line:"A purple-black aura that ebbs around you, black flame at your feet, and eyes waiting in your shadow."})}catch(e){}})();
/* art */
function v370Art(n){try{var D=window.QBLoft&&QBLoft.data;return (window.QBART&&QBART[n])||(D&&D.arthash&&D.arthash[n]?D.loft.artBase+n+"?h="+D.arthash[n]:null)}catch(e){return null}}
/* the rim of the floor ellipse: licks at these angles (degrees, 0 = right, 90 = front), back ones are behind the figure */
var V370LICK=[200,240,300,340,20,65,115,160],V370EYE=[[-.62,-.1],[.6,-.16],[-.38,.32],[.4,.3],[-.78,.12],[.78,.1],[-.2,.55],[.22,.56],[-.52,-.38],[.5,-.36],[0,.7],[-.86,-.12]];
function v370Floor(back){var h="",ring=v370Art("px_mon_ring.webp");
  if(back){h+='<span class="shd"></span>';
    V370EYE.forEach(function(p,i){var u=v370Art("px_mon_eye"+(i+1)+".webp");h+='<span class="eye'+(u?'':' eye0')+'" style="left:'+(50+p[0]*36).toFixed(1)+'%;top:'+(52+p[1]*30).toFixed(1)+'%;animation-delay:-'+((i*1.37)%7).toFixed(2)+'s;animation-duration:'+(6+(i%4)*.9).toFixed(1)+'s">'+(u?'<img src="'+esc(u)+'" alt="">':'<i></i><i></i>')+'</span>'});
    h+=ring?'<img class="ring" src="'+esc(ring)+'" alt="">':'<span class="ring ring0"></span>'}
  V370LICK.forEach(function(a,i){var front=Math.sin(a*Math.PI/180)>0;if(front===back)return;var u=v370Art("px_mon_lick"+(i+1)+".webp");if(!u)return;
    var x=50+Math.cos(a*Math.PI/180)*44,y=50+Math.sin(a*Math.PI/180)*34;
    h+='<img class="lick" src="'+esc(u)+'" alt="" style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%;animation-delay:-'+(i*.61).toFixed(2)+'s;animation-duration:'+(4.2+(i%3)*.5).toFixed(1)+'s">'});
  return h}
function v370Aura(){return '<span class="v76aura v370aura" aria-hidden="true"><i class="m1"></i><i class="m2"></i></span>'}
var v370Wear=v74Wear;v74Wear=function(h,fx){if(fx!=="px_monarch")return v370Wear.apply(this,arguments);
  return h.replace('<span class="fsh-fig pc-fig">','<span class="fsh-fig pc-fig v76on v370on" data-fx="px_monarch">'+v370Aura()+'<span class="v370floor bk" aria-hidden="true">'+v370Floor(true)+'</span><span class="v370floor fr" aria-hidden="true">'+v370Floor(false)+'</span>')};
/* the floor sits on the drawn figure's feet, in the card's own pixels */
function v370Place(im){try{var f=im.closest(".pc-fig.v370on");if(!f)return;var fl=f.querySelectorAll(".v370floor");if(!fl.length)return;
    var R=im.getBoundingClientRect(),F=f.getBoundingClientRect();if(R.height<10||!f.offsetWidth)return;var b=v64Box(im);if(!b)return;
    var s=F.width/f.offsetWidth||1,L=(R.left-F.left)/s,T=(R.top-F.top)/s,W=R.width/s,H=R.height/s,w=(b[2]-b[0])*W,cx=L+(b[0]+b[2])/2*W,bot=T+b[3]*H;
    var fw=Math.max(48,w*2),fh=fw*.378,dn=fh*.4,room=v370Room(f,s,F,bot);
    /* never cut by the picture's edge (Cal rule 20): the front of the ring fits above the clip, shrinking a little and riding up if it must */
    if(room!=null&&dn>room){var nw=Math.max(Math.max(48,w*1.5),(room/.4)/.378);if(nw<fw){fw=nw;fh=fw*.378}dn=Math.min(fh*.4,Math.max(0,room))}
    [].forEach.call(fl,function(x){x.style.width=fw.toFixed(1)+"px";x.style.height=fh.toFixed(1)+"px";x.style.left=(cx-fw/2).toFixed(1)+"px";x.style.top=(bot-fh+dn).toFixed(1)+"px";x.style.fontSize=(fw/20).toFixed(2)+"px"})}catch(e){}}
/* room below the feet line before the nearest box that clips the figure, in the figure's own px (null: nothing clips) */
function v370Room(f,s,F,bot){try{var e=f;for(var i=0;i<6&&e;i++,e=e.parentElement){var o=getComputedStyle(e);if(o.overflow!=="visible"||o.overflowY!=="visible"){var C=e.getBoundingClientRect();return (C.bottom-F.top)/s-bot-2}}}catch(x){}return null}
var v370P=v76Place;v76Place=function(im){var r=v370P.apply(this,arguments);v370Place(im);return r};
/* the chest: the floor on its own, and two dark gem drops */
var v370Stage=v74Stage;v74Stage=function(id){if(id!=="px_monarch")return v370Stage.apply(this,arguments);
  return '<span class="v76show v370show"><span class="v370floor bk v370showf" aria-hidden="true">'+v370Floor(true)+'</span>'
    +'<svg class="v370gems" viewBox="0 0 100 60" aria-hidden="true"><defs><radialGradient id="v370g" cx=".4" cy=".35"><stop offset="0" stop-color="#d9b8ff"/><stop offset=".45" stop-color="#6a2bd6"/><stop offset="1" stop-color="#12061f"/></radialGradient></defs>'
    +'<g><circle cx="36" cy="10" r="2.6" fill="#2a1840"/><path d="M36 13 L36 20" stroke="#3a2458" stroke-width="1.2"/><path d="M36 20 L43 33 L36 52 L29 33Z" fill="url(#v370g)" stroke="#b58cff" stroke-width=".8"/></g>'
    +'<g><circle cx="64" cy="10" r="2.6" fill="#2a1840"/><path d="M64 13 L64 20" stroke="#3a2458" stroke-width="1.2"/><path d="M64 20 L71 33 L64 52 L57 33Z" fill="url(#v370g)" stroke="#b58cff" stroke-width=".8"/></g></svg>'
    +'<span class="v370floor fr v370showf" aria-hidden="true">'+v370Floor(false)+'</span></span>'};
htabCss("qb-v370-css",
  /* the haze around the figure (masked to it by 29zz_v176.js v76Place): it swells and settles, it never rises */
  ".v370aura .m1{background:radial-gradient(closest-side,rgba(18,4,32,.95),rgba(40,8,70,.8));filter:blur(5px);opacity:.85;animation:v370ebb 4.6s ease-in-out infinite}"
  +".v370aura .m2{background:radial-gradient(closest-side,rgba(168,92,255,.95),rgba(98,30,190,.6));filter:blur(9px);mix-blend-mode:screen;opacity:.55;animation:v370ebb2 4.6s ease-in-out infinite}"
  +"@keyframes v370ebb{0%,100%{transform:scale(1.03);opacity:.7}50%{transform:scale(1.1,1.08);opacity:.95}}"
  +"@keyframes v370ebb2{0%,100%{transform:scale(1.02);opacity:.35}50%{transform:scale(1.13,1.1);opacity:.75}}"
  /* the floor */
  +".v370floor{position:absolute;pointer-events:none;z-index:0}.v370floor.fr{z-index:2}"
  +".v370floor .shd{position:absolute;left:8%;right:8%;top:14%;bottom:6%;border-radius:50%;background:radial-gradient(closest-side,rgba(2,0,6,.96) 55%,rgba(20,4,36,.75) 80%,transparent);animation:v370pool 4.6s ease-in-out infinite}"
  +"@keyframes v370pool{0%,100%{transform:scale(1)}50%{transform:scale(1.05,1.08)}}"
  +".v370floor .ring{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;animation:v370ring 4.6s ease-in-out infinite;transform-origin:50% 60%}"
  +".v370floor .ring0{border-radius:50%;box-shadow:0 0 0 .25em rgba(10,0,18,.9),0 0 .9em .3em rgba(120,50,220,.5)}"
  +"@keyframes v370ring{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.07,1.1);opacity:1}}"
  +".v370floor .lick{position:absolute;width:5.2em;height:auto;transform:translate(-50%,-92%) scale(.85,.7);transform-origin:50% 100%;opacity:.75;animation:v370lick 4.6s ease-in-out infinite alternate}"
  +"@keyframes v370lick{0%{transform:translate(-50%,-92%) scale(.8,.6);opacity:.6}100%{transform:translate(-50%,-92%) scale(1.08,1.25);opacity:1}}"
  +".v370floor .eye{position:absolute;width:2.2em;transform:translate(-50%,-50%);opacity:0;animation:v370eye 6s ease-in-out infinite}.v370floor .eye img{display:block;width:100%;height:auto}"
  +".v370floor .eye0{display:flex;gap:.35em;justify-content:center}.v370floor .eye0 i{width:.45em;height:.22em;border-radius:50%;background:#7fdcff;box-shadow:0 0 .4em #3fb8ff}"
  +"@keyframes v370eye{0%,22%{opacity:0;transform:translate(-50%,-50%) scaleY(.1)}30%,62%{opacity:1;transform:translate(-50%,-50%) scaleY(1)}66%{transform:translate(-50%,-50%) scaleY(.15)}70%{transform:translate(-50%,-50%) scaleY(1)}84%,100%{opacity:0;transform:translate(-50%,-50%) scaleY(.1)}}"
  /* the chest */
  +".v370show{position:relative;display:block;width:100%;height:100%}.v370show .v370showf{left:5%;width:90%;height:38%;bottom:6%;top:auto;font-size:.9em}.v370gems{position:absolute;left:25%;width:50%;top:8%;filter:drop-shadow(0 0 8px rgba(150,80,255,.7))}"
  +"@media (prefers-reduced-motion:reduce){.v370aura i,.v370floor .shd,.v370floor .ring,.v370floor .lick{animation:none!important}.v370floor .eye{animation:none!important;opacity:0}.v370floor .eye:nth-of-type(3n+1){opacity:.9}}"
  +"html.qb-lowmo .v370aura i,html.qb-lowmo .v370floor .shd,html.qb-lowmo .v370floor .ring,html.qb-lowmo .v370floor .lick{animation:none!important}html.qb-lowmo .v370floor .eye{animation:none!important;opacity:0}html.qb-lowmo .v370floor .eye:nth-of-type(3n+1){opacity:.9}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV370={floor:v370Floor,place:function(){[].forEach.call(document.querySelectorAll(".pc-fig.v370on img.calp"),v76Place)},ch:function(){return CH.filter(function(c){return c.n===3})[0]}};
/* QA 52b434bb LOW: the px_mon_lick flames ended in a flat cut that read as a straight line; their lowest fifth fades out */
htabCss("qb-v370b-css",".lick{-webkit-mask-image:linear-gradient(to top,transparent 0,#000 24%);mask-image:linear-gradient(to top,transparent 0,#000 24%)}");
