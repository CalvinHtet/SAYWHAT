/* ---------- Cal 2026-12-06: show what you unlocked ----------
   Cal (on the Weekly Warrior window, "Prize: Buzz Cut (in your Closet)"): "Show the item that I unlocked as a small icon. Anywhere in the
   game where I unlock something. Show a preview so we are not guessing. And then wherever we need to go to see the unlocked item, that
   item should have a "new" symbol on it to show that we just unlocked it."
   One watcher covers every way a thing is given (Weekly Warrior, level and renown crates, the Daily Quest and boss chests, scratch cards,
   surprise loot, milestone picks, dungeon finds, story prizes, side quests, a first pet, relics, trophy pieces, allies), so a new prize
   path is covered without touching it:
   - each kind of thing you can own (V343K) lists what you own; anything that appears while you play is a fresh unlock. Bought ones
     (S.spent went up at the same time) are not: you chose those in the Shop. Basics that follow your look, the card face and previews
     are not unlocks either.
   - a window or message that names a fresh unlock gets its picture beside the name;
   - the unlock is kept in S.fresh and wears a "New" badge where it lives (Closet rack, Pet Store, relic and trophy grids, dungeon
     treasure rows), with a dot on the tabs that lead to it. Tapping a wearable or pet clears it; relics, trophy pieces and allies (not
     tappable) clear once they have been on screen for 3 seconds. Unseen ones clear after 14 days. */
var V343={win:90000,keep:14*864e5,look:3000};
var V343K={};
function v343Kind(k,o){V343K[k]=o}
function v343Try(f,d){try{return f()}catch(e){return d}}
/* wearables (S.owned) and story prizes (px_*, Shop > Interface > Effects) */
v343Kind("w",{own:function(){var o=[];Object.keys(S.owned||{}).forEach(function(id){if(S.owned[id]&&!/^(pc_|bs_cf_)/.test(id))o.push(id)});return o},
  item:function(id){var it=shopItem(id);if(it){return {name:it[2],html:v343Try(function(){return qsThumb(it)},"")}}
    var P=v343Try(function(){return V74PRIZE.filter(function(p){return p.id===id})[0]},null);return P?{name:P.name,html:v343Try(function(){return v74Stage(id)},"")}:null},tap:1});
/* pets (a first companion is free) */
v343Kind("pet",{own:function(){return Object.keys(v343Try(function(){return p2().own},{})||{})},
  item:function(k){var P=v343Try(function(){return p2().own[k]},null);return {name:(P&&P.n)||v343Try(function(){return p2Def(k)},k),html:v343Try(function(){return p2Pic(k,null,"v343img")},"")}},tap:1});
/* relic collection (chests, boss, Rafe) and milestone relics */
v343Kind("r2",{own:function(){return Object.keys(S.relics2||{})},item:function(id){var r=v343Try(function(){return r2Of(id)},null);return r?{name:r.name,html:v343Try(function(){return r2Icon(r)},"")}:null}});
v343Kind("rel",{own:function(){return Object.keys(S.relics||{})},item:function(k){var R=v343Try(function(){return DGRELICS.filter(function(x){return x.id===k.slice(0,-1)})[0]},null);
  return R?{name:R.name,html:v343Try(function(){return dgRelicIcon(R.id)},"")}:null}});
/* dungeon trophy pieces and allies */
v343Kind("tp",{own:function(){var o=[],T=S.trophy||{};Object.keys(T).forEach(function(s){if(T[s]&&typeof T[s]==="object")Object.keys(T[s]).forEach(function(id){o.push(s+"/"+id)})});return o},
  item:function(q){var a=q.split("/"),p=v343Try(function(){return TSETS[a[0]].pieces.filter(function(x){return x.id===a[1]})[0]},null);return p?{name:p.name,html:v343Try(function(){return dgIcon(a[0],a[1])},"")}:null}});
