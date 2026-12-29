/* ---------- Cal 2026-12-15 (via APPROVALS): fewer kinds of reward: one Reward Box (declutter #6) ----------
   Cal said yes to the spec and mock (docs/specs/2026-12-15_SPEC_rewards.md, shots/lead/reward_mock_*.png): "Yes, but crawl rewards should
   stay in the crawls tab". Coins, XP, relics and cosmetics stay; the surprise coin rewards outside crawls arrive as a Reward Box, opened
   in one place (a row at the top of the Today card while you hold any), with exactly the coins the old reward paid.
   - Sources (each wraps the grant, takes the coins it just added back out and keeps them in a box; S.earnedC still counts them when
     earned, so Shop prices move as before): the Daily Quest chests (dqChest + its window), streak chests (creditStreak, and the undo
     takes an unopened box back), the treasure chest from a task tick (lootGive "chest"), level chests (v288Tick) and a level crate's
     coins (lvCrate). Scratch cards and the save conversion come in the next part (V415.on stays false until then).
   - Not boxes: anything a crawl pays (windfalls, strongboxes, finds, Claim All stay in the Crawls tab, Cal 12-15), XP, relics, clothes.
   - The box: S.rbox = {v, n, list:[{id, src, t, c, d}]}; opening adds c to S.coins (not to S.earnedC again). Nothing expires. */
var V415={on:true};/* on from v2.72 (QA PASS fdbd98a7, Cal 12-15 yes) */
function rbState(){if(!S.rbox||typeof S.rbox!=="object"||!Array.isArray(S.rbox.list))S.rbox={v:1,n:0,list:[]};return S.rbox}
function rbOn(){return !!(V415.on&&S&&S.created)}
function rbAdd(src,t,c){c=Math.round(+c||0);if(c<=0)return null;var R=rbState(),b={id:"rb"+(++R.n)+"_"+Date.now().toString(36),src:src,t:t,c:c,d:typeof today==="function"?today():""};R.list.push(b);return b}
function rbOpen(id){var R=rbState(),i=-1;R.list.forEach(function(b,k){if(b.id===id)i=k});if(i<0)return null;var b=R.list.splice(i,1)[0];S.coins=(S.coins||0)+b.c;try{persist()}catch(e){}return b}
var V415BOX='<svg class="rbic" viewBox="0 0 64 64" aria-hidden="true"><rect x="9" y="26" width="46" height="30" rx="4" fill="#2a2348" stroke="#f1cf72" stroke-width="2.5"/><rect x="6" y="17" width="52" height="11" rx="3" fill="#2c2450" stroke="#f1cf72" stroke-width="2.5"/><rect x="28" y="17" width="8" height="39" fill="#f1cf72"/><path d="M32 17c-6-9-15-8-14-3s9 3 14 3zm0 0c6-9 15-8 14-3s-9 3-14 3z" fill="none" stroke="#f1cf72" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="40" r="3" fill="#14121c"/></svg>';
/* ---- the sources ---- */
/* Daily Quest chests: dqCheck runs from its own setInterval (a saved reference), so the wrap is on what it calls by name: dqChest gives
   the amount, then the window (modal) is rewritten. The hidden chest's +1 INT (stat points now come with levels) becomes its 300 coins. */
var V415DQ=null;
var v415DqChest=dqChest;dqChest=function(){var c=v415DqChest.apply(this,arguments);if(rbOn())V415DQ={c:c,coins:S.coins};return c};
var v415Modal=modal;modal=function(h){try{if(V415DQ&&typeof h==="string"&&/class="card box2 dqc"/.test(h)){var D=V415DQ;V415DQ=null;
      var lab=/Hidden chest/.test(h)?"Hidden chest":/Bonus chest/.test(h)?"Bonus chest":"Daily Quest",c=D.c,sp=stats4();
      var mi=/\+1 INT: [^<]*/.exec(h);if(mi){sp.int=Math.max(0,sp.int-1);var hc=econScaled(300);c+=hc;S.earnedC=(S.earnedC||0)+hc;h=h.replace(mi[0],"")}
      var mc=/<p class="dg-buff">\+([\d,]+) coins<\/p>/.exec(h);if(mc){c+=+mc[1].replace(/,/g,"");h=h.replace(mc[0],"")}
      S.coins=Math.max(0,S.coins-(c-(mi?econScaled(300):0)));rbAdd("dq",lab,c);try{persist()}catch(e){}
      h=h.replace(/<h3>\+[\d,]+ coins<\/h3>/,'<h3 class="rbgot">+1 Reward Box</h3><p class="note">Open it from the top of your Board, whenever you like.</p>')}}catch(e){}
  return v415Modal.apply(this,arguments)};
