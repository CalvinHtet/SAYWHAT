/* ---------- Cal 2026-12-01: every level from 10 to 99 unlocks something; streak freezes recharge; saved look slots ----------
   After the spread (29zz_v274.js) 29 levels from 10 to 99 still unlocked nothing. Cal: "Yes mix them" (small unlocks that need no art).
   Streak freezes, Cal: "I think we should redo this streak freeze thing. i HAVE 3 and i have not used any. I think you should unlock 1 streak
   freeze slot at a certain level, and once used, it takes 50 tasks to replenish it. Then at a certain level, you unlock a second streak freeze
   charge so you can stockpile freezes. i already have 3. Any characters that have 3 should be reduced to 1 right now with a tutorial that says
   streak freezes get recharged every 50 tasks."
   Saved looks, Cal: "Right now there should be 2 saved look slots available once we unlock them for the first time. Then you unlock more slots
   as you level up." (+1 crawl a day was on the list and is dropped: Cal, "weak now that some crawls take 6 h".)
   - The free levels are worked out from v274's plan (gates, dungeons, the Pet Store, banner sets, the second accessory, effects and Interface
     items), so nothing lands on a level that already unlocks something. Each unlock below goes to the first free level at or after its own;
     every free level left gets a level chest.
   - Streak freezes: one slot at the first freeze level, a second at the next (V288PREF). A freeze is used for you on a missed day, as before;
     once used it recharges after 50 tasks (S.total, so an undone task comes off). That is the only way to get one now: the streak's every-5-days
     freeze, the Daily Quest's hidden chest, the login week's day 7, Kenan's visit and the Phoenix Ash Vial no longer give freezes (maxFreeze()
     reads as full to them, so each pays what it paid when full; Kenan's visit and day 7 say coins). The Frost Charm, the class perks that held
     an extra freeze and the Phoenix Ash Vial each make freezes recharge 10 tasks sooner instead (never under 20).
     A save holding more than 1 freeze when this first runs keeps 1, and sees one window that says so and how freezes recharge. A save below the
     first freeze level that held a freeze keeps one slot.
   - Saved looks: 2 slots from the start, one more at each look level (6 in all). Looks saved past the slots are kept; saving a new one waits
     until a slot is free, and the Looks window says so.
   - +1% coins from tasks (4 levels), +1 bounty reroll a day (2 levels), a free scratch card (3 levels, banked; scratch it once today's card is
     done), and a level chest of 50 x level coins on every other free level.
   - Coins, chests, scratch cards and the freeze a new slot brings are paid only for levels reached after this file first runs on a save (no
     backlog); slots, coin %, rerolls and look slots count from the highest level the save has reached. */
var V288EVERY=50,V288T=null;
var V288PREF=[["fz",13],["look",19],["coin",25],["sc",31],["rr",33],["look",37],["fz",43],["coin",45],["sc",52],["look",55],["coin",59],["rr",66],["look",71],["sc",76],["coin",83]];
/* level -> {k,n}: n counts that kind so far (the 2nd freeze slot, the 4th look slot ...) */
function v288Table(){if(V288T)return V288T;var used={};
  try{var P=v274Plan();V274GATE.forEach(function(l){used[l]=1});Object.keys(V274DNG).forEach(function(k){if(V274DNG[k][0]>=10)used[V274DNG[k][0]]=1});
    used[typeof PETLV!=="undefined"?PETLV:15]=1;if(P.acc>=10)used[P.acc]=1;
    ["bg","fx","sh"].forEach(function(g){Object.keys(P[g]||{}).forEach(function(id){var l=P[g][id];if(l>=10)used[l]=1})})}catch(e){}
  var T={},cnt={};
  V288PREF.forEach(function(p){var l=p[1];while(used[l]&&l<=99)l++;if(l>99)return;used[l]=1;cnt[p[0]]=(cnt[p[0]]||0)+1;T[l]={k:p[0],n:cnt[p[0]]}});
  for(var L=10;L<=99;L++)if(!used[L])T[L]={k:"chest",n:50*L};
  return V288T=T}