v343Kind("ally",{own:function(){return Object.keys((S.dng&&S.dng.npcs)||{})},item:function(id){var n=v343Try(function(){return DNPC.filter(function(x){return x.id===id})[0]},null);return n?{name:n.name,html:v343Try(function(){return v281Ally(n)},"")}:null}});
var V343S=null,V343SEEN={},V343SPENT=0,V343REC=[],V343OFF=0,V343LOOK={};
function v343Fresh(){if(!S.fresh||typeof S.fresh!=="object")S.fresh={};return S.fresh}
/* compare what you own with the last look; on a new save (sign-in, cloud load) just take a fresh look */
function v343Scan(){if(V343OFF)return;try{if(!S||!S.created||(typeof loaded!=="undefined"&&!loaded))return;var reset=V343S!==S;var sp=+S.spent||0,bought=!reset&&sp>V343SPENT,t=Date.now(),changed=false;
    Object.keys(V343K).forEach(function(k){var cur=v343Try(V343K[k].own,[]),seen=V343SEEN[k];
      if(!reset&&seen&&!bought)cur.forEach(function(id){if(seen[id])return;var it=v343Try(function(){return V343K[k].item(id)},null);if(!it)return;
        v343Fresh()[k+":"+id]=t;changed=true;V343REC.push({k:k,id:id,t:t,name:it.name,html:it.html})});
      var o={};cur.forEach(function(id){o[id]=1});V343SEEN[k]=o});
    V343S=S;V343SPENT=sp;
    var F=S.fresh;if(F)Object.keys(F).forEach(function(q){if(!(t-F[q]<V343.keep)){delete F[q];changed=true}});
    V343REC=V343REC.filter(function(r){return t-r.t<V343.win});
    if(changed)try{persist()}catch(e){}}catch(e){}}
/* the Shop hands you the basics your own look already wears (15_shop.js qsGrantOriginals): take them as seen, after a look for real
   unlocks first */
function v343Absorb(k){var o=V343SEEN[k];if(!o||V343S!==S)return;v343Try(V343K[k].own,[]).forEach(function(id){o[id]=1})}
var v343Orig=qsGrantOriginals;qsGrantOriginals=function(){v343Scan();try{return v343Orig.apply(this,arguments)}finally{v343Absorb("w")}};
/* a preview's temporary ownership is not an unlock */
var v343IfWith=ifWith;ifWith=function(){V343OFF++;try{return v343IfWith.apply(this,arguments)}finally{V343OFF--}};
function v343Is(k,id){var F=S&&S.fresh;return !!(F&&F[k+":"+id]&&Date.now()-F[k+":"+id]<V343.keep)}
function v343Seen(k,id){var F=S&&S.fresh;if(F&&F[k+":"+id]){delete F[k+":"+id];try{persist()}catch(e){}return true}return false}
function v343List(k){var F=(S&&S.fresh)||{},o=[];Object.keys(F).forEach(function(q){var i=q.indexOf(":");if(q.slice(0,i)===k&&Date.now()-F[q]<V343.keep)o.push(q.slice(i+1))});return o}
/* ---- the picture beside the name in a window or message ---- */
/* what a window may name: this session's unlocks, and any still marked New (a queued message can come long after its unlock) */
var V343IT={};
function v343Cands(){var o=V343REC.slice(),have={};o.forEach(function(r){have[r.k+":"+r.id]=1});var F=(S&&S.fresh)||{};
  Object.keys(F).forEach(function(q){if(have[q])return;if(!(q in V343IT)){var i=q.indexOf(":"),k=q.slice(0,i),id=q.slice(i+1);V343IT[q]=V343K[k]?v343Try(function(){var it=V343K[k].item(id);return it?{k:k,id:id,name:it.name,html:it.html}:null},null):null}
    if(V343IT[q])o.push(V343IT[q])});return o}
function v343Deco(el){try{if(!el||!el.querySelector)return;/* a message is a .pop straight in #layer (a window can hold its own .pop element, the old Wardrobe does) */var isPop=!!(el.classList&&el.classList.contains("pop")&&el.parentNode&&el.parentNode.id==="layer");var C=isPop?v343Cands():V343REC;if(!C.length)return;var txt=el.textContent||"";
    C.forEach(function(r){if(!r.name||!r.html||txt.indexOf(r.name)<0)return;var key=r.k+":"+r.id;if(el.querySelector('.v343ic[data-k="'+key+'"]'))return;
      /* the window already pictures it (dungeon finds, story chests, loot): leave it */
      var best=null;(function walk(n){for(var c=n.firstElementChild;c;c=c.nextElementSibling){if((c.textContent||"").indexOf(r.name)>=0){best=c;walk(c)}}})(el);
      var host=best||el;if(/^(IMG|INPUT|TEXTAREA|B|SMALL|SPAN|H3|H2)$/.test(host.tagName)&&host!==el&&host.parentNode&&host.parentNode!==el.parentNode)host=host.parentNode;
      /* QA 605ea5ad LOW 1: a list of pieces to pick from (the old Wardrobe's .ccopt) is not an announcement */
      if(host!==el&&host.closest&&host.closest("button,label,.ccopt,[role=option],[data-act],[data-id]"))return;
      if(host.querySelector("img,.qs-img,.dg-ic,.r2-img,svg")&&host!==el&&!host.classList.contains("pop"))return;
      var s=document.createElement("span");s.className="v343ic";s.setAttribute("data-k",key);s.setAttribute("aria-hidden","true");s.innerHTML=r.html;
      host.classList.add("v343h");host.insertBefore(s,host.firstChild)})}catch(e){}}
