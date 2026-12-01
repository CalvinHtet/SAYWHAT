/* ---------- Cal 2026-12-01: pet auras move ----------
   Cal: "i would like auras and certain items that have the ability to be animated, to be animated so the character cards and the pets feel
   alive rather than a still photo", and (11-27) things must travel, not just flicker. ROOMS cut each redone aura into moving parts
   (art/app/ppcm_<id>.webp, data/pet_aura_parts.json, tools/aura_parts.py): ring auras keep their two still halves and add a row of riding
   sprites; the others have every element of the still as its own sprite with its home offset from the aura anchor.
   - Where: the pet shown big (the Pet Store's card and hero, the Closet's Pet tab, the player card: yours, posts, saved looks and other
     players'). A pet picture of at least 56 px wearing an aura with parts gets a canvas in its place: its sprite without the aura, the
     moving parts behind it and in front of it. The still picture stays underneath (see-through) and comes back the moment motion stops,
     so nothing doubles and nothing is lost. The crying pose's own frame loop and small pictures (pedestal, header, grid cards) stay still.
   - Coordinates: every part sits at anchor + at in frame pixels (aura_parts.py), the anchor being the frame's aura point that pzPlace
     uses, placed in the composite exactly as pzSprite places the still cells; the composite maps onto the picture's box (object-fit
     contain or plain size). Ring halves are the live still cells (they carry the glow ROOMS added after the cut), turned about the
     ring's ellipse centre; riding sprites go round that ellipse, behind the pet on its far half and in front on its near half. A homed
     sprite is drawn behind or in front of the pet as it is in the still (whichever still cell holds more of it).
   - Motion per aura (V306MODE, by ROOMS's notes): ring tilt (hoops), gyro (crossed rings), pulse (ground rings: breathe + an echo that
     travels outward), moon (the crescent sways, glints circle it); sprites twinkle, orbit (the comets circle the body), rise (fade in low,
     drift up, fade out high), drift, float, crackle, gale (gusts blow to and fro), swirl (round the body on a tilted path, behind and in front), flow (ribbons sway) and trail (a light runs
     along the paw prints). An aura without parts, or missing art, stays the still picture.
   - Cost: drawn only while on screen (IntersectionObserver), never while the page is hidden, at most 30 frames a second; the pet itself is
     drawn once per size into its own canvas and copied each frame. Battery saver (S.lowMo) and reduced motion: no motion, the still. */
var V306MODE={ps_candies:"pulse",ps_flames:"tilt",pv_scrolls:"tilt",pv_feathers:"gyro",pw_aurora:"gyro",pv_gears:"pulse",pw_pinecones:"pulse",pw_wisps:"moon",
  ps_sparkle:"twinkle",pv_stars:"twinkle",pw_snowflakes:"twinkle",ps_comet:"orbit",ps_fireflies:"rise",ps_goldfish:"rise",pv_embers:"spiral",pv_planes:"rise",
  ps_planets:"nebula",pv_lanterns:"drift",pw_icefly:"drift",pv_gems:"float",pv_bolts:"crackle",pw_snowballs:"crackle",ps_petals:"swirl",pw_cloud:"gale",
  ps_ribbons:"flow",pw_pawtrail:"trail"};
var V306SEL='img.p2bigpic[data-pzk],img.p2mirpic[data-pzk],img.fsh-pet[data-pzk]',V306MIN=56,V306DATA=null,V306M={},V306LIVE=[],V306RAF=0,V306LAST=0,V306IO=null,
  V306COST={n:0,sum:0,max:0},V306MQ=null;
try{V306MQ=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)")}catch(e){}
function v306Parts(){var D=window.QBDATA;return (D&&D.pet_aura_parts)||V306DATA}
function v306Off(){try{if(S&&S.lowMo)return true}catch(e){}return !!(V306MQ&&V306MQ.matches)}
function v306Fr(x){return x-Math.floor(x)}
/* which still cell holds more of a box (x, y, w, h in cell pixels): 1 in front of the pet, 0 behind */
function v306Alpha(im,c){if(!im)return null;var k=Math.min(1,200/Math.max(c.w,c.h)),w=Math.max(1,Math.round(c.w*k)),h=Math.max(1,Math.round(c.h*k)),cv=document.createElement("canvas");cv.width=w;cv.height=h;
  var g=cv.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0,w,h);return {k:k,w:w,h:h,d:g.getImageData(0,0,w,h).data}}
