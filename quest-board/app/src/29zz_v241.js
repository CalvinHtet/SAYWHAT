/* ---------- Cal 2026-11-30: the Players tab: rank arrows, live streaks, an honest town meter ----------
   "In this player tab, I want a green up arrow next to the left side of the lvl if that character went up ... in the rankings. And a
   red down arrow if they went down. For the weekly town experience, only count people who have a streak of more than 2 days. Make sure
   that the streak disappears if they miss a day and are not protected by a streak freeze. Because right now it is still counting the
   inactive players towards the weekly town goal."
   - Streaks. A missed day that no streak freeze covers (nor the one free miss a week, 30_app_b.js streakGap) now ends the streak: it
     shows 0, and the next active day starts again at 1 (it used to keep half). Other players' streaks were shown as they last published
     them, so someone who stopped opening the app kept "Streak: 7 days" for ever. The world doc now also carries ld (their last active
     day), fz (freezes) and fwk (their free-miss week), and every viewer works the streak out for today from those. An older doc without
     them counts as lapsed once the player has not opened the app for two days.
   - The town meter (29g_town.js) counts only players on a streak of 3 days or more, you included; its goal scales with them.
   - Rank arrows: each row shows a green up or red down arrow left of "Lv" when that player's place differs from the last day you
     looked (S.v241rk: yesterday's places kept, today's updated).
   - The coin pill that floats in once you scroll no longer shows in the Town Hall: it sat on the Players tab. */
ECON.streakKeep=0;
function v241Gap(g,fz,fwk){var miss=Math.max(0,g-1),free=miss>0&&ECON.freeMiss&&fwk!==wkKey()?1:0,use=Math.max(0,miss-free);return g<99&&use<=(+fz||0)}
streakNow=function(){if(!S.lastDone)return 0;var g=dayDiff(S.lastDone,today());return g<=1||v241Gap(g,S.freezes,S.freeWk)?Math.max(0,Math.floor(+S.streak||0)):0};
function v241Day(ms){try{var d=new Date(+ms||0);return dstr(new Date(d.getTime()+(typeof qbShift==="function"?qbShift():0)))}catch(e){return ""}}
/* another player's streak today, from their doc */
function v241SkOf(w){var n=Math.floor(+(w&&w.streak)||0);if(!(n>0)||!isFinite(n))return 0;n=Math.min(n,99999);var t=today();
  try{if(w.ld&&/^\d{4}-\d\d-\d\d$/.test(String(w.ld))){var g=dayDiff(String(w.ld),t);return g<=1||v241Gap(g,w.fz,w.fwk)?n:0}
    var lt=v241Day(w.t);if(!lt)return 0;return dayDiff(lt,t)>=2?0:n}catch(e){return n}}
plStreakN=function(w){try{if(w&&w.me)return streakNow()}catch(e){}return v241SkOf(w)};
v99Sk=function(p){try{return p.me?streakNow():v241SkOf(p)}catch(e){return 0}};
/* publish what the others need */
var v241Doc=socWorldDoc;socWorldDoc=function(){var d=v241Doc.apply(this,arguments);try{d.streak=streakNow();d.ld=S.lastDone||"";d.fz=Math.max(0,Math.floor(+S.freezes||0));d.fwk=S.freeWk||""}catch(e){}return d};
var v241Safe=fshSafe;fshSafe=function(w){var r=v241Safe.apply(this,arguments);try{if(r&&w){r.ld=/^\d{4}-\d\d-\d\d$/.test(String(w.ld||""))?String(w.ld):"";r.fz=Math.max(0,Math.min(9,Math.floor(+w.fz||0)));r.fwk=/^\d{4}-\d\d-\d\d$/.test(String(w.fwk||""))?String(w.fwk):"";r.t=+w.t||r.t||0}}catch(e){}return r};
/* the town meter: players on a streak of 3+ days */
var V241MIN=3;
var v241Rows=townRows;townRows=function(worlds){var live=(worlds||[]).filter(function(o){return v241SkOf(o)>=V241MIN});var rows=v241Rows.call(this,live);
  try{if(streakNow()<V241MIN)rows=rows.filter(function(r){return !r.me})}catch(e){}return rows};