/* streak chests: the coins (XP x5) go in a box; the XP is paid at once as before */
var v415Credit=creditStreak;creditStreak=function(){var had={};try{Object.keys(S.chests||{}).forEach(function(k){had[k]=1})}catch(e){}var r=v415Credit.apply(this,arguments);
  try{if(rbOn()&&S.chests&&S.chests[S.streak]&&!had[S.streak]&&CHESTS[S.streak]){var cc=Math.round(CHESTS[S.streak]*5);S.coins=Math.max(0,S.coins-cc);var b=rbAdd("streak","Day "+S.streak+" streak",cc);if(S.skUndo&&b)S.skUndo.rb=b.id;
      if(typeof r==="string")r=r.replace(/Streak chest: \+(\d+) XP and \d+ coins/,"Streak chest: +$1 XP and a Reward Box")}}catch(e){}return r};
var v415Uncredit=uncreditStreak;uncreditStreak=function(){try{var u=S.skUndo;if(u&&u.chest&&u.rb){var R=rbState(),left=R.list.some(function(b){return b.id===u.rb});
      if(left){R.list=R.list.filter(function(b){return b.id!==u.rb});S.coins+=Math.round(CHESTS[u.chest]*5)}}}catch(e){}return v415Uncredit.apply(this,arguments)};
/* the treasure chest from a task tick */
var v415Loot=lootGive;lootGive=function(kind){var c0=S.coins,o=v415Loot.apply(this,arguments);
  try{if(rbOn()&&o&&o.k==="chest"){var d=S.coins-c0;if(d>0){S.coins=c0;rbAdd("loot","Lucky find",d);o.rb=d}}}catch(e){}return o};
var v415LootShow=typeof lootShow==="function"?lootShow:null;
if(v415LootShow)lootShow=function(o){var r=v415LootShow.apply(this,arguments);try{if(o&&o.rb){var m=document.querySelector("#layer .modal:last-child");if(m)m.querySelectorAll("h2,h3,.reward,b").forEach(function(e){if(/coins/.test(e.textContent)&&/\d/.test(e.textContent))e.textContent="+1 Reward Box"})}}catch(e){}return r};
/* level chests (v288: 50 x level on the free levels) */
var v415Tick=v288Tick;v288Tick=function(){var c0=S&&S.coins,l0=S&&S.v288lv,r=v415Tick.apply(this,arguments);
  try{if(rbOn()&&typeof l0==="number"&&S.v288lv>l0){var T=v288Mine();for(var L=l0+1;L<=S.v288lv;L++){var u=T[L];if(u&&u.k==="chest"){S.coins=Math.max(0,S.coins-u.n);rbAdd("level","Level "+L,u.n)}}}}catch(e){}return r};
/* a level crate's coins (when no clothing piece was left to give) */
var v415Crate=lvCrate;lvCrate=function(L){var c0=S.coins,r=v415Crate.apply(this,arguments);try{if(rbOn()){var d=S.coins-c0;if(d>0){S.coins=c0;rbAdd("crate","Level "+(L||effLvl()),d)}}}catch(e){}return r};
/* ---- the one place: the Reward Boxes window ---- */
function rbHtml(open){var R=rbState(),L=R.list;
  if(open)return '<div class="card box2 rbwin"><span class="label">Reward Box</span><div class="rbbig">'+V415BOX+'</div><div class="rbamt">+'+open.c.toLocaleString("en-US")+'<i class="rbcoin" aria-label="coins"></i></div><p class="note">'+esc(open.t)+'</p>'
    +(L.length?'<button class="btn big" data-rb="next">Next box ('+L.length+' left)</button>':'')+'<button class="btn ghost" data-rb="close">Done</button></div>';
  return '<div class="card box2 rbwin"><span class="label">Reward Boxes</span><p class="note">Every surprise comes in one of these. Open them whenever you like; they never run out.</p>'
    +(L.length?L.map(function(b){return '<div class="rbi">'+V415BOX+'<div><b>Reward Box</b><small>'+esc(b.t)+'</small></div><button class="btn ghost rbo" data-rb="open" data-id="'+b.id+'">Open</button></div>'}).join("")
      +(L.length>1?'<button class="btn big" data-rb="all">Open all '+L.length+'</button>':''):'<p class="note">No boxes right now. Daily Quests, streaks, levels and lucky finds bring them.</p>')
    +'<button class="btn ghost" data-rb="close">Close</button></div>'}
