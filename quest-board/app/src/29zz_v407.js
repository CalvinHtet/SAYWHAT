/* ---------- Cal 12-15 declutter #7: one header button ----------
   Cal said yes to "one header button: Inbox, Goals and Settings in one menu, with the inbox count on it".
   - The header's three round buttons (Settings, Inbox, Goals) become one menu button. Its badge is the unread letters; with none, a "!"
     when a goal is ready to claim.
   - Tapping it opens a small menu under it: Inbox (n unread), Goals (n ready), Settings. A row clicks the old button, which stays in the
     page hidden, so every screen opens exactly as before (29x_inbox.js, 29zz_v167.js, 29zz_v273.js). Outside tap or Escape closes it.
   - The kind-words "+" and the update "!" stay where they are. */
var V407ROWS=[["ib",'.v407keep [data-ib="list"]',"Inbox"],["goals",'.v407keep [data-v67="goals"]',"Goals"],["set",'.v407keep [data-v273="set"]',"Settings"]];
function v407Counts(){var n=0,g=0;try{n=ibUnread()}catch(e){}try{g=v67Goals().ready||0}catch(e){}return {n:n,g:g}}
function v407Badge(){var c=v407Counts();return c.n?'<i class="v407n">'+(c.n>99?"99+":c.n)+'</i>':c.g?'<i class="v407n">!</i>':""}
function v407Label(){var c=v407Counts();return "Menu: Inbox"+(c.n?", "+c.n+" unread":"")+", Goals"+(c.g?", "+c.g+" ready":"")+", Settings"}
function v407Btn(){return '<button type="button" class="v407btn" data-v407="menu" aria-haspopup="menu" aria-expanded="false" aria-label="'+v407Label()+'">'
  +'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'+v407Badge()+'</button>'}
/* runs on the strip and again on the Board (v244 moves GOALS into the column after the strip is built) */
function v407Fold(d){var R=d.querySelector(".strip .v244R");if(!R)return false;
  var keep=R.querySelector(".v407keep");if(!keep){keep=document.createElement("div");keep.className="v407keep";keep.hidden=true}var moved=0;
  ['[data-v273="set"]','.ibbtn[data-ib="list"]','[data-v67="goals"]'].forEach(function(s){var e=R.querySelector(":scope > "+s);if(e){keep.appendChild(e);moved++}});
  if(!moved)return false;if(!R.querySelector(".v407btn")){var w=document.createElement("div");w.innerHTML=v407Btn();R.insertBefore(w.firstChild,R.firstChild)}
  if(!keep.parentNode)R.appendChild(keep);return true}
var v407Strip=stripHtml;stripHtml=function(){var h=v407Strip.apply(this,arguments);try{var d=document.createElement("div");d.innerHTML=h;if(v407Fold(d))h=d.innerHTML}catch(e){}return h};
var v407Board=boardHtml;boardHtml=function(){var h=v407Board.apply(this,arguments);try{var d=document.createElement("div");d.innerHTML=h;if(v407Fold(d))h=d.innerHTML}catch(e){}return h};
/* the badge follows the inbox when it repaints between renders */
function v407Paint(){[].forEach.call(document.querySelectorAll(".v407btn"),function(b){var o=b.querySelector(".v407n");if(o)o.remove();var t=document.createElement("i");t.innerHTML=v407Badge();if(t.firstChild)b.appendChild(t.firstChild);b.setAttribute("aria-label",v407Label())})}
var v407IbPaint=ibPaint;ibPaint=function(){var r=v407IbPaint.apply(this,arguments);try{v407Paint()}catch(e){}return r};
function v407Close(){var m=document.getElementById("v407menu");if(m)m.remove();[].forEach.call(document.querySelectorAll('.v407btn[aria-expanded="true"]'),function(b){b.setAttribute("aria-expanded","false")})}
function v407Open(b){v407Close();var c=v407Counts(),r=b.getBoundingClientRect(),m=document.createElement("div");m.id="v407menu";m.setAttribute("role","menu");
  m.innerHTML=V407ROWS.map(function(x){var t=x[0]==="ib"&&c.n?'<i class="v407n">'+c.n+'</i>':x[0]==="goals"&&c.g?'<i class="v407n">'+c.g+'</i>':"";
    var ic=x[0]==="ib"?'<path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/>':x[0]==="goals"?'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>':'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>';
    return '<button type="button" role="menuitem" class="v407row" data-v407row="'+x[0]+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ic+'</svg><span>'+x[2]+'</span>'+t+'</button>'}).join("");
  document.body.appendChild(m);var w=m.offsetWidth;m.style.top=Math.round(r.bottom+8)+"px";m.style.left=Math.round(Math.max(8,Math.min(innerWidth-w-8,r.right-w)))+"px";
  b.setAttribute("aria-expanded","true");var f=m.querySelector("button");if(f)try{f.focus({preventScroll:true})}catch(e){}}
document.addEventListener("click",function(e){var t=e.target;if(!t.closest)return;
  var b=t.closest(".v407btn");if(b){e.preventDefault();e.stopPropagation();if(document.getElementById("v407menu"))v407Close();else v407Open(b);return}
  var row=t.closest("[data-v407row]");if(row){e.preventDefault();e.stopPropagation();var k=row.dataset.v407row;v407Close();
    var x=V407ROWS.filter(function(r){return r[0]===k})[0],o=x&&document.querySelector(x[1]);if(o)o.click();return}
  if(document.getElementById("v407menu")&&!t.closest("#v407menu"))v407Close()},true);
document.addEventListener("keydown",function(e){if(e.key==="Escape")v407Close()});
window.addEventListener("scroll",function(){if(document.getElementById("v407menu"))v407Close()},{passive:true});
htabCss("qb-v407-css",".v407keep{display:none!important}"
  +".v407btn{position:relative;width:44px;height:44px;border-radius:50%;display:inline-grid;place-items:center;padding:0;background:rgba(10,12,26,.55);border:1px solid color-mix(in srgb,var(--accent) 45%,transparent);color:var(--text,#fff);cursor:pointer}"
  +".v407btn[aria-expanded='true']{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 25%,transparent)}"
  +".v407n{position:absolute;top:-5px;right:-6px;display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#ff4d5e;color:#fff;font-style:normal;font-size:11px;font-weight:700;line-height:1}"
  +"#v407menu{position:fixed;z-index:9000;min-width:200px;padding:6px;border-radius:16px;background:rgba(12,14,30,.97);border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);box-shadow:0 14px 40px rgba(0,0,0,.55);display:grid;gap:2px}"
  +".v407row{display:flex;align-items:center;gap:12px;width:100%;min-height:46px;padding:0 14px;border:0;border-radius:11px;background:transparent;color:var(--text,#fff);font:inherit;font-size:16px;text-align:left;cursor:pointer}"
  +".v407row:hover,.v407row:focus-visible{background:rgba(255,255,255,.08);outline:none}.v407row span{flex:1}.v407row .v407n{position:static}");

if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV407={btn:function(){var b=document.querySelector(".v407btn");return b?{label:b.getAttribute("aria-label"),badge:(b.querySelector(".v407n")||{}).textContent||""}:null},
  open:function(){var b=document.querySelector(".v407btn");if(b)b.click();var m=document.getElementById("v407menu");return m?[].map.call(m.querySelectorAll(".v407row"),function(r){return r.textContent}):null},
  pick:function(k){var r=document.querySelector('[data-v407row="'+k+'"]');if(r)r.click();return !!r},close:v407Close,counts:v407Counts};
