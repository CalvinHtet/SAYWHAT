/* ---------- Cal 2026-12-01/02: the Tattoo Parlor, and Stylist pieces that unlock by level (docs/specs/2026-12-02_SPEC_parlor_closet.md) ----------
   Cal: "Give this the same UI treatment as the street shop. However, this shop does not have rotating brands. instead, these upgrade items
   will slowly unlock more and more with each level." Front: "street shop top left, pet store top right, stylist middle left, tattoo parlor
   middle right, interface bottom left" (the Vault, not named, bottom right). "Give 4 stylist or tattoo parlor items every 2 levels starting
   from lvl 25", "Let the catalogue finish at lvl 91", "Make sure the better style options get unlocked later on. otherwise the levels seem
   arbitrary". "if any players have bought them already, let them keep it, but remove them from the shop unless they are part of the next
   level unlocked drop". "Scars and tattoos removed and refunded if they have not unlocked the tattoo parlor". "clothes should behave
   normally and cover tattoos if worn over them" (the rig's part: rigtest/lead/parlor296.js and LEAD's notes; nothing here draws).
   - The Tattoo Parlor: its own Shop page from level 25 (its door is hidden before, like the Pet Store's), the Stylist's top row and strip
     (Return, ROOMS's logo ui_parlor_logo.webp or "Tattoo Parlor" in its own lettering, you on the ring, your coins), tabs Tattoos (Arm,
     Leg, Face), Scars, Piercings, Earrings. Tattoos and scars leave the Stylist for it. Its door picture is ui_shop_parlor.webp, its page
     background ui_parlor_bg.webp; each fails soft to a gradient until ROOMS paints it.
   - The catalogue (V296CAT): every category is a list in unlock order, plain first; the first `start` of a Stylist category are the
     starting stock, the first 2 of a Parlor category open with the Parlor at 25. `n` is how many the category will hold; the free places
     after the listed ids are filled by new Shop rows of that category in the order they are added (a row's category: its `parlor` field,
     else its slot), so ROOMS's rows slot in without touching this file. A place with no row yet shows nothing; its level is fixed, so
     the piece appears the moment its art lands (never skipped). A row past `n` opens at 91.
   - The drops (v296Plan): levels 25, 27 ... 91, each one Stylist pair and one Parlor pair (25: the Parlor's opening 12 and a Stylist
     pair). Each pair comes from the category with the largest share of its pieces still to come (ties: the order of V296STO / V296PLO),
     so every category is spread over the whole range and each one's showiest pieces come last. Worked out from the counts alone, so it
     never moves when art lands. Levels go by the highest level the save has reached; an old save past a drop has it. v288's unlocks and
     chests are untouched; the level-up window gets one more line per drop that has pieces for this body ("Stylist: 2 new hairstyles").
   - A save that has not reached 25 and owns tattoos or scars: they come off, leave the save, and their market price is paid back, once
     (S.v296ref), with one window that says so. */