/* QA 12-01 (v288 FIX): an older save keeps some items at their old levels (29zz_v274.js S.v274base), so levels the plan gave them can be
   empty for that save. This save's own table: the plan's, plus a level chest on every level 10-99 where nothing opens for this save
   (its applied levels: effects, banners, Interface pieces, dungeons, gates, the pet, the second accessory). */
var V288MK="",V288M=null;
function v288Mine(){var T=v288Table();try{if(typeof v274Apply==="function")v274Apply();var used={},P=v274Plan(),k=(S&&S.v274base)+"|"+FX.length+"|"+PCBG.length;if(k===V288MK&&V288M)return V288M;
    V274GATE.forEach(function(l){used[l]=1});DNG.forEach(function(d){if(d.lv>=10)used[d.lv]=1});used[typeof PETLV!=="undefined"?PETLV:15]=1;if(ECON.accLv>=10)used[ECON.accLv]=1;
    FX.forEach(function(f){if(f[0]>=10)used[f[0]]=1});PCBG.forEach(function(b){if(+b[3]>=10&&+b[3]<=99)used[+b[3]]=1});
    var sh=P.sh||{};SHOP.forEach(function(r){if(sh[r[0]]!=null&&+r[4]>=10)used[+r[4]]=1});
    var M={};Object.keys(T).forEach(function(L){M[L]=T[L]});for(var L=10;L<=99;L++)if(!M[L]&&!used[L])M[L]={k:"chest",n:50*L};
    V288MK=k;return V288M=M}catch(e){return T}}
function v288Lv(k,n){var T=v288Table();for(var L in T)if(T[L].k===k&&T[L].n===n)return +L;return 0}
function v288Peak(){var l=1;try{l=effLvl()}catch(e){}return Math.max(l,+((S&&S.v288lv)||0))}
function v288Count(k,lv){var T=v288Table(),n=0;if(lv==null)lv=v288Peak();for(var L in T)if(+L<=lv&&T[L].k===k)n++;return n}
function v288Slots(lv){var n=Math.min(2,v288Count("fz",lv));if(!n&&S&&S.v288g)n=1;return n}
function v288Looks(){return 2+v288Count("look")}
function v288Coin(){return v288Count("coin")}
function v288Rr(){return v288Count("rr")}
/* the Frost Charm, a class perk that held an extra freeze, and the Phoenix Ash Vial: 10 tasks sooner each */
/* Cal 12-01: "They should make freezes recharge 10 tasks sooner. Additional streak freeze items and relic adds 5 more. for a maximum of 15.
   There should only be 2 streak freeze items or mechanics": the Frost Charm and the Phoenix Ash Vial; the first one you have cuts 10 tasks,
   the second 5 more (50 -> 40 -> 35). The class specials that used to hold an extra freeze raise the streak bonus cap instead (below). */
function v288Every(){var k=0;try{if(S.owned&&S.owned.bf_freeze)k++}catch(e){}try{if(typeof r2Sum==="function"&&r2Sum("freeze"))k++}catch(e){}
  return V288EVERY-(k>=1?10:0)-(k>=2?5:0)}
