/* ---------- Cal 2026-12-01: the coordinator, Send All and Claim All ----------
   Cal: "once you unlock the 6th ally, whoever they may be, they will have the power of the coordinator which acts us a leader of the ally
   team. This will put two buttons in the lounge menu: Send All and Claim All. Which will send all non-busy allies into the crawl that best
   suits them and it will prioritize the dungeons that still have treasure to obtain. If no treasure to obtain is left, it will send allies
   out to the dungeons that will provide the most rewards. And then a claim all button which collects all the loot and places it all in one
   splash screen that you can scroll down and click confirm."
   - The coordinator is the 6th ally to join. Joins are recorded from now on in S.dng.v289.ord (no join times were kept before), so a save
     that reaches 6 later gets its real 6th. A save that already had allies starts the list from its team as it stands (story allies in
     story order, then rescued allies in dungeon order). Once picked, the coordinator never changes. Under 6 allies nothing new shows.
   - With a coordinator, the Lounge shows them ("Coordinator" on their name tag in the room and beside the buttons) and two buttons:
   - Send All: every free ally (not out, not resting, crawls left today) goes on a one-ally ordinary crawl, as many as the crawl slots
     and today's crawls allow (dngSlots, 2 a day each, dungeon levels: the same rules as the Crawl button). Dungeons that still hide
     treasure (crawlLeft: trophy pieces, the trapped ally, the Rift Mask) come first, each getting the free ally with the best success
     chance there (29zz_v284.js); then the dungeons with the most coins to expect (pay with Haul x success chance). Allies spread over
     different dungeons (a crawl already out counts) before a dungeon gets a second. No Deep crawls. A short window lists who goes where
     with each chance; Send or Cancel. Nothing to send: a short pop says why.
   - Claim All: every crawl that is back is claimed through the normal claim (dngClaim: coins, finds, the 10th-crawl ally, stat points,
     injuries), with its own windows held back, and one window lists them all: the total at the top, then one entry per crawl (dungeon,
     who went, success or not, coins, rare finds with their picture, who came home hurt, stat points), and Confirm at the bottom.
     Nothing back yet: a pop says so. */
function v289St(){var D=dngInit();if(!D.v289||typeof D.v289!=="object")D.v289={};return D.v289}
/* the join order, recorded as the team grows; the 6th is the coordinator for good */
function v289Ord(){var o=v289St(),team=v210Team(),ch=0;
  if(!Array.isArray(o.ord)){o.ord=team.slice();ch=1}else team.forEach(function(k){if(o.ord.indexOf(k)<0){o.ord.push(k);ch=1}});
  if(!o.co&&o.ord.length>=6&&team.length>=6){o.co=o.ord[5];ch=1}
  if(ch)try{persist()}catch(e){}return o.ord}
function v289Co(){try{v289Ord();var o=v289St(),team=v210Team();return o.co&&team.length>=6&&team.indexOf(o.co)>=0?o.co:null}catch(e){return null}}
setInterval(function(){try{if(loaded&&S&&S.created)v289Ord()}catch(e){}},5000);
/* ---- Send All: the plan ---- */
function v289Ready(){var D=dngInit(),now=Date.now();return D.runs.filter(function(r){return r&&now>=r.end}).length}
function v289Plan(){var D=dngInit(),lv=effLvl(),free=v210Free().slice(),c=v215Day(),why="";
  var n=Math.min(free.length,dngSlots()-D.runs.length,dngPerDay()-c.n);
  if(!free.length)why=v210Team().length?"Nobody is free right now: everyone is out, resting or done for today.":"You have no allies yet.";
  else if(D.runs.length>=dngSlots())why="Every crawl slot is in use. Claim or wait for a crawl first.";
  else if(c.n>=dngPerDay())why="All of today's crawls are used. More tomorrow.";
  var dg=DNG.filter(function(d){return d.lv<=lv}),used={},plan=[];
  if(!dg.length&&!why)why="No dungeon is open yet.";
  D.runs.forEach(function(r){used[r.id]=(used[r.id]||0)+1});
  var tr={};dg.forEach(function(d){try{tr[d.id]=crawlLeft(d)}catch(e){tr[d.id]=0}});
  var exp=function(d,k){var p=v284Chance(d,[k],0);return p/100*v214Pay(d)*(1+v284Haul(d,[k],0))};
  while(!why&&plan.length<n&&free.length){
    /* the group to fill next: the least-used dungeons, those with treasure first */
    var mu=Math.min.apply(null,dg.map(function(d){return used[d.id]||0})),grp=dg.filter(function(d){return (used[d.id]||0)===mu}),tg=grp.filter(function(d){return tr[d.id]>0});
    if(tg.length)grp=tg;var best=null;
    grp.forEach(function(d){free.forEach(function(k){var p=v284Chance(d,[k],0),e=exp(d,k),s=tg.length?p*1e6+e:e*1e3+p;if(!best||s>best.s)best={d:d,k:k,p:p,e:e,s:s}})});
    if(!best)break;
    plan.push({id:best.d.id,k:best.k,p:best.p,coins:Math.round(v214Pay(best.d)*(1+v284Haul(best.d,[best.k],0))),tr:tr[best.d.id]||0});
    used[best.d.id]=(used[best.d.id]||0)+1;free.splice(free.indexOf(best.k),1)}
  return {plan:plan,why:why||(plan.length?"":"Nobody is free to send.")}}
