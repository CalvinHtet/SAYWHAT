/* ---------- Cal 2026-12-01 (via APPROVALS; docs/specs/2026-12-01_SPEC_pet_brands_v2.md and Cal's answers): Pet Store v2 ----------
   Cal: "The pet should have 3 categories. Hat, Body, Aura, and Poses that you can purchase such as sit, happy, crying ... like any brand in
   the shop, there should be a pet brand drop every Tuesday, Thursday. Saturday. There should be 4 items per category for each pet brand ...
   Once the brand falls out of rotation and comes back around, the other 4 items will go into rotation." Answers: ROOMS's brand names and
   its split of today's pieces into 7 launch brands (shots/pending_art/pets/pet_brands_existing.md); at most 3 pet brands live at once, a new
   one each Tue/Thu/Sat, the oldest leaves; poses bought per pet in that pet's own tab ("Buying a look for one of your pets should not buy
   it for all the pets"), 800 each.
   - Brands (V300B): ROOMS's 7, each with its own colours from its look line; logo pbl_logo_<id>.webp and banner pbl_banner_<id>.webp
     (ROOMS paints them; until they are in the build the name is set in lettering on the brand's own gradient).
   - Rotation: one calendar for everyone, from the code. NIGHTFALL, FROSTBOUND and EMBERWORKS are live first; then every Tuesday, Thursday
     and Saturday at 6 am Pacific (DROPHOUR, the Street brands' hour), from Thu 2026-12-03, the next brand in ROOMS's order comes in and
     the oldest leaves. After MISCHIEF the order starts again (a brand added later, with {from}, joins the round that starts after it).
   - Each stay shows 4 a category (Hat; Body = body, neck and the slime's base pieces; Aura) for each pet, in a fixed seeded order; its
     next stay the next 4. A brand with 4 or fewer in a category shows them all. Pieces you own stay yours and wearable whatever is live
     (the Closet's Pet tab), and a live brand's page shows its pieces you own as well.
   - The page: like the Outlet Mall. A top row with Return, the brand you are looking at and "New brand in ..."; under it the pet big on
     its ring, your coins and the 3 live brands as logo buttons down the right; then the pet tabs; then the category tabs Hat, Body,
     Aura and Poses (icons), All first. The store's front lists the 3 live brands too.
   - Poses, per pet, in that pet's tab: Sit (frame 4), Sleepy (5), Happy (6), Crying (7 to 10, looping), 800 each. Try one and the pet
     card shows it; Checkout buys it for that pet only. A bought pose can be held: the pet then stands in it on the player card, on posts
     and in saved looks (and other players see it); Default goes back to the normal idle. Saved in S.p2.own[k].poses and .pose. The
     Town Hall pedestal keeps the neutral stance (Cal 11-23). Poses are never sold (29zz_v295.js).
   - Five pieces ROOMS put in brands had art but no name row (pets_clothes2.md batch 2, QA PASS): named here from ROOMS's lines. */
var V300B=[
 {id:"nightfall",name:"NIGHTFALL",look:"Midnight, gold, starlight",c:["#0d1130","#2a2f6e","#e9c25a"],
  ids:["ps_crown","ps_cape","ps_wings","ps_pearls","ps_sparkle","ps_comet","ps_planets","pw_circlet","pw_cape","pw_torc","pw_wisps","pv_halo","pv_wizard","pv_robe","pv_gemcollar","pv_stars","pv_gems"]},
 {id:"frostbound",name:"FROSTBOUND",look:"Glacier ice, silver",c:["#0e2433","#2c6a8a","#bfe9fb"],
  ids:["pw_antlers","pw_snowcrown","pw_earmuffs","pw_helm","pw_icicles","pw_parka","pw_cowl","pw_armour","pw_shards","pw_snowflakes","pw_cloud","pw_icefly","pw_aurora","pw_snowballs","ps_shell","ps_float"]},
 {id:"emberworks",name:"EMBERWORKS",look:"Forge fire, brass, clockwork",c:["#22110a","#7a3214","#ff9a3d"],
  ids:["pv_goggles","pv_headlamp","pv_horncaps","pv_hornring","pv_apron","pv_bomber","pv_compass","pv_key","pv_coins","pv_embers","pv_bolts","pv_gears","pv_lanterns","pv_planes","pv_feathers","pv_scrolls","ps_flames","ps_jetpack","ps_chainbelt","pw_tag"]},
 {id:"highline",name:"HIGHLINE",look:"Dark street and sport",c:["#14161b","#3a3f4a","#d7f25a"],
  ids:["pw_hoodie","pw_rugby","pw_gilet","pw_beanie","pw_collar","pw_ropebeads","pv_beret","pv_vest","pv_trench","pv_scarf","pv_kerchief","pv_buckle","ps_phones","ps_scarf","ps_pack","ps_beads"]},
 {id:"velvethour",name:"VELVET HOUR",look:"Black-tie evening, candlelight",c:["#120a10","#5a1a30","#f2c27b"],
  ids:["pw_tophat","pw_tailcoat","pw_ruff","pw_ribbonchoker","pw_earcuffs","pw_feathers","pv_argyle","pv_mantle","ps_bowler","ps_bow","ps_ruffle","ps_ribbons","ps_cardigan","ps_tassels","ps_bells","ps_fireflies"]},
 {id:"wayfarer",name:"WAYFARER",look:"Night travel, explorer kit",c:["#101a2c","#3b3a32","#f0b45a"],
  ids:["pw_ranger","pw_overalls","pw_sweater","pw_pawtrail","pv_toque","pv_saddle","pv_pack","pv_lifevest","ps_sailor","ps_sunhat","ps_umbrella","ps_goldfish","ps_petals"]},
 {id:"mischief",name:"MISCHIEF",look:"Black and gold, all play",c:["#0b0b0c","#2b2516","#e2b84c"],
  ids:["ps_bunnyears","ps_partyhat","ps_teacup","ps_balloon","ps_pompom","ps_daisybelt","ps_candies","pv_propeller","pv_egg","pw_pinecones"]}];
