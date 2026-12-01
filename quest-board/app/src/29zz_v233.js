/* ---------- Cal 2026-11-30: windows that will not close, and the Pet Store's lag ----------
   Cal (a screenshot of another player's card): "I tried clicking X to exit out but it doesn't do anything. Please check the entire game to
   make sure nothing is blocking me from navigating windows. A lot of the pet store menus lag when I click on them as well"
   - Closing: every window's X (modal()'s .mx) and Close button ([data-act=mclose]) now closes on the finger lifting (touchend), before
     anything else, and on click in the capture phase, ahead of every other handler. iOS drops a tap's click when the element under the
     finger changes during it; a player's card refreshes its friendship, like and who-liked boxes as the server answers (fshModalPaint),
     so on a phone the X's click could be lost. The touchend path does not wait for the click, and cancels the touch so no click follows
     to land on whatever was under the closed window.
   - The X under the status bar (QA): below, the safe-area padding.
   - The Pet Store: every tap there drew the whole Closet (every owned piece) to throw it away and put the Pet Store in its place
     (29zz_v150.js), about 160 ms of the 165 ms a tap took (4x slowed CPU). The Shop around the Pet Store is now kept and reused while
     nothing it shows changes (coins, what you own, your level, the minute), so a tap only redraws the Pet Store itself. */
function v233Close(el){var m=el.closest&&el.closest(".modal");if(m)m.remove();return !!m}
window.addEventListener("touchend",function(e){var t=e.target,b=t&&t.closest&&t.closest('#layer .modal .mx,#layer .modal [data-act="mclose"]');if(!b)return;
  if(e.changedTouches&&e.changedTouches.length){var c=e.changedTouches[0],r=b.getBoundingClientRect();/* a finger that slid off is not a tap */if(c.clientX<r.left-12||c.clientX>r.right+12||c.clientY<r.top-12||c.clientY>r.bottom+12)return}
  if(v233Close(b))e.preventDefault()/* no click follows a cancelled touch, so nothing under the window gets the tap */},{capture:true,passive:false});
window.addEventListener("click",function(e){var t=e.target,b=t&&t.closest&&t.closest('#layer .modal .mx,#layer .modal [data-act="mclose"]');if(!b)return;
  if(v233Close(b)){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()}},true);
/* QA (on Cal's screenshot): the page runs edge to edge (viewport-fit=cover) but a window's padding ignored the iPhone's status bar and
   home bar, and its X sticks to the top of the scrolling window (.mx sticky, top 0). A tall window (another player's card, 781 px) scrolled
   or filled the screen and put the X under the status bar / Dynamic Island, where iOS takes the taps. The window now keeps clear of both
   bars, and the sticky X stops below the status bar. */
/* QA e4df35de: htabCss sheets come before the base sheet, so these need the higher specificity to win */
htabCss("qb-v233-css","#layer .modal{padding-top:max(16px,calc(env(safe-area-inset-top,0px) + 10px));padding-bottom:max(16px,calc(env(safe-area-inset-bottom,0px) + 10px))}"
  +"#layer .modal .mx{top:6px}");/* QA LOW 233cc3f3: the sticky X is measured from inside the padding, which already clears the status bar, so 6px is enough and it stays in its corner at rest (390x664 inset 59: 84 at rest, 75 scrolled) */
/* ---- the Pet Store: the Shop around it, kept ---- */
var V233SHELL=null,V233MARK="\u0000qb-p2store\u0000",V233HIT=0;
function v233Key(){try{return [S.coins,Object.keys(S.owned||{}).length,effLvl(),QSFLOOR,SHUB,Math.floor(Date.now()/60000),S.char&&S.char.name].join("|")}catch(e){return String(Math.random())}}
var v233Store=p2Store,V233MARKING=0;p2Store=function(){if(V233MARKING)return V233MARK;return v233Store.apply(this,arguments)};
var v233Shop=shopHtml;shopHtml=function(){if(shopTab!=="pets"||SHUB==="home"){V233SHELL=null;return v233Shop.apply(this,arguments)}
  var k=v233Key();if(V233SHELL&&V233SHELL.k===k&&V233SHELL.h.indexOf(V233MARK)>=0){V233HIT++;return V233SHELL.h.split(V233MARK).join(p2Store())}
  var h;V233MARKING=1;try{h=v233Shop.apply(this,arguments)}finally{V233MARKING=0}
  if(h.indexOf(V233MARK)<0){V233SHELL=null;return v233Shop.apply(this,arguments)}
  V233SHELL={k:k,h:h};return h.split(V233MARK).join(p2Store())};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV233={view:function(uid){fshView(uid)},players:function(){return fshPlayers().map(function(p){return p.id})},
  pets:function(){try{closeModals()}catch(e){}view="shop";window._qsSeen=1;shubGo("pets")},html:function(){return shopHtml()},store:function(){return p2Store()},tab:function(k){P2TAB=k},
  fake:function(w){SOC.worlds.push(w);if(!MYUID)MYUID="me-test"},hits:function(){return V233HIT},drop:function(){V233SHELL=null}};
