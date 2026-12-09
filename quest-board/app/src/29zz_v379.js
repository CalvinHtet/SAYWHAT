/* ---------- Cal 2026-12-07 (via APPROVALS): eight allies, each rescued in a dungeon ----------
   Specs: docs/specs/2026-12-07_SPEC_ally_rescues.md and 2026-12-07_SPEC_ally_levels.md, with Cal's answers:
   - The allies are exactly 8: Sable, Rafe, Nova, Theo, Pip, Kit, Bram, Juno (Juno is the lounge bartender).
     Mara (TEAM.mara, the chef) is a story character only: she keeps the restaurant partnership and her buff, but leaves the crawl team
     (v210Team: the lounge, the party screen, Send All, the day's crawl count) and the Your allies grid.
     Cut entirely: Neo, Seraphine and Luna the Conductor (DNPC "neo", "sera" and "mara"; that "mara" is Luna, not the chef). Cal: "No.
     Nobody has them yet": a save that has one just loses them, silently (no refund, no letter line).
   - Sable joins on her own when Dungeon Crawls open (29zz_v210.js, unchanged). Everyone else is rescued in a dungeon, one a dungeon:
     Mossy Cellar Rafe (always on Sable's 5th crawl home from the Cellar, solo or in a party, success or not; never random),
     Forgotten Metro Pip (moved from the Cellar), Neon Sewers Kit, Clocktower Vault Bram, Crystal Mines Juno, Sunken Arcade Nova,
     Obsidian Spire Theo. Pip, Kit, Bram, Juno, Nova and Theo are a crawl's rare find with the pity count and the 10th-crawl rule
     (29d_dungeon.js, 29zz_v259.js), as rescued allies were.
   - Rafe, Nova and Theo are story allies (TEAM, "t:" keys): their story scenes no longer add them. Rafe's bar scene waits for his
     rescue and becomes his thank-you; Nova's mall scene waits for her rescue; the Auditorium opens without Theo's hiring scene until
     he is on the team. Their buffs come the moment they join. Anyone who already has one keeps them, and that dungeon's find becomes
     the usual loot for that player.
   - Each rescue shows one beat: the ally's card picture (ui_ally_<id>.webp or ui_team_<id>.webp; a lettered tile without either) and
     two short lines (Cal approved); in Claim All, its row in that window. A beat that could not show yet (a closed app) waits in
     S.dng.v379.beat.
   - Rafe's hunts open at levels 14, 21, 28 and 35 (were 27, 52, 77, 93), and every hunt waits until Rafe is on the team.
   - The prize row under each dungeon shows a person icon instead of a chest while someone is still down there. */
var V379OUT=["t:mara","a:neo","a:sera","a:mara"],/* crawl keys that are not allies any more */
  V379CUT=["neo","sera","mara"],/* DNPC ids cut (DNPC "mara" is Luna the Conductor) */
  V379TEAMD={arcade:"nova",spire:"theo"},/* story allies found as a crawl's rare find */
  V379RAFE=5,/* Rafe: Sable's 5th crawl home from the Cellar */
  V379HUNT=[14,21,28,35];
var V379LINES={
  rafe:["Behind the last barrel, a man asleep with a compass in his hand.","Rafe followed a rumour down here and the cellar door fell in behind him."],
  pip:["Sable heard pans clanging in a station kitchen on no map.","Pip had been cooking stew for three weeks, waiting for someone to eat it."],
  kit:["Every light in the tunnels was on, and that's how you found her.","Kit fixed them all, then couldn't remember which way was out."],
  bram:["The vault door was jammed between two ticks.","Bram had been inside, holding a gear in place, so the whole clock wouldn't shake apart."],
  juno:["Her lantern died two shafts ago, so she worked by the glow of the crystals.","Juno says the first round is on her, forever."],
  nova:["Nova came to film the flooded cabinets and her battery died at the best part.","She was still narrating to nobody when you got there."],
  theo:["Somebody was running the lights on the last floor, cue by cue, for an audience that never came.","Theo had been waiting for opening night."]};