var V300START="2026-12-03",V300DAYS=[2,4,6],V300LIVE=3,V300PER=4,V300POSEP=800,V300SEL="",V300TRYP={};
var V300CATS=[["hat","Hat"],["body","Body"],["aura","Aura"]];
var V300POSES=[["sit","Sit",[4],"Sits and waits for you."],["sleepy","Sleepy",[5],"Curled up and fast asleep."],["happy","Happy",[6],"Its silliest, happiest moment."],["cry","Crying",[7,8,9,10],"Big wobbly tears, on a loop."]];
var V300PZ={};V300POSES.forEach(function(p){V300PZ[p[0]]=p});
/* the five pieces without a name row (ROOMS pets_clothes2.md, QA PASS); appended like 29zz_v234.js's rows, so no earlier order moves */
var V300NAMES=[["pw_tag","wolf","neck","Burgundy Tag Collar","A matte burgundy leather collar, silver stitching, a round blank silver tag and an amber stud."],
 ["pv_propeller","wyvern","head","Propeller Cap","A cream and amber panelled cap with a little brass propeller on top, between the horns."],
 ["pv_key","wyvern","neck","Brass Key Pendant","A small ornate brass key on a cream cord, an amber gem in the key's bow."],
 ["pv_buckle","wyvern","neck","Brass Buckle Collar","A matte burgundy leather collar with a brass buckle and a row of brass rivets."],
 ["ps_bowler","slime","head","Navy Bowler","A small navy bowler hat between the ears, a cream band, a gold pin."]];
V300NAMES.forEach(function(r){if(PCNAME[r[0]])return;try{V234ADDED[r[0]]=1}catch(e){}PCNAME[r[0]]=[r[3],r[4]];if(PCNAME_ADD[r[1]]&&PCNAME_ADD[r[1]].indexOf(r[0])<0)PCNAME_ADD[r[1]].push(r[0]);PCNAME_KIND[r[0]]=r[2]});
/* ---- the pieces ---- */
var V300BY={},V300OF={};V300B.forEach(function(b){V300BY[b.id]=b;b.ids.forEach(function(id){V300OF[id]=b.id})});
function v300Pet(id){var c=pzCl()[id];if(c)return c.pet;var p=String(id).slice(0,3);return p==="pw_"?"wolf":p==="pv_"?"wyvern":p==="ps_"?"slime":null}
function v300Kind(id){var c=pzCl()[id];return c?c.kind:(PCNAME_KIND[id]||"")}
function v300Cat(id){var k=v300Kind(id);return k==="head"?"hat":k==="aura"?"aura":k?"body":""}
function v300Art(n){try{var f=n+".webp",D=window.QBLoft&&QBLoft.data;return (window.QBART&&QBART[f])||(D&&D.arthash&&D.arthash[f]?D.loft.artBase+f+"?h="+D.arthash[f]:null)}catch(e){return null}}
/* ---- the calendar: drop days from V300START, the brand order round by round, each brand's stays ---- */
var V300SLOT=[],V300SEQ=[],V300YC={m:-1,y:""};
function v300SlotYmd(j){var x=V300SLOT.length?ymdN(V300SLOT[V300SLOT.length-1])+1:ymdN(V300START);
  while(V300SLOT.length<=j){if(V300DAYS.indexOf(ymdWd(x))>=0)V300SLOT.push(ymdOfN(x));x++}return V300SLOT[j]}
function v300Day(n){var m=Math.floor(n/6e4);if(V300YC.m!==m)V300YC={m:m,y:dropYmd(n)};return V300YC.y}
/* how many drops have happened by moment n */
function v300K(n){var d=v300Day(n==null?dropNow():n),k=0;while(v300SlotYmd(k)<=d)k++;return k}
/* the brand at place p of the order: places 0-2 are live at the start, place p from drop p-3 on */
function v300Seq(p){while(V300SEQ.length<=p){var at=V300SEQ.length,day=at<V300LIVE?V300START:v300SlotYmd(at-V300LIVE);
    var round=V300B.filter(function(b){return !b.from||b.from<=day});if(!round.length)round=V300B;round.forEach(function(b){V300SEQ.push(b.id)})}return V300SEQ[p]}
