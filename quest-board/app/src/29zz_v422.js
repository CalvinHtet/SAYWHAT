/* ---------- Cal 2026-12-29: the Lounge feels alive ----------
   Cal: "I want the characters to be doing their animation loops so the lounge feels alive", then, after one film with everybody on the same 10 s:
   "less symmetrical ... longer animations as well that all vary in time rather than a fixed 10 second loop because the entire lounge is going to end
   up looking like an animatronic lounge where everybody is a on a fixed timer. I want it to look alive."
   - Everybody has clips of their own (ui_lounge_v5_<id>_<clip>.mp4, no sound), made inside the approved picture (29zz_v389.js, rigtest/anim/
     lounge_loop.py). Every clip begins and ends on that ally's painted pose, so any clip can follow any other. Between two actions the ally
     just breathes for a while (clip "i"), each time for a different while; the actions come in a shuffled order and at slightly different
     speeds. So nobody keeps time with anybody, and the room never comes round to the same moment.
   - One canvas over the still, not eight films in the page: two or more visible videos drop Chromium to 30 frames a second, eight hidden ones
     drawn into one canvas keep 60. A new clip starts only when the last frame of the old one is on the canvas, so a change is never blank.
   - An ally's film holds the empty room and only them, and is drawn through a soft mask of where they ever move (ui_lounge_v5_<id>_m.webp). An
     ally who is not on the team, or is out on a crawl, is simply not drawn and has no still either: the empty room shows.
   - Vesper passes in front of Kit, Rafe in front of Nova. Their films carry a strip under the picture that says, frame by frame, how much of each
     pixel near the neighbour is really them; there the neighbour is drawn first and they go over it.
   - The still picture is on screen at once. Films are fetched one after another once the Lounge has been drawn (Vesper first), and each ally starts
     when theirs is in. Missing film, reduced motion, battery saver (29zz_v278.js), or a phone that refuses to play: the still stays.
   - Off screen, in another tab of the app and while the page is hidden everything stops; the films are let go a minute after leaving. */
/* r: the ally's box on the 1080 px canvas; n: where they pass a neighbour; c: [clip, seconds]; lounge_loop.py cast prints it */
var V5=/*V5*/{vesper:{r:[378,534,392,310],c:[["a",39.0]],n:[422,534,296,126]},rafe:{r:[736,428,222,150],c:[["sip",7.0],["i",6.21],["cigar",8.96],["coin",8.08]],n:[892,428,66,150]},pip:{r:[704,312,198,156],c:[["stir",10.0],["i",3.42],["plate",11.0],["chop",8.08]]},juno:{r:[156,310,150,154],c:[["shake",4.25],["i",4.71],["gem",9.0]]},nova:{r:[896,434,158,146],c:[["deck",5.0],["i",5.12],["fan",8.0]]},sable:{r:[50,446,170,254],c:[["sip",4.33],["i",4.21],["whistle",8.0],["smile",6.08]]},theo:{r:[100,540,260,212],c:[["read",10.0],["i",5.58],["twist",8.0]]},kit:{r:[428,292,312,364],c:[["record",10.0],["i",5.0],["story",14.0]]}}/*V5*/;
var V422N=1080,V422F={vesper:"kit",rafe:"nova"}; /* in front: behind */
var V422={c:null,x:null,who:{},file:{},io:null,see:false,free:0,ask:0,raf:0,beat:0,deny:false,on:false,load:0,key:""};
function v422Url(n){return typeof v355Url==="function"?v355Url(n):null}
function v422Rm(){return !!(typeof V213RM!=="undefined"&&V213RM)}
function v422In(){return v389Who().map(function(w){return w.id}).filter(function(id){return V5[id]&&V5[id].c.length&&v422Url("ui_lounge_v5_"+id+"_"+V5[id].c[0][0]+".mp4")&&v389Url("ui_lounge_v5_"+id+"_m.webp")})}
function v422Live(){return !!(V422.see&&!document.hidden&&V422.c&&V422.c.isConnected&&!v422Rm())}
function v422Cv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
/* ---- one ally ---- */
function v422Ally(id){var t=V5[id],v=document.createElement("video"),p={id:id,t:t,v:v,L:v422Cv(t.r[2],t.r[3]),m:new Image(),bag:[],last:"",idle:0,on:false,wait:0,due:0,cur:"",a:0,cb:0};
  v.muted=true;v.defaultMuted=true;v.playsInline=true;v.preload="auto";v.disablePictureInPicture=true;["muted","playsinline","webkit-playsinline","disablepictureinpicture","disableremoteplayback"].forEach(function(a){v.setAttribute(a,"")});
  p.x=p.L.getContext("2d");p.m.src=v389Url("ui_lounge_v5_"+id+"_m.webp");
  if(t.n){p.P=v422Cv(t.n[2],t.n[3]);p.I=v422Cv(t.n[2],t.n[3]);p.A=v422Cv(t.n[2],t.n[3])}
  v.addEventListener("ended",function(){if(!p.cur)return;v422Grab(p);p.cur="";v422Next(p)});
  v.addEventListener("playing",function(){v422Watch(p)});
  v.addEventListener("error",function(){if(!p.cur)return;var f=V422.file[p.id+"_"+p.cur];if(f)f.bad=1;p.cur="";v422Next(p)});
  return p}
