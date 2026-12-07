/* ---------- LEAD 12-05: the character renderer gives memory back (Cal: "The app is also constantly crashing and restarting") ----------
   On an iPhone a page that crashes and reloads by itself has almost always been killed for memory. Measured (Chromium soak, web build,
   Board > Outlet Mall try-ons > Stylist > Parlor > card > Closet > Lounge > Hall > Loft > level-up, over and over): the rig (src/rig.js)
   kept every picture it ever drew with, twice, and never let one go:
   - a WebGL texture per layer and view (848x1264 with mipmaps, about 5.7 MB each; Rig.mesh caches them in rig.meshes, and nothing
     ever calls deleteTexture), and render() also builds the other view of every look it draws (Rig.prepare);
   - the decoded source picture of each layer (about 4.3 MB each), held forever in rig.js's sharedImages, though once its texture is
     made the rig needs it again only to make another texture of the same piece.
   Every piece tried on, every face, hair and tattoo previewed and every ally drawn added about 10 MB per view that stayed until the
   page died: GPU textures went 47 MB on the Board to 313 MB after one round of the screens and kept climbing about 75 MB a round.
   iOS gives WebGL far less than that before it takes the context away (the blank picture of 11-30, loft_bridge.js) or kills the page.

   Fix, from outside rig.js (methods on the Rig prototype, so the Loft's rig, the creator's rig and any rig made after a lost context
   all get it):
   1. Textures are kept to a budget (V319TEX): after a render, with no render in flight on that rig, the least recently used layers
      over the budget are deleted. The layers the render just used are never dropped, so a look always has what it draws; a dropped
      layer is simply made again the next time it is needed (its binding, the costly part, stays cached in rig.js). Layers that
      prepare() builds ahead for the other view count as least recent until a render uses them.
   2. Source pictures go through a small cache of their own (V319IMG, most recent first) instead of sharedImages, so a decoded
      picture is let go once newer ones have been asked for; one that is needed again loads again (from the HTTP or service-worker
      cache on the web build, from the art pack's data URL on the Claude build).
   Pictures already loaded before this file ran (one or two at boot) stay in sharedImages as before. */