function v300Stay(p){var id=v300Seq(p),t=0;for(var q=0;q<p;q++)if(v300Seq(q)===id)t++;return t}
/* the live brands at n, newest first: {id, b, pos, stay, since} */
function v300Live(n){var k=v300K(n),out=[];for(var i=V300LIVE-1;i>=0;i--){var p=k+i,id=v300Seq(p);out.push({id:id,b:V300BY[id],pos:p,stay:v300Stay(p),since:p<V300LIVE?null:v300SlotYmd(p-V300LIVE),newest:i===V300LIVE-1})}return out}
function v300Next(n){n=n==null?dropNow():n;var k=v300K(n),d=v300SlotYmd(k);return {ymd:d,at:dropStart(d),in:v300Seq(k+V300LIVE),out:v300Seq(k)}}
/* a brand's pieces for one pet and category on its stay-th visit: 4 in the brand's fixed order, the next 4 next time */
function v300Half(bid,pet,cat,stay){var b=V300BY[bid];if(!b)return [];var C=pzCl(),L=b.ids.filter(function(id){return v300Pet(id)===pet&&v300Cat(id)===cat}).sort();
  L=v201Shuf(L,"v300|"+bid+"|"+pet+"|"+cat);var pick=L;if(L.length>V300PER){var st=((+stay||0)*V300PER)%L.length;pick=[];for(var i=0;i<V300PER;i++)pick.push(L[(st+i)%L.length])}
  return pick.filter(function(id){return !!C[id]})}
/* what a live brand shows a pet in a category: this stay's pieces, then the brand's others you own */
function v300Show(e,pet,cat){var h=v300Half(e.id,pet,cat,e.stay),C=pzCl();
  e.b.ids.forEach(function(id){if(h.indexOf(id)<0&&C[id]&&v300Pet(id)===pet&&v300Cat(id)===cat&&S.owned&&S.owned["pc_"+id])h.push(id)});return h}
/* the old per-line drop (29zz_v232.js) is what the live brands sell now */
pzDrop=function(line){if(!PETS[line])return [];var out=[];v300Live().forEach(function(e){V300CATS.forEach(function(c){v300Half(e.id,line,c[0],e.stay).forEach(function(id){if(out.indexOf(id)<0)out.push(id)})})});return out};
/* the brand a pet's page shows: the one picked while it is live, else the one with the most for this pet (the newest on a tie) */
function v300Sel(k){var L=v300Live();if(L.some(function(e){return e.id===V300SEL}))return V300SEL;
  var best=L[0],n=-1;L.forEach(function(e){var c=V300CATS.reduce(function(a,q){return a+v300Half(e.id,k,q[0],e.stay).length},0);if(c>n){n=c;best=e}});return best.id}
function v300Entry(id){return v300Live().filter(function(e){return e.id===id})[0]||null}
/* ---- poses ---- */
function v300P(k){try{var o=S&&S.p2&&S.p2.own;return o&&o[k]||null}catch(e){return null}}
function v300Owns(k,id){var P=v300P(k);return !!(P&&V300PZ[id]&&P.poses&&P.poses[id])}
function v300PoseOf(k){var P=v300P(k);return P&&P.pose&&v300Owns(k,P.pose)?P.pose:""}
function v300SetPose(k,id){var P=v300P(k);if(!P)return false;if(id&&!v300Owns(k,id))return false;if(id)P.pose=id;else delete P.pose;return true}
function v300TryP(k){var t=V300TRYP[k];return t&&V300PZ[t]&&!v300Owns(k,t)?t:""}
/* the crying loop: pictures marked data-v300cry step through frames 7-10 (each composite built once, then reused) */
var V300LOOP={},V300LN=0,V300LI={},V300CI=0;
function v300LoopAttr(k,w,other,base){var s=k+"|"+JSON.stringify(w||{})+"|"+(other?1:0)+"|"+(base?1:0),id=V300LI[s];if(!id){id=V300LI[s]="c"+(++V300LN);V300LOOP[id]={k:k,w:w||{},o:other?1:0,b:base?1:0}}return ' data-v300cry="'+id+'"'}
setInterval(function(){try{var L=document.querySelectorAll("img[data-v300cry]");if(!L.length)return;if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;V300CI=(V300CI+1)%4;
  [].forEach.call(L,function(im){var c=V300LOOP[im.getAttribute("data-v300cry")];if(!c)return;var f=7+V300CI,o0=P2OTHER,b0=V258BASE,s,key;P2OTHER=c.o;V258BASE=c.b;
    try{s=pzSprite(c.k,f,c.w);key=pzKey(c.k,f,c.w)}finally{P2OTHER=o0;V258BASE=b0}if(!s||s.plain)return;if(im.getAttribute("src")!==s.u){im.setAttribute("data-pzk",key);im.src=s.u}})}catch(e){}},280);