function v422Watch(p){var v=p.v,go=function(){p.cb=0;if(!p.cur||V422.who[p.id]!==p)return;v422Grab(p);if(!v.paused&&!v.ended)v422Watch(p)};
  if(p.cb)return;if(v.requestVideoFrameCallback)p.cb=v.requestVideoFrameCallback(go);else p.cb=requestAnimationFrame(go)}
/* the film's frame, cut to its soft shape, into the ally's own layer */
function v422Grab(p){var v=p.v,r=p.t.r,n=p.t.n,x=p.x;if(v.readyState<2||!p.m.naturalWidth)return;
  try{x.globalCompositeOperation="copy";x.drawImage(v,0,0,r[2],r[3],0,0,r[2],r[3]);x.globalCompositeOperation="destination-in";x.drawImage(p.m,0,0);
    if(n){var P=p.P.getContext("2d"),I=p.I.getContext("2d"),A=p.A.getContext("2d"),w=n[2],h=n[3]; /* A first: Safari does not blend a film itself, only a canvas */
      A.globalCompositeOperation="copy";A.drawImage(v,0,r[3],w,h,0,0,w,h);P.globalCompositeOperation="copy";P.drawImage(v,n[0]-r[0],n[1]-r[1],w,h,0,0,w,h);P.globalCompositeOperation="multiply";P.drawImage(p.A,0,0);
      I.globalCompositeOperation="copy";I.fillStyle="#fff";I.fillRect(0,0,w,h);I.globalCompositeOperation="difference";I.drawImage(p.A,0,0)}
    if(!p.on){p.on=true;p.a=performance.now()}v422Dirty()}catch(e){}}
function v422Dirty(){if(!V422.raf)V422.raf=requestAnimationFrame(function(){V422.raf=0;v422Draw()})}
/* the painted room and the neighbour, for the place where somebody passes in front of them */
function v422Base(p){var n=p.t.n,j=V422F[p.id],who=v389Who().some(function(w){return w.id===j}),k=who?1:0;if(p.b&&p.bk===k)return p.b;
  if(!p.bi||p.bk!==k){p.bk=k;p.b=null;p.bi=[v389Url("ui_lounge_v3_room.webp")].concat(who?[v389Art(j)]:[]).map(function(u){var i=new Image();i.onload=v422Dirty;i.src=u;return i})}
  if(!p.bi.every(function(i){return i.complete&&i.naturalWidth}))return null;
  var c=v422Cv(n[2],n[3]),x=c.getContext("2d"),z=V422N/V389N,q=V389R[j];x.imageSmoothingQuality="high";x.translate(-n[0],-n[1]);x.drawImage(p.bi[0],0,0,V422N,V422N);if(who)x.drawImage(p.bi[1],q[0]*z,q[1]*z,q[2]*z,q[3]*z);p.bi=null;return p.b=c}
