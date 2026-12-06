/* ---------- Cal 2026-12-05: the wings flap ----------
   Cal: an Aura category of "jetpacks or wings or dynamic auras that are animated". ROOMS split the three wing pieces (ps_wings,
   pw_wings, pv_wings; 8daf1398, no new art) into their wings per cell: data/pet_aura_parts.json {motion:"flap", wings:{<cell>:
   [{part, root, at, side, front}]}, parts} on ppcm_<id>.webp. root and at are in the cell's own pixels; front = painted over the pet.
   - Same places and rules as the other moving auras (29zz_v306.js, 29zz_v327.js): big pet pictures only, on screen only, the still
     back the moment motion stops, nothing with battery saver or reduced motion.
   - The pet is drawn without its wing piece (as v306 draws it without an aura); each wing goes back on its side of the pet (under or
     over, as painted), turned about its root through the same placement pzPlace gives the cell: about one beat a second, +-11 degrees,
     the far wing at 0.8 of that and a little behind. Each wing turns the way it reaches from its root, so a pair opens and closes
     together. Cells with no wings (sleep, folded) and the crying and sad frames (7 to 10, the slime's droop) stay still. */
var V328M={},V328AMP=11,V328BEAT=1;
function v328Flap(id){var D=v306Parts(),e=D&&D[id];return e&&e.motion==="flap"&&e.wings&&e.parts&&e.parts.length?e:null}
function v328Model(id,e){if(V328M[id])return V328M[id];
  return V328M[id]=pzImg("ppcm_"+id).then(function(sh){return sh?{id:id,e:e,mode:"flap",sheet:sh,homed:[],ride:[]}:null})}
function v328Wings(pf,ox,oy,e){var r0=(pf.deg||0)*Math.PI/180;return ((e.wings||{})[String(pf.c.cell)]||[]).map(function(w){var p=e.parts[w.part];if(!p)return null;
    var R=v327Map(pf,ox,oy,w.root),reach=(w.at[0]+p.w/2)-w.root[0];
    return {p:p,R:R,r0:r0,lx:w.at[0]-w.root[0],ly:w.at[1]-w.root[1],front:!!w.front,far:w.side==="far",sg:reach<0?1:-1}}).filter(Boolean)}
function v328Set(im,key,K,e){if(im._v306no===key||im._v306busy===key)return;
  if(K.form||!PETS[K.who]||im.hasAttribute("data-v300cry")||K.f>=7){im._v306no=key;return}
  var s=PZSPR[key];if(!s||im.getAttribute("src")!==s.u||!im.complete||!im.naturalWidth)return;if(im.offsetHeight<V306MIN)return;
  var worn={};["body","neck","head"].forEach(function(k){if(K.worn[k])worn[k]=K.worn[k]});
  var s0=v306Base(function(){return pzSprite(K.who,K.f,worn)}),fi=v306Base(function(){return pzFrameInfo(K.who,K.f)});if(!s0||s0.plain||!fi)return;
  var pf=pzPlace(K.aura,K.who,K.f,fi,false);if(!pf){im._v306no=key;return}
  var ox=s.ax-fi.cx,oy=s.ay-fi.H,Wg=v328Wings(pf,ox,oy,e);if(!Wg.length||!pzHasArt("ppcm_"+K.aura)){im._v306no=key;return}
  im._v306busy=key;var over=pzHasArt(fi.img+"_over")?pzImg(fi.img+"_over"):Promise.resolve(null),pet=new Promise(function(ok){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=s0.u});
  Promise.all([v328Model(K.aura,e),pet,over]).then(function(r){im._v306busy=null;var M=r[0];if(!M||!r[1]){im._v306no=key;return}
    if(!im.isConnected||im.getAttribute("data-pzk")!==key||im.getAttribute("src")!==s.u||im._v306||v306Off())return;
    var st={im:im,key:key,src:s.u,M:M,s:s,fi:fi,H:fi.H,A:[0,0],d:[0,0],pb:pf,pf:pf,pet:r[1],over:r[2],ox:ox,oy:oy,p0:[s.ax-s0.ax,s.ay-s0.ay,s0.w,s0.h],vis:true,ms:0,W:Wg};
    st.cv=document.createElement("canvas");st.cv.className="v306cv";st.cv.setAttribute("aria-hidden","true");try{var z=getComputedStyle(im).zIndex;if(z&&z!=="auto")st.cv.style.zIndex=z}catch(x){}
    im.insertAdjacentElement("beforebegin",st.cv);st.g=st.cv.getContext("2d");st.pre=document.createElement("canvas");im._v306=st;V306LIVE.push(st);
    if(!v306Place(st)){v306Drop(st);return}v306Draw(st,performance.now()/1000);im.classList.add("v306on");if(V306IO)V306IO.observe(st.cv);v306Go()})
    .catch(function(){im._v306busy=null;im._v306no=key})}
function v328Angle(w,t,e){var amp=((e.amp||V328AMP)*Math.PI/180)*(w.far?.8:1),beat=e.beat||V328BEAT;return w.sg*amp*Math.sin(V306TAU*beat*t-(w.far?.6:0))}
function v328Draw(st,t,L){var M=st.M;st.W.forEach(function(w){if(w.front!==(L===1))return;
    v306Blit(st,M.sheet,w.p,w.R[0],w.R[1],w.r0+v328Angle(w,t,M.e),1,1,1,w.lx,w.ly,w.p.w,w.p.h)})}
var v328Try=v306Try;v306Try=function(im){try{var key=im.getAttribute("data-pzk"),K=v306Key(key),e=K&&K.aura&&v328Flap(K.aura);if(e)return v328Set(im,key,K,e)}catch(x){}return v328Try.apply(this,arguments)};
var v328Layer=v306Layer;v306Layer=function(st,t,L){if(st&&st.M&&st.M.mode==="flap"){v328Draw(st,t,L);return}return v328Layer.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV328={flap:v328Flap,
  wings:function(key){var K=v306Key(key),s=PZSPR[key],e=K&&v328Flap(K.aura);if(!K||!s||!e)return null;var fi=v306Base(function(){return pzFrameInfo(K.who,K.f)}),pf=fi&&pzPlace(K.aura,K.who,K.f,fi,false);
    return pf?{cell:pf.c.cell,deg:pf.deg,w:s.w,h:s.h,wings:v328Wings(pf,s.ax-fi.cx,s.ay-fi.H,e).map(function(w){return {R:w.R.map(Math.round),front:w.front,far:w.far,sg:w.sg}})}:null}};
