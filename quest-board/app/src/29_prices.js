/* ---------- prices ----------
   A task pays about 50 coins and a good day about 1,000. So a small thing costs a few tasks
   and costs the same as every other small thing, anything normal fits inside one day, and
   only the moments that change a room cost a few days. See docs/ECONOMY.md. */
var PRICE={small:200,medium:400,large:800};
var PRICE_HUGE={r_x1:1500,r_x2:3000,r_patio:2000,r_bar:2500,r_noir:2500,r_t3:1500,
 g_x1:1200,g_x2:2500,g_green1:1500,g_green2:4000,g_fount:1500,
 t_aud:2500,t_wing:2000,t_bar:1500,au_scr2:1500,au_imax:4000,au_proj2:2000,au_recline:1500,
 bd_ward2:1000,bd_lair:2500,bd_patio:1500};
function priceFlat(a){var id=a[0],e=a[3]||{};if(e.fp)return a[2];if(PRICE_HUGE[id])return PRICE_HUGE[id];if(!a[2])return 0;
  if(e.g==="Decor"||e.g==="Menu"||e.g==="Grounds")return a[2]>6000?PRICE.medium:PRICE.small;
  return a[2]<=1200?PRICE.small:a[2]<=6000?PRICE.medium:PRICE.large}
Object.keys(ADDONS).forEach(function(k){(ADDONS[k]||[]).forEach(function(a){a[2]=priceFlat(a);if(a[3]&&a[3].p)a[3].p=Math.round(a[3].p*50)/100})});
/* Cal, 2026-11-09 ("very very accessible"; the Garden and Restaurant on day 1-2): story lots and openers at about a third */
ROOMT.restaurant.cost=500;ROOMT.garden.cost=200;ROOMT.theater.cost=1000;ADDONS.theater=TH_UPS;ADDONS.auditorium=AU_UPS;
ROOMT.boba.cost=600;ROOMT.mall.cost=1200;ROOMT.club.cost=1500;
/* interface items and permanent buffs: top out within a few days too */
SHOP.forEach(function(it){var e=it[6]||{};if(it[1]==="buff")it[3]=it[3]<=1500?1000:it[3]<=6000?1500:2500;
  else if(!e.gar&&!e.basic&&it[3]>800)it[3]=it[3]<=2000?1000:it[3]<=5000?1500:2500});
/* Cal, 2026-11-05 (docs/PROGRESSION.md): rooms later in the story cost more, since passive income and dungeons pay more by then. */
var ROOMSTEP={garden:1,restaurant:1.25,boba:1.5,dessert:1.75,skybar:2,speakeasy:2,rooftop:2.5,mall:3,theater:3.5,auditorium:3.5,arcade:4.5,rhythm:4.5,vr:4.5,bowling:5,karaoke:5.5,club:6};
Object.keys(ROOMSTEP).forEach(function(k){(ADDONS[k]||[]).forEach(function(a){if(a[2])a[2]=Math.round(a[2]*ROOMSTEP[k]/50)*50})});
/* Cal, 2026-11-05: equipment earns, decor does not. Better kitchen gear means more coins; new art or a nicer table design does
   not. Decor's share of a room's income moves onto its equipment, so a fully upgraded room earns what it did before. A room's
   own data can say {decor:1} or {earn:1} to settle any upgrade this guesses wrong. */
var UPEARN=/^(Kitchen|Menu|Seating|Staff|Money|Counter|Expansion|Snacks|Screen|Projector|Sound|Seats|Plots|Tools|Water|Orchard|Bar)$/,
    UPDECO=/^(Decor|Walls|Floors|Grounds)$/,
    UPSELLN=/\b(cooler|menu|ticket|booth|bar|counter|register|oven|grill|stove|fryer|machine|kiosk|stand|cart|tap|station|press)\b/i,
    UPDECON=/\b(art|painting|poster|mural|vases?|sculpt\w*|sconces?|chandeliers?|neon|sign|plants?|planters?|flowers?|rug|curtains?|frames?|lamps?|lights|lanterns?|garland|mirror|wallpaper|statue|pictures|olive trees?|candles?|disco ball|trophy|trophies)\b/i;
