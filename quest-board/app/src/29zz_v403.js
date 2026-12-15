/* v403 crawl pay, Cal 12-15 (option A): "First 5 crawls a day pay in full, every crawl after pays a quarter."
   No cap on how many crawls; finds, relics and XP are untouched. QA's econsim (3988b703) found the Coordinator's Send all
   (29zz_v289.js) sends 9-16 crawls a day at L70-90, so side income reached 38-79% of tasks.
   - Every crawl sent gets its number for the day (r.v403), counted when it leaves (dngStart, so Send all, Deep and the picker count too).
     Crawls sent before this file have no number and pay in full.
   - Crawl 6 onward that day: the claim pays V403K of the coins. The crawl's base pay (v214Pay, which v284Pay and the windfall
     in 29zz_v396.js read) is scaled only while that claim runs, and a crawl's stored r.c (crawls from before 29zz_v284.js) too.
   - The Dungeon card says so, and the claim window says when a crawl paid a quarter. */
var V403FULL=5,V403K=.25,V403ON=0,V403CA=[];
function v403Day(){var D=dngInit(),t=today();if(!D.v403||D.v403.d!==t)D.v403={d:t,n:0};return D.v403}
var v403Start0=dngStart;dngStart=function(id){var D=dngInit(),n0=D.runs.length,out=v403Start0.apply(this,arguments);
  try{if(D.runs.length>n0){var c=v403Day(),r=D.runs[D.runs.length-1];c.n++;r.v403=c.n;persist()}}catch(e){}return out};
var v403Pay0=v214Pay;v214Pay=function(d){var p=v403Pay0.apply(this,arguments);return V403ON?Math.max(5,Math.round(p*V403K/5)*5):p};
var v403Claim0=dngClaim;dngClaim=function(k,ev){var D=dngInit(),r=D.runs[k];
  if(!r||Date.now()<r.end||!(r.v403>V403FULL))return v403Claim0.apply(this,arguments);
  var n=r.v403;try{if(typeof V289F!=="undefined"&&V289F)V403CA.push(n)}catch(e){}r.c=Math.max(5,Math.round((r.c||0)*V403K));V403ON=1;var out;
  try{out=v403Claim0.apply(this,arguments)}finally{V403ON=0}
  try{if(!(typeof V289F!=="undefined"&&V289F)){var m=[].slice.call(document.querySelectorAll("#layer .modal .adv")).pop();
      if(m&&!m.querySelector(".v403q")){var at=m.querySelector(".reward");if(at)at.insertAdjacentHTML("afterend",'<p class="note v403q">Crawl '+n+' today: a quarter of the coins. The first '+V403FULL+' each day pay in full.</p>')}}}catch(e){}
  return out};
var v403Html0=dngHtml;dngHtml=function(){var h=v403Html0.apply(this,arguments);
  try{var n=v403Day().n,t=n<V403FULL?'Crawls sent today <b>'+n+'</b>: the first '+V403FULL+' each day pay full coins, after that a quarter.':'All '+V403FULL+' full-pay crawls sent today. More crawls pay a quarter of the coins until tomorrow.';
    h=h.replace(/(<h3 class="label lbi">Dungeon Crawls[\s\S]*?<\/h3>)/,'$1<p class="note v403n">'+t+'</p>')}catch(e){}
  return h};
/* QA 12-15 LOW: Claim All folds the claim windows away, so its splash says which crawls paid a quarter (crawl numbers from the claims above) */
function v403Line(ns){ns=ns.slice().sort(function(a,b){return a-b});var w=ns.length>1?'Crawls '+ns.slice(0,-1).join(', ')+' and '+ns[ns.length-1]:'Crawl '+ns[0];
  return '<p class="note v403q">'+w+' today paid a quarter of the coins. The first '+V403FULL+' each day pay in full.</p>'}
try{var v403Spl0=v289Splash;v289Splash=function(){var ns=V403CA;V403CA=[];var m=v403Spl0.apply(this,arguments);
  try{if(ns.length&&m){var at=m.querySelector(".v289tot");if(at)at.insertAdjacentHTML("afterend",v403Line(ns))}}catch(e){}return m}}catch(e){}
/* Send all's plan lists what each crawl will pay: crawls past the day's 5th at a quarter, with a line saying so */
try{var v403Plan0=v289Plan;v289Plan=function(){var P=v403Plan0.apply(this,arguments);
  try{var n=v403Day().n;(P.plan||[]).forEach(function(x,i){if(n+i+1>V403FULL){x.coins=Math.max(5,Math.round(x.coins*V403K/5)*5);x.v403=n+i+1}})}catch(e){}return P};
  var v403Ask0=v289SendAsk;v289SendAsk=function(){var out=v403Ask0.apply(this,arguments);
  try{var P=V289PLAN||[],ns=P.filter(function(x){return x.v403}).map(function(x){return x.v403});
    if(ns.length){var m=[].slice.call(document.querySelectorAll("#layer .modal .v289ask")).pop(),at=m&&m.querySelector(".v289list");
      if(at&&!m.querySelector(".v403q"))at.insertAdjacentHTML("beforebegin",v403Line(ns).replace(" today paid"," today pay").replace("Crawl "+ns[0]+" today pay","Crawl "+ns[0]+" today pays"))}}catch(e){}return out}}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV403={day:v403Day,full:V403FULL,k:V403K,pay:function(id){var d=DNG.filter(function(q){return q.id===id})[0];return d?v214Pay(d):null},
  on:function(v){V403ON=v?1:0},runs:function(){return dngInit().runs.map(function(r){return {id:r.id,n:r.v403,c:r.c,end:r.end}})},
  claim:function(k){return dngClaim(k)},send:function(id,who){V284GO={id:id,party:[who],deep:0};dngStart(id)},coins:function(){return S.coins},
  team:function(){var st=styState();if(!st.team||typeof st.team!=="object")st.team={};Object.keys(TEAM).forEach(function(id){st.team[id]=1});return v210Team()},
  ready:function(){dngInit().runs.forEach(function(r){r.end=Date.now()-1})},log:function(){return dngInit().log.slice(0,3)},wf:function(v){V396FORCE=v},html:function(){return dngHtml()},plan:function(){return v289Plan()},ask:function(){v289SendAsk();var m=[].slice.call(document.querySelectorAll('#layer .modal .v289ask')).pop();return m?m.innerHTML:''},claimAll:function(){var m=v289ClaimAll();var x=[].slice.call(document.querySelectorAll('#layer .modal .v289cl')).pop();return x?x.innerHTML:''},sendAll:function(){return v289SendAll()}};
