/* ---------- Cal 2026-12-01: a letter about the feedback button, with Show me ----------
   "Once the feedback button is live, send a message to the inbox that explains this new feature. And a button in that message that says
   "show me" and it takes you to the screen where the button is and have a 1 short tutorial highlighting the button for the feedback."
   - The button is in the profile (29zz_v246.js, .v246fb). The letter comes from Cal, no coins, and goes to every player once their game
     runs 2.25 (APPV 2250), dated the day it first did (like the patch letters).
   - Show me closes the inbox, opens the profile and rings the feedback icon in a one-step tour ("fbshow"). The tour never starts by
     itself; Show me can run it again any time. Tapping the icon opens the form as always and the tour steps aside. */
var V251LETTER={id:"fbnew",from:"Cal",d:"",subj:"New: send me your ideas",body:'<p>There\'s a feedback button in your profile now.</p>'
  +'<p>Have any feedback or suggestions? Send me a message there and I\'ll review it.</p>'
  +'<div class="btns v251go"><button type="button" class="btn big" data-v251="show">Show me</button></div>'};
var V251FORCE=0;/* tests only, through the hook below */
function v251On(){try{return V251FORCE||(typeof APPV!=="undefined"&&APPV>=2250)}catch(e){return false}}
function v251Day(){try{if(!v251On())return "";if(!S.v251d){S.v251d=today();persist()}return S.v251d}catch(e){return ""}}
INBOXGEN.push(function(){if(!S||!S.created)return [];var d=v251Day();return d?[Object.assign({},V251LETTER,{d:d})]:[]});
try{TOURS.push({id:"fbshow",ready:function(){return false},steps:[
  {sel:"#layer .prof .v246fb",modal:1,t:"Give feedback",x:"Have any feedback or suggestions? Send me a message here and I'll review it."}]})}catch(e){}
function v251Show(){try{closeModals()}catch(e){}try{if(TOUR.id)tourEnd()}catch(e){}
  charModal();
  setTimeout(function(){try{if(!tourVis("#layer .prof .v246fb"))return;TOUR.id="fbshow";TOUR.i=0;TOUR.miss=0;TOUR.t=Date.now();tourDraw(1)}catch(e){}},250)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v251]");if(!b)return;e.preventDefault();e.stopPropagation();if(b.dataset.v251==="show")v251Show()},true);
htabCss("qb-v251-css",".ibbody .v251go{margin:14px 0 4px;justify-content:center}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV251={letter:V251LETTER,on:v251On,force:function(v){V251FORCE=v?1:0},show:v251Show,tour:function(){return TOUR},ids:function(){return ibAll().map(function(l){return l.id})},unread:function(){return ibUnread()},open:function(id){ibOpen(id)}};