function v306Sum(A,x,y,w,h){if(!A)return 0;var k=A.k,x0=Math.max(0,Math.floor(x*k)),y0=Math.max(0,Math.floor(y*k)),x1=Math.min(A.w,Math.ceil((x+w)*k)),y1=Math.min(A.h,Math.ceil((y+h)*k)),s=0;
  for(var j=y0;j<y1;j++)for(var i=x0;i<x1;i++)s+=A.d[(j*A.w+i)*4+3];return s}
/* an aura's moving model, once: its parts, the part sheet, the two still cells and which side each homed sprite sits on */
function v306Model(id){if(V306M[id])return V306M[id];var D=v306Parts();if(!D)return Promise.resolve(null);/* data not here yet: ask again later */
  var e=D[id],it=pzCl()[id];if(!e||!e.parts||!e.parts.length||!it||it.kind!=="aura"||!it.cells||it.cells.length<2||!pzHasArt("ppcm_"+id))return V306M[id]=Promise.resolve(null);
  var c0=it.cells[0],c1=it.cells[1];
  return V306M[id]=Promise.all([pzImg("ppcm_"+id),pzImg("ppc_"+id+"_0"),pzImg("ppc_"+id+"_1")]).then(function(ims){if(!ims[0]||!ims[1]||!ims[2])return null;
    var ring=e.parts.some(function(p){return p.kind==="ring_back"}),mode=e.motion||V306MODE[id]||(ring?"tilt":"drift"),A0=null,A1=null;try{A0=v306Alpha(ims[1],c0);A1=v306Alpha(ims[2],c1)}catch(x){}
    var tot1=A1?v306Sum(A1,0,0,c1.w,c1.h):1,back=!!e.backonly||tot1<255*4;
    var sp=e.parts.filter(function(p){return p.kind==="sprite"}).map(function(p,i){var o={x:p.x,y:p.y,w:p.w,h:p.h,at:p.at,i:i,front:!back};
      if(p.at&&A0&&A1){var bx=p.at[0]+c0.pivot[0],by=p.at[1]+c0.pivot[1];o.front=v306Sum(A1,bx,by,p.w,p.h)>v306Sum(A0,bx,by,p.w,p.h)}return o});
    var homed=sp.filter(function(p){return p.at}),ride=sp.filter(function(p){return !p.at});
    if(mode==="trail")homed.slice().sort(function(a,b){return (a.at[0]+a.w/2)-(b.at[0]+b.w/2)}).forEach(function(p,r){p.rank=r});
    return {id:id,e:e,mode:mode,ring:ring,back:back,sheet:ims[0],cell:[ims[1],ims[2]],homed:homed,ride:ride,ell:e.ellipse||null}})}
