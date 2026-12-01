/* ---------- Cal 2026-11-30: gym days and the job advancement trial; the recovery quest ----------
   1. "For gym days, if a job advancement takes place on the same day, make sure it remembers that so people don't need to go to the
      gym twice in order to job advance." The trial (30_app_b.js gate card) passed only with a fresh live photo of being active, or
      on two active days; a full Training session never counted, and the workout's own photo was already used (each photo counts
      once). So a workout whose XP opened the trial meant a second trip. Now a full Training session (3+ exercises, S.v70tr, the
      same test that marks the day active) passes the trial that day, whether the trial opened before or after it.
   2. "For workout days, add an optional task to post a picture of your post workout meal or protein shake for more exp and coins.
      This recovery task is an important quest to get stronger." After a full session, a one-day quest joins the Board: a photo of
      the meal or shake, checked like any quest photo (1.5x XP and coins; private unless the player posts it). It is photo only (no
      "Done without a photo"), and it goes at the end of the day if not done. */
function v239Worked(){try{return S.v70tr===today()}catch(e){return false}}
function v239Busy(){return !!document.querySelector('#layer .modal:not(.v235hold),#layer .coachscr')}
function v239Tick(){try{if(!loaded||!S||!S.created)return;var t=today();
    /* the recovery quest: one a workout day, gone the next day */
    var before=S.quests.length;S.quests=S.quests.filter(function(q){return !(q.v239rec&&q.v239rec!==t)});var ch=S.quests.length!==before;
    if(v239Worked()&&S.v239rec!==t){S.v239rec=t;S.quests.push({id:"q"+(S.next++),name:"Recovery meal: photo of your post-workout meal or protein shake",xp:clampXp(35),stat:"fitness",cl:"body",why:"Refuel after training. A live photo of the plate or shake.",rep:"once",proof:true,v239rec:t});ch=true;if(!v239Busy())pop("New quest: post your recovery meal or shake")}
    if(ch){persist();if(!v239Busy())render()}
    /* the trial: today's full workout passes it */
    if(v239Worked()&&gated()!==null&&S.v239trial!==t&&!v239Busy()){S.v239trial=t;persist();pop("Today's workout counts for your trial");clearGate(false)}
  }catch(e){}}
setInterval(v239Tick,2000);
/* photo only: the recovery quest has no "Done without a photo", and cannot be ticked without one */
var v239Ask=askProof;askProof=function(id){var r=v239Ask.apply(this,arguments);
  try{var q=S.quests.filter(function(x){return x.id===id})[0];if(q&&q.v239rec){var m=null;try{m=proofModal}catch(x){}if(!m||!m.isConnected){var pf=document.querySelector("#layer .modal #pf1");m=pf&&pf.closest(".modal")}if(m){var h=m.querySelector('[data-act="honor"]');if(h)h.remove();
      var n=m.querySelector("p.note");if(n)n.textContent="Snap a live photo of your post-workout meal or protein shake for XP and coins. Camera only, and each photo counts once."}}}catch(e){}return r};
var v239Toggle=toggle;toggle=function(id,ev,mode){try{var q=S.quests.filter(function(x){return x.id===id})[0];if(q&&q.v239rec&&!S.done[id]&&mode!=="v"){askProof(id);return}}catch(e){}return v239Toggle.apply(this,arguments)};
/* the trial card says a workout passes it */
var v239Prof=profileHtml;profileHtml=function(){var h=v239Prof.apply(this,arguments);
  return h.replace("Pass with a photo of you being active, or be active on","Pass with a full workout in Training, a photo of you being active, or be active on")};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV239={tick:v239Tick,worked:v239Worked,today:function(){return today()},gated:function(){return gated()},ask:function(id){askProof(id)},toggle:function(id){toggle(id)}};