/* ---- "New" where it lives ---- */
function v343Tag(el,k,id){if(!el||el.querySelector(":scope > .v343new"))return;var i=document.createElement("i");i.className="v343new";i.textContent="New";i.setAttribute("data-k",k+":"+id);
  el.classList.add("v343pos");el.appendChild(i)}
var V343DOTS=[];
function v343Dot(el){if(!el)return;V343DOTS.push(el);if(el.querySelector(":scope > .v343dot"))return;var i=document.createElement("i");i.className="v343dot";i.setAttribute("aria-label","New");
  el.classList.add("v343pos");el.appendChild(i)}
/* QA 605ea5ad LOW 2 (lag): a pass runs after a redraw, a new window, a tap or a change to S.fresh (and every 5 s to be safe), not on every
   tick; the rack, the tabs and each piece's tab are looked up once */
var V343DIRTY=1,V343LAST=0,V343FK="",V343CAT={};
function v343Map(sel,attr){var o={};[].forEach.call(document.querySelectorAll(sel),function(e){var k=e.getAttribute(attr);(o[k]=o[k]||[]).push(e)});return o}
function v343Badges(){try{if(!S)return;V343DIRTY=0;V343LAST=Date.now();var F=S.fresh||{};
    [].forEach.call(document.querySelectorAll(".v343new"),function(i){if(!F[i.getAttribute("data-k")])i.remove()});
    V343DOTS=[];var W=v343List("w"),P=v343List("pet");
    /* wearables: the Closet rack, the tabs and sub-tabs that lead to them, the Closet's Me tab and the Shop's Closet button */
    if(W.length){var rack=v343Map(".v295ic[data-id]","data-id"),cats=v343Map(".v81c[data-v81]","data-v81"),subs=v343Map("[data-v295sub]","data-v295sub");
      W.forEach(function(id){(rack[id]||[]).forEach(function(b){v343Tag(b,"w",id)});
        var q=V343CAT[id];if(q===undefined){q=V343CAT[id]=v343Try(function(){var it=shopItem(id);if(!it)return null;var c=v295Cat(it);if(!c)return null;
          return {c:c,nm:(V295SEC.filter(function(s){return s[0]===c})[0]||[])[1]||"",sub:v295SubOf(c,it)||""}},null)}
        if(!q)return;(cats[q.nm]||[]).forEach(v343Dot);if(q.sub)(subs[q.c]||[]).forEach(function(b){if(b.getAttribute("data-s")===q.sub)v343Dot(b)})});
      /* the way there: the Board's avatar > the profile's banner (player card) > the card's Closet button > the Closet's Me tab */
      [].forEach.call(document.querySelectorAll('[data-v282tab="me"],.shub-closet,[data-v269="closet"],.pcbtn,.avbtn,.v61ban'),v343Dot)}
    /* story prizes in Effects: by name */
    W.filter(function(id){return /^px_/.test(id)}).forEach(function(id){var it=V343K.w.item(id);if(it)[].forEach.call(document.querySelectorAll(".v61fx"),function(c){if((c.textContent||"").indexOf(it.name)>=0)v343Tag(c,"w",id)})});
    /* pets */
    P.forEach(function(k){[].forEach.call(document.querySelectorAll('[data-card="pet_'+k+'"]'),function(c){v343Tag(c,"pet",k)})});if(P.length)[].forEach.call(document.querySelectorAll('[data-v282tab="pet"]'),v343Dot);
    /* relics, trophy pieces, allies: the card or chip that names them */
    ["r2","rel","tp","ally"].forEach(function(k){v343List(k).forEach(function(id){var it=v343Try(function(){return V343K[k].item(id)},null);if(!it)return;
      [].forEach.call(document.querySelectorAll(".dg-pc,.r2:not(.lock)"),function(c){var b=c.querySelector("b");if(b&&(b.textContent||"").indexOf(it.name)===0)v343Tag(c,k,id)});
      [].forEach.call(document.querySelectorAll(".v281f"),function(c){if(c.getAttribute("title")===it.name)v343Tag(c,k,id)})})});
    [].forEach.call(document.querySelectorAll(".v343dot"),function(d){if(V343DOTS.indexOf(d.parentNode)<0)d.remove()});
    v343Looked()}catch(e){}}
