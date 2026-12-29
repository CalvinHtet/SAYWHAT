/* ---------- LEAD's regression sweep (12-02): what the UI pass broke ----------
   The 191 LEAD tests found these (rigtest/lead/*; LEAD's test-cleanup report); each fix keeps the behaviour the test asserts.
   1. The level trial (board165): the trial card (with its camera) lived on the old profile (29zz_v165.js). Since the sigil screen took the
      profile's place (29zz_v273.js) it was not carried over, and the Board's "Level trial" row and the gate window's "Show me the trial"
      opened the player card. The sigil screen now shows the trial card under the level ring, and both open the sigil screen on it. */
var v304Open=v238Open;v238Open=function(){var r=v304Open.apply(this,arguments);
  try{var m=document.querySelector("#layer .v273sig");if(m&&!m.querySelector("section.card.gate")){var g=v65Parts().gate;if(g){var hero=m.querySelector("section.hero"),body=m.querySelector(".prof-body");
        if(hero)hero.insertAdjacentHTML("afterend",g);else if(body)body.insertAdjacentHTML("afterbegin",g);try{[].forEach.call(m.querySelectorAll("section.card.gate img.calp"),function(im){calHyd(im)})}catch(x){}}}}catch(e){}return r};
function v304Trial(){try{closeModals()}catch(e){}v238Open();setTimeout(function(){try{var g=document.querySelector("#layer .v273sig section.card.gate");if(g)g.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}},80)}
window.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v65=gate]");if(!b)return;e.preventDefault();e.stopPropagation();v304Trial()},true);
var v304Gate=gateOpened;gateOpened=function(){var r=v304Gate.apply(this,arguments);try{var b=document.querySelector("#layer #gok");if(b)b.onclick=function(){v304Trial()}}catch(e){}return r};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV304={trial:v304Trial};
/* 2. The feedback letter (fbletter251): its button now lives in Settings (the cog), not the profile. The letter says so, and Show me
      opens Settings and rings it. */
try{V251LETTER.body=V251LETTER.body.replace("There's a feedback button in your profile now.","There's a feedback button in Settings now: the cog at the top of the Board.")}catch(e){}
try{TOURS.forEach(function(t){if(t.id==="fbshow")t.steps=[{sel:'#layer .v273set [data-v246="open"]',modal:1,t:"Give feedback",x:"Have any feedback or suggestions? Send me a message here and I'll review it."}]})}catch(e){}
v251Show=function(){try{closeModals()}catch(e){}try{if(TOUR.id)tourEnd()}catch(e){}try{v273Settings()}catch(e){}
  setTimeout(function(){try{if(!tourVis('#layer .v273set [data-v246="open"]'))return;TOUR.id="fbshow";TOUR.i=0;TOUR.miss=0;TOUR.t=Date.now();tourDraw(1)}catch(e){}},250)};
/* 4. The banner tour (ban200) stopped on a step whose card was removed (v270), and said "your profile": that step points at the banner
      cards, and the words say "your player card". */
try{TOURS.forEach(function(t){if(t.id!=="banner")return;t.steps=t.steps.map(function(st){var d=Object.getOwnPropertyDescriptor(st,"sel");if(d&&!d.get&&st.sel===".qshop .pc-prev")return {sel:".qshop .pc-bgc",t:"Where it shows",x:"Your card at the top left, your player card, and the Town board when you post your card. Change it any time from your player card: Change banner."};return st});
    t.steps.forEach(function(st){var d=Object.getOwnPropertyDescriptor(st,"x");if(d&&!d.get&&typeof st.x==="string")st.x=st.x.replace(/your profile/g,"your player card")})})}catch(e){}
/* 5. The Daily Quest tour (tourtest) waited for a Board card that moved into the sigil screen: it points at the sigil. */
try{TOURS.forEach(function(t){if(t.id!=="dq")return;t.ready=function(){var on=false;try{on=!!dqHtml()}catch(e){}/* not on a calm first day (29zy_tour.js) */return on&&view==="board"&&!!tourVis(".v238sig")};
    t.steps=[{sel:".v238sig",t:"New: the Daily Quest",x:"A goal for today, inside your emblem. Fill its bar with your tasks and a chest opens with a reward. It starts fresh every morning."},
      {sel:".v238sig",t:"How it works",x:"Inside, tap the i on any card to read its rules. The screens keep just your numbers."}]})}catch(e){}
/* 6. While the save syncs (sync158), the sigil, the cog and the preview's Exit open at once, like the other screens that change nothing. */
try{V88LOOK+=',.v238sig,[data-v273="set"],[data-v270x],[data-v297],[data-v282tab]'}catch(e){}
/* 7. The Lounge's help (tut219): a hurt ally rests a day or two (29zz_v284.js), and each ally has four stats; the (i) copies the help. */
try{(ROOMHELP.crawls.pts||[]).forEach(function(p){if(p[0]==="Mind the danger")p[1]="A dungeon above your level can send someone home hurt for a day or two."});
  QBINFO.crawl=[ROOMHELP.crawls.t||"The Lounge",ROOMHELP.crawls.pts.map(function(p){return p[0]+": "+p[1]})]}catch(e){}
/* 9. The freeze tip (v112) pointed at your card, which opens the player card; your freezes are on the sigil screen. */
try{TOURS.forEach(function(t){if(t.id!=="freeze")return;var st=t.steps[0];if(!st)return;
    t.ready=function(){return view==="board"&&(S.freezes||0)>0&&!!tourVis(".v238sig")};
    t.steps=[{sel:".v238sig",get t(){return st.t},get x(){return String(st.x).replace(/Tap your (card|level bar)[^.]*\./,"Tap your emblem to see how many you have.")}}]})}catch(e){}
/* QA (v2.30 sweep, rule 20): in the Closet the category chips stuck about 300 px down, over the cards: v81Stick (29zz_v257.js) left room
   for a sticky strip, but the Closet's strip does not stick. There they stick at the top, under the sell bar when it is showing. */
var v304Stick=v81Stick;v81Stick=function(){var r=v304Stick.apply(this,arguments);try{var q=document.querySelector(".qshop.v280"),n=q&&q.querySelector(".v81cats");if(n){var top=6;
      var bar=q.querySelector(".v303bar");if(bar&&q.classList.contains("v303mode"))top+=bar.offsetHeight+6;n.style.top="calc(env(safe-area-inset-top, 0px) + "+top+"px)"}}catch(e){}return r};
/* v109 (LEAD sweep): "LVL 35: CHRISTOPHER" was cut to "CHRISTOPHE" at 360 and 320 px; the fit stopped at 10 px. Past that it closes up the
   letter spacing, then goes down to 8 px. */
var v304Fit=v250Fit;v250Fit=function(n){v304Fit.apply(this,arguments);try{if(!n||!n.isConnected||n.scrollWidth<=n.clientWidth+1)return;n.style.letterSpacing=".02em";
    var fs=parseFloat(n.style.fontSize||getComputedStyle(n).fontSize)||10;while(n.scrollWidth>n.clientWidth+1&&fs>8){fs-=.5;n.style.fontSize=fs+"px"}}catch(e){}};