function v289Face(k,H){var L=v210Look(k);return '<span class="v289face" style="--c:'+v210Col(k)+'">'+(L?calImg(L,"still",H||64,""):'')+'</span>'}
var V289PLAN=null;
function v289SendAsk(){var P=v289Plan();if(!P.plan.length){pop(P.why);return}V289PLAN=P.plan;try{closeModals()}catch(e){}
  var rows=P.plan.map(function(x){var d=v284Dng(x.id);return '<div class="v289row">'+v289Face(x.k)+'<span class="v289rb"><b>'+esc(v210Name(x.k))+'</b><small>'+d.ic+' '+esc(d.name)+(x.tr?' <i class="v214c lit" title="Treasure still hidden here"></i>':'')+'</small><small class="note">+'+x.coins.toLocaleString()+' coins if it works</small></span>'
    +'<span class="v289pct'+(x.p>=75?' hi':x.p>=50?' mid':' lo')+'">'+x.p+'%</span></div>'}).join("");
  modal('<div class="card box2 v289ask"><span class="label">Send All</span><h2 style="font-size:22px">'+(P.plan.length>1?P.plan.length+' allies go out':'1 ally goes out')+'</h2>'
    +'<div class="v289list">'+rows+'</div><div class="btns"><button class="btn" data-v289="go">Send</button><button class="btn ghost" data-act="mclose">Cancel</button></div></div>')}
function v289SendAll(plan){plan=plan||v289Plan().plan;var D=dngInit(),sent=[],mine=!V254CAP,got=null;if(mine)got=V254CAP=[];
  try{plan.forEach(function(x){if(v210Free().indexOf(x.k)<0)return;var n0=D.runs.length;V284GO={id:x.id,party:[x.k],deep:0};dngStart(x.id);V284GO=null;if(D.runs.length>n0)sent.push(x)})}
  finally{V284GO=null;if(mine)V254CAP=null}
  if(mine){if(sent.length){var L=sent.map(function(x){return v210Name(x.k)+" to "+v284Dng(x.id).name});pop(sent.length>1?sent.length+" allies head out: "+L.join(", ")+".":v210Name(sent[0].k)+" heads into "+v284Dng(sent[0].id).name+". Go do your day.")}
    else (got||[]).forEach(function(t){pop(t)})}
  try{persist();render()}catch(e){}return sent}
/* ---- Claim All ---- */
var V289F=null;
var v289Give0=dgGive;dgGive=function(g){var fresh=g&&!g.given,r=v289Give0.apply(this,arguments);try{if(V289F&&fresh&&r)V289F.push(r)}catch(e){}return r};
function v289ClaimAll(){var D=dngInit(),now=Date.now();if(!D.runs.some(function(r){return r&&now>=r.end})){pop("Nobody is back yet.");return null}
  try{closeModals()}catch(e){}
  var out=[],mo=modal,caught=[],mine=!V254CAP,cap=null,sable=0;if(mine)cap=V254CAP=[];
  modal=function(){var m=mo.apply(this,arguments);caught.push(m);return m};
  try{for(var guard=0;guard<50;guard++){var k=-1;D.runs.some(function(r,i){if(r&&Date.now()>=r.end){k=i;return true}return false});if(k<0)break;
      var r=D.runs[k],n0=D.runs.length,c0=S.coins,lg=D.log[0],h0=V214SHOW.length,p0=cap?cap.length:0,sb=typeof teamHas==="function"&&TEAM.sable&&!teamHas("sable");V289F=[];
      try{dngClaim(k)}finally{var F=V289F;V289F=null}
      if(D.runs.length>=n0)break;
      var d=v284Dng(r.id)||DNG[0],l=D.log[0]!==lg?D.log[0]:null,fail=!!(r.v284&&l&&l.bad&&!l.c),box=0;
      F.forEach(function(g){if(g.kind==="coins")box+=+g.n||0});
      if(sb&&teamHas("sable"))sable=1;
      out.push({id:d.id,party:(r.party&&r.party.length?r.party:[r.who]).filter(Boolean),win:!fail,old:!r.v284,bad:!!r.bad,coins:S.coins-c0,box:box,finds:F,
        hurt:V214SHOW.splice(h0,V214SHOW.length-h0),ups:cap?cap.slice(p0):[],story:fail?"":(r.story||"")})}}
  finally{modal=mo;V289F=null;if(mine)V254CAP=null}
  /* the claims' own windows are folded into the one below; anything else that opened stays */
  caught.forEach(function(m){try{if(m&&m.querySelector(".adv"))m.remove()}catch(e){}});
  if(!out.length)return null;v289Splash(out,sable);return out}
