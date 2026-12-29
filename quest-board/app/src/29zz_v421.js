/* ---------- Cal 2026-12-29: tabs answer the first tap, and the Loft opens fast ----------
   Cal: "Currently it is taking a long time to load the Loft tab or switch between other tabs. Sometimes i need to click twice in order to
   toggle to the other tab. Please fix this and allow for seamless switching and faster response times."
   Measured in Safari's engine and Chrome's (rigtest/lead/tabs421.js, loft421.js):
   1. The lost tap. Every redraw replaces the whole page, tab bar included. A redraw that landed while the finger (or mouse) was down took
      the pressed button away, and the browser then sends no click. A tab now lights up as it is pressed and opens when the finger lifts,
      whether or not the button was replaced. Any other button replaced mid-press by an identical one is pressed for you as well.
   2. The holiday lights on a building twinkled inside the building's one big picture, so Safari repainted every room for every frame
      (about 10 frames a second on a fast Mac, slower on a phone), and a tab tap waited its turn. In the building view the twinkle is now a
      small layer of its own over the picture. The snow falls by moving, not by being laid out again each frame.
   3. The rooms' ambient light was painted through masks of 10,000 x 8,000 (20_loft.js lfRoomLight): see there. */
/* ---- 1: the tab bar ---- */
var V421={slop:28,p:null,at:-1e9,saved:0};
function v421Nav(t){var b=t&&t.closest&&t.closest('.nav button[data-act="nav"]');return b||null}
function v421Lit(v){try{var B=document.querySelectorAll('.nav button[data-act="nav"]'),h=null;[].forEach.call(B,function(b){if(b.dataset.v===v&&!b.classList.contains("lk"))h=b});if(!h)return;
    [].forEach.call(B,function(b){b.classList.toggle("on",b===h)})}catch(e){}}
function v421Unlit(){try{v421Lit(typeof NAVHIDE!=="undefined"&&NAVHIDE[view]&&!document.querySelector('.nav button[data-v="'+view+'"]')?"board":view)}catch(e){}}
function v421Go(v){var b=document.querySelector('.nav button[data-act="nav"][data-v="'+v+'"]');if(!b)return;V421.at=performance.now();b.click()}
function v421Near(p,x,y){return Math.abs(x-p.x)<=V421.slop&&Math.abs(y-p.y)<=V421.slop}
document.addEventListener("touchstart",function(e){var b=v421Nav(e.target);if(!b||e.touches.length!==1){if(V421.p){V421.p=null;v421Unlit()}return}
  var c=e.touches[0],p=V421.p={v:b.dataset.v,x:c.clientX,y:c.clientY},el=e.target;v421Lit(p.v);
  /* on the touched element itself: it still hears its own touch end after a redraw has taken it off the page */
  var end=function(ev){el.removeEventListener("touchend",end);el.removeEventListener("touchcancel",end);if(V421.p!==p)return;V421.p=null;var q=ev.changedTouches&&ev.changedTouches[0];
    if(ev.type!=="touchend"||!q||!v421Near(p,q.clientX,q.clientY)){v421Unlit();return}
    if(ev.cancelable)ev.preventDefault();v421Go(p.v)};
  el.addEventListener("touchend",end,{passive:false});el.addEventListener("touchcancel",end)},{capture:true,passive:true});
document.addEventListener("pointerdown",function(e){if(e.pointerType==="touch"||e.button!==0)return;var b=v421Nav(e.target);if(!b)return;var p=V421.p={v:b.dataset.v,x:e.clientX,y:e.clientY};v421Lit(p.v);
  var up=function(ev){window.removeEventListener("pointerup",up,true);window.removeEventListener("pointercancel",up,true);if(V421.p!==p)return;V421.p=null;
    if(ev.type!=="pointerup"||!v421Near(p,ev.clientX,ev.clientY)){v421Unlit();return}v421Go(p.v)};
  window.addEventListener("pointerup",up,true);window.addEventListener("pointercancel",up,true)},true);