/* the pet holds its pose on the player card (pcHtml: yours, posts, saved looks, other players'), not on the Town Hall pedestal */
var V300F=null,V300CARD=0;
var v300Spr=pzSprite;pzSprite=function(who,f,worn,cb){if(V300F!=null&&f===0)f=V300F;return v300Spr.call(this,who,f,worn,cb)};
var v300Key=pzKey;pzKey=function(who,f,worn){if(V300F!=null&&f===0)f=V300F;return v300Key.call(this,who,f,worn)};
var v300Ped=pzPedPic;pzPedPic=function(pet,H){var ps=V300CARD&&pet&&typeof pet.p==="string"&&V300PZ[pet.p];if(!ps)return v300Ped.apply(this,arguments);
  V300F=ps[2][0];var h;try{h=v300Ped.apply(this,arguments)}finally{V300F=null}
  if(h&&ps[2].length>1)h=h.replace('<img class="fsh-pet"','<img class="fsh-pet"'+v300LoopAttr(pet.k,pet.w,!pet._me,0));return h};
var v300Pc=pcHtml;pcHtml=function(){V300CARD++;try{return v300Pc.apply(this,arguments)}finally{V300CARD--}};
var v300My=pzMyPet;pzMyPet=function(){var p=v300My.apply(this,arguments);try{if(p){var ps=v300PoseOf(p.k);if(ps)p.p=ps}}catch(e){}return p};
var v300Safe=pzSafePet;pzSafePet=function(p){var o=v300Safe.apply(this,arguments);try{if(o&&p&&typeof p.p==="string"&&V300PZ[p.p])o.p=p.p}catch(e){}return o};
var v300Snap=pcSnap;pcSnap=function(){var s=v300Snap.apply(this,arguments);try{if(s&&s.pet){var m=pzMyPet();if(m&&m.p)s.pet.p=m.p}}catch(e){}return s};
var v300World=socWorldDoc;socWorldDoc=function(){var d=v300World.apply(this,arguments);try{if(d&&d.pet){var m=pzMyPet();if(m&&m.p&&m.k===d.pet.k)d.pet.p=m.p}}catch(e){}return d};
/* a saved look's Wear puts its pet's pose back too, when that pet is out and the pose is owned */
var v300Wear=v242Wear;v242Wear=function(i){var L=null;try{L=v242List()[i]}catch(e){}var r=v300Wear.apply(this,arguments);
  try{var m=petMine();if(L&&L.card&&L.pet&&m&&L.pet.k===m.k){v300SetPose(m.k,L.pet.p&&v300Owns(m.k,L.pet.p)?L.pet.p:"");persist();render()}}catch(e){}return r};
/* ---- the page ---- */
function v300Vars(b){return '--b0:'+b.c[0]+';--b1:'+b.c[1]+';--b2:'+b.c[2]}
function v300Word(b,cls){var lg=v300Art("pbl_logo_"+b.id);return lg?'<img class="v300lg '+(cls||"")+'" src="'+lg+'" alt="'+esc(b.name)+'">':'<b class="v300wm '+(cls||"")+'">'+esc(b.name)+'</b>'}
function v300Cd(){var nx=v300Next();return 'New brand in <span class="v300t">'+cdTxt(nx.at-dropNow())+'</span>'}
function v300Top(k){var b=V300BY[v300Sel(k)],bn=v300Art("pbl_banner_"+b.id);
  return '<div class="v300top" style="'+v300Vars(b)+(bn?';--bn:url(&quot;'+esc(bn)+'&quot;)':'')+'"><div class="v300l"><button type="button" class="shub-back p2ret" data-shub="home">Return</button></div>'
    +'<div class="v300m">'+v300Word(b,"big")+'<small>'+esc(b.look)+'</small></div><div class="v300r"><span class="qs-cd v300cd">'+v300Cd()+'</span></div></div>'}
function v300Logos(k){var sel=v300Sel(k);return '<div class="v300brands" role="group" aria-label="Pet brands">'+v300Live().map(function(e){var b=e.b,on=e.id===sel,lg=v300Art("pbl_logo_"+b.id);
    return '<button type="button" class="v300b'+(on?" on":"")+'" data-v300b="'+b.id+'" aria-label="'+esc(b.name)+'" aria-pressed="'+on+'" title="'+esc(b.name)+'" style="'+v300Vars(b)+'">'
      +(lg?'<img src="'+lg+'" alt="">':'<span>'+esc(b.name)+'</span>')+(e.newest?'<i class="v300new">New</i>':'')+'</button>'}).join("")+'</div>'}