function v288Fz(){return Math.max(0,Math.floor(+S.freezes||0))}
function v288Left(){var o=S.v288fz||{};if(o.at==null)return 0;return Math.max(0,v288Every()-((+S.total||0)-o.at))}
/* the old ways of getting a freeze all ask maxFreeze() for room first: to them the slots are always full */
maxFreeze=function(){try{return v288Fz()}catch(e){return 0}};
/* ---- the tick: first run, levels reached, slots, recharge ---- */
function v288Tick(){try{if(!S||!S.created)return;var lv=effLvl(),ch=0;
    if(typeof S.v288lv!=="number"){S.v288lv=lv;var held=v288Fz();if(held>0&&!v288Slots(lv))S.v288g=1;
      if(held>1){S.freezes=1;S.v288cut={from:held,seen:0}}ch=1}
    else if(lv>S.v288lv){var T=v288Mine(),got=[];for(var L=S.v288lv+1;L<=lv;L++){var u=T[L];if(!u)continue;
        if(u.k==="chest"){S.coins=(S.coins||0)+u.n;S.earnedC=(S.earnedC||0)+u.n}
        else if(u.k==="sc")S.v288sc=(S.v288sc||0)+1;
        else if(u.k==="fz")S.freezes=Math.min(v288Slots(L),v288Fz()+1)}
      S.v288lv=lv;ch=1}
    try{BQRR=3+v288Rr()}catch(e){}
    var sl=v288Slots(),n=v288Fz(),fz=S.v288fz||(S.v288fz={at:null});
    if(n>sl){S.freezes=n=sl;ch=1}
    if(n>=sl){if(fz.at!=null){fz.at=null;ch=1}}
    else{var t=+S.total||0,ev=v288Every(),up=0;if(fz.at==null||fz.at>t){fz.at=t;ch=1}
      while(n<sl&&t-fz.at>=ev){n++;fz.at+=ev;up++}
      if(up){S.freezes=n;ch=1;if(n>=sl)fz.at=null;try{pop("A streak freeze recharged ("+n+" of "+sl+")")}catch(e){}}}
    if(ch)persist()}catch(e){}}
var v288Render=render;render=function(){v288Tick();return v288Render.apply(this,arguments)};
var v288LvUp=levelUp;levelUp=function(){v288Tick();return v288LvUp.apply(this,arguments)};
/* ---- the level-up window names each new unlock ---- */
function v288Line(L){var u=v288Mine()[L];if(!u)return "";
  if(u.k==="fz")return u.n===1?"A streak freeze slot":"A second streak freeze charge";
  if(u.k==="look")return "Saved look slot ("+(2+u.n)+" in all)";
  if(u.k==="coin")return "+1% coins from tasks";if(u.k==="rr")return "An extra reroll each day";if(u.k==="sc")return "A free scratch card";
  if(u.k==="chest")return "Level chest: +"+u.n.toLocaleString("en-US")+" coins";return ""}
var v288Un=v79Unlocks;v79Unlocks=function(from,lv){var out=v288Un.apply(this,arguments);
  try{for(var L=Math.max(10,from+1);L<=lv&&L<=99;L++){var t=v288Line(L);if(t)out.push(t)}}catch(e){}return out};
/* ---- +1% coins from tasks: a buff like any other, so the toggle's specialPct("coin") counts it ---- */
var v288Soc=socialBuffs;socialBuffs=function(){var o=v288Soc.apply(this,arguments);
  try{var c=v288Coin();if(c)o.push({who:"Level rewards",b:{special:"coin",pct:c,text:"Tasks pay "+c+"% more coins"}})}catch(e){}return o};
/* ---- the clawback window, once ---- */
function v288Msg(){var sl=v288Slots(),ev=v288Every(),B=v288Lv("fz",2),o=S.v288cut||{};
  return '<div class="card box2 v288w"><span class="label">Streak freezes</span><h2 style="font-size:22px">Streak freezes recharge now</h2>'
    +'<p class="note">You had '+(o.from||0)+' streak freezes. You keep 1.</p>'
    +'<p class="note">A freeze is used for you when you miss a day. Once used, it recharges after <b>'+ev+' tasks</b>'+(ev<V288EVERY?' (50 for most players; yours is faster)':'')+'. '
    +(sl>=2?'You have 2 slots: the empty one is recharging now.':B?'A second slot opens at level '+B+'.':'')+'</p>'
    +'<div class="btns"><button class="btn" data-act="mclose">Got it</button></div></div>'}
function v288Win(force){try{if(!loaded||!S||!S.created||document.hidden)return false;var o=S.v288cut;if(!o||(o.seen&&!force))return false;
    if(!force&&(document.querySelector("#layer .modal,#layer .qb-held,.coachscr")||(typeof TOUR!=="undefined"&&TOUR.id)))return false;
    o.seen=1;persist();modal(v288Msg());return true}catch(e){return false}}
