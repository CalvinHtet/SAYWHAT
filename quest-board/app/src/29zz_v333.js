/* ---------- Cal 2026-12-05: "Navigating to different tabs is also lagging a bit" ----------
   Measured (LEAD's subagent, Chromium at 390 with the CPU slowed 4x): every tab switch built 20 date formatters and the Shop 142.
   ptYmd (the Pacific day of a moment, 29l_drops.js) was the Shop's top function by its own time; ptMidnight (10_app_a.js) built two
   per call. Safari is slower than Chrome at building them. Both now use one formatter each, made once, and ptMidnight remembers each
   day it has worked out (a day's Pacific midnight never changes). Same answers, as before. */
var V333F={};
function v333Fmt(k,loc,o){return V333F[k]||(V333F[k]=new Intl.DateTimeFormat(loc,o))}
ptYmd=function(t){var f=v333Fmt("ymd","en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit",weekday:"short"}).formatToParts(new Date(t)),
    g=function(k){for(var i=0;i<f.length;i++)if(f[i].type===k)return f[i].value};
  return {ymd:g("year")+"-"+g("month")+"-"+g("day"),wd:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(g("weekday"))}};
var V333MID={};
ptMidnight=function(ds){if(V333MID[ds]!=null)return V333MID[ds];var p=String(ds).split("-").map(Number),fm=v333Fmt("mid","en-US",{timeZone:"America/Los_Angeles",hour:"numeric",hour12:false,day:"numeric"});
  for(var o=7;o<=8;o++){var t=Date.UTC(p[0],p[1]-1,p[2],o),f=fm.formatToParts(new Date(t)),hh=0,dd=0;
    f.forEach(function(q){if(q.type==="hour")hh=+q.value%24;else if(q.type==="day")dd=+q.value});if(hh===0&&dd===p[2])return V333MID[ds]=t}
  return V333MID[ds]=Date.UTC(p[0],p[1]-1,p[2],8)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV333={ymd:function(t){return ptYmd(t)},mid:function(d){return ptMidnight(d)},fmts:function(){return Object.keys(V333F).length}};
/* How this page came to be loaded, for diag/load (29_prices.js, owner only): navigation type (navigate, reload, back_forward) and the
   last page's end. Every 5 s the page writes "alive" to sessionStorage and on pagehide "bye"; a page that was alive but never said bye
   was killed (on an iPhone, almost always for memory), while one that said bye was closed, reloaded by Refresh (qbUpd), or put away. */
(function(){try{var ss=window.sessionStorage,a=+ss.getItem("qbAlive")||0,b=+ss.getItem("qbBye")||0,u=ss.getItem("qbUpd");
  window.__qbWas=a?{alive:a,bye:b,killed:!!(a&&(!b||b<a)),gap:Math.round((Date.now()-a)/1000),upd:u?1:0}:null;
  ss.removeItem("qbBye");var beat=function(){try{ss.setItem("qbAlive",String(Date.now()))}catch(e){}};beat();setInterval(beat,5000);
  window.addEventListener("pagehide",function(){try{ss.setItem("qbBye",String(Date.now()+1))}catch(e){}})}catch(e){}})();