/* how a rescued story ally joined (their card); anyone who joined through the old story keeps the old line */
var V379HOW={rafe:"Found asleep behind the last barrel in the Mossy Cellar, a compass in his hand.",
  nova:"Found in the Sunken Arcade, still narrating to nobody after her battery died.",
  theo:"Found on the last floor of the Obsidian Spire, running the lights for an audience that never came."};
function v379St(){var D=dngInit();if(!D.v379||typeof D.v379!=="object")D.v379={};var P=D.v379;if(!P.res||typeof P.res!=="object")P.res={};if(!Array.isArray(P.beat))P.beat=[];return P}

/* ---- 8 allies: the cut three leave DNPC; Pip moves to the Metro ---- */
try{for(var v379i=DNPC.length-1;v379i>=0;v379i--)if(V379CUT.indexOf(DNPC[v379i].id)>=0)DNPC.splice(v379i,1);
  DNPC.forEach(function(n){if(n.id==="pip"){n.d="metro";n.name="Pip the Cook";n.line="Had been cooking stew for three weeks, waiting for someone to eat it."}})}catch(e){}
/* the crawl team: no Mara, no cut allies */
var v379Team0=v210Team;v210Team=function(){return v379Team0.apply(this,arguments).filter(function(k){return V379OUT.indexOf(k)<0})};
/* the Your allies grid: no Mara (she stays in teamList, which pays her buff) */
var v379Html0=teamHtml;teamHtml=function(){var tl=teamList;teamList=function(){return tl().filter(function(id){return id!=="mara"})};
  try{return v379Html0.apply(this,arguments)}finally{teamList=tl}};
/* a rescued story ally's card says how you found them */
try{Object.keys(V379HOW).forEach(function(id){var T=TEAM[id];if(!T)return;var old=T.how;
  Object.defineProperty(T,"how",{configurable:true,enumerable:true,get:function(){try{if(v379St().res[id])return V379HOW[id]}catch(e){}return old}})})}catch(e){}

/* ---- old saves: drop the cut allies silently; the coordinator is re-picked if it was one of them ---- */
function v379Fix(){try{if(typeof loaded!=="undefined"&&!loaded)return;if(!S||!S.created)return;var D=dngInit(),ch=0;
    V379CUT.forEach(function(id){if(D.npcs[id]){delete D.npcs[id];ch=1}if(D.lvl&&D.lvl["a:"+id]!=null){delete D.lvl["a:"+id];ch=1}});
    var o=D.v289;if(o&&typeof o==="object"){if(Array.isArray(o.ord)){var n=o.ord.filter(function(k){return V379OUT.indexOf(k)<0});if(n.length!==o.ord.length){o.ord=n;ch=1}}
      if(o.co&&V379OUT.indexOf(o.co)>=0){delete o.co;ch=1}}
    /* Rafe's count: a save from before starts from its Cellar crawls so far (at most 4, so the next Sable Cellar crawl is the earliest) */
    var P=v379St();if(P.sc==null){var dc=0;try{dc=+v259Count().cellar||0}catch(e){}P.sc=teamHas("rafe")?0:Math.min(V379RAFE-1,dc);ch=1}
    if(ch)persist()}catch(e){}}
var v379Render=render;render=function(){v379Fix();return v379Render.apply(this,arguments)};
setInterval(v379Fix,4000);

/* ---- finds: Nova in the Arcade, Theo in the Spire (Rafe is never a random find) ---- */
function v379TeamAt(d){var id=d&&V379TEAMD[d.id];return id&&TEAM[id]&&!teamHas(id)?id:null}
var v379Hid0=crawlHidden;crawlHidden=function(d){var out=v379Hid0.apply(this,arguments);try{var id=v379TeamAt(d);if(id)out.push({kind:"team",id:id})}catch(e){}return out};
/* the 10th crawl in that dungeon brings them, like a rescued ally (29zz_v259.js) */
var v379Find0=crawlFind;crawlFind=function(d,r){try{var id=v379TeamAt(d);if(id&&!(r&&r.npc)){var dc=v259Count(),n=(dc[d.id]||0)+1;
      if(n>=V259N){dc[d.id]=n;dngInit().dry=0;return dgGive({kind:"team",id:id})}}}catch(e){}
  return v379Find0.apply(this,arguments)};
