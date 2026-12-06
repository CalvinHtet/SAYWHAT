/* ---------- Cal 2026-12-05: workouts, the recovery meal, and photos only where they make sense ----------
   1. "make sure that if we have a job advancement trial, going to the gym and logging the gym day will count as the advancement trial as
      well." 29zz_v239.js passed the trial on a full Training session (3+ exercises). Logging the day with Training's "Log today's
      workout" (the Workout's live photo, 29zz_v135.js) now passes it too, and starts the recovery meal (2).
   2. "For the protein shake/post workout meal optional quest, I want you to show me the splash screen right after we log our workout,
      rather than silently adding that quest to the board with no notice. We can have the option to take a pic immediately to verify or
      add it to the board to complete later." Once the workout's own windows are closed, a window offers the recovery meal: Take the
      photo now (the camera) or Add it to the Board (it stays there for the day, as before). Once a day; the old toast is gone.
   3. "My girlfriend is also having trouble verifying the gym logging because she takes a picture of her gym fit at home ... if there's a
      way to lighten the verification method to include a broader range of gym pics, that would be great." The photo check for the
      Workout asked only whether the picture shows "Workout". It now tells the checker what counts: training at a gym or at home,
      equipment, a run or a sport, or a mirror selfie in gym clothes, before or after; be generous. A screen or a blank photo still fails.
   4. "There are some quests that do not need photo proof such as unfollow 10 accounts ... Remove any photo verification requirements for
      quests that do not need it." That bounty has had no photo since 2.35 (29zz_v310.js). Nineteen more bounties whose result can't be
      seen in a photo (screen work, plans, time spent, private writing, being with people) leave the photo bounties the same way, and one
      already on someone's Board ticks off without the camera. A typed quest about phone or screen chores (unfollow, unsubscribe, delete
      apps, settings, passwords) or private things (journal, meditate, sleep) never offers a photo either. */
/* 1 */
function v322Logged(){try{return S.v322wk===today()}catch(e){return false}}
var v322Mark=markActive;markActive=function(){var r=v322Mark.apply(this,arguments);try{var q=v35Gq();if(q&&S.done&&S.done[q.id]){S.v322wk=today();persist()}}catch(e){}return r};
var v322Worked=v239Worked;v239Worked=function(){return v322Worked.apply(this,arguments)||v322Logged()};
/* 2 */
var v322Pop=pop;pop=function(t){if(t==="New quest: post your recovery meal or shake")return;return v322Pop.apply(this,arguments)};
function v322Meal(){try{if(!loaded||!S||!S.created)return;var t=today();if(S.v322meal===t)return;
    var q=(S.quests||[]).filter(function(x){return x.v239rec===t&&!(S.done&&S.done[x.id])})[0];if(!q)return;
    if(document.querySelector("#layer .modal,#layer .coachscr,.bsplash,.dropsplash"))return;/* after the workout's own windows */
    S.v322meal=t;persist();
    modal('<div class="card box2 v322m"><span class="label">Recovery meal</span><h2>Refuel for extra XP</h2>'
      +'<p class="note">Your workout is logged. Snap your post-workout meal or protein shake for <b>+'+q.xp+' XP</b> and coins, now or any time today.</p>'
      +'<div class="btns"><button class="btn" data-v322="now" data-id="'+q.id+'">Take the photo now</button><button class="btn ghost" data-v322="later">Add it to the Board</button></div></div>')}catch(e){}}
setInterval(v322Meal,1500);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v322]");if(!b)return;e.preventDefault();e.stopPropagation();
  var id=b.getAttribute("data-id"),go=b.getAttribute("data-v322")==="now";try{closeModals()}catch(x){}
  if(go&&id)setTimeout(function(){try{askProof(id)}catch(x){}},120);else{try{pop("On your Board until tonight")}catch(x){}try{render()}catch(x){}}},true);
/* 3 */
var V322GYM='"Workout" (any workout counts: training at a gym or at home, gym equipment, a run, a sport, or a mirror selfie in gym clothes or a workout outfit, before or after training; be generous here, only a screen, a blank or an unrelated photo fails)';
function v322Patch(){try{var C=window.claude;if(!C||!C.use||C.use.v322)return;var use=C.use;
    C.use=function(name){var p=use.apply(this,arguments);if(name!=="sample"||!p||!p.then)return p;
      return p.then(function(s){if(!s||!s.json||s.json.v322)return s;var j=s.json;s.json=function(prompt){var a=[].slice.call(arguments);if(typeof prompt==="string")a[0]=prompt.replace('habit game: "Workout".','habit game: '+V322GYM+'.');return j.apply(this,a)};s.json.v322=1;return s})};
    C.use.v322=1}catch(e){}}
var v322Check=proofCheck;proofCheck=function(){v322Patch();return v322Check.apply(this,arguments)};
/* 4 */
var V322NOPIC=["Take ten photos on a walk","Take five photos of things you like the look of","Make a photo series of ten shots","Write down five ideas for a project",
  "Plan a small project from start to finish","Plan the meals for the whole week","Start a small side project","Take a beginner lesson in a new skill","Walk to the shop instead of driving",
  "Spend two hours outdoors across two days","Eat lunch away from your screen","Write a shopping list before you shop","Return or sell one thing you regret buying",
  "Get every paper and document into one folder","Volunteer for a few hours","Host friends for food","Write 300 words of anything","Write one page of anything","Write a short story or poem"];
(function(){try{var norm=function(t){return String(t||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()},K={};V322NOPIC.forEach(function(n){V310NOPIC[n.toLowerCase()]=1;K[norm(n)]=1});
    [BTY1,BTY2].forEach(function(A){for(var i=A.length-1;i>=0;i--){if(K[norm(A[i][0])])V57CUT.push(A.splice(i,1)[0][0])}})}catch(e){}})();
var V322NOWORD=/\b(unfollow\w*|unsubscrib\w*|delete|apps?|settings?|passwords?|journal\w*|meditat\w*|sleep|bed ?time|go to bed|screen ?time|social media|log ?out|uninstall\w*)\b/i;
var v322Prove=canProve;canProve=function(q){if(q&&q.proof!==true&&q.rep!=="weekly4"&&!q.v239rec&&!q.bty&&V322NOWORD.test(q.name||""))return false;return v322Prove.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV322={logged:v322Logged,meal:v322Meal,prove:function(q){return canProve(q)},nopic:function(n){return !!V310NOPIC[String(n).toLowerCase()]},
  pool:function(){return BTY1.concat(BTY2).map(function(x){return x[0]})},gym:V322GYM,patch:v322Patch};