function rbWin(open){var old=document.querySelector("#layer .rbm");if(old)old.remove();var m=modal(rbHtml(open));if(!m)return;m.classList.add("rbm");
  m.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-rb]");if(!b)return;var a=b.getAttribute("data-rb");
    if(a==="close"){m.remove();render();return}
    if(a==="open"){var o=rbOpen(b.getAttribute("data-id"));if(o){try{qbSnd("chest")}catch(x){}rbWin(o)}return}
    if(a==="next"){var f=rbState().list[0];if(f){var o2=rbOpen(f.id);if(o2)rbWin(o2)}return}
    if(a==="all"){var tot=0,n=0;rbState().list.slice().forEach(function(x){var o3=rbOpen(x.id);if(o3){tot+=o3.c;n++}});try{qbSnd("chest")}catch(x){}rbWin({c:tot,t:n+" boxes opened"})}})}
/* the row at the top of the Today card while you hold any */
function rbRow(){try{if(!rbOn())return;var R=rbState(),n=R.list.length,card=document.querySelector("#app .v411:not(.v411btc)");if(!n)return;
    /* the Today card is off (Cal 12-15): the row gets its own small card above the first category */
    if(!card){if(document.querySelector("#app .rbrow"))return;var app=document.getElementById("app"),at=app&&app.querySelector("section.cluster,section.allclear,section.bty");if(!at||(typeof view!=="undefined"&&view!=="board"))return;card=document.createElement("section");card.className="card panel v415rbc";at.parentNode.insertBefore(card,at)}
    if(card.querySelector(".rbrow"))return;
    var r=document.createElement("button");r.type="button";r.className="rbrow";r.setAttribute("data-rb","win");
    var src=R.list.slice(-2).map(function(b){return b.t}).reverse().join(" and ");
    r.innerHTML=V415BOX+'<span class="rbtx"><b>'+n+' Reward Box'+(n>1?'es':'')+'</b><small>From '+esc(src)+(n>2?' and more':'')+'</small></span><span class="rbgo">Open ›<i class="nbang">!</i></span>';
    var l=card.querySelector(".v411list");card.insertBefore(r,l||null)}catch(e){}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('.rbrow[data-rb="win"]');if(!b)return;e.preventDefault();rbWin()},true);
var v415Render=render;render=function(){var r=v415Render.apply(this,arguments);rbRow();return r};
htabCss("qb-v415-css",".v415rbc{padding:8px 10px}.v415rbc .rbrow{margin:0}"+".rbrow{display:flex;align-items:center;gap:12px;width:100%;margin:2px 0 12px;padding:10px 12px;border-radius:14px;background:linear-gradient(90deg,rgba(241,207,114,.14),rgba(241,207,114,.04));border:1px solid rgba(241,207,114,.45);color:inherit;text-align:left;font:inherit;cursor:pointer;min-height:56px}"
  +".rbrow .rbic{width:40px;height:40px;flex:none}.rbrow .rbtx{min-width:0;flex:1}.rbrow b{display:block;font:700 16px/1.2 system-ui,-apple-system,sans-serif;color:#f6dc8e}.rbrow small{display:block;font:500 12px/1.3 system-ui,-apple-system,sans-serif;color:#cdbf98;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
  +".rbrow .rbgo{position:relative;margin-left:auto;font:700 15px system-ui,-apple-system,sans-serif;color:#f1cf72;padding:10px 10px 10px 4px;white-space:nowrap}.rbrow .rbgo .nbang{position:absolute;right:-6px;top:-4px}"
  +".rbwin .rbi{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid rgba(255,255,255,.07);text-align:left}.rbwin .rbi .rbic{width:44px;height:44px;flex:none}.rbwin .rbi b{display:block;font-size:15px}.rbwin .rbi small{display:block;font-size:12px;opacity:.75;margin-top:2px}"
  +".rbwin .rbi .rbo{margin-left:auto;min-width:72px;min-height:44px}.rbwin .rbbig .rbic{width:84px;height:84px;display:block;margin:6px auto}.rbwin .rbamt{display:flex;justify-content:center;align-items:center;gap:8px;font:800 34px/1.1 system-ui,-apple-system,sans-serif;color:#f6dc8e;margin:8px 0 2px}"
  +".rbwin .rbcoin{display:inline-block;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff1b8,#e8b33e 60%,#b07a1c)}.dqc .rbgot{color:#f6dc8e}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV415={cfg:V415,state:function(){return rbState()},add:rbAdd,open:rbOpen,win:rbWin};
