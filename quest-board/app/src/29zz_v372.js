/* ---------- Cal 2026-12-07 (via APPROVALS): ally levels, 1 to 10, bought with coins ----------
   Cal: "make all the allies level 1 when they first join and it should cost coins to level them up. At low levels, they have higher chance
   to fail dungeon crawls, but they can be leveled up to level 10 which increase their luck and success rate on missions."
   Approved: levels 1 to 10; every ally starts at level 1, existing saves too; the success curve (each crawl's chance -20 at level 1,
   +4 a level, so level 6 is today's chance and level 10 is +16, still kept within 10% to 95%; a party uses its average level); the
   level-up button inside the ally's card, with few words. Spec: docs/specs/2026-12-07_SPEC_ally_levels.md.
   Not here yet (waiting on Cal): the cut to 8 allies, the inbox tutorial, the person icon on crawl prizes, how allies are found (all but the tutorial: 29zz_v379.js).
   - Levels live in S.dng.lvl by the crawl key (t:sable, a:pip ...); a missing one is level 1.
   - A crawl's chance is fixed when it is sent (r.p, 29zz_v284.js), so crawls already out keep theirs. Coins, finds and the hurt chance
     use the levels when the crawl comes home. */
/* ===== the numbers still waiting on Cal's OK: change them here only ===== */
var V372MAX=10,
  V372COST=[0,0,250,500,800,1300,2000,3000,4200,5800,8000],/* coins to reach each level (index = the level bought) */
  V372CH=-20,V372CHLV=4,/* chance: -20 at level 1, +4 a level above 1 (approved) */
  V372HAUL=.10,V372TOP=.30,/* coins on a win: +10% a level above 1, and +30% more at level 10 (Cal 12-07: 30% mastery; was .25) */
  V372FIND=.01,/* rare-find chance: +1% a level above 1 */
  V372HURT=.02;/* hurt chance after a failed crawl: 2% less a level above 1 */
/* ===== */
function v372St(){var D=dngInit();if(!D.lvl||typeof D.lvl!=="object")D.lvl={};return D.lvl}
function v372Lv(k){var L=+v372St()[k]||1;return Math.max(1,Math.min(V372MAX,Math.round(L)))}
function v372Avg(party){if(!party||!party.length)return 1;var t=0;party.forEach(function(k){t+=v372Lv(k)});return t/party.length}
function v372Mult(party){var a=v372Avg(party);return 1+V372HAUL*(a-1)+(a>=V372MAX?V372TOP:0)}
function v372Can(k){return typeof V284ST!=="undefined"&&!!V284ST[k]}
/* success: the level term rides inside v284Chance (so its 10..95 clamp still holds) */
var V372CUR=null;
var v372Lv0=v284Lv;v284Lv=function(d){var r=v372Lv0.apply(this,arguments);if(V372CUR)r+=V372CH+V372CHLV*(v372Avg(V372CUR)-1);return r};
var v372Ch0=v284Chance;v284Chance=function(d,party,deep){var o=V372CUR;V372CUR=party||[];try{return v372Ch0.apply(this,arguments)}finally{V372CUR=o}};
/* coins on a win: pay x (1 + Haul) is how 29zz_v284.js pays; the level multiplies it */
var v372Haul0=v284Haul;v284Haul=function(d,party,deep){var h=v372Haul0.apply(this,arguments);return (1+h)*v372Mult(party||[])-1};
var v372Luck0=v284Luck;v284Luck=function(d,party,deep){return v372Luck0.apply(this,arguments)+V372FIND*(v372Avg(party||[])-1)};
var v372Hurt0=v284HurtCh;v284HurtCh=function(k,d,deep){var c=v372Hurt0.apply(this,arguments);return Math.max(.05,Math.min(.6,c-V372HURT*(v372Lv(k)-1)))};
/* ---- leveling up ---- */
function v372Cost(k){var L=v372Lv(k);return L>=V372MAX?0:V372COST[L+1]}
function v372Up(k){if(!v372Can(k))return false;var L=v372Lv(k),c=v372Cost(k);if(L>=V372MAX)return false;
  if((+S.coins||0)<c){pop("You need "+c.toLocaleString()+" coins");return false}
  S.coins-=c;S.spent=(+S.spent||0)+c;v372St()[k]=L+1;persist();try{qbSnd("buy")}catch(e){}try{render()}catch(e){}
  pop(v210Name(k)+" is level "+(L+1));return true}