function v289FindHtml(g){try{
    if(g.kind==="piece"){var T=TSETS[g.set],p=T.pieces.filter(function(x){return x.id===g.id})[0]||{name:"",buff:{text:""}};
      return '<div class="v289fd">'+dgIcon(g.set,g.id)+'<span><small class="label">'+(g.set==="amulet"?'A relic shard':'For the Armory')+'</small><b>'+esc(p.name)+'</b><small>'+esc(T.name)+'. '+esc(p.buff.text)+'</small>'
        +(dgDone(g.set)?'<small class="v289ok">Set complete. '+esc(T.bonus.text)+'.</small>':'')+(g.first?'<small>The first trophy is home. The Armory can now be opened above the Hero\'s Lair.</small>':'')+'</span></div>'}
    if(g.kind==="ally"){var n=DNPC.filter(function(x){return x.id===g.id})[0]||{name:"Someone",line:"",buff:{text:""}};
      return '<div class="v289fd">'+v281Ally(n)+'<span><small class="label">A new ally</small><b>'+esc(n.name)+'</b><small>'+esc(n.line)+' They followed you home and moved into your Loft.</small><small class="v289ok">'+esc(n.buff.text)+'</small></span></div>'}
    if(g.kind==="wear"){var it=shopItem(g.id);if(!it)return "";
      return '<div class="v289fd"><img class="dg-ic" src="'+itemArt(it)+'" alt=""><span><small class="label">Something to wear</small><b>'+esc(it[2])+'</b><small>It is in your Closet.'+(g.shop?'':' Nobody can buy one.')+'</small></span></div>'}
    return '<div class="v289fd"><span class="v289box" aria-hidden="true"><i class="v214c lit"></i></span><span><small class="label">A strongbox</small><b>+'+(+g.n||0).toLocaleString()+' coins</b><small>Nothing rare was left down there, but nobody had opened this in years.</small></span></div>'}catch(e){return ""}}
function v289Splash(out,sable){var tot=0,nf=0,nh=0,nw=0;out.forEach(function(x){tot+=x.coins;nf+=x.finds.length;nh+=x.hurt.length;if(x.win)nw++});
  var items=out.map(function(x){var d=v284Dng(x.id)||DNG[0],H={};x.hurt.forEach(function(h){H[h.k]=h.days});
    return '<div class="v289e '+(x.win?'win':'fail')+'"><div class="v289eh"><b>'+d.ic+' '+esc(d.name)+'</b><span class="v289res">'+(x.win?(x.old&&x.bad?'Setback':'Success'):'Turned back')+'</span></div>'
      +(x.party.length?'<div class="v289pp">'+x.party.map(function(k){return '<span class="v289p'+(H[k]?' hurt':'')+'">'+v289Face(k,64)+'<small>'+esc(v210Name(k))+'</small></span>'}).join("")+'</div>':'')
      +(x.story?'<p class="note v289story">'+esc(x.story)+'</p>':'')
      +'<p class="v289c">'+(x.coins-x.box>0?'+'+(x.coins-x.box).toLocaleString()+' coins':'No coins this time')+'</p>'
      +x.finds.map(v289FindHtml).join("")
      +x.hurt.map(function(h){return '<p class="v289hurt">'+esc(v210Name(h.k))+(h.scr?' came home with a scrape and rests 1 day.':' is hurt and rests '+h.days+' day'+(h.days>1?'s':'')+'.')+'</p>'}).join("")
      +x.ups.map(function(t){return '<p class="v289up">'+esc(t)+'</p>'}).join("")+'</div>'}).join("");
  var m=modal('<div class="card box2 v289cl"'+(sable?' data-v289sable="1"':'')+'><span class="label">Claim All</span><h2 style="font-size:22px">'+out.length+' crawl'+(out.length>1?'s':'')+' home</h2>'
    +'<div class="v289tot"><b>+'+tot.toLocaleString()+' coins</b><span>'+nw+' of '+out.length+' worked'+(nf?' &middot; '+nf+' rare find'+(nf>1?'s':''):'')+(nh?' &middot; '+nh+' hurt':'')+'</span></div>'
    +'<div class="v289list">'+items+'</div><div class="v289foot"><button class="btn" data-v289="ok">Confirm</button></div></div>');
  try{if(nf)burst(innerWidth/2,innerHeight/3,30)}catch(e){}return m}
