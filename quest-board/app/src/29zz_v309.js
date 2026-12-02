/* ---------- Cal 2026-12-02: the Game Room earns for you, and it is yours ----------
   Cal: "The game room should have a passive money system. It's still part of the loft and should be personal." It was set up as a
   service room (SVC.gameroom, 20_loft.js): customers queued at the cabinets, it wanted crew to take orders, and a tip jar paid a few
   coins. Now:
   - No customers, crew orders, menu or tip jar: the service setup is dropped, as the Theater and the Garden drop theirs
     (23_theater.js, 22_garden.js). Your allies still come to unwind there (allyRooms, 26_world.js).
   - Game nights: the room earns coins every hour on its own, ECON.gameDay.base a day once it is built, up to ECON.gameDay.full with
     every upgrade (each upgrade adds by its price, like the Room Bonus). Nothing to staff, no town efficiency: it is personal.
   - It banks up to a day (ECON.gameDay.hold hours); the room window shows what is ready and a Collect button. It starts counting the
     first time the room is seen with this version, so nobody is paid for time before it existed. */
ECON.gameDay={base:60,full:300,hold:24};
try{delete SVC.gameroom}catch(e){}
function v309Room(){try{for(var i=0;i<S.base.slots.length;i++){var r=S.base.slots[i];if(r&&r.t==="gameroom")return {i:i,r:r}}}catch(e){}return null}
function v309Share(r){var all=(ADDONS.gameroom||[]).filter(function(a){return !(a[3]&&a[3].retired)}),tot=0,own=0;
  all.forEach(function(a){tot+=a[2];if(r&&r.a&&r.a[a[0]])own+=a[2]});return tot?own/tot:0}
function v309Day(r){var G=ECON.gameDay;return Math.round(G.base+(G.full-G.base)*v309Share(r))}
function v309State(){var g=v309Room();if(!S.v309)S.v309={t:Date.now(),c:0,d:g?v309Day(g.r):0};return S.v309}
/* the rate in force since t is d; an upgrade changes the room's day, so what the old rate made is banked first, then the new one runs */
function v309Sync(){var g=v309Room();if(!g)return null;var st=v309State(),cur=v309Day(g.r);if(st.d==null)st.d=cur;
  if(st.d!==cur){var now=Date.now(),hrs=Math.min(ECON.gameDay.hold,Math.max(0,(now-st.t)/3600000));st.c=Math.min(cur*ECON.gameDay.hold/24,st.c+st.d*hrs/24);st.t=now;st.d=cur;try{persist()}catch(e){}}
  return st}
/* coins ready now: whole coins earned since the last collect, up to the hold */
function v309Ready(){var st=v309Sync();if(!st)return 0;var hrs=Math.min(ECON.gameDay.hold,Math.max(0,(Date.now()-st.t)/3600000));
  return Math.floor(Math.min(st.d*ECON.gameDay.hold/24,st.c+st.d*hrs/24))}
function v309Take(){var n=v309Ready();if(n<1){try{pop("Nothing to collect yet")}catch(e){}return 0}
  S.coins+=n;S.earnedC=(S.earnedC||0)+n;var g0=v309Room();S.v309={t:Date.now(),c:0,d:g0?v309Day(g0.r):0};persist();try{qbSnd("buy")}catch(e){}try{pop("+"+n.toLocaleString()+" coins from game nights")}catch(e){}
  v309Paint();try{V231KEEP=window.scrollY}catch(e){}return n}
function v309Html(){var g=v309Room();if(!g)return "";var n=v309Ready(),d=v309Day(g.r),full=n>=Math.floor(d*ECON.gameDay.hold/24);
  return '<div class="obr"><span>Game nights</span><em>about '+d.toLocaleString()+' coins a day</em></div>'
    +'<div class="obr"><span>Ready to collect</span><em class="v309n" style="color:'+(full?"#ffd56b":"#8cf0a8")+'">'+n.toLocaleString()+' coins'+(full?' (full)':'')+'</em></div>'
    +'<button type="button" class="btn v309go" data-v309="take"'+(n<1?' disabled':'')+'>Collect</button>'
    +'<p class="v309p">Your Game Room earns while you are away and holds up to a day. Every upgrade raises the rate.</p>'}
function v309Paint(){var p=document.getElementById("v309panel");if(p&&p.isConnected)p.innerHTML=v309Html()}
function v309Put(i){try{var rm=S.base.slots[i];if(!rm||rm.t!=="gameroom")return;var rb=document.querySelector("#layer .rmodal .rm-scroll");if(!rb||rb.querySelector("#v309panel"))return;
    v309Sync();var d=document.createElement("div");d.id="v309panel";d.className="obpanel mono v309";rb.insertBefore(d,rb.firstChild);v309Paint()}catch(e){}}
/* the room window (roomModal, 30_app_b.js) redraws its scroll area on open and after each purchase (lfPvStart runs with it) */
var v309Rm=roomModal;roomModal=function(i){var r=v309Rm.apply(this,arguments);v309Put(i);return r};
var v309Pv=lfPvStart;lfPvStart=function(i,mm){var r=v309Pv.apply(this,arguments);v309Put(i);return r};
setInterval(function(){try{var p=document.getElementById("v309panel");if(p&&p.isConnected){var n=p.querySelector(".v309n"),v=v309Ready();if(n&&n.getAttribute("data-n")!==String(v)){v309Paint();p.querySelector(".v309n").setAttribute("data-n",v)}}}catch(e){}},5000);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-v309="take"]');if(!b)return;e.preventDefault();e.stopPropagation();v309Take()},true);
/* its "How it works" (29zz_v219.js) says what it earns; the old "+2% XP while built" is the Room Bonus now (29e_economy.js) */
try{Object.keys(ROOMHELP).forEach(function(k){var h=ROOMHELP[k];if(!h||h.t!=="The Game Room is open")return;
    h.pts=[["Make it fun","Upgrades add games and places to sit."],["Game nights","It earns coins on its own: about "+ECON.gameDay.base+" a day once built, up to "+ECON.gameDay.full+" with every upgrade. Collect them in the room; it holds up to a day."],
      ["A little extra","Every upgrade adds to the Room bonus too: up to "+ECON.roomBonus+"% more XP on every quest."]]})}catch(e){}
htabCss("qb-v309-css",".obpanel.v309 .v309go{width:100%;margin:8px 0 4px}.obpanel.v309 .v309p{margin:4px 0 0;font-size:12px;opacity:.75;font-family:inherit;line-height:1.35}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV309={ready:v309Ready,day:function(){var g=v309Room();return g?v309Day(g.r):0},take:v309Take,
  age:function(h){v309Sync();v309State().t=Date.now()-h*3600000;v309Paint()},st:function(){return S.v309},svc:function(){return !!(typeof SVC!=="undefined"&&SVC.gameroom)},
  open:function(){var g=v309Room();if(g)roomModal(g.i);return g?g.i:-1},own:function(n){var g=v309Room();if(!g)return;g.r.a=g.r.a||{};(ADDONS.gameroom||[]).slice(0,n).forEach(function(a){g.r.a[a[0]]=1})}};
