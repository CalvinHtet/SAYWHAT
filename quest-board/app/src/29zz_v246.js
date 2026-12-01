/* ---------- Cal 2026-11-30 (later): the framed top on the Board only; GOALS an icon; the sigil screen has Relics; a feedback button ----------
   "I only want to adjust the top of the Home Screen to be similar. I like the rest of the layout of my original." The frame and the
   two-column header (29zz_v244.js, 29zz_v245.js) now draw on the Board only; every other screen keeps its header as it was.
   "I want the word 'goals' to be removed. I want that just to be the goals icon similar to how the messages is just a message icon."
   "Make the sigil clickable to open up the screen that shows your class and stat graphs and relics as well." The Relics button moves
   from the profile into the sigil's screen, under the stats.
   "please add a give feedback button that is an icon of some sort that can be found in your profile screen. I want users to be able to
   give suggestions which you then read and send to me for approvals." A lightbulb-and-bubble icon in the profile's button row opens a
   short form. A suggestion is saved as its own doc in the player's folder, feedback/<uid>/items/<id> (see v246Send below). LEAD reads them and takes each to Cal;
   nothing in a suggestion is ever built without Cal's yes. */
var V246ONB=function(){try{return view==="board"}catch(e){return false}};
v244Cols=(function(base){return function(d){return V246ONB()?base(d):false}})(v244Cols);
var v246Strip=stripHtml;stripHtml=function(){var h=v246Strip.apply(this,arguments);if(V246ONB())return h;
  try{var d=document.createElement("div");d.innerHTML=h;var w=d.querySelector(".v245wrap");if(!w)return h;var st=w.querySelector(".strip");if(st){st.classList.remove("v245");w.parentNode.insertBefore(st,w)}w.remove();h=d.innerHTML}catch(e){}return h};
/* GOALS: just its ring icon (and the count), round like the letters button */
var v246Board=boardHtml;boardHtml=function(){var h=v246Board.apply(this,arguments);
  try{var d=document.createElement("div");d.innerHTML=h;var g=d.querySelector('.strip [data-v67="goals"]');if(g&&!g.classList.contains("v246g")){g.classList.add("v246g");
      [].slice.call(g.childNodes).forEach(function(n){if(n.nodeType===3)n.remove()});h=d.innerHTML}}catch(e){}return h};
/* the sigil's screen: Relics under the stats (out of the profile) */
var v246Parts=v238Parts;v238Parts=function(){var out=v246Parts.apply(this,arguments);
  try{V238RAW=1;var d=document.createElement("div");d.innerHTML=profileHtml();var r=d.querySelector(".v61rel");out.rel=r?r.outerHTML:""}catch(e){out.rel=""}finally{V238RAW=0}return out};
v238Open=function(){var p=v238Parts();try{closeModals()}catch(e){}
  modal('<div class="card box2 adv prof v61 v238cls"><div class="prof-body">'+(p.cls||'<section class="card panel"><h3 class="label">'+esc(tierName(S.gates.length))+'</h3></section>')+p.stats+(p.rel||"")+'</div></div>')};
var v246Prof=profileHtml;profileHtml=function(){var h=v246Prof.apply(this,arguments);if(V238RAW)return h;return h.replace(/<div class="zx-me v61rel">[\s\S]*?<\/div>/,"")};
/* ---- feedback ---- */
var V246ICON='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.4c-.5.4-1.3 0-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6.4a2.6 2.6 0 0 0-1.5 4.7c.3.2.5.6.5 1V12.6h2V12c0-.4.2-.8.5-1A2.6 2.6 0 0 0 12 6.4z" fill="currentColor"/><path d="M11 13.6h2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
var V246MAX=600,V246KEEP=20;
function v246List(){if(!Array.isArray(S.fbSent))S.fbSent=[];return S.fbSent}
function v246Html(){var L=v246List().slice(-3).reverse();
  return '<div class="card box2 v246m"><span class="label">Feedback</span><h2 style="font-size:24px">Got an idea?</h2>'
    +'<p class="note">Tell us what would make the game better: a feature, a fix, something you would love to see. Every suggestion is read.</p>'
    +'<textarea id="v246t" class="field v246ta" rows="4" maxlength="'+V246MAX+'" placeholder="I think it would be great if..." aria-label="Your suggestion"></textarea>'
    +'<button class="btn" data-v246="send" disabled>Send suggestion</button>'
    +(L.length?'<h4 class="label" style="margin-top:14px">You sent</h4>'+L.map(function(x){return '<p class="note v246old">&ldquo;'+esc(String(x.s||"").slice(0,140))+(String(x.s||"").length>140?'...':'')+'&rdquo;</p>'}).join(""):'')
    +'</div>'}
function v246Open(){try{closeModals()}catch(e){}var m=modal(v246Html());m.classList.add("v246mm");setTimeout(function(){var t=document.getElementById("v246t");if(t)t.focus()},50)}
/* Cal 11-30 (later): "I want everybody to have their individual feedback saved separately. And consecutive feedbacks from the same person
   should not overwrite their previous one." Each suggestion is its own doc in the player's folder, feedback/<uid>/items/<id>
   (firestore.rules: the player can only add; only the owner reads or clears). One not sent (offline) waits in S.fbQ and goes later. */