/* V319ST.texMB: every live rig together (QA 9adc712c LOW: a rig whose context was lost no longer counts); rigMB: the rig last trimmed */
var V319TEX=128e6,V319HOT=12,V319HARD=1.25,V319IDLE=2500,V319IMG=16,V319RIGS=[],V319ST={on:0,rigs:0,evicted:0,evictedMB:0,texMB:0,imgDropped:0,imgLoads:0,err:""};
(function(){
  if(!window.QBRig||!window.QBLoft||!QBLoft.data)return;
  var D=QBLoft.data,dims={},imgs=new Map(),DEF=[848,1264];
  function bytes(rig,path){var d=null;try{d=dims[rig.cfg.assetUrl(path)]}catch(e){}d=d||DEF;return d[0]*d[1]*4*4/3}
  function watch(pr,path){if(pr&&pr.then&&!pr.__v319w){pr.__v319w=1;pr.__v319p=path;pr.then(function(m){pr.__v319m=m||0},function(){pr.__v319m=0})}return pr}
  function use(rig,pr,path){if(!pr)return pr;var u=rig.__v319u||(rig.__v319u=new Map());
    /* built ahead by prepare(): dated by the render that built it, so it lives V319HOT renders (LEAD 12-06: as "least recent" it was
       dropped straight after that render and made again for the next one facing the other way, the Lounge's walkers) */
    if(rig.__v319prep){if(!u.has(pr))u.set(pr,rig.__v319n||0)}else u.set(pr,rig.__v319n||0);
    return watch(pr,path)}
  /* LEAD 12-06 (QA acb63d0a): rig.js now shares one texture per picture among a layer's bindings (rig.texs, by path), so a texture is
     counted once and deleted only when the last binding using it is dropped. */
  function gc(rig,idle){
    try{var u=rig.__v319u,gl=rig.gl;if(!u||!rig.meshes)return;var cur=rig.__v319n||0,list=[],tot=0,refs=new Map();
      rig.meshes.forEach(function(pr,key){if(!pr||!("__v319m" in pr))return;var m=pr.__v319m;if(!m||!m.tex)return;var b=bytes(rig,pr.__v319p);
        if(!refs.has(m.tex)){refs.set(m.tex,0);tot+=b}refs.set(m.tex,refs.get(m.tex)+1);list.push({k:key,pr:pr,m:m,b:b,t:u.has(pr)?u.get(pr):-1})});
      var stat=function(){rig.__v319tot=tot;var t=0;V319RIGS=V319RIGS.filter(function(r){var lost=false;try{lost=r.gl.isContextLost()}catch(e){}if(!lost)t+=r.__v319tot||0;return !lost});
        if(V319RIGS.indexOf(rig)<0)V319RIGS.push(rig),t+=tot;V319ST.texMB=+(t/1e6).toFixed(1);V319ST.rigMB=+(tot/1e6).toFixed(1);V319ST.live=V319RIGS.length};
      if(tot<=V319TEX)return stat();
      list.sort(function(a,b){return a.t-b.t});
      /* LEAD 12-06 (QA acb63d0a): first only layers no render used lately (V319HOT renders) go, down to the budget; layers still in use
         go only above the hard cap. Plain least-recent-first evicted the look drawn two renders ago in a room where three looks take
         turns (the Lounge: 168 textures dropped and made again in its first 8 s, the ~6 s of jank). */
      var drop=function(x){if(rig.meshes.get(x.k)!==x.pr||x.gone)return;x.gone=1;rig.meshes.delete(x.k);u.delete(x.pr);
        try{if(x.m.partTex)gl.deleteTexture(x.m.partTex)}catch(e){}
        var n=refs.get(x.m.tex)-1;refs.set(x.m.tex,n);if(n>0)return;
        try{gl.deleteTexture(x.m.tex)}catch(e){}
        if(rig.texs)rig.texs.forEach(function(t,k){if(t===x.m.tex)rig.texs.delete(k)});
        tot-=x.b;V319ST.evicted++;V319ST.evictedMB+=x.b/1e6};
      for(var i=0;i<list.length&&tot>V319TEX;i++){if(list[i].t>=cur-V319HOT)break;drop(list[i])}
      /* above the hard cap, or once the rig has been idle a while (QA 9adc712c: a still screen kept the in-use set at the cap), anything
         but the last render's layers goes, down to the cap or the budget */
      var lim=idle?V319TEX:V319TEX*V319HARD;
      for(var j=0;j<list.length&&tot>lim;j++){if(list[j].t>=cur)break;/* the render just made: keep */drop(list[j])}
      stat()}catch(e){V319ST.err=String(e&&e.message||e).slice(0,120)}}
  function patch(P){
    if(!P||P.__v319||typeof P.mesh!=="function"||typeof P.render!=="function")return;P.__v319=1;V319ST.on=1;
    var oMesh=P.mesh,oFlat=P.flat,oRender=P.render,oPrep=P.prepare;
    P.mesh=function(path){return use(this,oMesh.apply(this,arguments),path)};
    if(oFlat)P.flat=function(path){return use(this,oFlat.apply(this,arguments),path)};
    if(oPrep)P.prepare=function(){this.__v319prep=1;try{return oPrep.apply(this,arguments)}finally{this.__v319prep=0}};
    P.render=function(){var rig=this;if(rig.__v319in==null){rig.__v319in=0;V319ST.rigs++}
      if(!rig.__v319in)rig.__v319n=(rig.__v319n||0)+1;rig.__v319in++;
      clearTimeout(rig.__v319it);
      var done=function(){if(--rig.__v319in===0){gc(rig);rig.__v319it=setTimeout(function(){if(!rig.__v319in)gc(rig,1)},V319IDLE)}},r;
      try{r=oRender.apply(this,arguments)}catch(e){done();throw e}
      if(r&&r.then)r.then(done,done);else done();return r};
    P.image=function(path){var url=this.cfg.assetUrl(path);
      if(imgs.has(url)){var hit=imgs.get(url);imgs.delete(url);imgs.set(url,hit);return hit}
      V319ST.imgLoads++;
      var load=new Promise(function(ok,no){var im=new Image();im.crossOrigin="anonymous";
        im.onload=function(){dims[url]=[im.naturalWidth,im.naturalHeight];im.decode().then(function(){ok(im)},function(){ok(im)})};
        im.onerror=function(){imgs.delete(url);no(new Error("missing art: "+path))};im.src=url});
      imgs.set(url,load);
      /* only the cache lets go: a render still waiting on a picture holds its own reference until it has made the texture */
      while(imgs.size>V319IMG){imgs.delete(imgs.keys().next().value);V319ST.imgDropped++}
      return load}}
  /* The Rig class is private to rig.js; a throwaway rig hands over its prototype and its WebGL context is given straight back. */
  try{var C=D.poses,clips=C.clips,poses={};Object.keys(C).forEach(function(k){if(k!=="clips")poses[k]=C[k]});
    QBRig.create({rig:D.rig,bodies:D.bodies,poses:poses,clips:clips,assetUrl:function(p){return p}}).then(function(r){
      patch(Object.getPrototypeOf(r));
      try{var x=r.gl.getExtension("WEBGL_lose_context");if(x)x.loseContext()}catch(e){}
      try{r.gl.canvas.width=r.gl.canvas.height=1}catch(e){}},function(e){V319ST.err="no rig: "+String(e&&e.message||e).slice(0,80)})}catch(e){V319ST.err=String(e&&e.message||e).slice(0,120)}
})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV319={st:function(){return Object.assign({},V319ST)},budget:function(b,n,h,x,i){if(b!=null)V319TEX=b;if(n!=null)V319IMG=n;if(h!=null)V319HOT=h;if(x!=null)V319HARD=x;if(i!=null)V319IDLE=i;return [V319TEX,V319IMG,V319HOT,V319HARD,V319IDLE]}};