/* ---- one picture: its key read back (who|frame|aura,body,neck,head|form), the no-aura sprite, the geometry ---- */
function v306Key(key){var a=String(key||"").split("|");if(a.length<3)return null;var s=a[2].split(",");return {who:a[0],f:+a[1],aura:s[0]||"",worn:{body:s[1]||undefined,neck:s[2]||undefined,head:s[3]||undefined},form:a[3]||""}}
function v306Base(fn){var b=V258BASE;V258BASE=1;try{return fn()}finally{V258BASE=b}}
function v306Try(im){var key=im.getAttribute("data-pzk");if(im._v306no===key||im._v306busy===key)return;var K=v306Key(key);
  if(!K||!K.aura||K.form||!PETS[K.who]||im.hasAttribute("data-v300cry")){im._v306no=key;return}/* no aura, a changed form (no fit points) or the crying loop */
  var s=PZSPR[key];if(!s||im.getAttribute("src")!==s.u||!im.complete||!im.naturalWidth)return;/* the dressed composite isn't in yet */
  if(im.offsetHeight<V306MIN)return;
  var worn={};["body","neck","head"].forEach(function(k){if(K.worn[k])worn[k]=K.worn[k]});
  var s0=v306Base(function(){return pzSprite(K.who,K.f,worn)}),fi=v306Base(function(){return pzFrameInfo(K.who,K.f)});if(!s0||s0.plain||!fi)return;/* built next time round */
  var pb=pzPlace(K.aura,K.who,K.f,fi,true),pf=pzPlace(K.aura,K.who,K.f,fi,false);if(!pb||!pf){im._v306no=key;return}
  im._v306busy=key;var over=pzHasArt(fi.img+"_over")?pzImg(fi.img+"_over"):Promise.resolve(null),pet=new Promise(function(ok){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=s0.u});
  Promise.all([v306Model(K.aura),pet,over]).then(function(r){im._v306busy=null;var M=r[0];if(!M||!r[1]){if(M===null&&v306Parts())im._v306no=key;return}
    if(!im.isConnected||im.getAttribute("data-pzk")!==key||im.getAttribute("src")!==s.u||im._v306||v306Off())return;
    var ox=s.ax-fi.cx,oy=s.ay-fi.H,A=[ox+pb.x,oy+pb.y],d=[pb.c.pivot[0]-pb.pv[0],pb.c.pivot[1]-pb.pv[1]];
    var st={im:im,key:key,src:s.u,M:M,s:s,fi:fi,H:fi.H,A:A,d:d,pb:pb,pf:pf,pet:r[1],over:r[2],ox:ox,oy:oy,p0:[s.ax-s0.ax,s.ay-s0.ay,s0.w,s0.h],vis:true,ms:0};
    st.cv=document.createElement("canvas");st.cv.className="v306cv";st.cv.setAttribute("aria-hidden","true");try{var z=getComputedStyle(im).zIndex;if(z&&z!=="auto")st.cv.style.zIndex=z}catch(x){}
    im.insertAdjacentElement("beforebegin",st.cv);st.g=st.cv.getContext("2d");st.pre=document.createElement("canvas");im._v306=st;V306LIVE.push(st);
    if(!v306Place(st)){v306Drop(st);return}v306Draw(st,performance.now()/1000);im.classList.add("v306on");if(V306IO)V306IO.observe(st.cv);v306Go()})
    .catch(function(){im._v306busy=null;im._v306no=key})}
/* the canvas over the picture's box plus a margin for what moves past it; the composite's pixels onto the box (object-fit aware) */
function v306Place(st){var im=st.im,bw=im.offsetWidth,bh=im.offsetHeight;if(bw<4||bh<4)return false;var nw=st.s.w,nh=st.s.h,fit="",sx,sy,offx=0,offy=0;
  try{fit=getComputedStyle(im).objectFit}catch(e){}
  if(fit==="contain"||fit==="scale-down"){var k=Math.min(bw/nw,bh/nh);if(fit==="scale-down")k=Math.min(1,k);sx=sy=k;offx=(bw-nw*k)/2;offy=(bh-nh*k)/2}else{sx=bw/nw;sy=bh/nh}
  var m=Math.round(Math.max(bw,bh)*.22),dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round((bw+2*m)*dpr),Hh=Math.round((bh+2*m)*dpr),cv=st.cv,sig=[im.offsetLeft,im.offsetTop,bw,bh,dpr].join(",");
  if(st.sig===sig)return true;st.sig=sig;
  cv.style.left=(im.offsetLeft-m)+"px";cv.style.top=(im.offsetTop-m)+"px";cv.style.width=(bw+2*m)+"px";cv.style.height=(bh+2*m)+"px";
  if(cv.width!==W||cv.height!==Hh){cv.width=W;cv.height=Hh}st.T=[dpr*sx,dpr*sy,dpr*(m+offx),dpr*(m+offy)];
  /* the pet without its aura, drawn once at this size */
  var P=st.pre;P.width=W;P.height=Hh;var q=P.getContext("2d");q.setTransform(st.T[0],0,0,st.T[1],st.T[2],st.T[3]);q.drawImage(st.pet,st.p0[0],st.p0[1],st.p0[2],st.p0[3]);return true}