/* keeping a rescue: a story ally joins the team; every rescue queues its beat */
var v379Give0=dgGive;dgGive=function(g){var fresh=!!(g&&!g.given);
  try{if(fresh&&g.kind==="team"&&TEAM[g.id]){styState().team[g.id]=1;v379St().res[g.id]=Date.now()}}catch(e){}
  var r=v379Give0.apply(this,arguments);
  try{if(fresh&&r&&(r.kind==="team"||r.kind==="ally")){var P=v379St();if(P.beat.indexOf(r.id)<0)P.beat.push(r.id);persist()}}catch(e){}return r};
/* Rafe: Sable's 5th crawl home from the Cellar (solo or in a party, a success or not) */
var v379Claim0=dngClaim;dngClaim=function(k,ev){var D=dngInit(),r=D.runs[k],ready=!!(r&&Date.now()>=r.end),out=v379Claim0.apply(this,arguments);
  try{if(ready&&r.id==="cellar"&&D.runs.indexOf(r)<0){var party=(r.party&&r.party.length?r.party:[r.who]).filter(Boolean);
      if(party.indexOf("t:sable")>=0){var P=v379St();P.sc=(+P.sc||0)+1;if(P.sc>=V379RAFE&&!teamHas("rafe"))dgGive({kind:"team",id:"rafe"});persist()}}}catch(e){}
  return out};

/* ---- the rescue beat ---- */
function v379Art(id){var f=["ui_ally_"+id+".webp","ui_team_"+id+".webp"];for(var i=0;i<f.length;i++){var u=null;try{u=typeof v366Url==="function"?v366Url(f[i]):(window.QBART&&QBART[f[i]])}catch(e){}if(u)return u}return null}
function v379Info(id){var T=TEAM[id];if(T&&!DNPC.some(function(n){return n.id===id}))return {nm:T.name,role:T.role,ac:T.ac||"#ffd27a",buff:tmBuffTxt(T)};
  var n=DNPC.filter(function(x){return x.id===id})[0];if(!n)return null;var I=v362NpcInfo(n);return {nm:I.nm,role:I.role,ac:I.ac,buff:(n.buff&&n.buff.text)||""}}
function v379Pic(id,cls){var I=v379Info(id)||{nm:"?"},u=v379Art(id);
  return u?'<img class="'+cls+'" src="'+esc(u)+'" alt="">':'<span class="'+cls+' v379tile" aria-hidden="true"><b>'+esc(String(I.nm).charAt(0).toUpperCase())+'</b></span>'}
function v379Beat(id){var P=v379St(),i=P.beat.indexOf(id);if(i>=0){P.beat.splice(i,1);persist()}var I=v379Info(id),L=V379LINES[id];if(!I)return null;
  var m=modal('<div class="card box2 tmj v379b" style="--tac:'+I.ac+'"><span class="label">Rescued</span>'+v379Pic(id,"tmj-art v379art")
    +'<h2>'+esc(I.nm)+'</h2>'+(I.role?'<span class="chip">'+esc(I.role)+'</span>':'')
    +(L?'<p class="v379l">'+esc(L[0])+'</p><p class="v379l">'+esc(L[1])+'</p>':'')
    +(I.buff?'<p class="tmj-buff">'+esc(I.buff)+'</p>':'')+'<div class="row"><button class="btn" data-act="mclose">Welcome aboard</button></div></div>');
  try{burst(innerWidth/2,innerHeight/3,30)}catch(e){}return m}