setInterval(function(){v288Win()},2000);
/* ---- the freezes on the sigil screen: held of slots, and how long the next one takes ---- */
var v288Prof=profileHtml;profileHtml=function(){var h=v288Prof.apply(this,arguments);
  try{var sl=v288Slots(),n=Math.min(v288Fz(),sl),A=v288Lv("fz",1),left=v288Left(),v,sm;
    if(!sl){v="0";sm="Slot at level "+A}else{v=n+"/"+sl;sm=n<sl?"Next in "+left+" task"+(left===1?"":"s"):"Full"}
    h=h.replace(/<span class="label">Freezes<\/span><b class="mono">[^<]*<\/b>/,'<span class="label">Freezes</span><b class="mono">'+v+'</b><small class="v288nx">'+esc(sm)+'</small>')}catch(e){}return h};
/* ---- the freeze tour says how they come back ---- */
try{TOURS.forEach(function(t){if(t.id!=="freeze"||!t.steps||!t.steps[0])return;var st=t.steps[0],d=Object.getOwnPropertyDescriptor(st,"x"),old=d&&d.get?d.get:function(){return d?d.value:""};
  Object.defineProperty(st,"x",{configurable:true,enumerable:true,get:function(){var x=String(old.call(st));return x.replace(" Miss more days"," A used freeze recharges after "+v288Every()+" tasks. Miss more days")}})})}catch(e){}
/* ---- the old sources say what they give now ---- */
try{FVISITS.forEach(function(v){if(v.freeze){v.coin=(v.coin||0)+300;delete v.freeze}})}catch(e){}
try{var v288V92=v92Html;v92Html=function(){var h=v288V92.apply(this,arguments);try{h=h.replace("<em>+ streak freeze</em>","<em>+ "+v92Coins(2).toLocaleString("en-US")+" coins</em>")}catch(e){}return h}}catch(e){}
var V288FZTXT="Streak freezes recharge 10 tasks sooner";
try{Object.keys(SPECS).forEach(function(k){var s=SPECS[k];[s.perk].concat((s.awaken||[]).map(function(f){return f.perk})).forEach(function(p){if(p&&p.special==="freeze"){p.special="streakcap";p.text="Streak bonus cap +5%"}})})}catch(e){}
try{SHOP.forEach(function(r){if(r[0]==="bf_freeze")r[5]=V288FZTXT+" (15 with the Phoenix Ash Vial)."})}catch(e){}
var v288Thumb=thumb;thumb=function(it){if(it&&it[0]==="bf_freeze")return '<div class="thumb"><b class="mono" style="font-size:18px;padding:0;color:var(--accent)">-10 tasks</b></div>';return v288Thumb.apply(this,arguments)};
try{var v288R2=r2BuffTxt;r2BuffTxt=function(){var s=v288R2.apply(this,arguments);return typeof s==="string"?s.replace(/a free streak freeze every month/i,function(m){return m.charAt(0)==="A"?"Streak freezes recharge 10 tasks sooner (15 with the Frost Charm)":"streak freezes recharge 10 tasks sooner (15 with the Frost Charm)"}):s}}catch(e){}
/* ---- saved look slots ---- */
var v288LkSave=v242Save;v242Save=function(){var sl=v288Looks();V242MAX=sl;if(v242List().length>=sl){pop("All "+sl+" look slots are full. Delete a look to save a new one.");return}return v288LkSave.apply(this,arguments)};
var v288LkHtml=v242Html;v242Html=function(){var sl=v288Looks();V242MAX=sl;var h=v288LkHtml.apply(this,arguments);
  try{var n=v242List().length,nx=0,T=v288Table(),pk=v288Peak();for(var L=pk+1;L<=99&&!nx;L++)if(T[L]&&T[L].k==="look")nx=L;
    var t=n+" saved, "+sl+" slots."+(nx?" Next slot at level "+nx+".":""),
      full=n>sl?"More looks than slots: they all stay. Delete "+(n-sl+1)+" to save a new one.":n>=sl?"All "+sl+" slots are full. Delete a look to save a new one.":"";
    h=h.replace(/<p class="note">\d+ of \d+ saved<\/p>/,'<p class="note v288lk">'+esc(t)+'</p>');
    if(full)h=h.replace(/(<button class="btn" data-v242="save"[^>]*>[^<]*<\/button>)/,'$1<p class="note v288full">'+esc(full)+'</p>')}catch(e){}return h};