function v306Drop(st){try{st.im.classList.remove("v306on");st.im._v306=null;if(V306IO)V306IO.unobserve(st.cv);st.cv.remove()}catch(e){}}
/* one image (or a box of the part sheet) about its centre: cx, cy in composite px, turned r, scaled a (x) and b (y), at alpha al;
   lx, ly = the drawn box's top-left relative to that centre */
function v306Blit(st,im,box,cx,cy,r,a,b,al,lx,ly,w,h){if(al<=.01)return;var T=st.T,g=st.g,co=Math.cos(r),si=Math.sin(r);
  g.setTransform(T[0]*co*a,T[1]*si*a,-T[0]*si*b,T[1]*co*b,T[0]*cx+T[2],T[1]*cy+T[3]);g.globalAlpha=Math.min(1,al);
  if(box)g.drawImage(im,box.x,box.y,box.w,box.h,lx,ly,w,h);else g.drawImage(im,lx,ly,w,h)}
function v306Sp(st,p,cx,cy,r,a,al){v306Blit(st,st.M.sheet,p,cx,cy,r,a,a,al,-p.w/2,-p.h/2,p.w,p.h)}
var V306TAU=Math.PI*2;
/* the ring's pose at t: [turn, scale x, scale y, bob], and an outward echo [scale, alpha] for ground rings */
function v306RingPose(mode,t){var S2=Math.sin;
  if(mode==="gyro")return [.12*S2(V306TAU*t/3.6),1,1+.1*S2(V306TAU*t/2.4),2*S2(V306TAU*t/3.1)];
  if(mode==="pulse"){var k=1+.025*S2(V306TAU*t/2.2);return [0,k,k,0]}
  if(mode==="moon")return [.05*S2(V306TAU*t/5),1,1,3*S2(V306TAU*t/3.7)];
  return [.06*S2(V306TAU*t/4.2),1,1+.04*S2(V306TAU*t/4.2+1),2.5*S2(V306TAU*t/3.1)]}