/* ---- the Lounge: the coordinator and the two buttons ---- */
function v289Bar(){var co=v289Co();if(!co)return "";var n=v289Ready();
  return '<div class="v289bar"><span class="v289who">'+v289Face(co,56)+'<span><b>'+esc(v210Name(co))+'</b><em class="v289ct">Coordinator</em></span></span>'
    +'<div class="v289btns"><button type="button" class="btn alt" data-v289="send">Send All</button><button type="button" class="btn'+(n?'':' ghost v289dim')+'" data-v289="claim">Claim All'+(n?' ('+n+')':'')+'</button></div></div>'}
var v289Lng0=v210LoungeHtml;v210LoungeHtml=function(){var h=v289Lng0.apply(this,arguments);try{var b=v289Bar();if(b){var i=h.lastIndexOf("</section>");if(i>=0)h=h.slice(0,i)+b+h.slice(i)}}catch(e){}return h};
/* the name tag in the room */
var v289Tick0=v210Tick;v210Tick=function(){var r=v289Tick0.apply(this,arguments);
  try{var co=v289Co();Object.keys(V210A).forEach(function(k){var t=V210A[k].tag;if(!t)return;var on=k===co,has=t.querySelector(".v289tg");if(on&&!has){t.classList.add("v289tagged");t.insertAdjacentHTML("beforeend",'<em class="v289tg">Coordinator</em>')}else if(!on&&has){has.remove();t.classList.remove("v289tagged")}})}catch(e){}return r};
var V289BUSY=0;
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-v289],.v289cl [data-act=mclose]");if(!t)return;
  var a=t.getAttribute("data-v289");
  if(!a||a==="ok"){/* Confirm (or the corner close) on the Claim All window */var m=t.closest(".modal"),c=m&&m.querySelector("[data-v289sable]");e.preventDefault();e.stopPropagation();if(m)m.remove();try{render()}catch(x){}if(c&&typeof teamJoin==="function")teamJoin("sable");return}
  e.preventDefault();e.stopPropagation();if(V289BUSY)return;V289BUSY=1;
  try{if(a==="send")v289SendAsk();else if(a==="claim")v289ClaimAll();else if(a==="go"){var P=V289PLAN;V289PLAN=null;var m2=t.closest(".modal");if(m2)m2.remove();if(P)v289SendAll(P)}}finally{V289BUSY=0}},true);