function v422Draw(){var x=V422.x;if(!x||!V422.c.isConnected)return;var W=V422.who,ids=Object.keys(W).filter(function(id){return W[id].on}),now=performance.now(),more=false,fade=function(p){var a=Math.min(1,(now-p.a)/400);if(a<1)more=true;return a};
  x.globalAlpha=1;x.globalCompositeOperation="source-over";x.clearRect(0,0,V422N,V422N);
  var F=ids.filter(function(id){return V422F[id]});F=F.filter(function(id){var p=W[id];if(!p.t.n)return true;var b=v422Base(p);if(b)x.drawImage(b,p.t.n[0],p.t.n[1]);return !!b});
  /* the one behind waits for the one in front: their film also shows what is behind that one's painted pose */
  ids.forEach(function(id){if(V422F[id]||Object.keys(V422F).some(function(f){return V422F[f]===id&&W[f]&&F.indexOf(f)<0}))return;var p=W[id];x.globalAlpha=fade(p);x.drawImage(p.L,p.t.r[0],p.t.r[1])});
  F.forEach(function(id){var p=W[id],n=p.t.n;x.globalAlpha=fade(p);x.globalCompositeOperation="source-over";x.drawImage(p.L,p.t.r[0],p.t.r[1]);
    if(n){x.globalCompositeOperation="multiply";x.drawImage(p.I,n[0],n[1]);x.globalCompositeOperation="lighter";x.drawImage(p.P,n[0],n[1])}});
  x.globalAlpha=1;x.globalCompositeOperation="source-over";if(more)v422Dirty()}
/* ---- who does what next ---- */
function v422Has(p,c){var f=V422.file[p.id+"_"+c];return f&&f.src&&!f.bad}
function v422Pick(p){var A=p.t.c.map(function(c){return c[0]}).filter(function(c){return c!=="i"}),ok=function(c){return v422Has(p,c)};
  if(!p.bag.some(ok)){p.bag=A.slice();for(var i=p.bag.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=p.bag[i];p.bag[i]=p.bag[j];p.bag[j]=t}}
  var L=p.bag.filter(ok),c=L[0];if(!c)return "";if(c===p.last&&L.length>1&&Math.random()<.7)c=L[1];p.bag.splice(p.bag.indexOf(c),1);return c}
function v422Next(p){clearTimeout(p.wait);p.wait=0;if(V422.who[p.id]!==p||p.cur)return;if(!v422Live()){p.due=1;return}p.due=0;
  var solo=p.t.c.length===1&&p.id==="vesper",c=""; /* Vesper's story runs on and on: it has its own beginning and end */
  if(!solo&&p.idle>0){p.idle--;if(v422Has(p,"i"))c="i";else{p.idle=0;p.wait=setTimeout(function(){v422Next(p)},900+Math.random()*3800);return}}
  if(!c){c=v422Pick(p);if(c){p.last=c;p.idle=1+Math.floor(Math.random()*3)}}
  if(!c){if(v422Has(p,"i"))c="i";else return} /* the loader calls again when the next film is in */
  p.cur=c;var v=p.v;try{v.src=V422.file[p.id+"_"+c].src;v.playbackRate=v.defaultPlaybackRate=p.id==="vesper"?1:.94+Math.random()*.12;v422Play(p)}catch(e){p.cur=""}}
function v422Play(p){try{var q=p.v.play();if(q&&q.catch)q.catch(function(e){if(e&&e.name==="NotAllowedError")V422.deny=true})}catch(e){}}
/* ---- the films, one after another ---- */
function v422Load(){if(V422.load||!V422.c)return;var W=Object.keys(V422.who).sort(function(a,b){return (b==="vesper")-(a==="vesper")}),want=[],deep=0;
  W.forEach(function(id){deep=Math.max(deep,V5[id].c.length)});for(var i=0;i<deep;i++)W.forEach(function(id){var c=V5[id].c[i];if(c&&!V422.file[id+"_"+c[0]])want.push([id,c[0]])});
  if(!want.length)return;var id=want[0][0],k=id+"_"+want[0][1],u=v422Url("ui_lounge_v5_"+k+".mp4"),f=V422.file[k]={src:"",bad:0},n=++V422.no||(V422.no=1);V422.load=n;
  var done=function(){if(V422.load!==n)return;V422.load=0;var p=V422.who[id];if(p&&!p.cur&&!p.wait)v422Next(p);v422Load()};if(!u){f.bad=1;return done()}
  /* whole and kept, so changing clips never waits for the network; where a page may not fetch its films, the player gets the address itself */
  fetch(u).then(function(r){if(!r.ok){f.bad=1;return null}return r.arrayBuffer()},function(){f.src=u;return null}).then(function(b){if(b&&V422.file[k]===f)f.src=URL.createObjectURL(new Blob([b],{type:"video/mp4"}))}).catch(function(){f.bad=1}).then(done)}
