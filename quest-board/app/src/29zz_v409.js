/* ---------- Cal 12-15 declutter #9: the empty screens ("Sure") ----------
   - Town, Posts: with no posts the board said only "No posts yet. Be the first." It now says "No posts yet. Add a friend to see their
     posts here." with a "Find players" button that opens Town's Players tab. The post box above it is unchanged.
   - Training: your own workouts first. "Your own workouts" moves up under the week card (above My plans and Gym plans), and the nine
     Gym plans start folded ("Show" opens them, as the Hide button always did). A player who opened them before keeps them open
     (S.gymFold false). A new player sees them open until the Training tour, whose second step rings a plan, has run. */
var V409EMPTY='<p class="note">No posts yet. Be the first.</p>';
var v409Soc=socInner;socInner=function(){var h=v409Soc.apply(this,arguments);
  try{if(h.indexOf(V409EMPTY)>=0)h=h.replace(V409EMPTY,'<div class="v409none"><p class="note">No posts yet. Add a friend to see their posts here.</p><button type="button" class="btn ghost sm" data-act="htab" data-t="style">Find players</button></div>')}catch(e){}return h};
/* the fold: undefined means "never touched": folded once the Training tour is done */
function v409Fold(){try{if(S.gymFold===undefined&&tourSeen().train&&!(TOUR&&TOUR.id==="train")){S.gymFold=true;persist()}}catch(e){}}
/* QA 12-15 LOW: Replay tutorial on a folded save skipped "Pick a plan". While the Training tour runs, the plans draw open (the saved
   fold is not changed), and the step rings the first Gym plan, not an own workout that now comes first */
function v409Touring(){try{return !!(TOUR&&TOUR.id==="train")}catch(e){return false}}
/* QA 96bc1311: PLANS is defined later (30_app_b.js), so the selector is read when the step shows */
try{TOURS.forEach(function(t){if(t.id==="train"&&t.steps[1])Object.defineProperty(t.steps[1],"sel",{configurable:true,enumerable:true,get:function(){var k="push";try{if(typeof PLANS!=="undefined"&&PLANS[0])k=PLANS[0][0]}catch(e){}return '.plans [data-act="wkplan"][data-v="'+k+'"]'}})})}catch(e){}
var v409Train=trainHtml;trainHtml=function(){v409Fold();var tmp=S.gymFold&&v409Touring();if(tmp)S.gymFold=false;var h;try{h=v409Train.apply(this,arguments)}finally{if(tmp)S.gymFold=true}
  try{if(S.wk&&wkList().length)return h;var d=document.createElement("div");d.innerHTML=h;
    var secs=[].slice.call(d.querySelectorAll(":scope > section")),own=secs.filter(function(s){var t=s.querySelector("h3");return t&&/^Your own workouts/.test(t.textContent)})[0],
      head=d.querySelector(":scope > section.trhead");
    if(own&&head&&head.nextElementSibling!==own){head.after(own);h=d.innerHTML}
    if(S.gymFold&&!tmp)h=h.replace(/(<h3 class="label lbi">Gym plans[\s\S]*?<\/div>)(<\/section>)/,function(m,a,b){return a+'<p class="note v409fold">'+PLANS.length+' gym plans, about an hour each. Show to pick one.</p>'+b})}catch(e){}
  return h};
htabCss("qb-v409-css",".v409none{display:flex;flex-direction:column;align-items:flex-start;gap:10px}.v409fold{margin:8px 0 0}");

if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV409={sel:function(){var t=TOURS.filter(function(x){return x.id==="train"})[0];return t&&t.steps[1].sel},soc:function(){return socInner()},train:function(){return trainHtml()},fold:function(){return S.gymFold}};
