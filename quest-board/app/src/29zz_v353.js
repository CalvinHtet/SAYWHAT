/* ---------- Cal 2026-12-07: less lag on taps and tab switches ----------
   Cal (Game Room window): "The individual room upgrades are starting to lag. Probably because it is rendering everything moving in the
   other rooms at the same time? It is also slow to move between tabs. Optimize this game so there is minimal lag and delay when clicking
   a button or navigating across the platform."
   Measured on a full save, 390x844, CPU slowed 4x (rigtest/lead/prof353.js, trace353.js; WebKit: tabspeed.js):
   1. A room window's Buy (and paint, crew, decor) redrew the whole Loft behind the window (render(): the building's HTML, every room,
      remount) before the window itself; about a third of the tap. While a room window is open the page behind is now redrawn once
      the taps stop (0.6 s after the last one) or the window closes, whichever is first: one redraw for a run of Buys, and never
      between a tap and its window. Nothing on screen changes except when the covered page catches up.
   2. Behind any window the building kept running its 140 or so CSS animations, its weather and plot ticks, and asked for its own size
      every frame (lfVisRooms reads clientWidth, a forced layout while the window's preview moves). While a window is open the building's
      animations pause and the visible-rooms check keeps its last answer; the window's own preview keeps moving.
   3. Six CSS rules used body:has(...) / html:has(...) (the coach screen, an open window over the save chip, the Shop's coin chip). A
      :has() on the root makes the browser re-check the whole page's style on every change (Safari most of all, and Cal plays on an
      iPhone). Each such rule now reads a class on <html> that one observer keeps in step with the same selector, with the same or
      higher specificity (:is), so every rule applies exactly where it did.
   (The bridge's warm-up of your own frames now waits until nobody has touched the screen for 1.2 s: src/loft_bridge.js.) */
var V353H=[],V353HK={},V353SEEN=typeof WeakSet==="function"?new WeakSet():null;
function v353K(x){var k=V353HK[x];if(k==null){k=V353HK[x]=V353H.length;V353H.push(x)}return k}
function v353Sel(t){t=t.replace(/\bbody:not\(:has\(((?:[^()]|\([^()]*\))*)\)\)/g,function(m,x){return "html:not(.qbh"+v353K(x)+") body:is(body,"+x+")"});return t.replace(/\b(html|body):has\(((?:[^()]|\([^()]*\))*)\)/g,function(m,tag,x){var k=v353K(x);
  return tag==="html"?"html.qbh"+k+":is(html,"+x+")":"html.qbh"+k+" body:is(body,"+x+")"})}
function v353Walk(rs){for(var i=0;i<rs.length;i++){var r=rs[i];if(r.cssRules&&!r.selectorText){v353Walk(r.cssRules);continue}var t=r.selectorText;
  if(!t||!/(html|body):(has|not\(:has)\(/.test(t))continue;var n=v353Sel(t);if(n!==t)try{r.selectorText=n}catch(e){}}}
function v353Fix(){try{[].forEach.call(document.styleSheets,function(sh){if(V353SEEN&&V353SEEN.has(sh))return;var rs;try{rs=sh.cssRules}catch(e){return}if(V353SEEN)V353SEEN.add(sh);v353Walk(rs)})}catch(e){}v353Tick()}
function v353Tick(){var R=document.documentElement;for(var k=0;k<V353H.length;k++){var on=false;try{on=!!document.querySelector(V353H[k])}catch(e){}if(R.classList.contains("qbh"+k)!==on)R.classList.toggle("qbh"+k,on)}
  /* 2: the building pauses behind a window */
  /* the room window closed (however: Close, a tap outside, another window): the page behind catches up now */
  if(V353RP&&!document.querySelector("#layer .rmodal"))setTimeout(v353Flush,0);
  var w=document.getElementById("lfwrap");if(w){var m=!!document.querySelector("#layer .modal:not(.v235hold)");if(w.classList.contains("v353hold")!==m)w.classList.toggle("v353hold",m)}}
var V353Q=0;function v353Soon(){if(V353Q)return;V353Q=1;Promise.resolve().then(function(){V353Q=0;v353Tick()})}
try{new MutationObserver(function(list){var css=false;for(var i=0;i<list.length&&!css;i++){var a=list[i].addedNodes;for(var j=0;a&&j<a.length;j++){var n=a[j].nodeName;if(n==="STYLE"||n==="LINK"){css=true;break}}}
    if(css)v353Fix();else v353Soon()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]})}catch(e){}
v353Fix();setTimeout(v353Fix,0);
/* 1: the page behind a room window redraws after the window paints */
var V353RP=0,V353RT=0,V353NOW=0,v353Ren=render;
function v353Flush(){if(!V353RP)return;V353RP=0;V353NOW=1;try{v353Ren()}finally{V353NOW=0}}
render=function(){if(!V353NOW&&loaded&&S&&S.created&&document.querySelector("#layer .rmodal")){V353RP=1;clearTimeout(V353RT);V353RT=setTimeout(v353Flush,600);return}
  V353RP=0;return v353Ren.apply(this,arguments)};
/* 2 (cont.): no layout read every frame while the building is behind a window */
var v353Vis=lfVisRooms;lfVisRooms=function(){var w=document.getElementById("lfwrap");if(w&&LFVIS&&w.classList.contains("v353hold"))return LFVIS;return v353Vis.apply(this,arguments)};
htabCss("qb-v353-css","#lfwrap.v353hold *,#lfwrap.v353hold *::before,#lfwrap.v353hold *::after{animation-play-state:paused!important}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV353={has:function(){return V353H.slice()},pending:function(){return V353RP},flush:v353Flush,
  rules:function(){var out=[];[].forEach.call(document.styleSheets,function(sh){var rs;try{rs=sh.cssRules}catch(e){return}(function w(rs){for(var i=0;i<rs.length;i++){var r=rs[i];if(r.cssRules&&!r.selectorText)w(r.cssRules);else if(r.selectorText&&/:has\(|qbh\d/.test(r.selectorText))out.push(r.selectorText)}})(rs)});return out}};
