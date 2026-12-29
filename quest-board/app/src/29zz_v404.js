/* ---------- Cal 2026-12-15: Return goes to the area's main screen, not one step back ----------
   Cal: "when i am clicking through a bunch of menus in the shop, clicking return on the top left goes back to the previous menu rather
   than exiting the shop. I dont need it to go back to the previous menu. i need it to return to the shop. Make sure this logic applies
   to the entire app." This replaces Cal's 12-01 rule (29zz_v285.js: Return took you to the screen before, through a list of screens).
   - A Return button (.zx-back, .shub-back, .p2ret) goes to the main screen of the area you are in: any Shop page (Outlet Mall, the Vault,
     the Stylist, the Pet Store, Interface, the Tattoo Parlor) goes to the Shop's front; a screen off the tab bar goes to the tab you
     came from (the Board when there is none). The Closet opened from another tab (the Loft) goes back to that tab.
   - Its label: "Return to Shop", "Return to Board", "Return to The Loft"...; in the Shop's narrow top rows it stays "Return".
   - v285's list of screens stays switched off (v285Prev gives nothing), so its click and labels step aside. */
var V404TAB=null;
v285Prev=function(){return null};
function v404Tabs(){return [].map.call(document.querySelectorAll(".nav button[data-v]"),function(b){return b.getAttribute("data-v")})}
function v404Track(){try{var v=view,t=v404Tabs();if(t.indexOf(v)>=0&&(v!=="shop"||SHUB==="home"))V404TAB=v}catch(e){}}
function v404Home(){var v=typeof view!=="undefined"?view:"board",t=v404Tabs(),last=V404TAB&&t.indexOf(V404TAB)>=0?V404TAB:null;
  if(v==="shop"){try{if(SHUB==="closet"&&last&&last!=="shop")return last}catch(e){}return "shop"}
  if(t.indexOf(v)>=0)return v;return last||"board"}
function v404Name(a){if(a==="shop")return "Shop";try{var x=AREAS.filter(function(r){return r[0]===a})[0];if(x)return x[1]}catch(e){}return "Board"}
function v404Label(){try{var nm=v404Name(v404Home());
    [].forEach.call(document.querySelectorAll(".zx-back,.shub-back"),function(b){var tight=b.closest(".v268top,.v265top,.p2top,.v300top");var t="\u2190 Back";/* Cal 12-29: one back button everywhere */if(b.textContent!==t)b.textContent=t;b.setAttribute("aria-label","Back to "+nm)})}catch(e){}}
function v404Go(a){try{closeModals()}catch(e){}if(a==="shop"){try{SHUB="home"}catch(e){}}view=a;render();window.scrollTo(0,0)}
var v404Render=render;render=function(){var r=v404Render.apply(this,arguments);v404Track();v404Label();return r};
var v404Lab=v262Labels;v262Labels=function(){var r=v404Lab.apply(this,arguments);v404Label();return r};
window.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".zx-back,.shub-back,.p2ret");if(!b)return;
  if(e.target.closest("#layer .modal"))return;e.preventDefault();e.stopPropagation();v404Go(v404Home())},true);
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV404={home:v404Home,tab:function(){return V404TAB},tabs:v404Tabs,where:function(){return {v:view,h:typeof SHUB!=="undefined"?SHUB:null}},
  go:function(v,h){view=v;if(h!=null)SHUB=h;render()},ret:function(){var b=[].filter.call(document.querySelectorAll(".zx-back,.shub-back,.p2ret"),function(x){return x.offsetParent&&!x.closest("#layer .modal")})[0];if(!b)return null;var t=b.textContent;b.click();return t}};
