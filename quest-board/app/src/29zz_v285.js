/* ---------- Cal 2026-12-01 (UI pass): Return goes back to where you came from ----------
   Cal: ""return" should return to your most previous menu, no matter where you are."
   - The game keeps a short list of the screens you have been on (the Board, a tab, a Shop page: Street Shop with its brand, the Vault,
     the Stylist, the Pet Store, Interface, the Closet). A Return button (the Board's, the Shop's, the Pet Store's, the scratch card's)
     takes you to the one before, in the state you left it. When you got there from the player card or the sigil screen, that window
     opens again too.
   - Its label names where it goes ("Return to Closet", "Return to Shop", "Return to Board"); in the Shop's narrow top row it stays "Return".
   - With nothing before it (the game just opened on that screen), the button does what it always did. */
var V285ST=[],V285FROM=null;
function v285Here(){var p={v:typeof view!=="undefined"?view:"board"};try{if(p.v==="shop"){p.h=SHUB==="home"?"home":shubOf();p.t=shopTab;p.f=typeof QSFLOOR!=="undefined"?QSFLOOR:""}}catch(e){}return p}
function v285Key(p){return p.v+"|"+(p.h||"")+"|"+(p.h==="street"?(p.t||""):"")}
function v285Track(){try{if(!S||!S.created)return;var p=v285Here(),top=V285ST[V285ST.length-1];
    if(!top||v285Key(top)!==v285Key(p)){if(top)top.m=V285FROM;V285ST.push(p);if(V285ST.length>24)V285ST.shift()}else{top.t=p.t;top.f=p.f}
    V285FROM=null}catch(e){}}
var v285Render=render;render=function(){var r=v285Render.apply(this,arguments);v285Track();v285Label();return r};
/* where a click came from: a button in the player card or the sigil screen that leads elsewhere */
window.addEventListener("click",function(e){try{var m=e.target.closest&&e.target.closest("#layer .modal");if(!m){V285FROM=null;return}
    V285FROM=m.querySelector(".pcm")?"pc":m.querySelector(".v273sig")?"sig":null}catch(x){}},true);
function v285Name(p){if(!p)return "";if(p.m==="pc")return "Player card";if(p.m==="sig")return "Sigil";
  if(p.v==="board")return "Board";
  if(p.v==="shop"){if(p.h==="home")return "Shop";if(p.h==="closet")return "Closet";if(p.h==="stylist")return "Stylist";if(p.h==="pets")return "Pet Store";if(p.h==="vault")return "Vault";
    if(p.t==="interface")return "Interface";return "Outlet Mall"}
  try{var a=AREAS.filter(function(x){return x[0]===p.v})[0];if(a)return a[1]}catch(e){}return ""}
function v285Prev(){return V285ST.length>=2?V285ST[V285ST.length-2]:null}
function v285Label(){try{var pv=v285Prev(),nm=v285Name(pv);if(!nm)return;
    [].forEach.call(document.querySelectorAll(".zx-back,.shub-back"),function(b){var tight=b.closest(".v268top,.v265top,.p2top,.v300top");var t=tight?"Return":"Return to "+nm;if(b.textContent!==t)b.textContent=t})}catch(e){}}
var v285Lab=v262Labels;v262Labels=function(){var r=v285Lab.apply(this,arguments);v285Label();return r};
function v285Go(p){try{closeModals()}catch(e){}
  if(p.v==="shop"){view="shop";SHUB=p.h;if(p.h==="home"){}else{shopTab=p.t;if(p.f)QSFLOOR=p.f;window._qsSeen=1}}else view=p.v;
  render();window.scrollTo(0,0);
  if(p.m==="pc")setTimeout(function(){try{pcOpen()}catch(e){}},0);else if(p.m==="sig")setTimeout(function(){try{v238Open()}catch(e){}},0)}
window.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".zx-back,.shub-back,.p2ret");if(!b)return;
  if(e.target.closest("#layer .modal"))return;var pv=v285Prev();if(!pv)return;e.preventDefault();e.stopPropagation();
  V285ST.pop();var m=pv.m;pv.m=null;v285Go({v:pv.v,h:pv.h,t:pv.t,f:pv.f,m:m})},true);
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV285={stack:function(){return V285ST.map(v285Key)},prev:v285Prev,clear:function(){V285ST.length=0}};
