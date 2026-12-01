/* ---------- Cal 2026-11-30: makeup for the f body (docs/specs/2026-11-30_SPEC_faces_poses.md) ----------
   "makeup for the girls such as mascara or eyeliner, lash extensions". Six Stylist pieces (ROOMS's art, f only): Volume Mascara, Winged
   Liner, Smokey Eye, Lash Extensions, Glitter Liner, Rose Shadow. Slot a_makeup (one at a time), like the face tattoos (29zz_v152.js):
   a Shop row exists only once its art is in the build; fo:1 keeps it off the m body, so the Stylist's Makeup row shows only for her.
   It draws in rig slot "makeup", over the iris (src/look.js). Each piece has five lid cells and the face picks one (ROOMS's map, QA's
   review): open by default (and troubled, shock, blank); shut when the eyes close (faceClosed poses, the yawn, cry); arc for smile and
   love; narrow for angry and fierce; wink for wink (ROOMS's cut cell). */
var V249MK=[["mascara","Volume Mascara",500,"Thick, dark, curled upper lashes and a few lower ones."],["wingliner","Winged Liner",500,"A sharp black cat-eye wing past each outer corner."],
  ["smokey","Smokey Eye",600,"Soft charcoal shadow blended over the lids, smudged liner under."],["lashext","Lash Extensions",700,"Long, fanned, wispy lashes, well past mascara."],
  ["glitter","Glitter Liner",700,"A thin gold glitter line along the upper lid with a sparkle at the wing."],["rosyeye","Rose Shadow",600,"A dusty-rose shimmer on the lids, a soft pink line under."]];
function v249Art(id){try{var n="f_mk_"+id+"_open_front.webp",D=window.QBDATA,QA=window.QBART;return !!((QA&&QA[n])||(D&&D.arthash&&D.arthash[n]))}catch(e){return false}}
(function(){try{var g=["a_makeup","Makeup"];if(!SLOTS.some(function(x){return x[0]===g[0]}))SLOTS.push(g.slice());if(!QS_GROUPS.some(function(x){return x[0]===g[0]}))QS_GROUPS.push(g.slice());STYLIST[g[0]]=1;try{THUMB[g[0]]=1}catch(e){}
    try{SHOPTABS.forEach(function(t){if(t[0]==="wardrobe"&&t[2].indexOf(g[0])<0)t[2].push(g[0])})}catch(e){}
    if(typeof QS_TRYSL!=="undefined"&&QS_TRYSL.indexOf("a_makeup")<0)QS_TRYSL.push("a_makeup");
    V249MK.forEach(function(m){var sid="bs_mk_"+m[0];if(SHOP.some(function(x){return x[0]===sid})||!v249Art(m[0]))return;SHOP.push([sid,"a_makeup",m[1],m[2],1,m[3],{basic:{key:"makeup",id:m[0]},b:"basics",icon:"mk_"+m[0],fo:1}])})}catch(e){}})();
/* the look: the worn (or tried-on) makeup goes into the rig choice, as the tattoos do (10_app_a.js lookOf) */
var v249Look=lookOf;lookOf=function(ovr,base){var L=v249Look.apply(this,arguments);
  try{if(base)return L;var id=(ovr&&ovr.a_makeup!==undefined)?ovr.a_makeup:((S.eq&&S.eq.a_makeup&&S.owned&&S.owned[S.eq.a_makeup])?S.eq.a_makeup:null),it=id?shopItem(id):null;
    if(it&&it[6]&&it[6].basic&&itemFits(it)){L.rig=Object.assign({},L.rig);L.rig.makeup=it[6].basic.id}}catch(e){}return L};
/* the closet files it under Face */
var v249Cat=wdCatOf;wdCatOf=function(x){if(x&&x[1]==="a_makeup")return "face";return v249Cat.apply(this,arguments)};
/* QA FIX: the Shop lists the other body's pieces with a badge (hair, clothes); makeup draws only on the f body, so for an m character the
   Makeup group and its cards are not offered at all (he could otherwise buy a piece that never shows) */
function v249Mine(){try{var r=lookOf().rig||{},b=r.body||(QBLoft.data&&QBLoft.data.creator&&QBLoft.data.creator.defaults&&QBLoft.data.creator.defaults.body)||"m";return /^f/.test(b)}catch(e){return true}}
var v249Groups=qsGroups;qsGroups=function(pick){var a=[].slice.call(arguments);if(typeof pick==="function"&&!v249Mine()){var p0=pick;a[0]=function(x){return x&&x[1]==="a_makeup"?false:p0.apply(this,arguments)}}return v249Groups.apply(this,a)};
/* which lid cell each pose and face uses */
(function reg(){if(!window.QBLoft||!QBLoft.poses||!QBLoft.poses.idle){setTimeout(reg,300);return}var P=QBLoft.poses;
  var face={smile:"arc",love:"arc",cry:"shut",angry:"narrow",fierce:"narrow",wink:"wink"};
  Object.keys(P).forEach(function(k){var p=P[k];if(!p||!p.swap)return;var f=p.swap.face;
    if(f==="faceClosed"||f==="faceYawn")p.swap.makeup="makeup_shut";else if(/^fx_/.test(f||"")){var c=face[f.slice(3)];if(c)p.swap.makeup="makeup_"+c}})})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV249={look:function(o){return lookOf(o)},list:V249MK,art:v249Art,rows:function(){return SHOP.filter(function(x){return x[1]==="a_makeup"}).map(function(x){return x[0]})}};