/* "Open it" on a crawl that rescued someone shows their beat */
var v379Rev0=dgReveal;dgReveal=function(){var P=DGPEND;if(P&&P.g&&(P.g.kind==="team"||P.g.kind==="ally")){DGPEND=null;var g=dgGive(P.g);try{render()}catch(e){}v379Beat(g.id);return}
  return v379Rev0.apply(this,arguments)};
/* Claim All: the rescue's row is its beat (picture and both lines), so no second window follows */
var v379FH0=v289FindHtml;v289FindHtml=function(g){if(g&&(g.kind==="team"||g.kind==="ally")){try{var I=v379Info(g.id)||{nm:"Someone",buff:""},L=V379LINES[g.id]||[],Q=v379St().beat,qi=Q.indexOf(g.id);if(qi>=0){Q.splice(qi,1);persist()}
      return '<div class="v289fd">'+v379Pic(g.id,"v281ic")+'<span><small class="label">Rescued</small><b>'+esc(I.nm)+'</b>'+(L.length?'<small>'+esc(L.join(" "))+'</small>':'')+(I.buff?'<small class="v289ok">'+esc(I.buff)+'</small>':'')+'</span></div>'}catch(e){return ""}}
  return v379FH0.apply(this,arguments)};
/* a waiting beat shows once nothing else is open */
setInterval(function(){try{if((typeof loaded!=="undefined"&&!loaded)||!S||!S.created)return;var D=S.dng,P=D&&D.v379;if(!P||!Array.isArray(P.beat)||!P.beat.length)return;
    if(document.querySelector("#layer .modal,#layer .qb-held,#layer .rfm,.dropsplash"))return;v379Beat(P.beat[0])}catch(e){}},1500);

/* ---- the story: Rafe, Nova and Theo join only through their rescue ---- */
function v379Step(id){return STORY.filter(function(s){return s.id===id})[0]||null}
try{var v379R=v379Step("rafe");if(v379R){var g0=v379R.gate;v379R.gate=function(){return teamHas("rafe")&&g0.apply(this,arguments)};
    v379R.why="Someone you rescued has become a regular at Lock and Key.";
    if(v379R.scene){delete v379R.scene.team;v379R.scene.lines=["Rafe takes the stool at the end of your bar. Old Fashioned, stirred.","\"I owe you a drink. Several. Mind if I make this my spot between expeditions?\""]}}
  var v379N=v379Step("nova");if(v379N){var g1=v379N.gate;v379N.gate=function(){return teamHas("nova")&&g1.apply(this,arguments)};if(v379N.scene)delete v379N.scene.team}
  var v379A=v379Step("auditorium");if(v379A&&v379A.scene){var sc=v379A.scene;delete sc.team;
    /* without Theo, the Auditorium opens on its own (no hiring scene) */
    Object.defineProperty(v379A,"scene",{configurable:true,enumerable:true,get:function(){return teamHas("theo")?sc:null}})}}catch(e){}

/* ---- Rafe's hunts: earlier levels, and only once he is on the team ---- */
try{RFHUNT.forEach(function(h,i){if(V379HUNT[i])h.lv=V379HUNT[i];var r=typeof r2Of==="function"?r2Of(h.relic):null;if(r&&V379HUNT[i])r.lv=V379HUNT[i]})}catch(e){}
var v379Due0=rfDue;rfDue=function(k){if(!teamHas("rafe"))return false;return v379Due0.apply(this,arguments)};
/* the first hunt used to be how a player met Rafe (its yes added him): it never adds him now */
try{SIDEQ.forEach(function(q){if(q.hunt&&q.onYes){var y=q.onYes;q.onYes=function(){if(!teamHas("rafe"))return;return y.apply(this,arguments)}}})}catch(e){}