htabCss("qb-v289-css",".v289bar{display:flex;flex-direction:column;gap:8px;padding:0 14px 12px}.v289who{display:flex;align-items:center;gap:8px;font-size:13px}.v289who>span:last-child{display:flex;flex-direction:column;line-height:1.2}"
  +".v289face{flex:0 0 auto;width:38px;height:46px;overflow:hidden;display:flex;justify-content:center;align-items:flex-start;border-radius:10px;background:rgba(255,255,255,.05);box-shadow:0 0 0 1px var(--c) inset}.v289face img{max-width:none;height:auto;margin-top:-2px}"
  +".v289ct,.v289tg{font-style:normal;font-size:10px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#ffd27a}"
  +".v210tag.v289tagged{display:flex;flex-direction:column;align-items:center;line-height:1.1}.v289tg{font-size:7.5px;padding:0 4px;border-radius:6px;background:rgba(0,0,0,.55);border:1px solid #ffd27a;margin-top:1px}"
  +".v289btns{display:grid;grid-template-columns:1fr 1fr;gap:8px}.v289btns .btn{min-width:0;white-space:nowrap}.v289dim{opacity:.55}"
  +".modal .box2.v289ask,.modal .box2.v289cl{padding:18px 14px;gap:10px}.v289ask h2,.v289cl h2{margin:0}"
  +".v289list{display:flex;flex-direction:column;gap:8px}.v289row{display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}"
  +".v289rb{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:1px}.v289rb small{font-size:12px}.v289rb .v214c{width:14px;height:11px;vertical-align:-1px;margin-left:2px}"
  +".v289pct{font-size:20px;font-weight:900}.v289pct.hi{color:#5ee08a}.v289pct.mid{color:#ffd166}.v289pct.lo{color:#ff6b6b}"
  +".v289ask .btns{display:flex;gap:8px}.v289ask .btns .btn{flex:1}"
  +".v289tot{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px;border-radius:12px;background:rgba(255,210,122,.08);border:1px solid rgba(255,210,122,.35)}.v289tot b{font-size:26px;color:#ffd27a;line-height:1.1}.v289tot span{font-size:12px;color:var(--muted)}"
  +".v289e{display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(94,224,138,.35)}.v289e.fail{border-color:rgba(255,107,107,.4);background:rgba(255,80,80,.05)}"
  +".v289eh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.v289res{font-size:11px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#5ee08a;white-space:nowrap}.v289e.fail .v289res{color:#ff6b6b}"
  +".v289pp{display:flex;flex-wrap:wrap;gap:8px}.v289p{display:flex;flex-direction:column;align-items:center;gap:2px}.v289p small{font-size:11px;font-weight:700}.v289p.hurt .v289face{box-shadow:0 0 0 2px #ff6b6b inset}.v289p.hurt img{filter:grayscale(.5) brightness(.8)}"
  +".v289story{margin:0;font-size:12px}.v289c{margin:0;font-weight:800;color:#ffd27a}.v289e.fail .v289c{color:var(--muted);font-weight:600}"
  +".v289fd{display:flex;gap:10px;align-items:center;padding:6px 8px;border-radius:10px;background:rgba(255,210,122,.07);border:1px solid rgba(255,210,122,.3)}.v289fd>span:last-child{display:flex;flex-direction:column;gap:1px;min-width:0}.v289fd small{font-size:11.5px;line-height:1.3}.v289fd small.label{font-size:10px;margin:0}"
  +".v289fd .dg-ic,.v289fd .v281ic{flex:0 0 auto;width:44px!important;height:44px!important;object-fit:contain}.v289fd .v281fig{width:44px;height:44px;overflow:hidden;display:flex;justify-content:center;align-items:flex-start}.v289fd .v281fig img{height:96px!important;width:auto!important}"
  +".v289box{flex:0 0 44px;display:grid;place-items:center}.v289box .v214c{width:30px;height:24px}.v289ok{color:#7be39b}"
  +".v289hurt{margin:0;font-size:12.5px;color:#ff8a8a;font-weight:700}.v289up{margin:0;font-size:12px;color:#7be39b}"
  +".v289foot{position:sticky;bottom:-18px;margin:0 -14px -18px;padding:10px 14px calc(14px + env(safe-area-inset-bottom,0px));background:var(--surface);box-shadow:0 30px 0 0 var(--surface);border-top:1px solid var(--line);border-radius:0 0 10px 10px;display:flex}.v289foot .btn{flex:1}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV289={plan:v289Plan,sendAll:function(){return v289SendAll()},claimAll:v289ClaimAll,coordinator:v289Co,order:v289Ord,state:v289St,ask:v289SendAsk,ready:v289Ready};
/* Cal 12-01 (via APPROVALS): "i want the send all button to send every available ally on a crawl based on the best possible scenario for
   best results. If someone comes back early, we can claim their reward and click send all again to send them if they have available runs
   left." Once the team has its Coordinator, crawls are no longer one (two with the Scout Map) at a time: every ally can be out at once,
   each still at most 2 crawls a day. */
var V289CAP=null;/* tests only (__qbV289.cap): the old limit, to test the planner under it */
var v289Slots=dngSlots;dngSlots=function(){var n=v289Slots.apply(this,arguments);if(V289CAP===true)return n;if(V289CAP!=null)return V289CAP;try{if(v289Co())return Math.max(n,v210Team().length)}catch(e){}return n};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV289.cap=function(n){V289CAP=n==null?null:n===true?true:+n;return dngSlots()};
