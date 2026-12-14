/* ---------- Cal 2026-12-14 (via APPROVALS): side income retune ----------
   Cal: "yes, side income receiving 25,000 coins is insane. It should not pay this much." Spec: docs/specs/2026-12-09_SPEC_side_income_cap.md
   (Cal 12-13: "no cap on side income", so no daily cap; each source is retuned instead, the three knobs of the proposal):
   1. Trophy lid on crawl coins (29zz_v396.js): everything the trophy sets add to crawl coins counts up to +50% (was +150%). Their other
      buffs (speed, finds, XP) are untouched.
   2. Crawl pay past level 30: a dungeon that opens after level 30 pays the best pay open at level 30 (Neon Sewers, 140) plus 10% per 20
      levels past 30, rounded to 5 (Rink 140 ... Spire 175; was 180 ... 700). Deep crawls, windfalls and the plan read this base, so they
      follow. Dungeons up to level 30 keep their pay.
   3. Business pay (ECON.bizDay, coins a day fully upgraded at full speed): Garden 1,500 -> 450, Restaurant 700 -> 180, every later room
      8% of what it was (rounded to 5). All 16 fully upgraded: 8,720 -> about 1,150 a day. Upgrades keep their "+N%" on the smaller base.
   4. Garden produce (QA 62d3c6dd: sold outside bizDay, about 810 a day at 3 visits and up to about 2,300 selling every few hours, more
      than every business together): ECON.vegCoin 6 -> 2 a piece. 29zzz_econ.js (after this file) scales vegCoin by EARNK at load, so the
      final value is set once every file has run. The Sell button now shows what it pays (it said 4 a piece and paid 6).
   Nothing already earned is taken back; only pay from now on changes. ECON.dayInc (which also prices permanent upgrades, Interface items
   and the Shop's level scaling) is not changed here: QA measures the new day and LEAD proposes a dayInc update separately. */
var V402LID=.5,V402L0=30,V402BASE=140,V402STEP=.10,V402PER=20,V402BIZ={garden:450,restaurant:180},V402BIZK=.08;
function v402Pay(lv){return Math.round(V402BASE*(1+V402STEP*(lv-V402L0)/V402PER)/5)*5}
var V402WAS={},V402VEG=2;
/* after 29zzz_econ.js's EARNK pass (the whole app is one script, so this runs once every file has loaded) */
setTimeout(function(){try{ECON.vegCoin=V402VEG}catch(e){}},0);
try{
  if(typeof V396CAP!=="undefined")V396CAP=V402LID;
  /* crawl pay: V274DNG[id] = [level, minutes, pay]; each DNG row's c holds the pay too (set from it at load) */
  if(typeof V274DNG!=="undefined")Object.keys(V274DNG).forEach(function(id){var n=V274DNG[id];if(!n||!(n[0]>V402L0))return;
    var p=v402Pay(n[0]);V402WAS[id]=n[2];n[2]=p;
    DNG.forEach(function(d){if(d.id===id)d.c=[p,p]})});
  /* business pay */
  if(typeof ECON!=="undefined"&&ECON.bizDay){ECON._bizDay0=ECON._bizDay0||JSON.parse(JSON.stringify(ECON.bizDay));
    Object.keys(ECON.bizDay).forEach(function(k){ECON.bizDay[k]=V402BIZ[k]!=null?V402BIZ[k]:Math.max(5,Math.round(ECON._bizDay0[k]*V402BIZK/5)*5)});
    if(typeof bizInit==="function"&&typeof BIZINIT!=="undefined"&&BIZINIT)bizInit()}
}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV402={pay:v402Pay,was:V402WAS,lid:function(){return typeof V396CAP!=="undefined"?V396CAP:null},
  dng:function(){return DNG.map(function(d){return [d.id,d.lv,d.c[0],typeof v214Pay==="function"?v214Pay(d):null]})},
  biz:function(){return {now:ECON.bizDay,was:ECON._bizDay0}},veg:function(){return ECON.vegCoin},
  coin:function(){var o={};Object.keys(ECON.bizDay).forEach(function(k){if(typeof ROOMT!=="undefined"&&ROOMT[k])o[k]=ROOMT[k].coin});return o},
  /* full-day check: coins an hour x every "+N%" x the hours it holds, which bizInit sets to equal bizDay */
  full:function(){try{bizReady()}catch(e){}var o={};Object.keys(ECON.bizDay).forEach(function(k){var T=typeof ROOMT!=="undefined"&&ROOMT[k];if(!T)return;var sp=0,cp=0;
    (ADDONS[k]||[]).forEach(function(a){var e=a[3]||{};if(e.retired)return;sp+=+e.p||0;cp+=+e.cap||0});o[k]=[Math.round(T.coin*(1+sp)*((T.store||8)+cp)),ECON.bizDay[k],!!BIZINIT]});return o}};
