/* ---------- Cal 2026-12-09: one armory set per dungeon, piece by piece, rare (docs/specs/2026-12-09_SPEC_dungeon_drops.md) ----------
   Cal (via APPROVALS): "1 set per dungeon. drop in pieces. the rate of this should be pretty rare so it incentivizes us to keep doing the
   dungeons"; on LEAD's plan: the Six-Stone Gauntlet as our own design "yes"; the drop rates "yes"; and "show a preview of the item being
   added to the armory room once we collect it so we don't actually have to go to the armory room to see it".
   - Each of the 13 dungeons owns one whole set (V395OWN). Sets that were spread over several dungeons move; a piece a player already found
     stays found, only where the missing ones drop changes. Relics and allies stay where they are.
   - A piece still needs its picture to drop (as 29zz_v216.js): the Gauntlet's 7 pieces wait for ROOMS's art, so until then the Arcade has
     no set to find.
   - The rate: a crawl that works rolls for a find as before (the 💎 chance in Who goes?). When the dungeon still has set pieces, 27% of
     finds are a piece (Who goes? shows a new ally about 32% treasure, a level-10 one about 54%); the rest are its relics or ally, or a strongbox once those are gone. That is about 1 piece in 12 wins for a new
     ally and 1 in 7 for a level-10 one. Pity: after 19 wins in a dungeon without a piece, the 20th brings one (S.dng.v395.dry). A
     failed crawl finds nothing, and the ally's 10th-crawl rescue (29zz_v259.js) still comes first.
   - The preview: the treasure window shows the piece going onto its stand, drawn from the Armory room's own layers (trx_), with the
     pieces already owned; a set with no stand yet shows its pieces as a row, owned ones lit. "See it in the Armory" opens the room. */
var V395OWN={cellar:"goblin",foodcourt:"court",metro:"wall",library:"archivist",sewer:"drowned",rink:"frostline",tower:"clock",
  market:"stall",mines:"amulet",aquarium:"reef",arcade:"gauntlet",observatory:"starwright",spire:"warden"};
var V395SHARE=.27,V395PITY=20,V395ALL=0;
/* the Six-Stone Gauntlet: our own gauntlet and gems, no names, letters or logos (REFERENCES.md 2026-12-09) */
var V395G={name:"The Six-Stone Gauntlet",art:"gauntlet",lore:"Someone built it in the back of the arcade, one stone at a time. The machines kept the stones.",
  bonus:{text:"Dungeon crawls bring home 25% more coins, and rare finds come home 10% more often",mission:.25,gift:.10},
  pieces:[{id:"gauntlet",name:"The Gauntlet",d:"Blackened steel and six empty sockets. It hums when a stone is near.",buff:{text:"Dungeon crawls bring home 3% more coins",mc:.03}},
    {id:"crimson",name:"Crimson Stone",d:"Found inside a claw machine, behind the prize nobody could win.",buff:{text:"Dungeon crawls bring home 2% more coins",mc:.02}},
    {id:"cobalt",name:"Cobalt Stone",d:"It was the ball in a flooded pinball table.",buff:{text:"Dungeon crawls come back 2% sooner",mt:.02}},
    {id:"verdant",name:"Verdant Stone",d:"Wedged in a coin slot. The machine still glows green.",buff:{text:"Every quest earns 1% more XP",xp:1}},
    {id:"amber",name:"Amber Stone",d:"The top prize on a ticket counter, priced at a million tickets.",buff:{text:"Rare finds come home 1% more often",gift:.01}},
    {id:"violet",name:"Violet Stone",d:"Under the floor of the dance machine, still keeping the beat.",buff:{text:"Dungeon crawls bring home 2% more coins",mc:.02}},
    {id:"pearl",name:"Pearl Stone",d:"In the high-score cabinet, where the last initials should be.",buff:{text:"Dungeon crawls come back 2% sooner",mt:.02}}]};
try{if(!TSETS.gauntlet)TSETS.gauntlet=V395G;
  TSETS.goblin.lore="Something under the city has been crowning itself with whatever rolls down the cellar stairs.";
  if(TSETS.drowned)TSETS.drowned.lore="A captain who would not leave the flooded tunnels, and the gear he left on the last pipe.";
  if(TSETS.wall)TSETS.wall.lore="Single prizes from all over the city, hoarded in an old Metro maintenance room."}catch(e){}