/* the pet card: the pet big on its ring (its held or tried pose), coins and the brands on the right, Checkout and Take off under */
p2TryHead=function(k){var o=p2(),P=o.own[k];if(!P)return "";var C=pzCl(),tl=p2TryList(k),worn=Object.assign({},pzWorn(k));tl.forEach(function(id){worn[pzSlot(C[id].kind)]=id});
  var tp=v300TryP(k),pose=tp||v300PoseOf(k),f=pose?V300PZ[pose][2][0]:0,sp=null,key="",base=P.form?1:0;V258BASE=base;try{sp=pzSprite(k,f,worn);key=pzKey(k,f,worn)}catch(e){}finally{V258BASE=0}
  var pic=sp?'<img class="p2mirpic v300pic" data-pzk="'+esc(key)+'" src="'+sp.u+'" alt="'+esc(P.n)+'"'+(pose==="cry"?v300LoopAttr(k,worn,0,base):"")+'>':"";
  var cost=tl.reduce(function(a,id){return a+(PC_PRICE[C[id].kind]||400)},0)+(tp?V300POSEP:0),n=tl.length+(tp?1:0);
  var cap=esc(P.n)+(pose?' &middot; '+esc(V300PZ[pose][1]):'')+(base?' <span class="p2first">(first form)</span>':'');
  var bask=n?'<div class="qs-bask">'+(S.coins>=cost?'<button class="qs-btn" data-act="v300check" data-id="'+k+'">Checkout ('+n+')</button>':'<button class="qs-btn ghost" disabled><i class="coin"></i>'+cost.toLocaleString()+' &middot; need '+(cost-S.coins).toLocaleString()+' more</button>')
    +'<button class="qs-link" data-act="v300off" data-id="'+k+'">Take off</button></div>':"";
  return '<aside class="qs-mirror v60m p2mir p2card v300mir'+(n?" trying":"")+'"><div class="qs-glass p2glass">'+pic+'</div><div class="v300side">'+coinPillHtml("p2coin v300coin")+v300Logos(k)+'</div>'
    +'<div class="qs-worn"><small class="v300cap">'+cap+'</small>'+bask+'</div></aside>'};
function v300PoseCard(k,id){var P=p2().own[k],cur=v300PoseOf(k),ps=id?V300PZ[id]:null,f=ps?ps[2][0]:0,own=!id||v300Owns(k,id),tp=v300TryP(k),w=pzWorn(k),sp=null,key="",base=P&&P.form?1:0;
  V258BASE=base;try{sp=pzSprite(k,f,w);key=pzKey(k,f,w)}catch(e){}finally{V258BASE=0}
  var pic=sp?'<img class="v300pp" data-pzk="'+esc(key)+'" src="'+sp.u+'" alt=""'+(id==="cry"?v300LoopAttr(k,w,0,base):"")+'>':"",btn;
  if(!id)btn=cur?'<button class="qs-btn alt" data-act="v300pose" data-id="'+k+'" data-p="">Back to default</button>':'<button class="qs-btn ghost" disabled>Holding</button>';
  else if(own)btn=cur===id?'<button class="qs-btn ghost" disabled>Holding</button>':'<button class="qs-btn alt" data-act="v300pose" data-id="'+k+'" data-p="'+id+'">Hold this pose</button>';
  else btn='<button class="qs-btn'+(tp===id?" alt":"")+'" data-act="v300ptry" data-id="'+k+'" data-p="'+id+'">'+(tp===id?"Trying":"Try")+' &middot; <i class="coin"></i>'+V300POSEP.toLocaleString()+'</button>';
  return '<article class="qs-card v300pose'+(own?" own":"")+((id||"")===cur?" on":"")+'" data-card="pose_'+(id||"default")+'"><div class="qs-img v300pimg">'+pic+'</div><h4>'+(ps?esc(ps[1]):"Default")+'</h4><p>'+(ps?esc(ps[3]):"Its everyday stance.")+'</p>'+btn+'</article>'}
function v300PoseGrid(k){return '<div class="qs-grid v300poses">'+[""].concat(V300POSES.map(function(p){return p[0]})).map(function(id){return v300PoseCard(k,id)}).join("")+'</div>'}
p2ClothesBase=function(k){var o=p2(),P=o.own[k],two=!!(P&&P.evo),tabs=two?'<nav class="qs-tabs p2forms"><button class="qs-tab'+(P2FORM===1?" on":"")+'" data-act="p2ft" data-id="1">I</button><button class="qs-tab'+(P2FORM===2?" on":"")+'" data-act="p2ft" data-id="2">II</button></nav>':"";
  if(two&&P2FORM===2)return tabs+'<p class="qs-note qs-lead">Nothing has been made in this size yet. Check back after the next drop.</p>';
  var e=v300Entry(v300Sel(k)),nm=esc(P?P.n:PETS[k].name);if(!e)return tabs;
  var secs=V300CATS.map(function(c){var L=v300Show(e,k,c[0]);
    return '<section class="qs-sec v300sec" data-v300c="'+c[0]+'"><h3>'+c[1]+'</h3>'+(L.length?'<div class="qs-grid">'+L.map(pzClCard).join(""):'<p class="qs-empty v300none">Nothing from '+esc(e.b.name)+' in '+c[1].toLowerCase()+' for '+nm+' this time. Try another brand.</p>')+(L.length?'</div>':'')+'</section>'}).join("");
  var poses=P?'<section class="qs-sec v300sec" data-v300c="poses"><h3>Poses</h3><p class="qs-note">For '+nm+' only. Held, it stands like this on your player card, posts and saved looks.</p>'+v300PoseGrid(k)+'</section>':"";
  return tabs+'<div class="qs-rack p2rack v300rack">'+secs+poses+'</div>'};