/* ---- on and off ---- */
function v422Go(){var live=v422Live();Object.keys(V422.who).forEach(function(id){var p=V422.who[id];try{if(live){if(p.cur){if(p.v.paused&&!p.v.ended)v422Play(p)}else if(p.due)v422Next(p)}else if(!p.v.paused)p.v.pause()}catch(e){}});
  if(live&&!V422.beat)V422.beat=setInterval(function(){if(!v422Live()){clearInterval(V422.beat);V422.beat=0;if(v422Rm())v422Sync(1);v422Go();return}if(!V422.deny)v422Go()},3000)}
function v422Rest(p){clearTimeout(p.wait);p.wait=0;p.cur="";p.on=false;p.due=1;p.bag=[];p.idle=p.id==="vesper"?0:Math.floor(Math.random()*3);try{p.v.pause()}catch(e){}}
function v422Kill(p){v422Rest(p);delete V422.who[p.id];try{p.v.removeAttribute("src");p.v.load()}catch(e){}}
function v422Drop(){clearTimeout(V422.free);clearInterval(V422.beat);V422.free=V422.beat=0;Object.keys(V422.who).forEach(function(id){v422Kill(V422.who[id])});
  Object.keys(V422.file).forEach(function(k){var s=V422.file[k].src;if(s.slice(0,5)==="blob:")URL.revokeObjectURL(s)});V422.file={};V422.load=0;try{if(V422.io)V422.io.disconnect();if(V422.c)V422.c.remove()}catch(e){}V422.c=V422.x=V422.io=null;V422.see=false}
function v422Make(){var c=v422Cv(V422N,V422N);c.className="v422";c.setAttribute("aria-hidden","true");V422.c=c;V422.x=c.getContext("2d");
  try{V422.io=new IntersectionObserver(function(es){V422.see=es[es.length-1].isIntersecting;v422Go()},{threshold:.05});V422.io.observe(c)}catch(e){V422.see=true}}
/* after a redraw: into the new room if there is one, else everybody back to their painted pose */
function v422Sync(kept){try{var room=document.querySelector(".v389room"),ids=room&&!v422Rm()?v422In():[];
    if(!ids.length){if(V422.c&&!V422.free){V422.c.remove();V422.see=false;Object.keys(V422.who).forEach(function(id){v422Rest(V422.who[id])});V422.x.clearRect(0,0,V422N,V422N);V422.free=setTimeout(v422Drop,60000)}return}
    clearTimeout(V422.free);V422.free=0;
    /* opening the tab: the page first, the films once the drawn Lounge has been on screen for a moment */
    if(!kept){if(!V422.ask)V422.ask=setTimeout(function(){V422.ask=0;if(!document.querySelector(".v389room"))return;if(!V422.c)v422Make();v422Sync(1)},V422.c?120:250);return}
    Object.keys(V422.who).forEach(function(id){if(ids.indexOf(id)<0)v422Kill(V422.who[id])});
    ids.forEach(function(id){if(!V422.who[id]){var p=V422.who[id]=v422Ally(id);v422Rest(p)}});
    if(V422.c.parentNode!==room)room.appendChild(V422.c);v422Draw();v422Load();v422Go()}catch(e){}}
var v422Ren=render;render=function(){var on=!!(V422.c&&V422.c.isConnected),r=v422Ren.apply(this,arguments);v422Sync(on);return r};
document.addEventListener("visibilitychange",v422Go);
/* refused (Low Power Mode): the still stays until the next touch, which may start them */
["pointerup","touchend"].forEach(function(t){document.addEventListener(t,function(){if(V422.deny){V422.deny=false;v422Go()}},true)});
htabCss("qb-v422-css",".v422{position:absolute;inset:0;z-index:1;display:block;width:100%;height:100%;pointer-events:none}"
  +".v389room .v389a{z-index:2}.v389room .v389a:active{background:radial-gradient(closest-side,rgba(255,232,190,.2),rgba(255,232,190,0))}.v389room .v210empty{z-index:3}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV422={st:V422,tab:V5,sync:v422Sync,drop:v422Drop,play:function(id,c){var p=V422.who[id];if(!p||!v422Has(p,c))return false;clearTimeout(p.wait);p.wait=0;p.cur="";p.v.pause();p.bag=[c];p.last="";p.idle=0;v422Next(p);return p.cur===c}};