function upIsDecor(a){var e=a[3]||{};if(e.decor)return true;if(e.earn||e.opens)return false;if(UPEARN.test(e.g||"")||UPSELLN.test(a[1]))return false;return UPDECO.test(e.g||"")||UPDECON.test(a[1])}
/* QA's upgrade income review (2026-11-05): settled by hand where the guess is wrong */
var UPFLAG={t_arc:{earn:1},bo_art:{decor:1},de_sakura:{decor:1},rh_eq:{decor:1},ml_foun:{earn:1},vr_wall:{earn:1}};/* Cal: the fountain and the projection wall draw a crowd, so they earn */
Object.keys(ADDONS).forEach(function(k){(ADDONS[k]||[]).forEach(function(a){if(UPFLAG[a[0]])a[3]=Object.assign(a[3]||{},UPFLAG[a[0]])})});
Object.keys(ADDONS).forEach(function(k){if(!ROOMT[k]||!(ROOMT[k].coin||ROOMT[k].food))return;var L=ADDONS[k]||[],p0=0,p1=0;
  L.forEach(function(a){var e=a[3]||{};p0+=e.p||0;if(!upIsDecor(a))p1+=e.p||0});if(!p0||!p1)return;
  L.forEach(function(a){var e=a[3];if(!e||!e.p)return;e.p=upIsDecor(a)?0:Math.round(e.p*p0/p1*1000)/1000;if(upIsDecor(a)){e.decor=1;/* QA: looks-only upgrades must not say they earn */if(typeof a[4]==="string")a[4]=a[4].replace(/\s*Earns \+\d+% here\./,"")}
    /* the line states what it really earns after decor's share moved onto equipment */
    else if(typeof a[4]==="string")a[4]=a[4].replace(/Earns \+\d+% here\./,"Earns +"+Math.round(e.p*100)+"% here.")})});
/* ---------- test controls: a small button on every screen. Remove before release. ---------- */
/* Testing (Cal, 2026-11-06): new characters on the test copy start at this level, trials passed. Set to 0 (or remove) at release. */
var QB_TEST_START=0;
function qbWeek(){qbSetShift(qbShift()+7*864e5);S.testFree=7;persist();render();pop("Skipped one week");setTimeout(brandCheck,200);setTimeout(function(){try{styCheck()}catch(e){}},600)}
function qbReset(){loaded=false;qbSetShift(0);try{localStorage.removeItem("quest-board")}catch(e){}var go=function(){location.reload()};if(db&&DOC)db.doc(DOC).delete().then(go,go);else go()}
/* a page still open from an older version stops saving as soon as a newer version has saved, so it cannot overwrite that progress */
function qbWatchSave(){if(!db||!DOC||!db.doc(DOC).onSnapshot)return;db.doc(DOC).onSnapshot(function(s){var d=s&&s.exists?s.data():null;if(d&&(+d.appv||0)>APPV&&!newerSeen){newerSeen=true;showUpdate(+d.appv)}})}
function qbRestore(){if(!db||!MYUID){pop("No backup on this device");return}db.doc("data/users/"+MYUID+"/backup").get().then(function(s){if(!s.exists){pop("No backup yet");return}loaded=false;db.doc(DOC).set(s.data()).then(function(){try{localStorage.removeItem("quest-board")}catch(e){}location.reload()},function(){location.reload()})})}
setTimeout(function(){try{qbWatchSave()}catch(e){}if(window.__qbGuest||(window.QB_WEB&&QB_WEB.noTest)||document.getElementById("qbt"))return;var d=document.createElement("div");d.id="qbt";d.innerHTML='<div class="qbt-m" hidden><button data-q="next">Next event</button><button data-q="all">Unlock everything</button><button data-q="review">Review</button><button data-q="rooms">Rooms</button><button data-q="w">Skip a week</button><button data-act="simlvl">Level up</button><button data-act="simcoin">Get 10,000 coins</button><button data-q="b">Restore backup</button><button data-q="r">Reset everything</button></div><button class="qbt-t" data-q="t">Test</button>';document.body.appendChild(d);var m=d.querySelector(".qbt-m"),armed=0;
  d.addEventListener("click",function(e){var b=e.target.closest("[data-q]");if(!b)return;var q=b.dataset.q;if(q==="t")m.hidden=!m.hidden;if(q==="w")qbWeek();if(q==="rooms"){m.hidden=true;qbRooms()}if(q==="review"){m.hidden=true;qbReview()}if(q==="all"){m.hidden=true;qbUnlockAll()}if(q==="next"){m.hidden=true;qbtNextEvent()}if(q==="b")qbRestore();if(q==="r"){if(armed)qbReset();else{armed=1;b.textContent="Tap again to wipe it all";setTimeout(function(){armed=0;b.textContent="Reset everything"},4000)}}})},600);
/* Temporary, the owner's device only: how smoothly the game runs on the real phone. Each time the tab changes or a window opens
   or closes, it counts frames for 5 s, then writes the last 16 samples to diag/perf, where Claude can read them. Remove it with
   the phone log (qbFrame) at release. */
/* Cal, 2026-11-13 ("Read my phone's speed log"): the log only held this visit, so each opening wiped the last; it now keeps the last 40
   samples on this phone, samples every 30 s while The Loft, Town or Players is open, and times each tab tap to the next frame (tap) */