var V296LV=25,V296END=91,V296P=null,V296R=null,V296RK="",V296SUB="",V296REFTXT="Tattoos and scars moved to the new Tattoo Parlor, which opens at level 25. If you bought one before reaching level 25, it came off and you got back every coin you paid for it.";
var V296CAT={
  hair:{t:"st",slot:"a_hair",body:1,start:4,n:28,one:"hairstyle",many:"hairstyles",
    ids:{m:["bs_hair_m_h4","bs_hair_m_h2","bs_hair_m_h3","bs_hair_m_h1","bs_hair_m_h6","bs_hair_m_fr_victor_hair","bs_hair_m_h5","bs_hair_m_h7"],f:["bs_hair_f_h2","bs_hair_f_h1","bs_hair_f_h3","bs_hair_f_h4","bs_hair_f_h5"]}},
  cface:{t:"st",slot:"a_cface",start:2,n:31,one:"expression",many:"expressions",ids:["bs_cf_smile","bs_cf_blank","bs_cf_troubled","bs_cf_shock","bs_cf_angry","bs_cf_cry","bs_cf_wink","bs_cf_love","bs_cf_fierce"]},
  hairc:{t:"st",slot:"a_hairc",start:4,n:10,one:"hair color",many:"hair colors",ids:["bs_dye_black","bs_dye_brown","bs_dye_blonde","bs_dye_auburn","bs_dye_red","bs_dye_white","bs_dye_silver","bs_dye_blue","bs_dye_purple","bs_dye_pink"]},
  hairhi:{t:"st",slot:"a_hairhi",start:2,n:10,one:"highlight",many:"highlights",ids:["bs_hi_black","bs_hi_brown","bs_hi_blonde","bs_hi_auburn","bs_hi_red","bs_hi_white","bs_hi_silver","bs_hi_blue","bs_hi_purple","bs_hi_pink"]},
  eyes:{t:"st",slot:"a_eyes",start:3,n:4,one:"eye color",many:"eye colors",ids:["bs_eye_brown","bs_eye_hazel","bs_eye_blue","bs_eye_green"]},
  face:{t:"pl",sec:"tat",slot:"a_tattoo",n:12,one:"face tattoo",many:"face tattoos",ids:["bs_mark_t2","bs_mark_t1","bs_mark_t5","bs_mark_t4","bs_mark_t6","bs_mark_t3"]},
  scar:{t:"pl",sec:"scar",slot:"a_scar",n:14,one:"scar",many:"scars",ids:["bs_mark_s2","bs_mark_s3","bs_mark_s4","bs_mark_s1"]},
  arm:{t:"pl",sec:"tat",slot:"a_tatarm",n:14,one:"arm tattoo",many:"arm tattoos",ids:[]},
  leg:{t:"pl",sec:"tat",slot:"a_tatleg",n:14,one:"leg tattoo",many:"leg tattoos",ids:[]},
  pierce:{t:"pl",sec:"pierce",slot:"a_pierce",n:12,one:"piercing",many:"piercings",ids:[]},
  ear:{t:"pl",sec:"ear",slot:"a_ear",n:12,one:"earring",many:"earrings",ids:[]}};
var V296STO=["hair","cface","hairc","hairhi","eyes"],V296PLO=["face","scar","arm","leg","pierce","ear"],
    V296SECS=[["tat","Tattoos"],["scar","Scars"],["pierce","Piercings"],["ear","Earrings"]],V296SUBS=[["arm","Arm"],["leg","Leg"],["face","Face"]],
    V296ORDER=["street","pets","stylist","parlor","iface","vault"];
/* new Parlor slots can be tried on like the face marks (a row in them needs its rig layer first: LEAD/ROOMS) */
try{["a_tatarm","a_tatleg","a_pierce","a_ear"].forEach(function(sl){if(QS_TRYSL.indexOf(sl)<0)QS_TRYSL.push(sl)})}catch(e){}
/* ---- the plan: each category's places -> level ---- */
function v296Plan(){if(V296P)return V296P;var P={lv:{},drops:{}},rem={},init={};
  Object.keys(V296CAT).forEach(function(k){var c=V296CAT[k],s=c.t==="st"?c.start:2;P.lv[k]=[];for(var i=0;i<c.n;i++)P.lv[k].push(i<s?(c.t==="st"?0:V296LV):null);rem[k]=Math.max(0,c.n-s);init[k]=rem[k]||1});
  var next=function(ord){var best=null;ord.forEach(function(k){if(rem[k]<=0)return;var f=rem[k]/init[k];if(!best||f>best.f+1e-9)best={k:k,f:f}});return best?best.k:null};
  /* a pair; a category with one piece left gives it and the next category tops the pair up */
  var take=function(k,L,ord,want){want=want||2;var a=P.lv[k],got=[];for(var i=0;i<a.length&&got.length<want;i++)if(a[i]==null){a[i]=L;got.push(i)}rem[k]-=got.length;(P.drops[L]=P.drops[L]||[]).push({k:k,pos:got});
    if(got.length<want&&ord){var k2=next(ord);if(k2)take(k2,L,ord,want-got.length)}};
  P.drops[V296LV]=V296PLO.map(function(k){return {k:k,pos:[0,1],open:1}});
  for(var L=V296LV;L<=V296END;L+=2){var a=next(V296STO),b=L>V296LV?next(V296PLO):"open";
    if(a)take(a,L,V296STO);if(b&&b!=="open")take(b,L,V296PLO);
    if(!a){var b2=next(V296PLO);if(b2)take(b2,L,V296PLO)}if(!b){var a2=next(V296STO);if(a2)take(a2,L,V296STO)}}
  P.left={};Object.keys(rem).forEach(function(k){if(rem[k]>0)P.left[k]=rem[k]});
  return V296P=P}
