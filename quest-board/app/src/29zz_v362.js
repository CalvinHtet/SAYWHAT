/* ---------- Cal 2026-12-07: allies are name cards; a tap opens the ally ----------
   Cal (via APPROVALS, on the allies' loops): "No need to have the cards play unless it was the first time they got recruited to the
   team. In the ally screen, I just want the name and the occupation. When clicking it, then another screen opens with the animation and
   the description of what they do for the team and also their stats for the dungeon crawls. This way, There is no need to keep these
   videos playing the whole time."
   - The Your allies grid on the Crawls tab (teamHtml, 29zz_v220.js and v355.js) shows a card per ally with only their name and what they
     do, in their colour. No picture, no video.
   - A tap opens the ally's window: their loop (the five story allies, 29zz_v355.js; a still or their figure for the others), name and
     occupation, how they joined, what they do for the team (their buff) and their crawl stats (the story allies; rescued allies have
     none, so their window says what they bring).
   - The loop still plays in the New ally window when they first join (teamJoin, 29c_team.js). One video plays at most, only while a
     window is open. */
function v362Npc(id){try{return DNPC.filter(function(n){return n.id===id})[0]||null}catch(e){return null}}
function v362NpcInfo(n){var L=window.ALLOOK&&ALLOOK[n.id]||null;return {nm:L?L.n:n.name.split(" ")[0],role:n.name.indexOf(" the ")>0?n.name.slice(n.name.indexOf(" the ")+5):"",ac:(L&&L.c)||"#ffd27a"}}
function v362Card(kind,id,nm,role,ac){return '<button type="button" class="tm-card v362c" style="--tac:'+ac+'" data-v362="'+kind+'" data-id="'+esc(id)+'" aria-label="'+esc(nm)+', '+esc(role)+': open">'
  +'<span class="v362t"><b>'+esc(nm)+'</b><small>'+esc(role)+'</small></span><em class="v362go" aria-hidden="true">&rsaquo;</em></button>'}
teamHtml=function(){var rows=[];
  try{teamList().forEach(function(id){var t=TEAM[id];rows.push(v362Card("team",id,t.name,t.role,t.ac))});
    var D=dngInit();DNPC.forEach(function(n){if(!D.npcs[n.id])return;var I=v362NpcInfo(n);rows.push(v362Card("npc",n.id,I.nm,I.role,I.ac))})}catch(e){}
  if(!rows.length)return '';
  return '<section class="card panel"><h3 class="label lbi">Your allies'+(typeof qbI==="function"?qbI("allies"):"")+'</h3><div class="tm-grid v362g">'+rows.join("")+'</div></section>'};
function v362Open(kind,id){var h="";
  if(kind==="team"){var t=TEAM[id];if(!t)return;var art=window.QBART&&QBART["ui_team_"+id+".webp"],v=typeof v355Vid==="function"?v355Vid(id,"tmj-art"):"",ini=t.name.split(" ").map(function(w){return w[0]}).join("").slice(0,2);
    var bars=Object.keys(t.stats).map(function(k){return '<div class="tm-st"><span>'+k+'</span><i><b style="width:'+(t.stats[k]*10)+'%"></b></i><em>'+t.stats[k]+'</em></div>'}).join("");
    h='<div class="card box2 tmj v362w" style="--tac:'+t.ac+'"><span class="label">Ally</span>'+(v||(art?'<img class="tmj-art" src="'+art+'" alt="">':'<div class="tmj-art tmj-art0"><b>'+esc(ini)+'</b></div>'))
      +'<h2>'+esc(t.name)+'</h2><span class="chip">'+esc(t.role)+'</span><p class="note">'+esc(t.how)+'</p>'
      +'<span class="label v362h">For the team</span><p class="tmj-buff">'+esc(tmBuffTxt(t))+'</p><span class="label v362h">Crawl stats</span>'+bars}
  else{var n=v362Npc(id);if(!n)return;var I=v362NpcInfo(n),pic=window.QBART&&QBART["ui_ally_"+n.id+".webp"];
    h='<div class="card box2 tmj v362w" style="--tac:'+I.ac+'"><span class="label">Ally</span>'+(pic?'<img class="tmj-art" src="'+pic+'" alt="">':'<div class="tmj-art v362fig">'+(typeof v220Fig==="function"?v220Fig(n.id,I.nm):'')+'</div>')
      +'<h2>'+esc(I.nm)+'</h2>'+(I.role?'<span class="chip">'+esc(I.role)+'</span>':'')+'<p class="note">'+esc(n.line||"")+'</p>'
      +'<span class="label v362h">For the team</span><p class="tmj-buff">'+esc(n.buff&&n.buff.text||"")+'</p>'}
  modal(h+'<div class="row"><button class="btn" data-act="mclose">Close</button></div></div>')}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v362]");if(!b)return;e.preventDefault();v362Open(b.dataset.v362,b.dataset.id)});
htabCss("qb-v362-css",".tm-grid.v362g{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}"
  +".tm-card.v362c{flex-direction:row;align-items:center;justify-content:space-between;gap:6px;min-height:58px;padding:10px 10px 10px 12px;text-align:left;color:inherit;font:inherit;cursor:pointer;border-left:4px solid var(--tac);-webkit-tap-highlight-color:transparent}"
  +".tm-card.v362c:active{transform:scale(.97)}.v362t{display:flex;flex-direction:column;gap:2px;min-width:0}.v362t b{line-height:1.2;overflow-wrap:anywhere}.v362t small{opacity:.75;line-height:1.25}"
  +".tm-card .v362t{font-size:inherit;color:inherit;flex:1}.v362t b{font-size:15px}.v362go{font-style:normal;font-size:22px;line-height:1;color:var(--tac);flex:none}"
  +".v362w .v362h{display:block;margin-top:12px}.v362w .tmj-buff{margin-top:4px}"
  +".v362w .v362fig{display:flex;justify-content:center;align-items:flex-end;height:170px;overflow:hidden;border-radius:14px;background:radial-gradient(circle at 50% 70%,var(--tac),#14121c 75%)}.v362w .v362fig i{background:none!important;height:auto!important}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV362={open:v362Open,html:function(){return teamHtml()}};