/* the store's front: the three brands now, and the next */
function v300Home(){var o=p2(),own=["slime","wolf","wyvern"].filter(function(k){return PETS[k]&&o.own[k]});
  return '<section class="qs-sec v300home"><h3>Pet brands</h3><p class="qs-note">Three at a time; a new one every Tuesday, Thursday and Saturday at 6 am, and the oldest leaves. <b>'+v300Cd()+'</b></p>'
    +'<div class="v300hb">'+v300Live().map(function(e){var b=e.b;return '<button type="button" class="v300b v300hbtn" data-v300go="'+b.id+'" style="'+v300Vars(b)+'"'+(own.length?'':' disabled')+' aria-label="'+esc(b.name)+'">'
      +(v300Art("pbl_logo_"+b.id)?'<img src="'+v300Art("pbl_logo_"+b.id)+'" alt="">':'<span>'+esc(b.name)+'</span>')+'<small>'+esc(b.look)+'</small>'+(e.newest?'<i class="v300new">New</i>':'')+'</button>'}).join("")+'</div></section>'}
var v300Store=p2Store;p2Store=function(){var h=v300Store.apply(this,arguments);try{if(typeof V233MARK!=="undefined"&&h===V233MARK)return h;
    if(P2TAB!=="home"&&PETS[P2TAB])return v300Top(P2TAB)+h;var i=h.indexOf('<section class="qs-sec"><h3>Companions</h3>');if(i>=0)h=h.slice(0,i)+v300Home()+h.slice(i)}catch(e){}return h};
/* repaint the card, the clothes' buttons and the poses without redrawing the app (29zz_v258.js) */
function v300Paint(k){try{v258Paint(k);var g=document.querySelector(".qshop .v300poses");if(g){var t=document.createElement("div");t.innerHTML=v300PoseGrid(k);g.replaceWith(t.firstElementChild)}}catch(e){try{render()}catch(x){}}}
function v300Checkout(k,go){var o=p2(),P=o.own[k];if(!P)return;var Cl=pzCl(),tl=p2TryList(k),tp=v300TryP(k),cost=tl.reduce(function(x,q){return x+(PC_PRICE[Cl[q].kind]||400)},0)+(tp?V300POSEP:0),n=tl.length+(tp?1:0);if(!n)return;
  if(!go){modal('<div class="card box2 qs-confirm"><div class="rm-head"><span class="label">Checkout</span>'+coinPillHtml()+'</div><h3>'+n+' '+(n>1?"things":"thing")+' for '+esc(P.n)+'</h3><ul>'
      +tl.map(function(q){return '<li><span>'+esc((PCNAME[q]||[q])[0])+'</span><b><i class="coin"></i>'+(PC_PRICE[Cl[q].kind]||400).toLocaleString()+'</b></li>'}).join("")
      +(tp?'<li><span>'+esc(V300PZ[tp][1])+' pose ('+esc(P.n)+' only)</span><b><i class="coin"></i>'+V300POSEP.toLocaleString()+'</b></li>':'')
      +'</ul><p class="note">Total <b><i class="coin"></i>'+cost.toLocaleString()+'</b>. You have '+S.coins.toLocaleString()+'.</p><div class="row"><button class="btn" data-act="v300buyok" data-id="'+k+'">Confirm purchase</button><button class="btn ghost" data-act="mclose">Keep looking</button></div></div>');return}
  if(S.coins<cost){pop("Need "+(cost-S.coins)+" more coins");return}closeModals();
  tl.forEach(function(q){var pr=PC_PRICE[Cl[q].kind]||400;S.coins-=pr;S.spent=(S.spent||0)+pr;S.owned["pc_"+q]=true;pzSetWear(k,pzSlot(Cl[q].kind),q)});
  if(tp){S.coins-=V300POSEP;S.spent=(S.spent||0)+V300POSEP;P.poses=P.poses&&typeof P.poses==="object"?P.poses:{};P.poses[tp]=1;P.pose=tp}
  delete P2TRY[k];delete V300TRYP[k];try{qbSnd("buy")}catch(x){}render();persist();try{socPublish(true)}catch(x){}
  pop("Bought "+(n>1?n+" things for "+P.n:tl.length?(PCNAME[tl[0]]||[tl[0]])[0]:V300PZ[tp][1]+" for "+P.n)+".")}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v300b],[data-v300go],[data-act^=v300]");if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.hasAttribute("data-v300b")){V300SEL=b.getAttribute("data-v300b");render();return}
  if(b.hasAttribute("data-v300go")){var o=p2(),own=["slime","wolf","wyvern"].filter(function(k){return PETS[k]&&o.own[k]}),m=petMine();if(!own.length)return;V300SEL=b.getAttribute("data-v300go");P2TAB=m&&o.own[m.k]?m.k:own[0];P2FORM=1;render();try{window.scrollTo(0,0)}catch(x){}return}
  var a=b.dataset.act,k=b.dataset.id,p=b.getAttribute("data-p")||"",P=p2().own[k];if(!P)return;
  if(a==="v300ptry"){if(!V300PZ[p]||v300Owns(k,p))return;if(V300TRYP[k]===p)delete V300TRYP[k];else V300TRYP[k]=p;v300Paint(k);return}
  if(a==="v300pose"){if(!v300SetPose(k,p))return;persist();v300Paint(k);try{socPublish(true)}catch(x){}pop(p?P.n+" holds "+V300PZ[p][1]+" on your card.":P.n+" is back to its everyday stance.");return}
  if(a==="v300off"){delete P2TRY[k];delete V300TRYP[k];v300Paint(k);return}
  if(a==="v300check"){v300Checkout(k,0);return}
  if(a==="v300buyok"){v300Checkout(k,1);return}},true);