/* which pieces can drop: those already in the loot table (their pictures exist), and the Gauntlet's once ROOMS paints them */
function v395Map(){try{var ok={},rel={};
    Object.keys(DGLOOT).forEach(function(d){(DGLOOT[d]||[]).forEach(function(L){L[1].forEach(function(id){if(L[0]==="relic")(rel[d]=rel[d]||[]).push(id);else ok[L[0]+":"+id]=1})})});
    TSETS.gauntlet.pieces.forEach(function(p){if(V395ALL||v216Art("gauntlet",p.id))ok["gauntlet:"+p.id]=1});
    var N={};DNG.forEach(function(d){var s=V395OWN[d.id],L=[];
      if(s&&TSETS[s]){var ids=TSETS[s].pieces.map(function(p){return p.id}).filter(function(id){return ok[s+":"+id]});if(ids.length)L.push([s,ids])}
      if(rel[d.id])L.push(["relic",rel[d.id].filter(function(id,i,a){return a.indexOf(id)===i})]);if(L.length)N[d.id]=L});
    Object.keys(DGLOOT).forEach(function(k){delete DGLOOT[k]});Object.keys(N).forEach(function(k){DGLOOT[k]=N[k]})}catch(e){}}
v395Map();
try{if(window.__qbV382&&__qbV382.allArt){var v395All0=__qbV382.allArt;__qbV382.allArt=function(){var r=v395All0.apply(this,arguments);V395ALL=1;v395Map();return r}}}catch(e){}

/* ---- the rate ---- */
function v395St(){var D=dngInit();if(!D.v395||typeof D.v395!=="object")D.v395={};if(!D.v395.dry||typeof D.v395.dry!=="object")D.v395.dry={};return D.v395}
function v395Arm(g){return g&&g.kind==="piece"&&g.set!=="relic"}
function v395ArmLeft(d){var n=0;(DGLOOT[d.id]||[]).forEach(function(L){if(L[0]!=="relic")L[1].forEach(function(id){if(!dgHas(L[0],id))n++})});return n}
var V395M=null;
var v395Hid0=crawlHidden;crawlHidden=function(d){var out=v395Hid0.apply(this,arguments);
  if(V395M==="arm")return out.filter(v395Arm);if(V395M==="other")return out.filter(function(g){return !v395Arm(g)});return out};
var v395Wear0=crawlWear;crawlWear=function(){if(V395M==="arm")return null;return v395Wear0.apply(this,arguments)};
var v395Find0=crawlFind;crawlFind=function(d,r){if(!d||(r&&r.npc))return v395Find0.apply(this,arguments);
  var st=v395St(),n=+st.dry[d.id]||0,arm=v395ArmLeft(d),pity=arm&&n>=V395PITY-1,p0=ECON.crawlPity,g;
  V395M=!arm?null:pity||Math.random()<V395SHARE?"arm":"other";if(pity)ECON.crawlPity=1;
  try{g=v395Find0.apply(this,arguments)}finally{V395M=null;ECON.crawlPity=p0}
  if(arm){st.dry[d.id]=v395Arm(g)?0:n+1;try{persist()}catch(e){}}
  return g};

/* ---- the preview ---- */
function v395Url(n){var f=n+".webp";return (window.QBART&&QBART[f])||(typeof v355Url==="function"&&v355Url(f))||""}
function v395Stand(set){var T=TSETS[set];if(!T)return null;var base=set==="goblin"?"trx_mq":"trx_"+set+"_mq",pre=set==="goblin"?"trx_mq_":"trx_"+set+"_";
  if(!v395Url(base)||!T.pieces.every(function(p){return v395Url(pre+p.id)}))return null;return {base:base,pre:pre}}
function v395Room(){var ix=-1;try{S.base.slots.forEach(function(r,k){if(r&&r.t==="trophy")ix=k})}catch(e){}return ix}
function v395Prev(g,small){try{if(!v395Arm(g))return "";var T=TSETS[g.set];if(!T)return "";var st=small?null:v395Stand(g.set),have=T.pieces.filter(function(p){return dgHas(g.set,p.id)}).length,body;
    if(st)body='<div class="v395st"><img src="'+v395Url(st.base)+'" alt="">'+T.pieces.map(function(p){if(!dgHas(g.set,p.id))return "";return '<img'+(p.id===g.id?' class="v395new"':'')+' src="'+v395Url(st.pre+p.id)+'" alt="">'}).join("")+'</div>';
    else body='<div class="v395row">'+T.pieces.map(function(p){var on=dgHas(g.set,p.id);return '<span class="v395pc'+(on?' on':'')+(p.id===g.id?' new':'')+'" title="'+esc(on?p.name:"?")+'">'+dgIcon(g.set,p.id)+'</span>'}).join("")+'</div>';
    var link=!small&&v395Room()>=0?' <button type="button" class="v395go" data-v395arm="1">See it in the Armory</button>':'';
    return '<div class="v395pv'+(small?' sm':'')+'"><small class="label">Added to your Armory</small>'+body+'<small class="v395n">'+esc(T.name)+': '+have+' of '+T.pieces.length+(have===T.pieces.length?' · set complete':'')+link+'</small></div>'}catch(e){return ""}}