/* the browser's own click for the same press, where one still comes */
window.addEventListener("click",function(e){if(e.isTrusted&&e.detail!==0&&performance.now()-V421.at<450&&e.target&&e.target.closest&&e.target.closest(".nav")){e.preventDefault();e.stopImmediatePropagation()}},true);
/* ---- any other button replaced mid-press by an identical one ---- */
var V421B=null,V421CL=-1e9;
window.addEventListener("click",function(e){if(e.isTrusted)V421CL=performance.now()},true);
function v421Find(q){var el=document.elementFromPoint(q.x,q.y),b=el&&el.closest&&el.closest("button,[data-act]");return b&&!b.disabled&&v88Sel(b)===q.sel&&b.textContent===q.txt?b:null}
function v421Lift(q,x,y){if(q.el.isConnected||!v421Near(q,x,y))return;var t=performance.now();
  setTimeout(function(){if(V421CL>=t-30)return;var b=v421Find(q);if(b){V421.saved++;b.click()}},90)}
function v421Hold(t,x,y){var b=t&&t.closest&&t.closest("button,[data-act]");if(!b||v421Nav(b)||b.disabled||(t.closest("input,textarea,select,label")))return null;var s=v88Sel(b);
  return s===b.tagName.toLowerCase()&&!b.textContent?null:{el:b,sel:s,txt:b.textContent,x:x,y:y}}
document.addEventListener("touchstart",function(e){if(e.touches.length!==1)return;var c=e.touches[0],el=e.target,q=v421Hold(el,c.clientX,c.clientY);if(!q)return;
  var end=function(ev){el.removeEventListener("touchend",end);el.removeEventListener("touchcancel",end);var z=ev.changedTouches&&ev.changedTouches[0];if(ev.type==="touchend"&&z)v421Lift(q,z.clientX,z.clientY)};
  el.addEventListener("touchend",end,{passive:true});el.addEventListener("touchcancel",end)},{capture:true,passive:true});
