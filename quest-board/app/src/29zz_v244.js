/* ---------- Cal 2026-11-30: the header's buttons to the right; the scratch card on the Board only when it is ready ----------
   "add the + icon, message, and goals on the right side. Remove the scratch card icon and have it appear in the main board once you
   qualify for it and then disappear once claimed."
   - Right of the card, two columns: the coins and the class sigil; then, on the right, the kind-words "+", the letters and GOALS (the
     update "!" joins them when there is one).
   - The scratch-card button leaves the header. On the Board, a card says the scratch card is ready once today's tasks qualify, opens it,
     and is gone once it is scratched (29zz_v156.js scState / scTasks / SCNEED). */
function v244Cols(d){var col=d.querySelector(".strip .v9col"),rt=col&&col.querySelector(".right.v238rt");if(!col||!rt||col.querySelector(".v244L"))return false;
  var L=document.createElement("div"),R=document.createElement("div");L.className="v244L";R.className="v244R";
  var q=function(s){return rt.querySelector(s)};[".coinpill",".v238sig"].forEach(function(s){var e=q(s);if(e)L.appendChild(e)});
  [".kdbtn",".updbtn",".ibbtn"].forEach(function(s){var e=q(s);if(e)R.appendChild(e)});
  [].forEach.call(rt.querySelectorAll(".scbtn"),function(e){e.remove()});
  [].slice.call(rt.querySelectorAll(".v238r *")).forEach(function(e){if(e.parentNode&&/v238r/.test(e.parentNode.className))R.appendChild(e)});
  rt.innerHTML="";rt.classList.add("v244rt");rt.appendChild(L);rt.appendChild(R);
  var g=col.querySelector('[data-v67="goals"]');if(g)R.appendChild(g);return true}
var v244Strip=stripHtml;stripHtml=function(){var h=v244Strip.apply(this,arguments);try{var d=document.createElement("div");d.innerHTML=h;if(v244Cols(d))h=d.innerHTML}catch(e){}return h};
/* the Board: GOALS joins the right column; the scratch card shows when it is ready */
function v244ScState(){try{if(!loaded||!S||!S.created||!zxOpen("wheel"))return null;var c=scState(),n=scTasks();return c.done?"done":n>=SCNEED?"rdy":"wait"}catch(e){return null}}
var v244Board=boardHtml;boardHtml=function(){var h=v244Board.apply(this,arguments);
  try{var d=document.createElement("div");d.innerHTML=h;var col=d.querySelector(".strip .v9col"),R=col&&col.querySelector(".v244R"),g=col&&col.querySelector(':scope > [data-v67="goals"]');var ch=false;
    if(R&&g){R.appendChild(g);ch=true}
    if(v244ScState()==="rdy"&&!d.querySelector(".v244sc")){var st=d.querySelector(".strip");var card='<section class="card v244sc"><div class="v244sci">'+areaIcon("wheel").replace("<svg ",'<svg width="26" height="26" ')+'</div><div class="v244sct"><b>Your scratch card is ready</b><small>You did today\'s tasks. Scratch it for a prize.</small></div><button type="button" class="btn sm" data-act="nav" data-v="wheel">Scratch it</button></section>';
      if(st){st.insertAdjacentHTML("afterend",card);ch=true}}
    if(ch)h=d.innerHTML}catch(e){}return h};
htabCss("qb-v244-css",".strip .v9col .right.v244rt{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:flex-start!important;gap:12px}"
  +"@media (max-width:350px){.strip .v9col .right.v244rt{gap:8px}.v244R [data-v67='goals']{padding-left:10px;padding-right:10px;font-size:12px;letter-spacing:.08em}.v244R [data-v67='goals'] .v67ic{display:none}}"
  +".v244L{display:flex;flex-direction:column;align-items:flex-start;gap:10px}.v244R{display:flex;flex-direction:column;align-items:flex-start;gap:10px}"
  +".v244R [data-v67='goals']{margin:0}"
  +".strip .v9col > [data-v67='goals']{display:none}"
  +"section.card.v244sc{display:flex!important;flex-direction:row!important;align-items:center;gap:12px;padding:12px 14px;text-align:left}.v244sc .v244sci{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--accent) 22%,transparent);color:var(--accent)}"
  +".v244sc .v244sct{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.v244sc .v244sct small{opacity:.75}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV244={sc:v244ScState};
