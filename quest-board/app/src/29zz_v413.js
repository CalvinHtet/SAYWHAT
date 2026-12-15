/* ---------- Cal 2026-12-15 (via APPROVALS): fewer shops at once ----------
   Cal: "Right now, there are too many shops at one time. Lets reduce it to the vault always being open and refreshing sunday. And two
   shops at any given time." Then: "yes. Show two shops and the vault for a total of 3 at all times. New brands comes in on Monday and
   Thursday. Pet shops come in on Tuesday and Friday".
   - The Outlet Mall: 2 brands live instead of 3, a new one every Monday and Thursday at 6 am (was Mon, Wed and Fri). From V413.day the
     rotation (29zz_v172.js, the one line of 29zz_v334.js) keeps 2: on that day's drop the two oldest leave and the new one comes in.
     Every drop before V413.day stays exactly as it was (it ran with 3 live on Mon/Wed/Fri), so no past drop moves.
   - The Vault: unchanged (always open, new stock every Sunday at 6 am, 29zz_v201.js).
   - The Pet Store (its own door, 29zz_v300.js): still 3 pet brands at a time; from V413.petDay a new one every Tuesday and Friday at
     6 am (was Tue, Thu and Sat). Earlier pet drops stay where they were.
   - Words: the Shop's line under the title, the drop cadence, the Vault and Pet Store notes switch on those days.
   The release must reach players before the old schedule's next drop that the new one skips (Fri 12-18 6 am for brands, Sat 12-19 for
   pets), or that drop would vanish; if it slips, move V413.day and V413.petDay to the next Thursday and Friday. */
var V413={day:"2026-12-17",days:[1,4],live:2,petDay:"2026-12-18",petDays:[2,5]};
var V413OLD=V72.days.slice(),V413L=V72.live,V413LOLD=V72.live;
/* V72.live becomes the value for the slot being worked out (the rotation's loops read it per drop); left out of the cache key */
try{Object.defineProperty(V72,"live",{configurable:true,enumerable:false,get:function(){return V413L},set:function(v){V413L=V413LOLD=v}})}catch(e){}
function v413On(x){return (x>=ymdN(V413.day)?V413.days:V413OLD).indexOf(ymdWd(x))>=0}
v72Days=function(k){var out=[],x=ymdN(V72.day);while(out.length<=k){if(v413On(x))out.push(ymdOfN(x));x++}return out};
v72Slot=function(n){var t=dropYmd(n);if(t<V72.day)return -1;var x=ymdN(V72.day),T=ymdN(t),k=-1;for(;x<=T;x++)if(v413On(x))k++;return k};
function v413J1(){try{return v72Slot(dropStart(V413.day))}catch(e){return -1}}
var v413Run=v72Run;
v72Run=function(k){var j1=v413J1(),o=V413LOLD;if(j1<0||k<j1){V413L=o;return v413Run.apply(this,arguments)}
  try{V413L=o;if(j1>0)v413Run(j1-1);V413L=V413.live;return v413Run(k)}finally{V413L=o}};
try{V72C=null}catch(e){}
/* pets */
var V413POLD=V300DAYS.slice();
function v413PetOn(x){return (x>=ymdN(V413.petDay)?V413.petDays:V413POLD).indexOf(ymdWd(x))>=0}
v300SlotYmd=function(j){var x=V300SLOT.length?ymdN(V300SLOT[V300SLOT.length-1])+1:ymdN(V300START);
  while(V300SLOT.length<=j){if(v413PetOn(x))V300SLOT.push(ymdOfN(x));x++}return V300SLOT[j]};
try{V300SLOT.length=0;V300SEQ.length=0}catch(e){}
/* words */
function v413New(d){try{return dropYmd(dropNow())>=(d||V413.day)}catch(e){return true}}
var v413Cad=dropCadence;dropCadence=function(){return v413New()?"Mondays and Thursdays at 6 am Pacific":v413Cad.apply(this,arguments)};
try{var V413QW=QS_WHEN.street;Object.defineProperty(QS_WHEN,"street",{configurable:true,enumerable:true,get:function(){return v413New()?"New brands Mon and Thu 6 am":V413QW},set:function(v){V413QW=v}})}catch(e){}
try{var F413=flGet("street");if(F413){var V413FL=F413.line;Object.defineProperty(F413,"line",{configurable:true,enumerable:true,get:function(){return v413New()?"New brands Mondays and Thursdays, 6 am":V413FL},set:function(v){V413FL=v}})}}catch(e){}
try{var V413VI=QBINFO.vault;Object.defineProperty(QBINFO,"vault",{configurable:true,enumerable:true,get:function(){return v413New()?["The Vault",["Two brands in the Outlet Mall at a time.","A new brand every Monday and Thursday sends the older one out.","The Vault is always open, with new pieces every Sunday.","Pieces you own stay in your Closet."]]:V413VI},set:function(v){V413VI=v}})}catch(e){}
var v413Home=typeof v300Home==="function"?v300Home:null;
if(v413Home)v300Home=function(){var h=v413Home.apply(this,arguments);return v413New(V413.petDay)?h.replace("a new one every Tuesday, Thursday and Saturday at 6 am","a new one every Tuesday and Friday at 6 am"):h};
/* QA eee6147c LOW: a player sitting on a Shop page across 6 am kept the departed brands and a frozen "New brand in 0m": when a brand or pet
   drop happens while the Shop is open, the page redraws (not while a window is open; it redraws when that window closes) */
var V413K="";function v413Key(){try{return v72Slot(dropNow())+"|"+v300K()+"|"+v201Sun(dropNow())}catch(e){return ""}}
/* QA e7108673 NIT: the key is taken at the first render, so a page opened just before a drop still redraws */
var v413R=render;render=function(){try{if(!V413K&&S&&S.created)V413K=v413Key()}catch(e){}return v413R.apply(this,arguments)};
setInterval(function(){try{if(!S||!S.created)return;var k=v413Key();if(!V413K){V413K=k;return}if(k===V413K)return;
    if(typeof view!=="undefined"&&view==="shop"&&document.querySelector("#layer .modal"))return;V413K=k;if(typeof view!=="undefined"&&view==="shop")render()}catch(e){}},30000);
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV413={cfg:V413,j1:v413J1,live:function(){return V413L},
  seq:function(a,b){var o=[];for(var k=a;k<=b;k++){var s=v72Run(k);o.push([s.day,s.pick,s.live.map(function(x){return x.id}).join(",")])}return o},
  pets:function(a,b){var o=[];for(var j=a;j<=b;j++)o.push(v300SlotYmd(j));return o}};