document.addEventListener("pointerdown",function(e){V421B=e.pointerType!=="touch"&&e.button===0?v421Hold(e.target,e.clientX,e.clientY):null},true);
window.addEventListener("pointerup",function(e){var q=V421B;V421B=null;if(q&&e.pointerType!=="touch")v421Lift(q,e.clientX,e.clientY)},true);
/* ---- 2: the building's holiday lights, on their own small layer ---- */
/* a bulb a room stands in front of stays lit and still in the picture; only the ones in the open get a twinkling twin on top */
function v421Hex(){var out=[],seen={};[].forEach.call(document.querySelectorAll('#lfw [clip-path*="lfhx"]'),function(g){try{var id=(/#([^)"]+)/.exec(g.getAttribute("clip-path"))||[])[1],pg=id&&!seen[id]&&document.getElementById(id);if(!pg)return;seen[id]=1;
    /* the outline is in the coordinates of the piece it cuts */
    var m=g.getScreenCTM(),P=(pg.querySelector("polygon").getAttribute("points")||"").trim().split(/\s+/).map(function(s){var a=s.split(",");return [a[0]*m.a+a[1]*m.c+m.e,a[0]*m.b+a[1]*m.d+m.f]});if(P.length<3)return;out.push(P);
    /* a painted room (the Lair, the Closet) can stand taller than its outline: the outline again, raised to the top of its widest picture */
    var xs=P.map(function(q){return q[0]}),w=Math.max.apply(0,xs)-Math.min.apply(0,xs),top=Math.min.apply(0,P.map(function(q){return q[1]})),t=top,R=g.closest(".lfroom");
    if(R)[].forEach.call(R.querySelectorAll("image"),function(im){var r=im.getBoundingClientRect();if(r.width>w*.7&&r.width<w*1.6&&r.top<t)t=r.top});
    if(top-t>1)out.push(P.map(function(q){return [q[0],q[1]-(top-t)]}))}catch(e){}});return out}
function v421In(P,x,y){for(var i=0,j=P.length-1,r=false;i<P.length;j=i++){if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])r=!r}return r}
function v421Bulbs(){var c=document.getElementById("lfwrap"),svg=document.getElementById("lfsvg");if(!c||!svg)return;var old=document.getElementById("v421b");if(old)old.remove();
  c.classList.toggle("v421in",LFBSEL!=null);if(LFBSEL==null||typeof v75Xmas!=="function"||!v75Xmas())return;
  var W=c.getBoundingClientRect(),H=v421Hex(),B=[],x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  [].forEach.call(svg.querySelectorAll(".v75bulb"),function(b){var r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,q=r.width/2+1;b.classList.remove("v421t");
    if(!r.width||x<W.left||x>W.right||y<W.top||y>W.bottom)return;if(H.some(function(P){return v421In(P,x,y)||v421In(P,x-q,y+q)||v421In(P,x+q,y+q)}))return;
    b.classList.add("v421t");x-=W.left;y-=W.top;B.push([x,y,r.width,b.getAttribute("fill"),b.style.animationDelay||"0s"]);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)});
  if(!B.length)return;var G={};B.forEach(function(b){(G[b[4]]=G[b[4]]||[]).push(b)});x0-=8;y0-=8;
  var d=document.createElement("div");d.id="v421b";d.setAttribute("aria-hidden","true");d.style.cssText="left:"+x0.toFixed(1)+"px;top:"+y0.toFixed(1)+"px;width:"+(x1-x0+8).toFixed(1)+"px;height:"+(y1-y0+8).toFixed(1)+"px";
  d.innerHTML=Object.keys(G).map(function(k){return '<div style="animation-delay:'+k+'">'+G[k].map(function(b){return '<i style="left:'+(b[0]-x0-b[2]/2).toFixed(1)+'px;top:'+(b[1]-y0-b[2]/2).toFixed(1)+'px;width:'+b[2].toFixed(1)+'px;height:'+b[2].toFixed(1)+'px;background:'+b[3]+'"></i>'}).join("")+'</div>'}).join("");
  svg.parentNode.insertBefore(d,svg.nextSibling)}
var V421Q=0;function v421Soon(){if(V421Q)return;V421Q=1;requestAnimationFrame(function(){V421Q=0;try{v421Bulbs()}catch(e){}})}
var v421Mount=lfMount;lfMount=function(){var c=document.getElementById("lfwrap");if(c&&LFBSEL!=null)c.classList.add("v421in");var r=v421Mount.apply(this,arguments);v421Soon();return r};
var v421Apply=lfApplyNow;lfApplyNow=function(){var r=v421Apply.apply(this,arguments);if(LFBSEL!=null)v421Soon();return r};
htabCss("qb-v421-css",".nav button{-webkit-tap-highlight-color:transparent}.lfwrap.v421in .v75bulb{animation:none}.lfwrap.v421in .v75bulb.v421t{opacity:.35}"
  +"#v421b{position:absolute;pointer-events:none}#v421b div{position:absolute;inset:0;animation:v421tw 1.6s ease-in-out infinite;will-change:opacity}#v421b i{position:absolute;border-radius:50%}#lfwrap.v353hold #v421b div{animation-play-state:paused}"
  +"@keyframes v421tw{0%,100%{opacity:1}50%{opacity:0}}@media (prefers-reduced-motion:reduce){#v421b div{animation:none}}"
  /* the snow, petals and leaves: the same fall and sway, by moving instead of by layout */
  +"@supports (translate:0 1cqh){.v75air{container-type:size}.v75air i{animation-name:v421fall,v421sway;will-change:transform}}"
  +"@keyframes v421fall{to{translate:0 calc(105cqh + 20px)}}@keyframes v421sway{from{transform:translateX(-14px) rotate(-30deg)}to{transform:translateX(14px) rotate(40deg)}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV421={st:V421,bulbs:v421Bulbs,hex:v421Hex,go:v421Go};