/* ---- a Shop row's category and place ---- */
var V296BYSLOT={a_hair:"hair",a_cface:"cface",a_hairc:"hairc",a_hairhi:"hairhi",a_eyes:"eyes",a_tattoo:"face",a_scar:"scar",a_tatarm:"arm",a_tatleg:"leg",a_pierce:"pierce",a_ear:"ear"};
function v296Kind(x){var m=x&&x[6];if(!m)return null;if(m.parlor&&V296CAT[m.parlor])return m.parlor;if(!m.basic)return null;return V296BYSLOT[x[1]]||null}
function v296Body(x){return x[6]&&x[6].fo?"f":"m"}
function v296Res(){var key=SHOP.length;if(V296R&&V296RK===key)return V296R;var P=v296Plan(),R={id:{},pl:{}};
  Object.keys(V296CAT).forEach(function(k){var c=V296CAT[k];(c.body?["m","f"]:[""]).forEach(function(b){var ids=(c.body?c.ids[b]:c.ids).slice(),seen={};ids.forEach(function(id){seen[id]=1});
      SHOP.forEach(function(x){if(!seen[x[0]]&&v296Kind(x)===k&&(!c.body||v296Body(x)===b)){ids.push(x[0]);seen[x[0]]=1}});
      ids.forEach(function(id,i){var lv=i<c.n&&P.lv[k][i]!=null?P.lv[k][i]:V296END;R.id[id]={k:k,pos:i,b:b,lv:lv,pl:c.t==="pl",over:i>=c.n,decl:i<(c.body?c.ids[b]:c.ids).length}})})});
  V296RK=key;return V296R=R}
function v296It(x){try{return x?v296Res().id[x[0]]||null:null}catch(e){return null}}
function v296Peak(){var l=1;try{l=typeof v288Peak==="function"?v288Peak():effLvl()}catch(e){try{l=effLvl()}catch(x){}}return l}
function v296On(){return v296Peak()>=V296LV}
function v296Open(x){var r=v296It(x);return !r||r.lv<=v296Peak()}
/* the pieces at one drop that are in the build (and fit this body, for the level-up window) */
function v296DropIds(d){var R=v296Res(),out=[];Object.keys(R.id).forEach(function(id){var r=R.id[id];if(r.k===d.k&&d.pos.indexOf(r.pos)>=0)out.push(id)});return out}
function v296Avail(id,fit){var it=shopItem(id);if(!it||(it[6]&&(it[6].gone||(it[6].cut&&!S.owned[id]))))return false;return !fit||itemFits(it)}
/* ---- the Stylist keeps only what is open; the Parlor builds its own rack ---- */
function v296Rack(){var pk=v296Peak(),R=v296Res();
  var items=function(k){return SHOP.filter(function(x){var r=R.id[x[0]];return r&&r.k===k&&r.lv<=pk&&isRigItem(x)&&v296Avail(x[0])}).sort(function(a,b){return R.id[a[0]].pos-R.id[b[0]].pos})};
  var out=V296SECS.map(function(s){var ks=Object.keys(V296CAT).filter(function(k){return V296CAT[k].sec===s[0]});
    if(s[0]==="tat"){var have=V296SUBS.filter(function(u){return items(u[0]).length});if(!have.length)return "";if(!have.some(function(u){return u[0]===V296SUB}))V296SUB=have[0][0];
      return '<section class="qs-sec v296tat"><h3>'+s[1]+'</h3><nav class="qs-tabs v296subs" aria-label="Tattoos">'+have.map(function(u){return '<button type="button" class="qs-tab'+(u[0]===V296SUB?" on":"")+'" data-v296sub="'+u[0]+'">'+u[1]+'</button>'}).join("")+'</nav>'
        +'<div class="qs-grid">'+items(V296SUB).map(qsCard).join("")+'</div></section>'}
    var list=[];ks.forEach(function(k){list=list.concat(items(k))});return list.length?'<section class="qs-sec"><h3>'+s[1]+'</h3><div class="qs-grid">'+list.map(qsCard).join("")+'</div></section>':""}).join("");
  return out||'<p class="qs-empty">New pieces arrive as you level up.</p>'}