function v306Layer(st,t,L){var M=st.M,H=st.H,A=[st.A[0]+st.d[0],st.A[1]+st.d[1]],mode=M.mode,S2=Math.sin,C2=Math.cos;
  if(M.ring){var el=M.ell||{cx:0,cy:0,rx:H*.5,ry:H*.15},E=[A[0]+el.cx,A[1]+el.cy],ps=v306RingPose(mode,t),c=L?st.pf.c:st.pb.c,X0=st.A[0]-(L?st.pf.pv[0]:st.pb.pv[0]),Y0=st.A[1]-(L?st.pf.pv[1]:st.pb.pv[1]);
    if(mode==="pulse"){var q=v306Fr(t/2.4),es=1+.38*q;v306Blit(st,M.cell[L],null,E[0],E[1],0,es,es,.55*Math.pow(1-q,1.6),X0-E[0],Y0-E[1],c.w,c.h)}
    v306Blit(st,M.cell[L],null,E[0],E[1]+ps[3],ps[0],ps[1],ps[2],1,X0-E[0],Y0-E[1],c.w,c.h);
    var n=M.ride.length,w=mode==="moon"?-V306TAU/9:mode==="gyro"?V306TAU/4:mode==="pulse"?V306TAU/7:V306TAU/5;
    M.ride.forEach(function(p,i){var f=w*t+V306TAU*i/n,z=S2(f),front=!M.back&&z>0;if((L===1)!==front)return;
      var lx=el.rx*C2(f)*ps[1],ly=el.ry*z*ps[2],co=C2(ps[0]),si=S2(ps[0]),k=M.back?1:.8+.2*(z+1)/2,al=M.back?.55+.45*(.5+.5*S2(V306TAU*t/1.7+i*2.1)):.65+.35*(z+1)/2;
      v306Sp(st,p,E[0]+lx*co-ly*si,E[1]+ps[3]+lx*si+ly*co,0,k,al)});
    return}
  var hs=M.homed,n2=hs.length,span=1;hs.forEach(function(p){span=Math.max(span,Math.abs(p.at[0]+p.w/2))});
  hs.forEach(function(p){var i=p.i,ph=i*2.399,cx=A[0]+p.at[0]+p.w/2,cy=A[1]+p.at[1]+p.h/2,r=0,k=1,al=1,front=p.front;
    if(mode==="swirl"){var rx=cx-A[0],R=Math.max(Math.abs(rx),span*.45),c0=Math.max(-1,Math.min(1,rx/R)),f0=Math.acos(c0)*(p.front?1:-1),f=f0+V306TAU*t/8,z=S2(f);
      front=z>0;cx=A[0]+R*C2(f);cy+=.16*H*(z-S2(f0))+.02*H*S2(f*2+ph);/* a tilted path: low as it passes in front, high behind (never across the face) */k=.82+.18*(z+1)/2;al=.7+.3*(z+1)/2;r=.15*S2(f)}
    if(mode==="orbit"){var a=-V306TAU*t/12,ox=cx-A[0],oy=cy-A[1],oy2=ox*S2(a)+oy*C2(a);cx=A[0]+ox*C2(a)-oy*S2(a);/* round the body, the lower half flattened to the ground and passing in front */
      if(oy2>0){oy2*=.35;front=true}cy=A[1]+oy2;r=a}
    if((L===1)!==front)return;
    if(mode==="twinkle"){var P=2.2+(i%4)*.35,tw=.5+.5*S2(V306TAU*t/P+ph),sw=.07*S2(V306TAU*t/9),rx2=cx-A[0],ry2=cy-A[1];k=.72+.4*tw;al=.3+.7*tw;r=.3*S2(V306TAU*t/(P*2.3)+ph);
      cx=A[0]+rx2*C2(sw)-ry2*S2(sw)+.012*H*C2(V306TAU*t/7+ph);cy=A[1]+rx2*S2(sw)+ry2*C2(sw)+.012*H*S2(V306TAU*t/7+ph)}
    else if(mode==="rise"||mode==="spiral"){var Pr=M.id==="pv_planes"?2.6:mode==="spiral"?3:3.6,q=v306Fr(t/Pr+i/Math.max(1,n2)+i*.13),Rr=.22*H;cy+=(.5-q)*Rr;if(M.id==="pv_planes")cx+=(q-.5)*Rr*.6;/* the sparks fly the way they point, up and right */
      cx+=(mode==="spiral"?.05:.022)*H*S2(V306TAU*q*1.2+ph);al=Math.max(0,Math.min(1,q/.2,(1-q)/.3));k=.8+.2*S2(Math.PI*q);r=mode==="spiral"?q*1.6:0}
    else if(mode==="drift"||mode==="nebula"){cx+=.04*H*S2(V306TAU*t/(5.3+i*.7)+ph);cy+=.03*H*S2(V306TAU*t/(4.1+i*.5)+ph*1.7);r=mode==="nebula"?V306TAU*t/16*(i%2?1:-1):.1*S2(V306TAU*t/6+ph)}
    else if(mode==="gale"){cx+=.06*H*S2(V306TAU*t/4.4+ph);cy+=.015*H*S2(V306TAU*t/3.1+ph);r=.06*S2(V306TAU*t/4.4+ph+1);k=1+.04*S2(V306TAU*t/2.2+ph)}/* big gusts blow to and fro where they are, never across the pet */
    else if(mode==="float"){cy+=.025*H*S2(V306TAU*t/3.2+ph);cx+=.012*H*S2(V306TAU*t/5.1+ph);r=.12*S2(V306TAU*t/4.1+ph)}
    else if(mode==="crackle"){var Pc=1.9+(i%3)*.4,qc=v306Fr(t/Pc+i*.37),fl=Math.floor(t*24)+i*7,nz=v306Fr(Math.sin(fl*12.9898)*43758.5453);
      if(qc<.22){al=.65+.35*nz;cx+=.006*H*(nz-.5)*2;cy+=.006*H*(v306Fr(nz*7.3)-.5)*2;k=1.04}else al=.5+.35*Math.max(0,1-(qc-.22)/.3);cx+=.015*H*S2(V306TAU*t/6+ph)}
    else if(mode==="flow"){var aa=.06*S2(V306TAU*t/4.5+i*Math.PI),fx=cx-A[0],fy=cy-A[1];cx=A[0]+fx*C2(aa)-fy*S2(aa);cy=A[1]+fx*S2(aa)+fy*C2(aa)+.012*H*S2(V306TAU*t/3.3+i);r=aa}
    else if(mode==="trail"){var qt=v306Fr(t/3-(p.rank||0)/Math.max(1,n2)),wv=qt<.35?1-qt/.35:0;al=.7+.3*wv;k=1+.12*wv}
    v306Sp(st,p,cx,cy,r,k,al)})}