/* the ones you cannot tap clear after 3 seconds on screen */
function v343Looked(){var t=Date.now(),now={};[].forEach.call(document.querySelectorAll(".v343new"),function(i){var k=i.getAttribute("data-k");if(!k||/^(w|pet):/.test(k))return;var r=i.parentNode.getBoundingClientRect();
    if(r.bottom<0||r.top>innerHeight||r.width===0)return;now[k]=V343LOOK[k]||t;if(t-now[k]>=V343.look){var j=k.indexOf(":");v343Seen(k.slice(0,j),k.slice(j+1))}});V343LOOK=now}
document.addEventListener("click",function(e){try{var t=e.target&&e.target.closest&&e.target.closest('.v295ic[data-id],[data-card^="pet_"]');if(!t)return;
  if(t.dataset.id)v343Seen("w",t.dataset.id);else v343Seen("pet",t.getAttribute("data-card").slice(4));v343Badges()}catch(x){}},true);
/* every window and message lands in #layer */
var V343MO=null;
function v343Watch(){var L=document.getElementById("layer");if(!L||V343MO)return;
  V343MO=new MutationObserver(function(ms){var add=[];ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1)add.push(n)})});if(!add.length)return;
    v343Scan();add.forEach(function(n){v343Deco(n)});v343Badges()});
  V343MO.observe(L,{childList:true})}
var v343Render=render;render=function(){v343Scan();var r=v343Render.apply(this,arguments);V343DIRTY=1;try{v343Watch();if(S&&S.fresh&&Object.keys(S.fresh).length)v343Badges()}catch(e){}return r};
/* a message's text is set after it is added (29zz_v254.js), and some screens draw outside render: look again now and then */
document.addEventListener("click",function(){V343DIRTY=1},true);
setInterval(function(){try{v343Scan();var F=(S&&S.fresh)||{},fk=Object.keys(F).join(",");if(fk!==V343FK){V343FK=fk;V343DIRTY=1}
  if(!fk&&!V343REC.length)return;
  if(V343DIRTY||Date.now()-V343LAST>5000){[].forEach.call(document.querySelectorAll("#layer .modal,#layer .pop"),function(n){v343Deco(n)});v343Badges()}
  else if(/(^|,)(r2|rel|tp|ally):/.test(fk))v343Looked()}catch(e){}},700);
htabCss("qb-v343-css",
  /* QA 605ea5ad LOW 2: no getComputedStyle per badge (it forced a style pass over the whole Closet); every host is in flow or relative already */
  ".v343pos:not(.v81cats):not(.qs-tabs){position:relative}"+".v343h{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}"
  +".v343ic{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:9px;background:rgba(255,255,255,.08);flex:none;overflow:hidden;vertical-align:middle}"
  +".v343ic>*{max-width:100%!important;max-height:100%!important}.v343ic img{width:100%;height:100%;object-fit:contain}.v343ic .qs-img{width:44px;height:44px;margin:0;padding:0;background:none}"
  +".pop .v343ic{width:30px;height:30px;margin-right:8px}.pop .v343ic .qs-img{width:30px;height:30px}"
  +".v343new{position:absolute;top:3px;left:3px;z-index:3;font:700 9px/1 var(--font-mono);letter-spacing:.06em;text-transform:uppercase;padding:3px 5px;border-radius:5px;background:var(--gold,#ffc940);color:#1a1200;pointer-events:none;box-shadow:0 0 8px rgba(255,201,64,.55);font-style:normal}"
  +".v343dot{position:absolute;top:3px;right:3px;width:8px;height:8px;border-radius:50%;background:var(--gold,#ffc940);box-shadow:0 0 6px rgba(255,201,64,.85);pointer-events:none;font-style:normal;z-index:3}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV343={scan:v343Scan,rec:function(){return V343REC.slice()},is:v343Is,seen:v343Seen,list:v343List,kinds:V343K,deco:v343Deco,badges:v343Badges};
