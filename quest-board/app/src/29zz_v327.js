/* ---------- Cal 2026-12-05: the jetpacks fire ----------
   Cal asked for an Aura category of "jetpacks or wings or dynamic auras that are animated", and (11-27) things must travel, not just
   flicker. ROOMS cut exhaust parts for the three jetpacks (ps_jetpack, pw_jetpack, pv_jetpack; d8aa2de2): data/pet_aura_parts.json
   entries {motion:"exhaust", len, jets, parts}, jets keyed by the piece's CELL number as [{base, tip}] in that cell's own pixels, the
   parts a flame (pointing straight down, its top centre the nozzle end), three smoke puffs and two sparks (ppcm_<id>.webp).
   - Same places and the same rules as the other moving auras (29zz_v306.js): big pet pictures only, on screen only, 30 a second at most,
     the still back the moment motion stops, nothing with battery saver or reduced motion; the crying loop stays still.
   - A jetpack is worn in the aura slot but drawn as a body piece (29zz_v320.js), so v306's aura path (two still halves round the pet)
     does not fit: here the pet keeps its whole dressed picture, pack and painted flame included, and only the exhaust moves over it.
   - Each jet's base and tip go through the same placement pzPlace gives the cell (anchor, pivot, turn). Per jet, by ROOMS's preview:
     a flame tongue licking past the painted flame (14 steps a second), four puffs that go out, then drift down and back and fade
     (1.2 s, staggered), and three sparks that spin out in a fan round the jet (0.75 s). A pose whose flame is hidden has no jets. */
var V327M={};
/* 12-05 QA LOW: the slime's pack is half the size of the others, so its smoke read as a few faint grey specks. Per-piece tune: puff
   size and drift (puff) and how far the puffs go toward white (light, on a copy of the sheet; the art is untouched). */
var V327TUNE={ps_jetpack:{puff:1.8,light:.45}};
function v327Light(sh,pu,k){try{var c=document.createElement("canvas");c.width=sh.naturalWidth||sh.width;c.height=sh.naturalHeight||sh.height;var g=c.getContext("2d");g.drawImage(sh,0,0);
    g.globalCompositeOperation="source-atop";g.fillStyle="rgba(255,255,255,"+k+")";pu.forEach(function(p){g.fillRect(p.x,p.y,p.w,p.h)});return c}catch(x){return sh}}
function v327Exhaust(id){var D=v306Parts(),e=D&&D[id];return e&&e.motion==="exhaust"&&e.jets&&e.parts&&e.parts.length?e:null}
function v327Model(id,e){if(V327M[id])return V327M[id];
  return V327M[id]=pzImg("ppcm_"+id).then(function(sh){if(!sh)return null;var P=function(k){return e.parts.filter(function(p){return p.kind===k})};
    var fl=P("flame")[0],pu=P("puff").sort(function(a,b){return a.w*a.h-b.w*b.h}),sp=P("spark");if(!fl&&!pu.length)return null;
    var tu=V327TUNE[id]||{};
    return {id:id,e:e,mode:"exhaust",sheet:sh,psheet:tu.light?v327Light(sh,pu,tu.light):sh,pk:tu.puff||1,flame:fl||null,puffs:pu,sparks:sp,homed:[],ride:[]}})}
/* a cell point into the composite: the cell's pivot on the anchor, turned by the placement's angle */
function v327Map(pf,ox,oy,P){var r=(pf.deg||0)*Math.PI/180,co=Math.cos(r),si=Math.sin(r),dx=P[0]-pf.pv[0],dy=P[1]-pf.pv[1];return [ox+pf.x+dx*co-dy*si,oy+pf.y+dx*si+dy*co]}
function v327Jets(pf,ox,oy,e){return ((e.jets||{})[String(pf.c.cell)]||[]).map(function(j){var B=v327Map(pf,ox,oy,j.base),T=v327Map(pf,ox,oy,j.tip),ux=T[0]-B[0],uy=T[1]-B[1],L=Math.sqrt(ux*ux+uy*uy)||1;
    return {B:B,T:T,L:L,u:[ux/L,uy/L],n:[-uy/L,ux/L]}})}