function v306Draw(st,t){var t0=performance.now(),g=st.g,cv=st.cv;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,cv.width,cv.height);
  v306Layer(st,t,0);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(st.pre,0,0);v306Layer(st,t,1);
  if(st.over){g.globalAlpha=1;g.setTransform(st.T[0],0,0,st.T[1],st.T[2],st.T[3]);g.drawImage(st.over,st.ox,st.oy,st.fi.W,st.fi.H)}
  var ms=performance.now()-t0;st.ms=st.ms?st.ms*.9+ms*.1:ms;V306COST.n++;V306COST.sum+=ms;if(ms>V306COST.max)V306COST.max=ms}
/* ---- the loop: only while something is on screen, the page is shown and motion is allowed; 30 a second at most ---- */
function v306Go(){if(!V306RAF&&!document.hidden&&V306LIVE.length)V306RAF=requestAnimationFrame(v306Tick)}
function v306Tick(now){V306RAF=0;if(document.hidden)return;if(v306Off()){v306Stop();return}
  var on=V306LIVE.filter(function(st){return st.vis&&st.im.isConnected});if(!on.length)return;
  if(now-V306LAST>=32){V306LAST=now;var t=now/1000;on.forEach(function(st){try{v306Draw(st,t)}catch(e){}})}V306RAF=requestAnimationFrame(v306Tick)}
function v306Stop(){V306LIVE.forEach(v306Drop);V306LIVE=[];if(V306RAF){cancelAnimationFrame(V306RAF);V306RAF=0}}
/* new pictures come with every render: a light look round every 0.3 s (only the big pet pictures are read) */
function v306Scan(){if(document.hidden)return;var off=v306Off();
  V306LIVE=V306LIVE.filter(function(st){var im=st.im,ok=!off&&im.isConnected&&im.getAttribute("data-pzk")===st.key&&im.getAttribute("src")===st.src;if(ok&&!v306Place(st))ok=false;if(!ok)v306Drop(st);return ok});
  if(off){if(V306RAF){cancelAnimationFrame(V306RAF);V306RAF=0}return}
  [].forEach.call(document.querySelectorAll(V306SEL),function(im){if(!im._v306)try{v306Try(im)}catch(e){}});v306Go()}
try{if(window.IntersectionObserver)V306IO=new IntersectionObserver(function(es){es.forEach(function(en){V306LIVE.forEach(function(st){if(st.cv===en.target)st.vis=en.isIntersecting})});v306Go()})}catch(e){}
setInterval(v306Scan,300);
document.addEventListener("visibilitychange",function(){if(!document.hidden){v306Scan();v306Go()}});
try{if(V306MQ){var v306Mq=function(){v306Scan()};if(V306MQ.addEventListener)V306MQ.addEventListener("change",v306Mq);else if(V306MQ.addListener)V306MQ.addListener(v306Mq)}}catch(e){}
htabCss("qb-v306-css",".v306cv{position:absolute!important;pointer-events:none;max-width:none!important;max-height:none!important;margin:0!important}img.v306on{opacity:0!important}img.v306on+.v277tw{display:none!important}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV306={mode:V306MODE,data:function(o){V306DATA=o;V306M={};[].forEach.call(document.querySelectorAll(V306SEL),function(im){im._v306no=null})},scan:v306Scan,
  live:function(){return V306LIVE.map(function(st){return {key:st.key,id:st.M.id,mode:st.M.mode,vis:st.vis,ms:+st.ms.toFixed(3),w:st.cv.width,h:st.cv.height,cls:st.im.className}})},
  cost:function(){return {n:V306COST.n,avg:V306COST.n?+(V306COST.sum/V306COST.n).toFixed(3):0,max:+V306COST.max.toFixed(3)}},reset:function(){V306COST={n:0,sum:0,max:0}},
  running:function(){return !!V306RAF},off:v306Off,model:v306Model};