var v395Rev0=dgReveal;dgReveal=function(){var P=DGPEND,g=P&&P.g,out=v395Rev0.apply(this,arguments);
  try{if(v395Arm(g)){var m=[].slice.call(document.querySelectorAll("#layer .modal .dgg")).pop();if(m&&!m.querySelector(".v395pv")){var ic=m.querySelector(".dg-ic");
      var h=v395Prev(g);if(ic&&h){ic.insertAdjacentHTML("afterend",h);if(m.querySelector(".v395st"))ic.remove();
        /* one label and one count: the window's own say the same thing */
        var lb=m.querySelector(":scope > .label");if(lb){lb.textContent="Added to your Armory";var pl=m.querySelector(".v395pv > .label");if(pl)pl.remove()}
        [].forEach.call(m.querySelectorAll("p.note"),function(q){if(/^\d+ of \d+ pieces$/.test(q.textContent.trim()))q.remove()})}}}}catch(e){}return out};
try{var v395Fd0=v289FindHtml;v289FindHtml=function(g){var h=v395Fd0.apply(this,arguments);try{if(h&&v395Arm(g))h=h.replace(/<\/span><\/div>$/,v395Prev(g,1)+'</span></div>')}catch(e){}return h}}catch(e){}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v395arm]");if(!b)return;e.preventDefault();e.stopPropagation();
  var ix=v395Room();if(ix<0)return;try{closeModals()}catch(x){document.querySelectorAll("#layer .modal").forEach(function(m){m.remove()})}setTimeout(function(){roomModal(ix)},40)},true);
htabCss("qb-v395-css",".v395pv{margin:8px auto 4px;display:flex;flex-direction:column;align-items:center;gap:6px;max-width:100%}.v395pv .label{color:var(--accent)}"
  +".v395st{position:relative;width:150px;height:200px;margin:0 auto}.v395st img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}"
  +".v395st .v395new{animation:v395drop 1.1s ease-out both;filter:drop-shadow(0 0 10px rgba(255,210,122,.9))}"
  +"@keyframes v395drop{0%{transform:translateY(-36px);opacity:0}60%{transform:translateY(3px);opacity:1}100%{transform:none}}"
  +".v395row{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:100%}.v395pc{width:44px;height:44px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);opacity:.35;filter:grayscale(1)}"
  +".v395pc .dg-ic{width:34px!important;height:34px!important;object-fit:contain}.v395pc.on{opacity:1;filter:none}.v395pc.new{border-color:var(--accent);box-shadow:0 0 12px rgba(255,210,122,.7);animation:v395pop .9s ease-out both}"
  +"@keyframes v395pop{0%{transform:scale(.4)}70%{transform:scale(1.12)}100%{transform:none}}"
  +".v395pv.sm{align-items:flex-start;margin:4px 0 0}.v395pv.sm .v395row{justify-content:flex-start;gap:4px}.v395pv.sm .v395pc{width:28px;height:28px;border-radius:7px}.v395pv.sm .v395pc .dg-ic,.v289fd .v395pv.sm .v395pc .dg-ic{width:22px!important;height:22px!important;flex:none;object-fit:contain;font-size:13px}"
  +".v395n{font-size:12px;opacity:.85;text-align:center}.v395go{background:none;border:0;color:var(--accent);text-decoration:underline;font:inherit;padding:0 0 0 6px;cursor:pointer}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV395={OWN:V395OWN,map:v395Map,st:v395St,left:v395ArmLeft,prev:v395Prev,loot:function(){return JSON.parse(JSON.stringify(DGLOOT))},reveal:function(g){DGPEND={g:g};dgReveal()},fd:function(g){return v289FindHtml(g)}};