function v372Row(k){if(!v372Can(k))return "";var L=v372Lv(k),c=v372Cost(k),pips="";for(var i=1;i<=V372MAX;i++)pips+='<i'+(i<=L?' class="on"':'')+'></i>';
  var btn=L>=V372MAX?'<button type="button" class="btn v372up" disabled>Max level</button>'
    :'<button type="button" class="btn v372up'+((+S.coins||0)<c?' short':'')+'" data-v372up="'+esc(k)+'"'+((+S.coins||0)<c?' disabled aria-label="Level up, '+c+' coins, not enough coins"':' aria-label="Level up for '+c+' coins"')+'>Level up &middot; '+c.toLocaleString()+'</button>';
  return '<div class="v372lv" data-v372k="'+esc(k)+'"><span class="v372t"><b>Level '+L+'</b><span class="v372p" aria-hidden="true">'+pips+'</span></span>'+btn+'</div>'}
/* the ally's card: the row sits under the name */
var V372OPEN=null;
var v372Open0=v362Open;v362Open=function(kind,id){var r=v372Open0.apply(this,arguments);try{var k=(kind==="team"?"t:":"a:")+id;if(!v372Can(k))return r;
    var all=document.querySelectorAll("#layer .modal .v362w"),w=all[all.length-1];if(!w||w.querySelector(".v372lv"))return r;V372OPEN={kind:kind,id:id};
    var at=w.querySelector(".chip")||w.querySelector("h2");if(at)at.insertAdjacentHTML("afterend",v372Row(k));else w.insertAdjacentHTML("beforeend",v372Row(k))}catch(e){}return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v372up]");if(!b||b.disabled)return;e.preventDefault();var k=b.dataset.v372up;
  if(!v372Up(k))return;var row=b.closest(".v372lv");if(row)row.outerHTML=v372Row(k)});
/* the party screen: "Lv N" by each name */
var v372Pk0=v284Open;v284Open=function(){var r=v372Pk0.apply(this,arguments);try{v372Tag()}catch(e){}return r};
var v372Paint0=v284Paint;v284Paint=function(){var r=v372Paint0.apply(this,arguments);try{v372Tag()}catch(e){}return r};
function v372Tag(){document.querySelectorAll("#layer .v284pk [data-v284who]").forEach(function(b){var n=b.querySelector(".v284n b");if(!n||b.querySelector(".v372tag"))return;
  n.insertAdjacentHTML("afterend",'<em class="v372tag">Lv '+v372Lv(b.dataset.v284who)+'</em>')});
  /* the coins and finds lines include the level now: say so */
  try{var P=V284PK;if(P&&P.sel&&v372Avg(P.sel)>1)document.querySelectorAll("#layer .v284pk .v284fx small").forEach(function(sm){sm.innerHTML=sm.innerHTML.replace(/% Haul\)/,"% Haul and level)").replace(/% Luck\)/,"% Luck and level)").replace(/% Luck and Deep\)/,"% Luck, Deep and level)")})}catch(e){}}
htabCss("qb-v372-css",".v372lv{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0 2px;padding:10px 12px;border-radius:12px;background:rgba(0,0,0,.28);border:1px solid color-mix(in srgb,var(--tac,#ffd27a) 40%,transparent)}"
  +".v372t{display:flex;flex-direction:column;gap:5px;min-width:0}.v372t b{font-size:15px;line-height:1}"
  +".v372p{display:flex;gap:3px;flex-wrap:wrap;max-width:100%}.v372p i{width:8px;height:8px;border-radius:50%;border:1.5px solid var(--tac,#ffd27a);box-sizing:border-box;opacity:.55}.v372p i.on{background:var(--tac,#ffd27a);opacity:1}"
  +".v372lv .v372up{flex:none;min-height:40px;padding:8px 12px;font-size:14px;white-space:nowrap}.v372lv .v372up[disabled]{opacity:.45;cursor:default}"
  /* 320 px: Rafe's card ran 3 px wide (ally362); the pips may wrap and the button tightens */
  +"@media (max-width:360px){.v372lv{gap:8px;padding:9px 10px}.v372lv .v372up{padding:8px 9px;font-size:13px}}"
  +".v284pk .v372tag{font-style:normal;font-size:11px;font-weight:800;letter-spacing:.04em;padding:1px 6px;border-radius:999px;background:rgba(255,255,255,.1);white-space:nowrap}"
  +"@media (max-width:340px){.v372p i{width:7px;height:7px}.v372lv{padding:9px 10px}.v372lv .v372up{padding:8px 10px;font-size:13px}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV372={lv:v372Lv,set:function(k,L){v372St()[k]=L;persist()},up:v372Up,cost:v372Cost,mult:v372Mult,
  chance:function(d,party,deep){return v284Chance(v284Dng(d),party,deep)},base:function(d,party,deep){var D=v284Dng(d);return v372Ch0.call(null,D,party,deep)},
  luck:function(d,party){return v284Luck(v284Dng(d),party,0)},hurt:function(k,d){return v284HurtCh(k,v284Dng(d),0)},haul:function(d,party){return v284Haul(v284Dng(d),party,0)},
  open:function(kind,id){return v362Open(kind,id)},pick:function(id){return v284Open(id,0)},C:{cost:V372COST,haul:V372HAUL,top:V372TOP}};