/* ---- free scratch cards: banked, scratched once today's card is done; the Board's scratch-card card (29zz_v244.js) offers it ---- */
function v288FreeCard(go){try{var c=scState();if(!(S.v288sc>0)||!c.done)return false;S.v288sc--;S.sc={d:today(),out:null,pick:[],done:0,res:"",free:1};try{SCCV={}}catch(e){}
    persist();if(go){try{closeModals()}catch(e){}view="wheel"}render();if(go)window.scrollTo(0,0);pop("Free scratch card: rub three panels");return true}catch(e){return false}}
function v288FreeUp(){try{return S.v288sc>0&&scState().done}catch(e){return false}}
var v288Sc=scHtml;scHtml=function(){var h=v288Sc.apply(this,arguments);try{var b=+S.v288sc||0;if(b>0){var c=scState(),
      x=c.done?'<button type="button" class="btn v288sc" data-v288="sc">Scratch a free card</button><p class="note v288scn">'+b+' free card'+(b===1?'':'s')+' saved</p>'
        :'<p class="note v288scn">'+b+' free card'+(b===1?'':'s')+' saved. Scratch today&rsquo;s card first.</p>';
      var i=h.indexOf('<div class="sc-legs">');h=i>=0?h.slice(0,i)+x+h.slice(i):h+x}}catch(e){}return h};
try{var v288ScSt=v244ScState;v244ScState=function(){var r=v288ScSt.apply(this,arguments);return r==="done"&&v288FreeUp()?"rdy":r}}catch(e){}
var v288Board=boardHtml;boardHtml=function(){var h=v288Board.apply(this,arguments);
  try{if(v288FreeUp()&&h.indexOf("v244sc")>=0)h=h.replace("<b>Your scratch card is ready</b>","<b>A free scratch card is ready</b>").replace("<small>You did today's tasks. Scratch it for a prize.</small>","<small>A level reward. Scratch it for a prize.</small>")
      .replace(/(<section class="card v244sc">[\s\S]*?)<button type="button" class="btn sm" data-act="nav" data-v="wheel">/,'$1<button type="button" class="btn sm" data-v288="sc" data-go="1">')}catch(e){}return h};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-v288="sc"]');if(!b)return;e.preventDefault();e.stopPropagation();v288FreeCard(!!b.dataset.go)},true);
htabCss("qb-v288-css",".hero .meta .v288nx{display:block;font-size:10px;line-height:1.2;opacity:.7;margin-top:2px;white-space:nowrap}"
  +".v288w h2{padding-right:44px}.v288w .note{margin:8px 0}.v288w .btns{margin-top:12px}"
  +".v242m .v288full{margin:2px 0 8px;color:#ffb36b}.sc-wrap .v288sc{display:block;width:100%;max-width:340px;margin:0 auto 6px}.sc-wrap .v288scn{text-align:center;margin:0 auto 12px;max-width:340px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV288={mine:function(){V288MK="";return v288Mine()},table:function(){V288T=null;var T=v288Table(),o={};for(var L=10;L<=99;L++)o[L]=T[L]?v288Line(L):"(v274) "+v79Unlocks(L-1,L).join(" / ");return o},
  raw:function(){return v288Table()},slots:v288Slots,looks:v288Looks,coin:v288Coin,rr:v288Rr,every:v288Every,left:v288Left,tick:v288Tick,win:v288Win,freeCard:v288FreeCard,board:function(){return boardHtml()},
  unlocks:function(f,l){return v79Unlocks(f,l)},maxFreeze:function(){return maxFreeze()},bqrr:function(){return BQRR},lv:v288Lv,specialPct:function(k){return specialPct(k)},
  creditStreak:function(){return creditStreak()},prof:function(){return profileHtml()}};