var v241Meter=townMeter;townMeter=function(){var h=v241Meter.apply(this,arguments);
  try{if(h&&h.indexOf("tw-meter")>=0&&h.indexOf("v241n")<0)h=h.replace(/(<div class="tw-bar")/,'<p class="note v241n">Counts players on a '+V241MIN+'+ day streak.</p>$1')}catch(e){}return h};
/* rank arrows, against the last day you looked */
function v241Ranks(rk){var o=S.v241rk,t=today();if(!o||typeof o!=="object")o=S.v241rk={d:t,prev:{},cur:{}};if(!o.prev)o.prev={};if(!o.cur)o.cur={};
  if(o.d!==t){if(Object.keys(o.cur).length)o.prev=o.cur;o.cur={};o.d=t}
  var cur={},ch=false;rk.forEach(function(p){var id=p.me?"me":p.id;if(id)cur[id]=p.place});
  Object.keys(cur).forEach(function(k){if(o.cur[k]!==cur[k])ch=true});if(ch||Object.keys(o.cur).length!==Object.keys(cur).length){o.cur=cur;try{persist()}catch(e){}}
  return o.prev}
var V241UP='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2l4.5 6h-9z"/></svg>';
var v241List=fshList;fshList=function(rk,mode){var h=v241List.apply(this,arguments);
  try{if(mode!=="level")return h;var prev=v241Ranks(rk),d=document.createElement("div");d.innerHTML=h;
    [].forEach.call(d.querySelectorAll(".fsh-row"),function(r,i){var p=rk[i];if(!p||r.querySelector(".v241ar"))return;var was=prev[p.me?"me":p.id],rv=r.querySelector(".fsh-rv");if(!rv||!was||was===p.place)return;
      var up=p.place<was;rv.insertAdjacentHTML("beforebegin",'<i class="v241ar '+(up?"up":"dn")+'" title="'+(up?"Up from ":"Down from ")+was+'" aria-label="'+(up?"Up from place ":"Down from place ")+was+'">'+V241UP+'</i>')});
    h=d.innerHTML}catch(e){}return h};
/* Cal 11-30: "If it is 0 just don't put anything there. Only text if the streak has gone up." The player card and the neighbour card
   printed "Streak: 0 days"; with no streak the line leaves it out (the list's chip already did). */
function v241NoZero(h){return typeof h==="string"?h.replace(/ \u00b7 Streak: 0 days/g,"").replace(/ &middot; Streak: 0 days/g,""):h}
var v241WCard=socWorldCard;socWorldCard=function(){return v241NoZero(v241WCard.apply(this,arguments))};
var v241Sq=sqCard;sqCard=function(){var r=v241Sq.apply(this,arguments);try{[].forEach.call(document.querySelectorAll("#layer .sq-card small.mono"),function(e){if(/Streak: 0 days/.test(e.textContent))e.innerHTML=v241NoZero(e.innerHTML)})}catch(e){}return r};
htabCss("qb-v241-css",".fsh-row .v241ar{flex:none;width:12px;height:12px;display:inline-grid;place-items:center;margin-right:-4px}.fsh-row .v241ar svg{width:12px;height:12px;display:block}"
  +".fsh-row .v241ar.up svg{fill:#3ddc84}.fsh-row .v241ar.dn svg{fill:#ff5a5f;transform:rotate(180deg)}"
  +".tw-meter .v241n{margin:2px 0 6px;font-size:12px}"
  +'html[data-view="hall"] #zxcoins{display:none!important}'
  /* the Leaderboard/Fashion switch, hidden while there is one mode, left an empty outlined bar above the podium */
  +'#fshsec .fsh-tg:empty{display:none!important}');
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV241={sk:v241SkOf,now:function(){return streakNow()},rows:function(w){return townRows(w)},ranks:function(){return S.v241rk},list:function(rk,m){return fshList(rk,m)},rank:function(m){return fshRank(m)},doc:function(){return socWorldDoc()},safe:function(w){return fshSafe(w)},clearWorlds:function(){SOC.worlds.length=0},wcard:function(w){return socWorldCard(w)},sq:function(u){sqCard(u)}};