function v246Doc(x){return {name:(S.char&&S.char.name)||"Player",uid:MYUID,lv:(function(){try{return effLvl()}catch(e){return 0}})(),appv:APPV,t:x.t,s:x.s}}
/* QA LOW 1: an offline set() waits instead of failing; give it 6 s, then queue it (the write may still land later). QA LOW 2 and its trap:
   a queued item whose doc already exists (the slow first write landed) is refused by the rule (create only) - that means it is saved,
   so it leaves the queue; any other failure moves the item to the back so one bad item never blocks the rest. */
async function v246Put(x){if(!db||!MYUID)return false;
  try{var w=db.doc("feedback/"+MYUID+"/items/"+x.id).set(v246Doc(x));var r=await Promise.race([w.then(function(){return true}),new Promise(function(o){setTimeout(function(){o("slow")},6000)})]);return r===true}
  catch(e){var c=String((e&&e.code)||"");return /permission-denied|already-exists/.test(c)&&x.q?true:false}}
async function v246Send(){var t=document.getElementById("v246t"),s=String(t&&t.value||"").replace(/[<>]/g,"").trim().slice(0,V246MAX);if(s.length<4){pop("Write a little more first");return}
  var x={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),s:s,t:Date.now(),v:APPV},L=v246List();L.push({s:s,t:x.t,v:x.v});while(L.length>V246KEEP)L.shift();persist();
  var ok=await v246Put(x);if(!ok){x.q=1;if(!Array.isArray(S.fbQ))S.fbQ=[];S.fbQ.push(x);persist()}
  try{closeModals()}catch(e){}pop(ok?"Thanks! Your suggestion was sent.":"Saved on this phone; it sends next time you are online.")}
/* suggestions written while offline are sent, oldest first, once the game is online again */
setInterval(async function(){try{if(!loaded||!S||!Array.isArray(S.fbQ)||!S.fbQ.length||!db||!MYUID)return;var x=S.fbQ[0];x.q=1;if(await v246Put(x)){S.fbQ.shift()}else if(S.fbQ.length>1){S.fbQ.push(S.fbQ.shift())}persist()}catch(e){}},30000);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v246]");if(!b||b.disabled)return;e.preventDefault();e.stopPropagation();
  if(b.dataset.v246==="open")v246Open();else if(b.dataset.v246==="send"){b.disabled=true;v246Send()}},true);
document.addEventListener("input",function(e){if(e.target&&e.target.id==="v246t"){var b=document.querySelector('#layer .v246m [data-v246="send"]');if(b)b.disabled=String(e.target.value).trim().length<4}});
var v246Char=charModal;charModal=function(){var m=v246Char.apply(this,arguments);
  try{var box=document.querySelector("#layer .prof .v61btns");if(box&&!box.querySelector(".v246fb"))box.insertAdjacentHTML("beforeend",'<button type="button" class="btn ghost v246fb" data-v246="open" aria-label="Give feedback" title="Give feedback">'+V246ICON+'</button>')}catch(e){}return m};
htabCss("qb-v246-css",".v245wrap .v244R .v246g{width:36px;height:36px;padding:0!important;min-height:0!important;border-radius:50%;display:inline-grid!important;place-items:center;position:relative;letter-spacing:0!important}"
  +".v245wrap .v244R .v246g .v67ic{display:block!important;transform:none}.v245wrap .v244R .v246g .v67n{position:absolute;top:-5px;right:-6px}"
  +".prof .v61btns .v246fb{width:40px;min-width:40px;padding:0;display:inline-grid;place-items:center}"
  +".v246m .v246ta{width:100%;box-sizing:border-box;font-size:16px;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--fg);resize:vertical;min-height:96px;margin:8px 0 10px;font-family:inherit}"
  +".v246m > .btn{width:100%}.v246m .v246old{margin:4px 0;font-style:italic}"
  +".v238cls .v61rel{display:flex;justify-content:center;margin:12px 0}.v238cls .v61rel .btn{min-width:180px}");
/* QA LOW 1: the scratch-card tour pointed at the header's button, gone from the Board; it now points at the Board's ready card */
try{TOURS.forEach(function(t){if(t.id==="wheel"){t.ready=function(){return view==="board"&&tourVis(".v244sc")};t.steps=[{sel:".v244sc",t:"New: the scratch card",x:"Finish "+SCNEED+" tasks in a day and this card shows up. Rub three panels and match them to win.",tap:1}]}})}catch(e){}
/* QA LOW 2: the save sigil's colour came from an unset --acc, so it was orange in every theme; it takes the theme's accent now */
htabCss("qb-v246b-css","#v238save .v238ring path{stroke:var(--accent,#ff8a3d)!important}#v238save .v238gem{fill:var(--accent,#ff8a3d)!important}#v238save svg{filter:drop-shadow(0 0 6px color-mix(in srgb,var(--accent,#ff8a3d) 60%,transparent))!important}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV246={open:v246Open,list:v246List,cls:function(){v238Open()},prof:function(){charModal()}};