var v296Groups=qsGroups;qsGroups=function(pick){
  try{if(typeof shopTab!=="undefined"&&shopTab==="basics"&&typeof pick==="function"){if(SHUB==="parlor")return v296Rack();
      var p0=pick,a=[].slice.call(arguments),pk=v296Peak();a[0]=function(x){var r=v296It(x);if(r&&(r.pl||r.lv>pk))return false;return p0.apply(this,arguments)};return v296Groups.apply(this,a)}}catch(e){}
  return v296Groups.apply(this,arguments)};
/* ---- the Parlor's page ---- */
var v296ShubOf=shubOf;shubOf=function(){if(typeof SHUB!=="undefined"&&SHUB==="parlor")return "parlor";return v296ShubOf.apply(this,arguments)};
var v296Go=shubGo;shubGo=function(k){if(k==="parlor"){if(!v296On()){pop("The Tattoo Parlor opens at level "+V296LV);return}
    if(SHUB!=="parlor")QS_TRY={};SHUB="parlor";shopTab="basics";try{STYTAB="cos"}catch(e){}window._qsSeen=1;v296Seen();render();window.scrollTo(0,0);return}
  if(typeof SHUB!=="undefined"&&SHUB==="parlor")QS_TRY={};return v296Go.apply(this,arguments)};
try{V265PAGES.parlor=1}catch(e){}
function v296NextLv(){var P=v296Plan(),pk=v296Peak(),R=v296Res();for(var L=pk+1;L<=V296END;L++){var ds=P.drops[L]||[];if(ds.some(function(d){return V296CAT[d.k].t==="pl"&&!d.open&&v296DropIds(d).some(function(id){return v296Avail(id)})}))return L}return 0}
function v296Page(h){var d=document.createElement("div");d.innerHTML=h;var q=d.querySelector(".qshop");if(!q)return h;q.classList.add("v296");q.classList.remove("shub-stylist","shub-pets");q.classList.add("shub-parlor");
  var m=q.querySelector(".v265m");if(m){var lg=typeof v267Art==="function"?v267Art("parlor_logo"):null;m.innerHTML=lg?'<img class="v296logo" src="'+esc(lg)+'" alt="Tattoo Parlor">':'<h1 class="v296t">Tattoo Parlor</h1>'}
  var r=q.querySelector(".v265r"),nx=v296NextLv();if(r)r.innerHTML=nx?'<small class="qs-cd v296nx">New pieces at level '+nx+'</small>':"";
  [].forEach.call(q.querySelectorAll(".qs-lead"),function(e){if(!e.textContent.trim())e.remove()});return d.innerHTML}
var v296Shop=shopHtml;shopHtml=function(){
  try{if(typeof SHUB!=="undefined"&&SHUB==="parlor"){if(!v296On())SHUB="home";else{shopTab="basics";window._qsSeen=1;try{STYTAB="cos"}catch(e){}}}}catch(e){}
  var h=v296Shop.apply(this,arguments);try{if(SHUB==="parlor")h=v296Page(h)}catch(e){}return h};
/* ---- the Shop's front: the Parlor's door, the order Cal gave, the Stylist's line ---- */
try{V59IC.parlor='<path d="M15 3l6 6"/><path d="M13.5 4.5l6 6-8 8H5.5v-6z"/><path d="M5.5 18.5L3 21"/><path d="M9.5 10.5l4 4"/>'}catch(e){}
function v296Bang(){try{var R=v296Res(),pk=v296Peak(),seen=+(S.v296seen||0);return Object.keys(R.id).some(function(id){var r=R.id[id];return r.pl&&r.lv<=pk&&r.lv>seen&&v296Avail(id,1)})}catch(e){return false}}
function v296Seen(){try{if(S&&S.v296seen!==v296Peak()){S.v296seen=v296Peak();persist()}}catch(e){}}
try{V264ORDER.splice(0,V264ORDER.length);V296ORDER.forEach(function(k){V264ORDER.push(k)})}catch(e){}
var v296Home=v59Home;v59Home=function(h){var out=v296Home.apply(this,arguments);
  try{var d=document.createElement("div");d.innerHTML=out;var grid=d.querySelector(".shub-grid");if(!grid)return out;
    var sty=grid.querySelector('.shub-sq[data-shub="stylist"] .sq-lab small');if(sty)sty.textContent="Hair, eyes and expressions";
    if(v296On()&&!grid.querySelector('[data-shub="parlor"]')){var t=document.createElement("div");t.innerHTML=v59Door("parlor","Tattoo Parlor","Tattoos, scars, piercings and earrings",v296Bang());grid.appendChild(t.firstChild)}
    var doors={},rest=[];[].slice.call(grid.children).forEach(function(b){var k=b.getAttribute&&b.getAttribute("data-shub");if(k&&V296ORDER.indexOf(k)>=0)doors[k]=b;else rest.push(b)});
    V296ORDER.forEach(function(k){if(doors[k])grid.appendChild(doors[k])});rest.forEach(function(b){grid.appendChild(b)});out=d.innerHTML}catch(e){}return out};