function v327Set(im,key,K,e){if(im._v306no===key||im._v306busy===key)return;
  if(K.form||!PETS[K.who]||im.hasAttribute("data-v300cry")){im._v306no=key;return}
  var s=PZSPR[key];if(!s||im.getAttribute("src")!==s.u||!im.complete||!im.naturalWidth)return;if(im.offsetHeight<V306MIN)return;
  var fi=v306Base(function(){return pzFrameInfo(K.who,K.f)});if(!fi)return;var pf=pzPlace(K.aura,K.who,K.f,fi,false);if(!pf){im._v306no=key;return}
  var ox=s.ax-fi.cx,oy=s.ay-fi.H,J=v327Jets(pf,ox,oy,e);if(!J.length||!pzHasArt("ppcm_"+K.aura)){im._v306no=key;return}
  im._v306busy=key;
  v327Model(K.aura,e).then(function(M){im._v306busy=null;if(!M){im._v306no=key;return}
    if(!im.isConnected||im.getAttribute("data-pzk")!==key||im.getAttribute("src")!==s.u||im._v306||v306Off())return;
    var st={im:im,key:key,src:s.u,M:M,s:s,fi:fi,H:fi.H,A:[0,0],d:[0,0],pb:pf,pf:pf,pet:im,over:null,ox:ox,oy:oy,p0:[0,0,s.w,s.h],vis:true,ms:0,J:J,len:e.len||J[0].L};
    st.cv=document.createElement("canvas");st.cv.className="v306cv";st.cv.setAttribute("aria-hidden","true");try{var z=getComputedStyle(im).zIndex;if(z&&z!=="auto")st.cv.style.zIndex=z}catch(x){}
    im.insertAdjacentElement("beforebegin",st.cv);st.g=st.cv.getContext("2d");st.pre=document.createElement("canvas");im._v306=st;V306LIVE.push(st);
    if(!v306Place(st)){v306Drop(st);return}v306Draw(st,performance.now()/1000);im.classList.add("v306on");if(V306IO)V306IO.observe(st.cv);v306Go()})
    .catch(function(){im._v306busy=null;im._v306no=key})}
function v327Noise(n){return v306Fr(Math.sin(n*12.9898+78.233)*43758.5453)}
/* a part box with its top centre (flame) or centre (puff, spark) at x, y, its local "down" turned to the unit vector u */
function v327Turn(u){return Math.atan2(-u[0],u[1])}
function v327Draw(st,t){var M=st.M,len=st.len,TAU=V306TAU,S2=Math.sin;
  st.J.forEach(function(j,ji){var u=j.u,n=j.n,T=j.T,r=v327Turn(u);
    /* puffs: out along the jet, then down and back, growing and fading */
    if(M.puffs.length)for(var i=0;i<4;i++){var q=v306Fr(t/1.2+i/4+ji*.37),p=M.puffs[i%M.puffs.length],pl=len*M.pk,
        d=len*.15+pl*1.3*q,w=pl*.18*S2(TAU*1.3*q+i),x=T[0]+u[0]*d+n[0]*w-.25*pl*q*q,y=T[1]+u[1]*d+n[1]*w+.35*pl*q*q,
        k=(.4+.7*q)*M.pk,al=.95*Math.pow(1-q,1.1)*Math.min(1,q/.08);
      v306Blit(st,M.psheet,p,x,y,.6*q+i,k,k,al,-p.w/2,-p.h/2,p.w,p.h)}
    /* the flame tongue past the painted flame */
    if(M.flame){var f=M.flame,nz=v327Noise(Math.floor(t*14)+ji*31),Lw=j.L*(.4+.35*nz),k2=Lw/f.h,x0=T[0]-u[0]*.3*j.L,y0=T[1]-u[1]*.3*j.L;
      v306Blit(st,M.sheet,f,x0,y0,r,k2*(.85+.3*v327Noise(Math.floor(t*14)+ji*31+7)),k2,.95,-f.w/2,0,f.w,f.h)}
    /* sparks: a fan round the jet, spinning out */
    if(M.sparks.length)for(var s2=0;s2<3;s2++){var qs=v306Fr(t/.75+s2/3+ji*.21),cyc=Math.floor(t/.75+s2/3+ji*.21),a=Math.atan2(u[1],u[0])+(v327Noise(cyc*3+s2+ji*17)*2-1)*.45,
        ds=len*(.1+1.5*qs),sp=M.sparks[(s2+cyc)%M.sparks.length];
      v306Sp(st,sp,T[0]+Math.cos(a)*ds,T[1]+Math.sin(a)*ds,qs*6+s2,1,1-qs)}})}
var v327Try=v306Try;v306Try=function(im){try{var key=im.getAttribute("data-pzk"),K=v306Key(key),e=K&&K.aura&&v327Exhaust(K.aura);if(e)return v327Set(im,key,K,e)}catch(x){}return v327Try.apply(this,arguments)};
var v327Layer=v306Layer;v306Layer=function(st,t,L){if(st&&st.M&&st.M.mode==="exhaust"){if(L===1)v327Draw(st,t);return}return v327Layer.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV327={exhaust:v327Exhaust,sprite:function(who,f,worn){var s=pzSprite(who,f,worn);return s?{u:s.u,w:s.w,h:s.h,plain:!!s.plain}:null},
  jets:function(key){var K=v306Key(key),s=PZSPR[key],e=K&&v327Exhaust(K.aura);if(!K||!s||!e)return null;var fi=v306Base(function(){return pzFrameInfo(K.who,K.f)}),pf=fi&&pzPlace(K.aura,K.who,K.f,fi,false);
    return pf?{cell:pf.c.cell,deg:pf.deg,jets:v327Jets(pf,s.ax-fi.cx,s.ay-fi.H,e).map(function(j){return {B:j.B.map(Math.round),T:j.T.map(Math.round),L:Math.round(j.L)}}),w:s.w,h:s.h}:null}};
