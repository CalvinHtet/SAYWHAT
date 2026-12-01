/* ---------- Cal 2026-11-30: saved looks; a shorter profile button row ----------
   "Add templates so we can save the look and banner that we currently have. I'm not sure where to place this where it's not too hard
   to find. Also, remove the effects button and the notifications toggle button. The notifications toggle does not do anything. And
   the effects button takes up too much room."
   - Looks: up to 8 saved looks, each everything worn (clothes and Stylist pieces, S.eq) plus the banner. "Looks" sits in the profile's
     button row (Closet, Change banner, Looks) where Notifications and Effects were, and on the player card beside Change banner.
     Wearing a look puts on what you still own of it (a piece sold back or no longer fitting is skipped) and its banner if you own it.
   - The profile no longer has the Notifications or Effects buttons. Interface effects stay as they are. */
var V242MAX=8;
function v242List(){if(!Array.isArray(S.looks))S.looks=[];return S.looks}
function v242Eq(){var o={};Object.keys(S.eq||{}).forEach(function(k){if(S.eq[k])o[k]=S.eq[k]});return o}
/* draw a saved look on its banner, as the card does, by wearing it for a moment */
function v242Card(L,H){var keep=S.eq;try{S.eq=Object.assign({},L.eq||{});var me=pcMe();me.pet=null;return pcHtml(me,H,L.bg||"studio")}catch(e){return ""}finally{S.eq=keep}}
function v242Save(){var list=v242List();if(list.length>=V242MAX){pop("Eight looks saved. Delete one to save another.");return}
  list.push({eq:v242Eq(),bg:pcSt().bg||"studio",t:Date.now()});persist();pop("Saved as look "+list.length);v242Paint()}
function v242Wear(i){var L=v242List()[i];if(!L)return;var eq={},skip=0;
  Object.keys(L.eq||{}).forEach(function(sl){var id=L.eq[sl],it=shopItem(id);if(it&&S.owned&&S.owned[id]&&itemFits(it))eq[sl]=id;else skip++});
  S.eq=eq;var o=pcSt(),bgOk=L.bg&&(L.bg==="studio"||o.own[L.bg])&&pcHas(L.bg);if(bgOk)o.bg=L.bg;else if(L.bg&&L.bg!=="studio")skip++;
  persist();try{socPublish(true)}catch(e){}render();v242Paint();pop("Look "+(i+1)+" on"+(skip?" ("+skip+" piece"+(skip>1?"s":"")+" you no longer have left off)":""))}
function v242Del(i){var list=v242List();if(!list[i])return;list.splice(i,1);persist();v242Paint();pop("Look "+(i+1)+" deleted")}
function v242Html(){var list=v242List(),h='<div class="card box2 v242m"><span class="label">Looks</span><h2 style="font-size:24px">Your saved looks</h2>'
  +'<p class="note">A look is everything you wear plus your banner. Save the one you have on now, and put any saved look back on in one tap.</p>'
  +'<button class="btn" data-v242="save"'+(list.length>=V242MAX?' disabled':'')+'>Save my current look</button>';
  if(!list.length)h+='<p class="note v242none">No looks saved yet.</p>';
  else h+='<div class="v242grid">'+list.map(function(L,i){return '<div class="v242it"><div class="v242pc"><b class="v242no" aria-label="Look '+(i+1)+'">'+(i+1)+'</b>'+v242Card(L,110)+'</div>'
    +'<div class="v242b"><button class="btn sm" data-v242="wear" data-i="'+i+'" aria-label="Wear look '+(i+1)+'">Wear</button><button class="btn ghost sm" data-v242="del" data-i="'+i+'" aria-label="Delete look '+(i+1)+'">Delete</button></div></div>'}).join("")+'</div>';
  return h+'<p class="note">'+list.length+' of '+V242MAX+' saved</p></div>'}
function v242Open(){try{closeModals()}catch(e){}var m=modal(v242Html());m.classList.add("v242mm");v242Hyd(m)}
function v242Hyd(root){try{[].forEach.call(root.querySelectorAll("img"),function(im){if(typeof calHyd==="function")calHyd(im)})}catch(e){}}
function v242Paint(){var m=document.querySelector("#layer .v242mm .v242m");if(!m)return;var x=m.querySelector(".mx"),t=document.createElement("div");t.innerHTML=v242Html();var nm=t.firstElementChild;if(x)nm.insertBefore(x,nm.firstChild);m.replaceWith(nm);v242Hyd(nm)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v242]");if(!b||b.disabled)return;e.preventDefault();e.stopPropagation();var a=b.dataset.v242,i=+b.dataset.i;
  if(a==="open")v242Open();else if(a==="save")v242Save();else if(a==="wear")v242Wear(i);else if(a==="del")v242Del(i)},true);
/* Cal 11-30 later: looks have no names, only their number (top left, in a circle) */
/* the profile: Closet, Change banner, Looks (no Notifications, no Effects) */
var v242Char=charModal;charModal=function(){var m=v242Char.apply(this,arguments);
  try{var box=document.querySelector("#layer .prof .v61btns");if(box){[].forEach.call(box.querySelectorAll(".v93tog,.v205fxb"),function(b){b.remove()});
      if(!box.querySelector(".v242btn"))box.insertAdjacentHTML("beforeend",'<button class="btn ghost v242btn" data-v242="open">Looks</button>')}}catch(e){}return m};
/* the player card: Profile, Change banner, Looks */
var v242Pc=pcOpen;pcOpen=function(){var r=v242Pc.apply(this,arguments);
  try{var row=document.querySelector("#layer .pcm .pc-row");if(row&&!row.querySelector(".v242btn")){var cb=row.querySelector('[data-act="pcbgs"]'),h='<button type="button" class="btn ghost v242btn" data-v242="open">Looks</button>';if(cb)cb.insertAdjacentHTML("afterend",h);else row.insertAdjacentHTML("beforeend",h)}}catch(e){}return r};
htabCss("qb-v242-css",".v242m .v242grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0 4px}"
  +".v242m .v242it{display:flex;flex-direction:column;gap:6px;min-width:0}"
  +".v242m .v242pc .pcard{width:100%;max-width:none;margin:0}.v242m .v242pc .pc-plate small{display:none}"
  /* Cal 11-30: "don't need to name it. Just put a number on the top left in a circle" in his colours: black, neon cyan, neon orange */
  +".v242m .v242pc{position:relative}.v242m .v242pc .v242no{position:absolute;top:7px;left:7px;z-index:2;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#000;border:2px solid #00f0ff;color:#ff7a1a;font:800 15px/1 var(--font-head,system-ui);box-shadow:0 0 8px rgba(0,240,255,.55),inset 0 0 6px rgba(255,122,26,.35)}"
  +".v242m .v242b{display:flex;gap:6px}.v242m .v242b .btn{flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px}"
  +".v242m > .btn{width:100%;margin:6px 0 2px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV242={open:v242Open,save:v242Save,wear:v242Wear,del:v242Del,list:v242List,pc:function(){pcOpen()},prof:function(){charModal()}};