/* ---- the level-up window ---- */
function v296Lines(from,lv){var out=[],P=v296Plan();for(var L=Math.max(1,from+1);L<=lv&&L<=V296END;L++){if(L===V296LV)out.push("The Tattoo Parlor opens in the Shop");
    (P.drops[L]||[]).forEach(function(d){if(d.open)return;var c=V296CAT[d.k],n=v296DropIds(d).filter(function(id){return v296Avail(id,1)}).length;if(n)out.push((c.t==="st"?"Stylist: ":"Tattoo Parlor: ")+n+" new "+(n===1?c.one:c.many))})}
  return out}
var v296Un=v79Unlocks;v79Unlocks=function(from,lv){var out=v296Un.apply(this,arguments);try{v296Lines(from,lv).forEach(function(t){out.push(t)})}catch(e){}return out};
/* ---- tattoos and scars bought before the Parlor: off, out of the save, paid back once ---- */
function v296Price(it){var p=it._v0!=null?it._v0:it._p0!=null?it._p0:it[3];return Math.max(0,Math.round(+p||0))}
function v296Refund(force){try{if(!S||!S.created||(typeof loaded!=="undefined"&&!loaded))return null;if(S.v296ref&&!force)return S.v296ref;var pk=v296Peak();
    if(pk>=V296LV){S.v296ref={n:0,c:0,lv:pk,seen:1};persist();return S.v296ref}
    var R=v296Res(),n=0,c=0,names=[];S.owned=S.owned||{};S.eq=S.eq||{};
    Object.keys(S.owned).forEach(function(id){var r=R.id[id];if(!S.owned[id]||!r||!r.pl)return;var it=shopItem(id);delete S.owned[id];n++;if(it){c+=v296Price(it);names.push(it[2])}
      Object.keys(S.eq).forEach(function(sl){if(S.eq[sl]===id)delete S.eq[sl]})});
    if(c){S.coins=(S.coins||0)+c;S.spent=Math.max(0,(S.spent||0)-c)}
    S.v296ref={n:n,c:c,names:names.slice(0,8),lv:pk,seen:n?0:1};persist();return S.v296ref}catch(e){return null}}
function v296Msg(){var o=S.v296ref||{},n=o.n||0;
  return '<div class="card box2 v296w"><span class="label">Tattoo Parlor</span><h2 style="font-size:22px">Tattoos and scars moved</h2>'
    +'<p class="note">Tattoos and scars are sold in the new Tattoo Parlor now. It opens at level '+V296LV+'.</p>'
    +'<p class="note">'+(n===1?'The one you had came off':'The '+n+' you had came off')+(o.names&&o.names.length?' ('+esc(o.names.join(", "))+')':'')+', and you got back what you paid: <b>+'+(o.c||0).toLocaleString("en-US")+' coins</b>.</p>'
    +'<div class="btns"><button class="btn" data-act="mclose">Got it</button></div></div>'}
function v296Win(force){try{if(!loaded||!S||!S.created||document.hidden)return false;var o=S.v296ref;if(!o||!o.n||(o.seen&&!force))return false;
    if(!force&&(document.querySelector("#layer .modal,#layer .qb-held,.coachscr")||(typeof TOUR!=="undefined"&&TOUR.id)))return false;
    o.seen=1;persist();modal(v296Msg());return true}catch(e){return false}}
setInterval(function(){v296Win()},2000);
/* ---- the page's background (ROOMS's painting once it is in the build) ---- */
function v296Paint(){try{var on=typeof view!=="undefined"&&view==="shop"&&typeof SHUB!=="undefined"&&SHUB==="parlor",bg=on&&typeof v267Art==="function"?v267Art("parlor_bg"):null;
    document.body.classList.toggle("v296bgon",!!bg);if(bg)document.body.style.setProperty("--v296bg","url(\""+bg+"\")");if(on)v296Seen()}catch(e){}}
