/* ---------- Cal 2026-12-01: something at (almost) every level, and crawls spaced out ----------
   Cal: "Lets space out the crawls. Im at lvl 26 with only one ally but 3 crawls available. Lets make the spire crawl available at level 78. The
   later crawls should have a lot better rewards but take a longer time ... Starting from level 10, each level that has more than 1 unlocked
   feature, I want you to spread it out upwards so that each level unlocks something ... Instead add the UI upgrades that we are already getting
   or something else so that ALMOST every level has something unlocked. Level 20 for example has too many. Gate 3, second accessory slot, 5
   banners, corner flares. Space these out. Prioritize the class upgrades on whatever level they unlock in, and place the 5 banner upgrades in the
   next level if it falls on the same level unlock. push everything up so theres something at each level."
   - Dungeons, spaced and paying for their time: Cellar 1 (30 min, 55), Metro 14 (45 min, 90), Sewers 24 (1 h, 140), Clocktower Vault 36 (1.5 h,
     220), Crystal Mines 48 (2 h, 330), Sunken Arcade 62 (3 h, 480), Obsidian Spire 78 (4 h, 700). Coins are still times the day's quest effort.
   - From level 10 up, one unlock a level where possible. The class gates (10, 20, 30, 40, 50, 65, 80, 100), the dungeons and the Pet Store
     (15) keep their levels. Everything else that opens at 10 or later (each set of 5 banners, the second accessory, every interface effect
     and every Interface shop item) moves up: each set of 5 banners and the second accessory to the first free level at or after their own; then every
     interface effect and Interface shop item, in their old order, shared out evenly over the free levels left up to 99 (never earlier than
     they were). The level-up window now also names new Interface items, a new dungeon
     and the second accessory. Below level 10 nothing moves.
   - Nothing a player already reached is taken away: the first time this runs on a save it notes the player's level, and anything that was
     open at that level keeps its old level for them. */
var V274DNG={cellar:[1,30,55],metro:[14,45,90],sewer:[24,60,140],tower:[36,90,220],mines:[48,120,330],arcade:[62,180,480],spire:[78,240,700]};
try{DNG.forEach(function(d){var n=V274DNG[d.id];if(!n)return;if(d._lv0==null)d._lv0=d.lv;d.lv=n[0];d.mins=n[1];d.c=[n[2],n[2]];delete d.rec})}catch(e){}
var V274GATE=[10,20,30,40,50,65,80,100],V274IF={theme:1,frame:1,bg:1,pet:1,title:1,burst:1,buff:1,hud:1,sound:1,scene:1},V274ORIG=null,V274PLAN=null;
function v274Orig(){if(V274ORIG)return V274ORIG;var o={fx:{},bg:{},sh:{},acc:ECON.accLv};
  FX.forEach(function(f){o.fx[f[1]]=f[0]});PCBG.forEach(function(b){o.bg[b[0]]=b[3]||0});SHOP.forEach(function(r){if(V274IF[r[1]]&&typeof r[4]==="number")o.sh[r[0]]=r[4]});return V274ORIG=o}