/* ---- the prize row: a person icon while someone is still down there ---- */
function v379Who(d){var D=dngInit(),out=[];DNPC.forEach(function(n){if(n.d===d.id)out.push(D.npcs[n.id]?{n:n.name,h:v281Ally(n)}:{who:1})});
  var id=d.id==="cellar"?"rafe":V379TEAMD[d.id];
  if(id&&TEAM[id]){if(!teamHas(id))out.push({who:1});else if(v379St().res[id])out.push({n:TEAM[id].name,h:v379Pic(id,"v281ic")})}
  return out}
/* the wearables a dungeon holds (the Spire's Rift Mask; the dungeon-only wearables in 29zz_v390.js add theirs): one list for the prize row,
   the count and the Cleared fold */
function v379Wear(d){return DGWEAR.from.indexOf(d.id)>=0?[DGWEAR.id]:[]}
v214Chests=function(d){try{var out=[];
    (DGLOOT[d.id]||[]).forEach(function(L){L[1].forEach(function(id){var T=TSETS[L[0]],p=T&&T.pieces.filter(function(x){return x.id===id})[0];out.push(dgHas(L[0],id)?{n:p?p.name:"",h:dgIcon(L[0],id)}:null)})});
    out=out.concat(v379Who(d));
    out=out.concat(v379Wear(d).map(function(id){var it=shopItem(id);return S.owned[id]&&it?{n:it[2],h:'<img class="v281ic" src="'+itemArt(it)+'" alt="">'}:null}));
    if(!out.length)return "";var left=out.filter(function(x){return !x||x.who}).length,rank=function(x){return !x?2:x.who?1:0};
    return '<span class="v214ch v281row" aria-label="'+left+' of '+out.length+' treasures still hidden">'+out.sort(function(a,b){return rank(a)-rank(b)}).map(function(x){
      return !x?'<i class="v214c lit"></i>':x.who?'<i class="v379who" title="Someone is down there" aria-label="Someone is down there"></i>':'<span class="v281f" title="'+esc(x.n)+'" aria-label="Found: '+esc(x.n)+'">'+x.h+'</span>'}).join("")+'</span>'}catch(e){return ""}};

htabCss("qb-v379-css",".v379b .v379art{width:100%;aspect-ratio:720/400;height:auto;max-height:260px;object-fit:cover;border-radius:14px;display:block}"
  +".v379b .v379l{margin:6px 0 0;font-size:15px;line-height:1.45}.v379b .tmj-buff{margin-top:10px}"
  +".v379tile{display:grid;place-items:center;box-sizing:border-box;border-radius:14px;background:radial-gradient(120% 90% at 50% 110%,color-mix(in srgb,var(--tac,#ffd27a) 55%,transparent),transparent 60%),linear-gradient(160deg,#1d1a28,#0f0d16)}"
  +".v379b .v379tile b{font:800 64px/1 var(--font-display);color:#fff}.v281ic.v379tile b,.v289fd .v379tile b{font-size:18px;color:#fff}"
  +".v379who{width:22px;height:18px;display:inline-block;position:relative;flex:none}"
  +".v379who::before{content:'';position:absolute;left:50%;top:0;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:#ffd27a;box-shadow:0 0 8px rgba(255,200,90,.8)}"
  +".v379who::after{content:'';position:absolute;left:50%;bottom:0;width:16px;height:8px;margin-left:-8px;border-radius:8px 8px 2px 2px;background:#ffd27a;box-shadow:0 0 8px rgba(255,200,90,.8)}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV379={fix:v379Fix,st:v379St,beat:v379Beat,team:function(){return v210Team()},hidden:function(id){return crawlHidden(DNG.filter(function(d){return d.id===id})[0])},
  chests:function(id){return v214Chests(DNG.filter(function(d){return d.id===id})[0])},step:v379Step,due:function(k){return rfDue(k)},hunt:function(){return RFHUNT.map(function(h){return h.lv})},
  find:function(id){var d=DNG.filter(function(q){return q.id===id})[0];return crawlFind(d,{})},OUT:V379OUT,RAFE:V379RAFE};
