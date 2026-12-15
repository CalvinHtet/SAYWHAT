/* ---------- Cal 12-15 declutter #1: the day-one tabs and the free Walk-in Closet ----------
   Cal: "The first 3 tabs should be Board, Training and Town. After 4 Loft upgrades, the 5th upgrade should be the free walk-in closet,
   which unlocks the Shop tab." Then (Q1): "Loft should be tab 3".
   - The Loft and Town are open from day one (they were level 2, one unlock a day): Board, Training, The Loft, Town. They no longer
     take an unlock day.
   - The Walk-in Closet (bd_ward2) is free and comes on offer once 4 Bedroom upgrades are bought (was 600 coins at level 3, or 30% of
     the Bedroom). The Shop opens with it, as before (areaGate). The Lair still opens Crawls, last.
   - A save that was already level 3 or more without the Closet keeps its level-3 offer (nobody loses an upgrade they could buy), and it
     is free for them too.
   - The Loft and Town tours no longer say "You unlocked": there is nothing to unlock on day one. */
var V406UPS=4;
try{AREAS.forEach(function(a){if(a[0]==="hideout"||a[0]==="hall")a[2]=1})}catch(e){}
try{ECON.unlock.closet={at:"bedroom",n:V406UPS}}catch(e){}
CLOSETP=0;try{v33Closet()}catch(e){}
function v406On(){return !!(typeof loaded!=="undefined"&&loaded&&S&&S.created)}
/* QA 12-15 HIGH: tourInit (29zy_tour.js) takes a save that has The Loft open for an old one (no calm week, every tour marked seen). With
   The Loft at level 1 every new save has it from its first areaOn(), so tourInit's fresh test now looks only at XP and tasks done: The
   Loft is hidden from it for that one call and put back after */
var v406AreaOn=areaOn;areaOn=function(){var o=v406AreaOn.apply(this,arguments);if(v406On()&&S.calm!==undefined&&o===S.areaOn&&!(o.hideout&&o.hall)){o.hideout=1;o.hall=1}return o};
var v406TourInit=tourInit;tourInit=function(){if(!v406On()||S.calm!==undefined)return v406TourInit.apply(this,arguments);
  var A=S.areaOn&&typeof S.areaOn==="object"?S.areaOn:null,h=A&&A.hideout,fresh=!(+S.total>0)&&(+S.xp||0)<50;if(A&&fresh)delete A.hideout;
  try{return v406TourInit.apply(this,arguments)}finally{if(A&&h)A.hideout=1;if(S.calm!==undefined){try{areaOn()}catch(e){}setTimeout(function(){try{render()}catch(e){}},0)}}};
/* the old level-3 route, for saves that had it */
function v406Old(){if(!v406On())return false;if(S.v406==null){S.v406=(effLvl()>=CLOSETLV&&!hasRoom("closet"))?1:0;try{persist()}catch(e){}}return S.v406===1}
var v406Line=unlockLine;unlockLine=function(t,d){if(t!=="closet")return v406Line.apply(this,arguments);
  var l=v406Line.apply(this,arguments);if(l&&l[0]==="lv"&&!v406Old()){/* v143's level line: not for new saves */
    var r=slotOf("bedroom"),f=r?roomFill(r):{n:0};return unlockUps("at",f.n>=V406UPS,rmName("bedroom"),f.n,V406UPS)}
  return l};
try{TOURS.forEach(function(t){if(t.id==="hideout"){t.steps[0].t="The Loft";t.steps[0].x="Your own place to build up. Tap here."}
  if(t.id==="hall"){t.steps[0].t="Town";t.steps[0].x="See what everyone playing is up to. Tap here."}})}catch(e){}
try{(ADDONS.bedroom||[]).forEach(function(a){if(a[0]==="bd_ward2")a[4]="Free once you've bought "+V406UPS+" Bedroom upgrades. Opens a whole new room through a glowing door, and the Shop opens with it."})}catch(e){}

if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV406={nav:function(){return [].map.call(document.querySelectorAll(".nav .bar button"),function(b){return b.dataset.v+(b.classList.contains("lk")?":locked":"")})},
  line:function(){return unlockLine("closet")},old:v406Old,price:function(){var a=(ADDONS.bedroom||[]).filter(function(x){return x[0]==="bd_ward2"})[0];return a&&a[2]},
  room:function(i){roomModal(i)},areas:function(){return AREAS.map(function(a){return a[0]+":"+a[2]})},on:function(){return areaOn()},gate:function(k){return areaGate(k)}};