/* the plan: item -> new level (for everyone); pinned levels are taken first */
function v274Plan(){if(V274PLAN)return V274PLAN;var O=v274Orig(),used={},plan={fx:{},bg:{},sh:{},acc:O.acc};
  V274GATE.forEach(function(l){used[l]=1});Object.keys(V274DNG).forEach(function(k){if(V274DNG[k][0]>=10)used[V274DNG[k][0]]=1});used[typeof PETLV!=="undefined"?PETLV:15]=1;
  var dead=typeof V61DEAD!=="undefined"?V61DEAD:{};
  var put=function(lv){var l=lv;while(used[l])l++;used[l]=1;return l};
  /* banners: one set per level they opened at */
  var bl={};Object.keys(O.bg).forEach(function(id){var l=O.bg[id];if(l>=10)(bl[l]=bl[l]||[]).push(id)});
  var items=[];Object.keys(bl).forEach(function(l){items.push({k:"bg",lv:+l,p:0,ids:bl[l]})});
  if(O.acc>=10)items.push({k:"acc",lv:O.acc,p:1});
  FX.forEach(function(f,i){if(f[0]>=10&&!dead[f[1]])items.push({k:"fx",lv:f[0],p:2,id:f[1],i:i})});
  SHOP.forEach(function(r,i){if(V274IF[r[1]]&&typeof r[4]==="number"&&r[4]>=10)items.push({k:"sh",lv:r[4],p:3,id:r[0],i:i})});
  items.sort(function(a,b){return a.lv-b.lv||a.p-b.p||(a.i||0)-(b.i||0)});
  /* the big ones (each set of banners, the second accessory) go to the first free level at or after their own (Cal: the banners "in the next
     level"); the effects and Interface items then share out the free levels left, from 10 to 99, evenly and in order, never earlier than
     their own level (packing them all at the first free level left 68 to 99 bare) */
  var setL=function(it,l){if(it.k==="bg")it.ids.forEach(function(id){plan.bg[id]=l});else if(it.k==="acc")plan.acc=l;else plan[it.k][it.id]=l};
  items.filter(function(it){return it.p<2}).forEach(function(it){setL(it,put(it.lv))});
  var minor=items.filter(function(it){return it.p>=2}),free=[];for(var L=10;L<=99;L++)if(!used[L])free.push(L);var n=minor.length,last=9;
  minor.forEach(function(it,i){var ideal=free.length&&n>1?free[Math.round(i*(free.length-1)/(n-1))]:it.lv;var l=put(Math.max(it.lv,ideal,last+1));last=l;setL(it,l)});
  return V274PLAN=plan}
/* this save's levels: the plan, except what was already open when it first ran here */
function v274Base(){try{if(!S||!S.created)return 0;if(typeof S.v274base!=="number"){S.v274base=effLvl();persist()}return S.v274base}catch(e){return 0}}
var V274K="";
function v274Apply(){try{var O=v274Orig(),P=v274Plan(),b=v274Base(),k=b+"|"+FX.length+"|"+PCBG.length+"|"+SHOP.length;if(k===V274K)return;V274K=k;
    var pick=function(old,nw){return (old!=null&&old<=b)?old:(nw!=null?nw:old)};
    FX.forEach(function(f){f[0]=pick(O.fx[f[1]],P.fx[f[1]])});PCBG.forEach(function(x){if(O.bg[x[0]]!=null)x[3]=pick(O.bg[x[0]],P.bg[x[0]])});
    SHOP.forEach(function(r){if(O.sh[r[0]]!=null)r[4]=pick(O.sh[r[0]],P.sh[r[0]])});ECON.accLv=pick(O.acc,P.acc);
    /* QA 12-01: a dungeon this save has already crawled stays open; one it could enter but never used moves to its new level, as Cal asked
       ("Lets space out the crawls. Im at lvl 26 with only one ally but 3 crawls available") */
    var Dg=null;try{Dg=dngInit()}catch(x){}var dc={};try{dc=v259Count()}catch(x){}var used=function(d){try{return (dc[d.id]>0)||!!(Dg&&(Dg.runs||[]).some(function(r){return r&&r.id===d.id}))}catch(x){return false}};
    DNG.forEach(function(d){var n=V274DNG[d.id];if(n&&d._lv0!=null)d.lv=used(d)?pick(d._lv0,n[0]):n[0]})}catch(e){}}
var v274Render=render;render=function(){v274Apply();return v274Render.apply(this,arguments)};
/* the level-up window names every unlock: also the Interface shop's new items, a new dungeon and the second accessory */
var v274Un=v79Unlocks;v79Unlocks=function(from,lv){v274Apply();var out=v274Un.apply(this,arguments);
  try{for(var L=from+1;L<=lv;L++){DNG.forEach(function(d){if(d.lv===L&&L>1)out.push("New dungeon: "+d.name)});if(ECON.accLv===L)out.push("A second accessory slot");
      SHOP.forEach(function(r){if(V274IF[r[1]]&&r[4]===L&&!(S.owned&&S.owned[r[0]]))out.push("New in Interface: "+r[2])})}}catch(e){}return out};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV274={plan:v274Plan,orig:v274Orig,apply:function(){V274K="";v274Apply()},dng:V274DNG,lv:function(){var o={};DNG.forEach(function(d){o[d.id]=[d.lv,d._lv0]});return o}};
