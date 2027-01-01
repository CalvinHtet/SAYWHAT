/* ---------- Cal 2026-12-31: clothing brands stay twice as long ----------
   Cal: "I am seeing the clothing shops being cycled through too fast. I think we should decrease the amount of time the clothes cycle so
   it gives more time for the game."
   - From V425.day a new clothing brand comes in once a week, Mondays at 6 am (was Mondays and Thursdays, 29zz_v413.js). Two are still open
     at a time, so each one stays two weeks instead of one. Every drop before that day stays as it was.
   - The five brands nobody has seen yet (29zz_v423.js) come on five Mondays in a row, 01-04 to 02-01.
   - Unchanged: the Vault (new pieces every Sunday) and the Pet Store (Tuesdays and Fridays).
   The release must reach players before Thu 01-07 6 am, the first drop the new calendar leaves out; if it slips, move V425.day and the
   days in V423DAY after it to the next Monday. */
var V425={day:"2027-01-04",days:[1],words:"2027-01-01"};
var v425On=v413On;v413On=function(x){return x>=ymdN(V425.day)?V425.days.indexOf(ymdWd(x))>=0:v425On(x)};
try{V72C=null}catch(e){}
/* words: right from the release on (the last Thursday drop was 12-31) */
function v425New(){return v413New(V425.words)}
var v425Cad=dropCadence;dropCadence=function(){return v425New()?"Mondays at 6 am Pacific":v425Cad.apply(this,arguments)};
function v425Word(o,k,w){try{var d=Object.getOwnPropertyDescriptor(o,k),old=o[k];Object.defineProperty(o,k,{configurable:true,enumerable:true,
  get:function(){return v425New()?w:d&&d.get?d.get.call(o):old},set:function(v){if(d&&d.set)d.set.call(o,v);else old=v}})}catch(e){}}
v425Word(QS_WHEN,"street","A new brand every Monday, 6 am");
(function(){var F=flGet("street");if(F)v425Word(F,"line","A new brand every Monday, 6 am")})();
v425Word(QBINFO,"vault",["The Vault",["Two brands in the Outlet Mall at a time.","A new brand comes in every Monday and stays two weeks.","The Vault is always open, with new pieces every Sunday.","Pieces you own stay in your Closet."]]);
/* (the line had also kept a stray comma since 29zz_v219.js took its last words off: "for your character,.") */
try{AREALINE.shop=AREALINE.shop.replace(/New brands drop[^:.]*/,"A new brand every Monday").replace(/\s*,\s*\./g,".")}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV425={cfg:V425,on:function(ymd){return v413On(ymdN(ymd))}};