var v296Render=render;render=function(){v296Refund();var r=v296Render.apply(this,arguments);v296Paint();return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v296sub]");if(!b)return;e.preventDefault();e.stopPropagation();V296SUB=b.getAttribute("data-v296sub");render()},true);
htabCss("qb-v296-css","html[data-view=\"shop\"] .qshop.shub-parlor{margin:-8px -10px 0;padding:8px 10px 18px;border-radius:18px;background:linear-gradient(180deg,rgba(150,24,40,.20),rgba(40,10,24,.16) 45%,rgba(40,10,24,0) 100%)}"
  +".qshop.v296 .v296t{margin:0;font:900 1.35em/1.05 'Copperplate','Copperplate Gothic Bold',Georgia,serif;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;background:linear-gradient(180deg,#fff 0%,#ffc2b8 50%,#e0503c 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 6px rgba(0,0,0,.7))}"
  +".qshop.v296 .v296logo{display:block;max-height:58px;max-width:min(52vw,220px);object-fit:contain;filter:drop-shadow(0 3px 10px rgba(0,0,0,.6))}"
  +".qshop.v296 .v265m h1.v296t{transform:none}.qshop.v296 .v296nx{max-width:90px}"
  /* QA f44344b5 LOW: at 320 the title leaves the note one word wide; on narrow screens it gets its own centred line under the title */
  +"@media (max-width:360px){.qshop.v296 .v265top .v265r:has(.v296nx){grid-column:1/-1;justify-self:center;text-align:center;margin-top:2px}.qshop.v296 .v296nx{max-width:none;white-space:nowrap}}"
  +".v296subs{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap}.v296subs .qs-tab{min-height:32px;padding:0 14px;font-size:.92em}"
  +".shub-sq.shub-parlor{background-color:#2a0f16;background-image:radial-gradient(120% 90% at 80% 0%,#6e1a2a 0%,#2a0f16 55%,#12070b 100%)}"
  +"body.v296bgon #v267bg{display:block!important;position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(8,8,14,.1) 0%,rgba(8,8,14,.45) 40%,var(--bg,#0d0b12) 85%),var(--v296bg) center top/cover no-repeat}"
  /* the close-up while a tattoo or scar is tried on (29zz_v155.js) keeps to its box: v265's see-through strip let it spill over the tabs */
  +".qshop .qs-mirror .qs-glass.qs-face{overflow:hidden!important;border-radius:14px}.qshop .qs-mirror .qs-glass.qs-face::before{display:none}"
  +".v296w h2{padding-right:44px}.v296w .note{margin:8px 0}.v296w .btns{margin-top:12px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV296={cat:V296CAT,plan:function(){V296P=null;return v296Plan()},res:function(){V296R=null;return v296Res()},peak:v296Peak,on:v296On,
  lv:function(id){var r=v296Res().id[id];return r?r.lv:null},open:function(id){return v296Open(shopItem(id))},lines:v296Lines,unlocks:function(f,l){return v79Unlocks(f,l)},refund:v296Refund,win:v296Win,msg:v296Msg,refTxt:V296REFTXT,order:V296ORDER,bang:v296Bang,
  /* the full drop table: level -> [{cat, places, ids (declared or in the build), have (ids in the build)}] */
  drops:function(){var P=v296Plan(),R=v296Res(),o={};Object.keys(P.drops).forEach(function(L){o[L]=P.drops[L].map(function(d){var ids=Object.keys(R.id).filter(function(id){var r=R.id[id];return r.k===d.k&&d.pos.indexOf(r.pos)>=0});
      return {cat:d.k,open:!!d.open,pos:d.pos,ids:ids,have:ids.filter(function(id){return !!shopItem(id)})}})});return o},
  stylist:function(){var k=SHUB,t=shopTab;SHUB="stylist";shopTab="basics";try{var h=qsGroups(function(x){return x[6]&&x[6].b==="basics"&&STYLIST[x[1]]}),m=h.match(/data-card="[^"]+"/g)||[];return m.map(function(s){return s.slice(11,-1)})}finally{SHUB=k;shopTab=t}},
  parlor:function(){var k=SHUB;SHUB="parlor";try{var m=v296Rack().match(/data-card="[^"]+"/g)||[];return m.map(function(s){return s.slice(11,-1)})}finally{SHUB=k}},
  go:function(k){shubGo(k)},sub:function(k){if(k)V296SUB=k;return V296SUB}};