var QBPX={pan:0,js:0,runs:0};
var QBPL=(function(){try{var a=JSON.parse(localStorage.getItem("qb-perf")||"[]");return Array.isArray(a)?a.slice(-40):[]}catch(e){return []}})(),QBPT=0,QBPK="",QBPB=0,QBPS=0;
function qbPerfSave(){try{QBPL=QBPL.slice(-40);localStorage.setItem("qb-perf",JSON.stringify(QBPL))}catch(e){}clearTimeout(QBPT);QBPT=setTimeout(function(){try{if(!db||!ownerView||window.__qbGuest)return;db.doc("diag/perf").set({appv:APPV,ua:navigator.userAgent,dpr:devicePixelRatio,w:innerWidth,h:innerHeight,cores:navigator.hardwareConcurrency||0,mem:navigator.deviceMemory||0,photo:JSON.stringify(window.__qbPhotoT||null),log:JSON.stringify(QBPL)}).catch(function(){})}catch(e){}},1500)}
document.addEventListener("click",function(e){try{if(!db||!ownerView||window.__qbGuest)return;var b=e.target.closest&&e.target.closest("[data-act=nav],[data-act=htab]");if(!b)return;var t0=performance.now(),to=b.dataset.v||("hall/"+(b.dataset.t||""));
  requestAnimationFrame(function(){requestAnimationFrame(function(){QBPL.push({why:"tap",to:to,ms:Math.round(performance.now()-t0),t:Date.now()});qbPerfSave()})})}catch(x){}},true);
function qbPerf(why){try{if(QBPB||window.__qbGuest||!db||!ownerView||document.hidden)return;QBPB=1;
  var t0=performance.now(),last=t0,n=0,worst=0,slow=0,long=0,po=null;QBPX.pan=0;QBPX.js=0;QBPX.runs=0;
  try{po=new PerformanceObserver(function(l){long+=l.getEntries().length});po.observe({entryTypes:["longtask"]})}catch(e){}
  var done=function(){QBPB=0;if(po)po.disconnect();var an=0;try{an=document.getAnimations().filter(function(a){return a.playState==="running"}).length}catch(e){}
    QBPL.push({why:why,tab:view,win:!!document.querySelector("#layer .modal"),room:((document.querySelector("#layer .rmodal .rm-title")||{}).textContent||""),fps:+(n/5).toFixed(1),worst:Math.round(worst),slow:slow,long:long,anim:an,nodes:document.getElementsByTagName("*").length,img:document.images.length,
      /* v0.99: the Loft's own work in those 5 s: pan/zoom redraws (pan), ms of script in the people loop (js, over lr runs), people on screen (ag) */
      pan:QBPX.pan,js:Math.round(QBPX.js),lr:QBPX.runs,ag:(function(){try{var L=window.LFA||{};return Object.keys(L).filter(function(k){return !L[k]._off}).length}catch(e){return -1}})(),t:Date.now()});QBPS=Date.now();qbPerfSave()};
  var f=function(t){n++;var d=t-last;last=t;if(d>worst)worst=d;if(d>50)slow++;if(t-t0<5000)requestAnimationFrame(f);else done()};
  requestAnimationFrame(f)}catch(e){QBPB=0}}
setInterval(function(){if(!loaded)return;var k=view+"|"+!!document.querySelector("#layer .modal");if(k!==QBPK){QBPK=k;qbPerf("change")}else if(/^(hideout|hall|players)$/.test(view)&&Date.now()-QBPS>30000)qbPerf("stay")},2500);
/* Temporary, the owner's device only (QA, after v0.53): how this visit loaded, written to diag/load. Each script's transfer size
   (0 = from the phone's cache; a few hundred bytes = the server said not modified, counted as checked), its body size and time, and when the
   loading bar showed and went (window.__qbLoad, set by app/loader.html). The last 6 visits are kept. Remove it at release. */
setTimeout(function(){try{if(window.__qbGuest||!db||!ownerView)return;
  var rs=performance.getEntriesByType("resource").filter(function(e){return /\.js(\?|$)/.test(e.name)&&/\?h=/.test(e.name)}).map(function(e){
    return {n:e.name.split("/").pop().split("?")[0],tx:e.transferSize||0,body:e.decodedBodySize||0,ms:Math.round(e.duration)}});
  var L=window.__qbLoad||{},nav=(performance.getEntriesByType("navigation")[0])||{},one={appv:APPV,t:Date.now(),bar:Math.round(L.shown||0),ready:Math.round(L.ready||0),
    dcl:Math.round(nav.domContentLoadedEventEnd||0),tx:rs.reduce(function(a,r){return a+r.tx},0),body:rs.reduce(function(a,r){return a+r.body},0),cached:rs.filter(function(r){return !r.tx}).length,checked:rs.filter(function(r){return r.tx&&r.tx<4096&&(!r.body||r.tx<r.body/50)}).length,files:rs.length,js:rs,how:nav.type||"",was:window.__qbWas||null};
  var ref=db.doc("diag/load");ref.get().then(function(sn){var old=[];try{old=JSON.parse((sn.exists&&sn.data().log)||"[]")}catch(e){}
    old.push(one);return ref.set({ua:navigator.userAgent,w:innerWidth,h:innerHeight,log:JSON.stringify(old.slice(-6))})}).catch(function(){})}catch(e){}},9000);