/* category tabs as icons on the pet pages (29zz_v299.js draws All and Hat) */
var V300I={Body:'<path d="M5 9.5L9 6h6l4 3.5-1.6 9.5H6.6z"/><path d="M9 6c.6 1.6 1.7 2.4 3 2.4S14.4 7.6 15 6"/><path d="M12 8.4V19"/>',
  Aura:'<ellipse cx="12" cy="15.5" rx="8.5" ry="3.2"/><path d="M12 3.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"/><path d="M5.5 8l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5zM18.5 8l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z"/>',
  Poses:'<path d="M7.5 20.5c-1.6 0-2.3-1-2.3-2.6 0-4.4 2.4-7.4 4-8.4L8.7 4.8l2.7 2.4h1.8l2.7-2.4-.5 4.7c1.8 1.1 4 4 4 8.4 0 1.6-.7 2.6-2.3 2.6z"/><path d="M10 12.6h.01M14 12.6h.01"/>'};
function v300Icons(){try{[].forEach.call(document.querySelectorAll(".qshop.shub-pets .v81cats .v81c"),function(b){if(b.classList.contains("v299ic"))return;var n=b.getAttribute("data-v81")||"",pth=V300I[n];if(!pth)return;
      b.classList.add("v299ic");b.setAttribute("aria-label",n);b.setAttribute("title",n);b.innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+pth+'</svg>'})}catch(e){}}
var v300Render=render;render=function(){var r=v300Render.apply(this,arguments);v300Icons();return r};
htabCss("qb-v300-css",
  ".qshop.shub-pets .v300top{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px;margin:0 0 10px;padding:max(10px,env(safe-area-inset-top)) 10px 10px;min-height:66px;border-radius:18px;overflow:hidden;"
  +"border:1px solid rgba(255,255,255,.12);background:var(--bn,none) center/cover no-repeat,radial-gradient(120% 140% at 50% 0%,var(--b1) 0%,var(--b0) 70%)}"
  +".qshop.shub-pets .v300top::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.35));pointer-events:none}.qshop.shub-pets .v300top>*{position:relative;z-index:1}"
  +".qshop.shub-pets .v300l{justify-self:start}.qshop.shub-pets .v300l .shub-back{min-height:34px;max-width:100%;padding:4px 10px;font-size:12px;line-height:1.15;white-space:normal;background:rgba(10,12,22,.55);color:#fff;border-color:rgba(255,255,255,.25)}"
  +".qshop.shub-pets .v300m{justify-self:center;text-align:center;min-width:0;max-width:46vw;display:flex;flex-direction:column;align-items:center}.qshop.shub-pets .v300m small{display:block;margin-top:4px;font-size:9.5px;line-height:1.2;letter-spacing:.12em;text-transform:uppercase;color:#fff;opacity:.85;text-shadow:0 1px 3px rgba(0,0,0,.8)}"
  +".qshop.shub-pets .v300m img.v300lg{height:46px;width:auto;max-width:100%;object-fit:contain;filter:drop-shadow(0 2px 6px rgba(0,0,0,.6))}"
  +".qshop.shub-pets .v300wm{display:block;font:900 clamp(16px,4.8vw,22px)/1.05 'Copperplate','Copperplate Gothic Bold','Trajan Pro',Georgia,serif;letter-spacing:.07em;text-transform:uppercase;background:linear-gradient(180deg,#fff 0%,var(--b2) 62%,#fff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 4px rgba(0,0,0,.7))}"
  +".qshop.shub-pets .v300r{justify-self:end;text-align:right}.qshop.shub-pets .v300cd{display:block;margin:0;font-size:11px;line-height:1.3;max-width:86px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.8)}"
  /* the card: the pet big on the left, coins and brands on the right */
  +".qshop.shub-pets .qs-mirror.v300mir{display:flex!important;flex-wrap:wrap;align-items:flex-end;gap:8px;padding:8px!important}"
  +".qshop.shub-pets .qs-mirror.v300mir .qs-glass{flex:1 1 0;min-width:0;width:auto!important;height:auto!important;min-height:0!important;padding:0!important;display:flex;justify-content:center;align-items:flex-end}"
  +".qshop.shub-pets .qs-mirror.v300mir .p2mirpic{height:clamp(150px,46vw,196px);width:auto;max-width:100%;max-height:none;object-fit:contain;margin:0;display:block}"
  +".qshop.shub-pets .v300side{flex:none;align-self:stretch;display:flex;flex-direction:column;align-items:flex-end;gap:8px;min-width:0}.qshop.shub-pets .v300side .coinpill{margin:0}"
  +".qshop.shub-pets .v300brands{display:flex;flex-direction:column;gap:6px;align-items:flex-end}"
  +".qshop.shub-pets .v300b{position:relative;display:grid;place-items:center;width:clamp(96px,30vw,124px);height:46px;padding:4px 8px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:linear-gradient(135deg,var(--b0),var(--b1));color:#fff;cursor:pointer;box-sizing:border-box}"
  +".qshop.shub-pets .v300b img{max-width:100%;max-height:36px;object-fit:contain;display:block;filter:drop-shadow(0 1px 3px rgba(0,0,0,.6))}"
  +".qshop.shub-pets .v300b span{font:900 12px/1.05 'Copperplate','Copperplate Gothic Bold',Georgia,serif;letter-spacing:.06em;text-transform:uppercase;text-align:center;background:linear-gradient(180deg,#fff 10%,var(--b2) 75%);-webkit-background-clip:text;background-clip:text;color:transparent}"
  +".qshop.shub-pets .v300b.on{border:2px solid var(--accent,#ffb347);box-shadow:0 0 12px rgba(255,179,71,.45)}.qshop.shub-pets .v300b:disabled{opacity:.55;cursor:default}"
  +".qshop.shub-pets .v300new{position:absolute;top:-6px;right:-6px;padding:2px 6px;border-radius:8px;background:var(--b2);color:#111;font:800 9px/1.2 system-ui,sans-serif;font-style:normal;letter-spacing:.04em;text-transform:uppercase;box-shadow:0 1px 3px rgba(0,0,0,.5)}"
  +".qshop.shub-pets .qs-mirror.v300mir .qs-worn{order:3;flex:1 1 100%!important;display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;padding:0!important;min-width:0}"
  +".qshop.shub-pets .qs-mirror.v300mir .v300cap{font-size:12px;opacity:.85}.qshop.shub-pets .qs-mirror.v300mir .qs-bask{margin:0 0 0 auto!important;display:flex;align-items:center;gap:10px}"
  +".qshop.shub-pets .qs-mirror.v300mir .p2first{display:inline;font-size:11px;opacity:.7;margin:0}"
  /* poses and the empty note */
  +".qshop.shub-pets .v300pimg{display:flex;align-items:flex-end;justify-content:center}.qshop.shub-pets .v300pimg img{width:86%;height:86%;object-fit:contain}.qshop.shub-pets .v300pose.on .v300pimg{outline:2px solid var(--accent,#ffb347)}"
  +".qshop.shub-pets .v300none{margin:4px 0 10px;opacity:.8}"
  /* the front's brand row */
  +".qshop.shub-pets .v300hb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.qshop.shub-pets .v300hbtn{width:auto;height:auto;min-height:70px;padding:8px 6px;gap:4px;align-content:center}"
  +".qshop.shub-pets .v300hbtn small{display:block;font-size:9px;line-height:1.2;opacity:.8;text-align:center}.qshop.shub-pets .v300home .qs-note b,.qshop.shub-pets .v300t{white-space:nowrap}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV300={brands:V300B,by:V300BY,of:V300OF,cats:V300CATS,live:function(n){return v300Live(n).map(function(e){return {id:e.id,pos:e.pos,stay:e.stay,since:e.since,newest:e.newest}})},
  k:v300K,next:v300Next,slot:v300SlotYmd,seq:v300Seq,half:v300Half,show:function(id,pet,cat,n){var e=v300Live(n).filter(function(x){return x.id===id})[0];return e?v300Show(e,pet,cat):null},sel:function(k,id){if(id!=null)V300SEL=id;return v300Sel(k)},
  /* the drops from n for the next `weeks` weeks: the day, the moment, the brand in, the brand out, the three live after */
  schedule:function(weeks,n){n=n==null?dropNow():n;var k=v300K(n),end=ymdAdd(v300Day(n),7*(weeks||3)),out=[];for(var j=k;v300SlotYmd(j)<=end;j++)out.push({ymd:v300SlotYmd(j),at:dropStart(v300SlotYmd(j)),in:v300Seq(j+V300LIVE),out:v300Seq(j),live:[j+3,j+2,j+1].map(v300Seq)});return out},
  poses:V300POSES,price:V300POSEP,owns:v300Owns,poseOf:v300PoseOf,setPose:v300SetPose,tryPose:function(k,id){if(id==null)delete V300TRYP[k];else V300TRYP[k]=id;return v300TryP(k)},
  catOf:v300Cat,petOf:v300Pet,cardPet:function(){var m=pzMyPet();return m?{k:m.k,p:m.p||""}:null},snap:function(){return pcSnap()},world:function(){return socWorldDoc().pet},name:function(id){return PCNAME[id]||null},ped:function(pet,H){return pzPedPic(pet,H||100)}};
