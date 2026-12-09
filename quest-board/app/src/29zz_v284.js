/* ---------- Cal 2026-12-01 (via APPROVALS): crawl parties, ally stats that matter, Deep crawls ----------
   Cal: "I want some dungeon crawls to take longer and be more dangerous and require 2 or sometimes 3 people. When clicking on these crawls,
   it opens up a screen that displays your team members and their stats such as higher chance to find an item, or higher chance for loot, or
   etc. With an easy to read green arrow up or red arrow down indicator which tells you which ally is best suited for these crawls. These
   stats should actually make sense and mean something ... Reference the game cult of the lamb and how they use their stats in the
   missionaries building". His answers to docs/specs/2026-12-01_SPEC_crawl_parties.md: failure is injury and rest for 1 to 2 days, never
   death (Deep crawls too); Deep runs on the Mines and the Clocktower Vault (2 allies) and the Arcade and the Spire (3), 6 to 12 hours,
   about 3x the coins, better finds; four stats, Might / Luck / Haul / Grit, 1 to 5, with a green up or red down arrow against each crawl's
   two key stats; 14 return scenes with the party drawn in; ship with the UI pass. (REFERENCES.md has the row for the reference.)
   - Every ally has four stats, 1 to 5, from who they are; their old single perk (29zz_v214.js) is now their best stat. Nova and Kit keep
     "back sooner" as a trait. Every 10 crawls an ally comes home from (success or not), one stat goes up by 1 (up to 5): the key stat
     they used most on those crawls.
   - What each stat does: Might, 6% success chance a point (the party's total); Luck, 3% rare-find chance a point and Haul, 6% more coins a
     point (both the party's average); Grit, 7% less chance that this ally comes home hurt after a failed crawl, and Grit 4 or more keeps a
     rest to 1 day. Each crawl names two key stats; on that crawl they count double.
   - Every crawl has a success chance, shown before sending: the dungeon's base + Might - 8% a level under the recommended level (+2% a level
     over it, up to +16%), kept between 10% and 95%. Success: coins, a rare-find roll, stat progress (29d_dungeon.js, 29zz_v259.js, the
     finds row of 29zz_v281.js work as before). Failure: no coins, no find; each member may come home hurt and rest 1 day (2 on a Deep or
     Dangerous crawl), shown in the hurt window of 29zz_v214.js. No injury of any kind lasts more than 2 days now.
   - Tapping Crawl opens the party screen: the free allies with their stats and arrows, the best fit first and picked, and the live
     success chance, coins, find chance and hurt chances. Deep crawls have their own button on those four dungeons.
   - Coming home: a scene for the dungeon (ROOMS's ui_crawl_<id>_win.webp / _fail.webp once painted; a dungeon-coloured stand-in until
     then) with the party's own figures drawn on it.
   - Crawls sent before this file loads claim exactly as before (their perks too), except that no injury lasts more than 2 days. */
var V284K=["might","luck","haul","grit"],V284NM={might:"Might",luck:"Luck",haul:"Haul",grit:"Grit"};
/* [Might, Luck, Haul, Grit]: the old perk is the 4 (Sable's rare finds = Luck, Mara's coins = Haul, Rafe's never hurt = Grit ...) */
var V284ST={"t:sable":[2,4,1,3],"t:mara":[2,1,4,3],"t:rafe":[3,2,1,4],"t:nova":[4,3,2,1],"t:theo":[2,4,2,2],
  "a:pip":[1,3,4,2],"a:kit":[4,2,1,3],"a:bram":[1,4,3,2],"a:juno":[3,1,2,4],"a:neo":[2,3,4,1],"a:sera":[3,4,1,2]};
/* each crawl's two key stats and base chance (in %): crawls where Might is key start lower, since Might counts double there */
var V284KEY={cellar:["luck","haul"],metro:["might","luck"],sewer:["grit","haul"],tower:["might","grit"],mines:["haul","grit"],arcade:["luck","might"],spire:["might","grit"],sq_night:["luck","grit"]};
var V284BASE={cellar:66,metro:52,sewer:64,tower:50,mines:62,arcade:48,spire:48,sq_night:62};
/* Deep crawls: allies needed, minutes, coins (3x the dungeon's pay, 29zz_v274.js), key stats, base chance */
var V284DEEP={tower:{n:2,mins:360,x:3,key:["luck","grit"],base:36},mines:{n:2,mins:480,x:3,key:["grit","haul"],base:36},
  arcade:{n:3,mins:600,x:3,key:["luck","haul"],base:25},spire:{n:3,mins:720,x:3,key:["grit","luck"],base:25}};
var V284ON=0,V284CUR=null,V284GO=null,V284PK=null,V284FORCE=null;
function v284Dng(id){return DNG.filter(function(q){return q.id===id})[0]||null}
function v284St(){var D=dngInit();if(!D.v284||typeof D.v284!=="object")D.v284={};return D.v284}
function v284Me(k){var A=v284St();if(!A[k]||typeof A[k]!=="object")A[k]={n:0,up:{},use:{}};var a=A[k];if(!a.up)a.up={};if(!a.use)a.use={};return a}
function v284Stats(k){var b=V284ST[k]||[2,2,2,2],a=v284St()[k],o={};V284K.forEach(function(s,i){o[s]=Math.min(5,b[i]+((a&&a.up&&a.up[s])||0))});return o}
function v284Keys(d,deep){return deep&&V284DEEP[d.id]?V284DEEP[d.id].key:(V284KEY[d.id]||["might","luck"])}
function v284Need(d,deep){return deep&&V284DEEP[d.id]?V284DEEP[d.id].n:1}
function v284Pay(d,deep){var p=v214Pay(d);return deep&&V284DEEP[d.id]?p*V284DEEP[d.id].x:p}
function v284Quick(k){var P=V214PERK[k];return P&&P.time?P:null}
/* the numbers: a stat's weight on this crawl (key stats count double) */
function v284Eff(k,s,K){return v284Stats(k)[s]*(K.indexOf(s)>=0?2:1)}
function v284Avg(party,s,K){if(!party.length)return 0;var t=0;party.forEach(function(k){t+=v284Eff(k,s,K)});return t/party.length}
function v284Lv(d){var lv=effLvl(),rec=dngRec(d);return lv<rec?-8*(rec-lv):Math.min(16,2*(lv-rec))}
function v284Chance(d,party,deep){var K=v284Keys(d,deep),m=0;party.forEach(function(k){m+=v284Eff(k,"might",K)});
  var b=deep&&V284DEEP[d.id]?V284DEEP[d.id].base:(V284BASE[d.id]!=null?V284BASE[d.id]:60);var miss=deep&&V284DEEP[d.id]?Math.max(0,V284DEEP[d.id].n-party.length):0;/* Cal 12-08: short-handed Deep crawl, -15% for each ally missing */
  return Math.max(10,Math.min(95,Math.round(b+6*m+v284Lv(d)-15*miss)))}
function v284Haul(d,party,deep){return .06*v284Avg(party,"haul",v284Keys(d,deep))}
function v284Luck(d,party,deep){return .03*v284Avg(party,"luck",v284Keys(d,deep))+(deep?.15:0)}
/* Cal 12-08: "2-8% is very very low ... Raise it slightly just to be noticeable. Especially if a crawl is recommended for two allies and you
   only send one." At or above the level it is now 3/4 (was 1/2), never under 8%; each ally missing from a Deep party adds half again; and a
   crawl that works can still send someone home with a scrape (a third of this, 1 day, V284SCR). */
var V284SCR=1/3;
function v284HurtCh(k,d,deep,n){var g=v284Eff(k,"grit",v284Keys(d,deep)),c=.45-.07*g+(deep?.15:0);if(effLvl()>=dngRec(d))c*=.75;
  var miss=deep&&V284DEEP[d.id]&&n?Math.max(0,V284DEEP[d.id].n-n):0;c*=1+.5*miss;return Math.max(.08,Math.min(.7,c))}
function v284Days(k,d,deep){var lv=effLvl(),days=deep||lv<dngRec(d)-2?2:1;if(v284Eff(k,"grit",v284Keys(d,deep))>=4)days=1;return Math.min(2,days)}
function v284Names(L){var n=L.map(function(k){return v210Name(k)});return n.length<2?(n[0]||""):n.slice(0,-1).join(", ")+" and "+n[n.length-1]}
function v284Hrs(mins){var h=Math.floor(mins/60),m=mins%60;return h?h+" h"+(m?" "+m+" min":""):m+" min"}
function v284Mins(d,deep,party){var f=1;try{f=crawlMins(d)/d.mins}catch(e){}var q=0;(party||[]).forEach(function(k){var P=v284Quick(k);if(P&&P.time>q)q=P.time});
  return Math.max(5,Math.round((deep&&V284DEEP[d.id]?V284DEEP[d.id].mins:d.mins)*f*(1-q)))}
function v284Fit(k,K){var s=v284Stats(k);return s[K[0]]+s[K[1]]+s.might*.01}
/* art: ROOMS's scene once it exists (QBART, or the web build's loose files as in 29zz_v267.js) */
function v284Art(n){try{var D=window.QBLoft&&QBLoft.data,f="ui_"+n+".webp";return (window.QBART&&QBART[f])||(D&&D.arthash&&D.arthash[f]?D.loft.artBase+f+"?h="+D.arthash[f]:null)}catch(e){return null}}
var V284GRAD={cellar:"linear-gradient(180deg,#1d2a1a,#3a4a24 58%,#2a1d12 59%,#1a120b)",metro:"linear-gradient(180deg,#141c2a,#2c3c52 58%,#22252b 59%,#111318)",
  sewer:"linear-gradient(180deg,#0d1f22,#164a4a 58%,#22103a 59%,#0e0818)",tower:"linear-gradient(180deg,#2a1c0e,#6a4a22 58%,#3a2814 59%,#1c120a)",
  mines:"linear-gradient(180deg,#0c1a2a,#2a3d6a 58%,#2a1a44 59%,#120a20)",arcade:"linear-gradient(180deg,#081428,#123a5c 58%,#3a0f40 59%,#14061a)",
  spire:"linear-gradient(180deg,#07050c,#2a1844 58%,#120c1c 59%,#050308)",sq_night:"linear-gradient(180deg,#060a1c,#18244c 58%,#101424 59%,#05060c)"};
function v284Scene(d,party,win,hurt){var art=v284Art("crawl_"+d.id+"_"+(win?"win":"fail")),H=party.length>2?96:110;
  return '<div class="v284sc '+(win?'win':'fail')+(art?'':' v284sc0')+'" style="'+(art?'background-image:url(&quot;'+esc(art)+'&quot;)':'background:'+(V284GRAD[d.id]||V284GRAD.cellar))+'">'
    +(art?'':'<span class="v284scic" aria-hidden="true">'+d.ic+'</span>')
    +'<div class="v284ppl">'+party.map(function(k){var L=v210Look(k);return '<span class="v284pp'+(hurt&&hurt[k]?' hurt':'')+'" style="--c:'+v210Col(k)+'">'+(L?calImg(L,"still",H,""):'')+'<small>'+esc(v210Name(k))+(hurt&&hurt[k]?' &middot; hurt':'')+'</small></span>'}).join("")+'</div>'
    +'<span class="v284ban">'+(win?'Success':'Turned back')+'</span></div>'}
/* ---- old perks: on new crawls only the "back sooner" trait is left (the rest are stats now) ---- */
var v284Perk0=v214Perk;v214Perk=function(k){var P=v284Perk0.apply(this,arguments);if(V284ON&&P)return P.time?{t:P.t,time:P.time}:null;return P};
/* ---- no injury lasts more than 2 days (Cal 12-01) ---- */
var v284Hurt0=v214Hurt;v214Hurt=function(){var H=v284Hurt0.apply(this,arguments);try{var cap=ymdAdd(today(),2);Object.keys(H).forEach(function(k){if(H[k]&&H[k].until>cap)H[k].until=cap})}catch(e){}return H};
/* ---- everyone in a party is out (the lounge, the free list) ---- */
var v284Out0=v210Out;v210Out=function(){var o=v284Out0.apply(this,arguments);try{dngInit().runs.forEach(function(r){(r.party||[]).forEach(function(k){o[k]=1})})}catch(e){}return o};
/* ---- finds: Luck, and Deep crawls' better finds (what the dungeon hides first; a bigger strongbox) ---- */
var v284Ch0=crawlChance;crawlChance=function(){var c=v284Ch0.apply(this,arguments);try{if(V284CUR)c+=V284CUR.luck}catch(e){}return c};
var v284Wear0=crawlWear;crawlWear=function(){try{if(V284CUR&&V284CUR.deep&&crawlHidden(V284CUR.d).length)return null}catch(e){}return v284Wear0.apply(this,arguments)};
var v284Give0=dgGive;dgGive=function(g){try{if(V284CUR&&V284CUR.deep&&g&&!g.given&&g.kind==="coins")g.n=Math.round(g.n*3)}catch(e){}return v284Give0.apply(this,arguments)};
/* ---- stat progress: every 10 crawls home, +1 to the key stat used most (up to 5) ---- */
function v284Home(k,K){if(!k)return "";var a=v284Me(k);a.n=(a.n||0)+1;(K||[]).forEach(function(s){a.use[s]=(a.use[s]||0)+1});if(a.n%10)return "";
  var st=v284Stats(k),b=V284ST[k]||[2,2,2,2],best=null;V284K.slice().sort(function(x,y){return (a.use[y]||0)-(a.use[x]||0)||b[V284K.indexOf(y)]-b[V284K.indexOf(x)]}).forEach(function(s){if(!best&&st[s]<5)best=s});
  a.use={};if(!best)return "";a.up[best]=(a.up[best]||0)+1;return v210Name(k)+"'s "+V284NM[best]+" went up to "+v284Stats(k)[best]+"."}
/* ---- sending ---- */
var V284WIN=["{N} found a loose panel with a stash of coins behind it.","{N} slipped past a patrol and took their supplies.","{N} followed a chalk map to a hidden cache.","{N} solved a three-switch lock on the first try.","{N} found a dusty chest and sprang only one small trap."];
var V284FAIL=["{N} hit a cave-in and turned back with nothing.","A trap went off. {N} got out, but the loot stayed behind.","Something big woke up. {N} ran for the exit and dropped the bags.","The lantern died halfway down. {N} felt the way back out in the dark.","{N} took a wrong turn and spent hours finding the way out."];
function v284Line(L,names){return dngRand(L).split("{N}").join(names)}
var v284Start0=dngStart;dngStart=function(id){var G=V284GO;V284GO=null;var d=v284Dng(id),D=dngInit();
  /* the old way in (V210WHO set by a caller) still sends that one ally */
  if(!G&&V210WHO&&v210Free().indexOf(V210WHO)>=0)G={id:id,party:[V210WHO],deep:0};
  if(!G||G.id!==id){
    var ok=d&&d.lv<=effLvl()&&D.runs.length<dngSlots()&&(D.cd.d!==today()||D.cd.n<dngPerDay())&&v210Free().length;
    if(!ok)return v284Start0.apply(this,arguments);v284Open(id,0);return}
  var free=v210Free(),need=v284Need(d||{},G.deep);
  if(!d||!G.party.length||G.party.length>need||G.party.some(function(k){return free.indexOf(k)<0})){pop("Pick "+need+" free all"+(need>1?"ies":"y")+".");return}
  var n0=D.runs.length,mine=typeof V254CAP!=="undefined"&&!V254CAP,got=null,ret;if(mine)got=V254CAP=[];
  V210WHO=G.party[0];V284ON=1;try{ret=v284Start0.apply(this,arguments)}finally{V284ON=0;V210WHO=null;if(mine)V254CAP=null}
  var r=D.runs.length>n0?D.runs[D.runs.length-1]:null;
  try{if(r){var K=v284Keys(d,G.deep);r.v284=1;r.party=G.party.slice();r.deep=G.deep?1:0;r.key=K;r.p=v284Chance(d,r.party,r.deep);r.bad=false;r.c=v284Pay(d,r.deep);
      if(r.deep)r.end=r.start+v284Mins(d,1,r.party)*60000;
      var c=v215Day();r.party.slice(1).forEach(function(k){c.who[k]=(c.who[k]||0)+1});v215Day();persist();render()}}catch(e){}
  if(mine){var into=null,rest=[];(got||[]).forEach(function(t){if(/^Into .+\. Go do your day\.$/.test(t)||/ heads into the dungeon\.$/.test(t))into=1;else rest.push(t)});
    if(r)pop(v284Names(r.party)+(r.party.length>1?" head":" heads")+" into "+d.name+(r.deep?" for a Deep crawl. Back in "+v284Hrs(Math.round((r.end-r.start)/60000))+".":". Go do your day."));
    else (got||[]).forEach(function(t){pop(t)});if(r)rest.forEach(function(t){pop(t)})}
  return ret};
/* ---- coming home ---- */
var v284Claim0=dngClaim;dngClaim=function(k,ev){var D=dngInit(),r=D.runs[k];if(!r||Date.now()<r.end)return v284Claim0.apply(this,arguments);
  var d=v284Dng(r.id)||DNG[0],ups=[],out;
  if(!r.v284){/* a crawl sent before this file: as it was, then no rest longer than 2 days */
    try{out=v284Claim0.apply(this,arguments)}finally{try{V214SHOW.forEach(function(s){if(s.days>2)s.days=2});v214Hurt();var u=v284Home(r.who,V284KEY[d.id]);if(u)ups.push(u);persist()}catch(e){}}
    ups.forEach(function(t){pop(t)});return out}
  var party=(r.party&&r.party.length?r.party:[r.who]).filter(Boolean),deep=!!r.deep,K=r.key||v284Keys(d,deep),F=V284FORCE;
  var win=F&&F.res?F.res==="win":Math.random()*100<(r.p!=null?r.p:v284Chance(d,party,deep));
  if(win){r.c=Math.round(v284Pay(d,deep)*(1+v284Haul(d,party,deep)));r.bad=false;r.story=v284Line(V284WIN,v284Names(party));r.lv0=r.lv;r.lv=1e9;/* no old-style injury on a success */
    V284ON=1;V284CUR={d:d,deep:deep,luck:v284Luck(d,party,deep)};try{out=v284Claim0.apply(this,arguments)}finally{V284ON=0;V284CUR=null}
    try{var mm=[].slice.call(document.querySelectorAll("#layer .modal .adv")).pop();if(mm&&!mm.querySelector(".v284sc")){var h2=mm.querySelector("h2");if(h2)h2.insertAdjacentHTML("afterend",v284Scene(d,party,1,null));mm.classList.add("v284res")}}catch(e){}
    /* Cal 12-08: a crawl that works can still cost a scrape (1 day of rest) */
    try{var scr=[];party.forEach(function(p){var ch=v284HurtCh(p,d,deep,party.length)*V284SCR;if(F&&F.hurt!=null?F.hurt:Math.random()<ch){v214Hurt()[p]={until:ymdAdd(today(),1),d:d.id,t:Date.now()};scr.push(p);
        /* Claim All (29zz_v289.js) folds this window away and lists hurt from V214SHOW: only then, so a single claim never gets the hurt popup too (QA 869cf029 MED) */
        if(typeof V289F!=="undefined"&&V289F)V214SHOW.push({k:p,days:1,d:d.name,scr:1})}});
      if(scr.length){persist();var m2=[].slice.call(document.querySelectorAll("#layer .modal .adv")).pop(),sc=m2&&m2.querySelector(".v284sc,.v371win");/* a win picture (29zz_v371.js) replaces the scene box: the line still goes under it (LEAD 12-08, party382) */
        if(sc){scr.forEach(function(p){var e=sc.querySelector('.v284pp[style*="'+v210Col(p)+'"]');if(e&&!e.classList.contains("hurt"))e.classList.add("hurt")});
          sc.insertAdjacentHTML("afterend",'<p class="note v284scrape">'+esc(v284Names(scr))+(scr.length>1?' came home with scrapes and rest 1 day.':' came home with a scrape and rests 1 day.')+'</p>')}
        try{render()}catch(e){}}}catch(e){}}
  else{try{sdqDngCheck()}catch(e){}
    D.runs.splice(k,1);try{var so=styState();so.missions=(so.missions||0)+1}catch(e){}
    /* a failed crawl still counts toward its dungeon's 10 (29zz_v259.js): the next crawl that works brings the ally */
    try{var dc=v259Count();dc[d.id]=(dc[d.id]||0)+1}catch(e){}
    var hurt={},lines=[];party.forEach(function(p){var ch=v284HurtCh(p,d,deep,party.length);if(F&&F.hurt!=null?F.hurt:Math.random()<ch){var days=v284Days(p,d,deep);hurt[p]=days;
        v214Hurt()[p]={until:ymdAdd(today(),days),d:d.id,t:Date.now()};V214SHOW.push({k:p,days:days,d:d.name})}});
    Object.keys(hurt).forEach(function(p){lines.push(esc(v210Name(p))+' rests '+hurt[p]+' day'+(hurt[p]>1?'s':''))});
    D.log.unshift({d:d.name,c:0,bad:true,f:"",t:Date.now()});D.log=D.log.slice(0,6);persist();render();
    modal('<div class="card box2 adv v284res"><span class="label">Crawl failed</span><h2>'+esc(d.name)+'</h2>'+v284Scene(d,party,0,hurt)+'<p class="note">'+esc(v284Line(V284FAIL,v284Names(party)))+'</p>'
      +'<div class="reward v284none">No coins this time</div><p class="note">'+(lines.length?lines.join('. ')+'.':(party.length>1?'Everyone':esc(v210Name(party[0])))+' came home in one piece.')+'</p>'
      +'<div class="row"><button class="btn" data-act="mclose">Done</button></div></div>')}
  try{party.forEach(function(p){var u=v284Home(p,K);if(u)ups.push(u)});persist()}catch(e){}
  ups.forEach(function(t){pop(t)});return out};
/* ---- the party screen ---- */
function v284Open(id,deep){var d=v284Dng(id);if(!d)return;var K=v284Keys(d,deep),free=v210Free().slice().sort(function(a,b){return v284Fit(b,K)-v284Fit(a,K)}),need=v284Need(d,deep);
  V284PK={id:id,deep:deep?1:0,sel:free.slice(0,need),free:free};try{closeModals()}catch(e){}
  var best=free.length>need?free.slice(0,need):[],stat=function(k){var s=v284Stats(k);return V284K.map(function(x){var key=K.indexOf(x)>=0,v=s[x],cls=key?(v>=3?' up':' down'):'';
      return '<span class="v284c'+(key?' key':'')+cls+'"><i>'+V284NM[x]+'</i><b>'+v+'</b>'+(key?'<u aria-label="'+(v>=3?'good for this crawl':'weak for this crawl')+'">'+(v>=3?'&#8593;':'&#8595;')+'</u>':'')+'</span>'}).join("")};
  var rows=free.map(function(k){var L=v210Look(k),Q=v284Quick(k),a=v284St()[k],n=(a&&a.n)||0,s=v284Stats(k),maxed=V284K.every(function(x){return s[x]>=5}),on=V284PK.sel.indexOf(k)>=0;
    return '<button type="button" class="v284a'+(on?' on':'')+'" data-v284who="'+esc(k)+'" aria-pressed="'+(on?'true':'false')+'" style="--c:'+v210Col(k)+'">'
      +'<span class="v284f">'+(L?calImg(L,"still",64,""):'')+'</span><span class="v284b"><span class="v284n"><b>'+esc(v210Name(k))+'</b>'+(best.indexOf(k)>=0?'<em class="v284best">Best fit</em>':'')+(Q?'<em>Back '+Math.round(Q.time*100)+'% sooner</em>':'')+'</span>'
      +'<span class="v284s">'+stat(k)+'</span>'+(maxed?'':'<small class="v284g">+1 stat in '+(10-n%10)+' crawl'+(10-n%10>1?'s':'')+'</small>')+'</span></button>'}).join("");
  var mins=v284Mins(d,deep,V284PK.sel);
  modal('<div class="card box2 v284pk"><span class="label">'+(deep?'Deep crawl &middot; '+need+' recommended':'Who goes?')+'</span><h2 style="font-size:24px">'+d.ic+' '+esc(d.name)+'</h2>'
    +'<p class="note v284meta">'+(deep?'Longer, more dangerous, better finds. ':'')+'<b class="v284t">'+v284Hrs(mins)+'</b> &middot; +'+v284Pay(d,deep).toLocaleString()+' coins &middot; Lv '+dngRec(d)+' recommended</p>'
    +'<p class="v284keys">Key stats: <b>'+V284NM[K[0]]+'</b> and <b>'+V284NM[K[1]]+'</b>. They count double here.</p>'
    +(free.length<need?'<p class="note v214warn">You have '+free.length+' free all'+(free.length===1?'y':'ies')+'. A Deep crawl here wants '+need+': fewer can go, with less chance and more risk.</p>':'')
    +'<div class="v284list">'+rows+'</div><div class="v284foot"><div class="v284sum"></div><div class="btns"><button class="btn" data-v284send="1"></button><button class="btn ghost" data-act="mclose">Cancel</button></div></div></div>');
  v284Paint()}
function v284Paint(){var P=V284PK,m=document.querySelector("#layer .v284pk");if(!P||!m)return;var d=v284Dng(P.id),need=v284Need(d,P.deep),sel=P.sel,K=v284Keys(d,P.deep);
  [].forEach.call(m.querySelectorAll("[data-v284who]"),function(b){var on=sel.indexOf(b.getAttribute("data-v284who"))>=0;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});
  var t=m.querySelector(".v284t");if(t)t.textContent=v284Hrs(v284Mins(d,P.deep,sel));
  var sum=m.querySelector(".v284sum"),send=m.querySelector("[data-v284send]");
  if(sel.length>=1&&sel.length<=need){var p=v284Chance(d,sel,P.deep),hb=v284Haul(d,sel,P.deep),lb=v284Luck(d,sel,P.deep),lv=v284Lv(d),rare=Math.min(.95,crawlChance()+lb);
    sum.innerHTML='<div class="v284pct'+(p>=75?' hi':p>=50?' mid':' lo')+'"><b>'+p+'%</b><span>chance it works</span><i><s style="width:'+p+'%"></s></i></div>'
      +'<ul class="v284fx">'+(sel.length<need?(function(){var fill=sel.concat(P.free.filter(function(k){return sel.indexOf(k)<0})).slice(0,need),pf=fill.length===need?v284Chance(d,fill,P.deep):null;
      return '<li class="v284short"><b>Short-handed: '+sel.length+' of '+need+'.</b> '+(pf!=null?p+'% chance instead of '+pf+'% with '+need+',':(15*(need-sel.length))+'% less chance for each ally missing,')+' and more chance to come home hurt.</li>'})():'')+'<li>Coins if it works: <b>'+Math.round(v284Pay(d,P.deep)*(1+hb)).toLocaleString()+'</b>'+(hb?' <small>(+'+Math.round(hb*100)+'% Haul)</small>':'')+'</li>'
      +'<li>Rare find if it works: <b>'+Math.round(rare*100)+'%</b> <small>(+'+Math.round(lb*100)+'% '+(P.deep?'Luck and Deep':'Luck')+')</small></li>'
      +'<li>If it fails: no coins, no find. Chance to come home hurt: '+sel.map(function(k){var h=v284HurtCh(k,d,P.deep,sel.length);return esc(v210Name(k))+' '+Math.round(h*100)+'% ('+v284Days(k,d,P.deep)+' day'+(v284Days(k,d,P.deep)>1?'s':'')+'), '+Math.round(h*V284SCR*100)+'% if it works (1 day)'}).join(", ")+'</li>'
      +(lv?'<li>'+(lv<0?'You are '+(-lv/8)+' level'+(lv<-8?'s':'')+' under the recommended level: '+lv+'%':'Above the recommended level: +'+lv+'%')+'</li>':'')+'</ul>';
    send.disabled=false;send.textContent=need>1?(sel.length===need?'Send all '+need:'Send '+sel.length):'Send '+v210Name(sel[0])}
  else{sum.innerHTML='<p class="note">'+(P.free.length?'Pick who goes.':'No free allies right now.')+'</p>';send.disabled=true;send.textContent=need>1?'Send all '+need:'Send'}}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-v284who],[data-v284send],[data-act=v284deep]");if(!t)return;e.preventDefault();e.stopPropagation();
  if(t.getAttribute("data-act")==="v284deep"){if(!t.disabled)v284Open(t.getAttribute("data-id"),1);return}
  var P=V284PK;if(!P)return;var d=v284Dng(P.id),need=v284Need(d,P.deep);
  if(t.hasAttribute("data-v284who")){var k=t.getAttribute("data-v284who"),i=P.sel.indexOf(k);
    if(need===1)P.sel=[k];else if(i>=0)P.sel.splice(i,1);else{if(P.sel.length>=need)P.sel.shift();P.sel.push(k)}v284Paint();return}
  if(!P.sel.length||P.sel.length>need)return;V284GO={id:P.id,party:P.sel.slice(),deep:P.deep};V284PK=null;try{closeModals()}catch(x){}dngStart(P.id)},true);
/* any old caller of the picker gets the party screen */
v210Pick=function(id){v284Open(id,0)};
/* ---- the Crawls list: Deep buttons, who is out, hours ---- */
var v284Html0=dngHtml;dngHtml=function(){var h=v284Html0.apply(this,arguments);
  try{var D=dngInit(),team=v210Team().length,k=0;
    Object.keys(V284DEEP).forEach(function(id){var X=V284DEEP[id],re=new RegExp('<button class="btn alt" data-act="dgo" data-id="'+id+'">Crawl</button>');
      h=h.replace(re,function(m){return '<div class="v284go">'+m+(team>=1?'<button class="btn ghost v284deep" data-act="v284deep" data-id="'+id+'">Deep &middot; '+X.n+' allies</button>':'<button class="btn ghost v284deep" disabled>Deep: needs '+X.n+' allies</button>')+'</div>'})});
    h=h.replace(/<div class="dng run[^"]*">[\s\S]*?(?=<div class="dng|<\/div><\/section>|$)/g,function(row){var r=D.runs[k++];if(!r)return row;
      row=row.replace(/back in (\d+) min/,function(m,n){return "back in "+v284Hrs(+n)});
      if(r.party&&r.party.length>1)row=row.replace(/<small class="note v217back"> [^<]*<\/small>/,'<small class="note v217back"> '+esc(v284Names(r.party))+' are back!</small>');
      if(r.v284&&!/v217back/.test(row)){/* once back, "<Name> has returned!" names them, beside the dungeon (Cal 11-26) */var tag=(r.deep?'Deep &middot; ':'')+esc(v284Names(r.party||[r.who]))+' &middot; '+(r.p||0)+'%';row=row.replace(/(<b>[^<]*<\/b>)/,'$1<small class="v284party">'+tag+'</small>')}
      return row})}catch(e){}
  return h};
htabCss("qb-v284-css",".v284go{display:flex;gap:8px}.v284go .btn{flex:1 1 0;min-width:0;white-space:nowrap}.v284deep{font-size:13px}.v284deep[disabled]{opacity:.5}.v284fx .v284short{color:var(--warn,#ffb35c)}.v284scrape{color:var(--warn,#ffb35c);font-weight:600;text-align:center}"
  +".v284party{display:block;font-size:11px;color:var(--muted);margin-top:2px}.dng.run:has(.v217back) .v284party{flex-basis:100%}"
  +".modal .box2.v284pk{padding:18px 14px;gap:10px}.v284pk h2{font-size:22px;margin:0}.v284meta{margin:0}.v284keys{margin:0;font-size:13px}"
  +".v284list{display:flex;flex-direction:column;gap:8px}.v284a{display:flex;align-items:center;gap:8px;width:100%;padding:6px 8px;border-radius:12px;border:2px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:inherit;font:inherit;text-align:left;cursor:pointer}"
  +".v284a.on{border-color:var(--c);background:rgba(255,255,255,.08);box-shadow:0 0 0 1px var(--c) inset}"
  +".v284f{flex:0 0 44px;width:44px;height:58px;overflow:hidden;display:flex;justify-content:center;align-items:flex-start}.v284f img{height:auto;max-width:none;margin-top:-4px}"
  +".v284b{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:4px}.v284n{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px}.v284n em{font-style:normal;font-size:11px;color:var(--muted)}.v284n em.v284best{color:#7be39b;font-weight:700}"
  +".v284s{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}.v284c{display:flex;align-items:baseline;justify-content:center;gap:3px;padding:2px 0;border-radius:7px;background:rgba(255,255,255,.05);font-size:11px;opacity:.6;white-space:nowrap}"
  +".v284c i{font-style:normal}.v284c b{font-size:13px}.v284c u{text-decoration:none;font-weight:900}.v284c.key{opacity:1;background:rgba(255,255,255,.1)}.v284c.up u{color:#5ee08a}.v284c.down u{color:#ff6b6b}.v284c.up{box-shadow:0 0 0 1px rgba(94,224,138,.5) inset}.v284c.down{box-shadow:0 0 0 1px rgba(255,107,107,.45) inset}"
  +".v284g{font-size:10.5px;color:var(--muted)}"
  +".v284foot{position:sticky;bottom:-18px;margin:0 -14px -18px;padding:10px 14px 14px;background:var(--surface);border-top:1px solid var(--line);display:flex;flex-direction:column;gap:8px;border-radius:0 0 10px 10px}"
  +".v284pct{display:grid;grid-template-columns:auto 1fr;align-items:baseline;gap:2px 10px}.v284pct b{font-size:28px;line-height:1}.v284pct span{font-size:13px;color:var(--muted)}.v284pct i{grid-column:1/-1;height:6px;border-radius:3px;background:rgba(255,255,255,.1);overflow:hidden;display:block}.v284pct s{display:block;height:100%;text-decoration:none}"
  +".v284pct.hi b{color:#5ee08a}.v284pct.hi s{background:#5ee08a}.v284pct.mid b{color:#ffd166}.v284pct.mid s{background:#ffd166}.v284pct.lo b{color:#ff6b6b}.v284pct.lo s{background:#ff6b6b}"
  +".v284fx{margin:0;padding-left:16px;font-size:12px;line-height:1.4;display:flex;flex-direction:column;gap:2px}.v284fx small{color:var(--muted)}.v284foot .btns{display:flex;gap:8px}.v284foot .btns .btn{flex:1}.v284foot .btn[disabled]{opacity:.45}"
  +".v284sc{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background-size:cover;background-position:center}.v284sc.fail::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(60,0,10,.15),rgba(20,0,5,.45));pointer-events:none}"
  +".v284scic{position:absolute;right:8%;top:8%;font-size:56px;opacity:.35;filter:saturate(.6)}"
  +".v284ppl{position:absolute;left:0;right:0;bottom:6%;display:flex;justify-content:center;align-items:flex-end;gap:2px;z-index:1}.v284pp{display:flex;flex-direction:column;align-items:center;margin:0 -10px}.v284pp img{max-width:none;display:block;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}"
  +".v284pp small{margin-top:-8px;font-size:11px;font-weight:800;color:#fff;text-shadow:0 1px 3px #000;border-bottom:2px solid var(--c);padding:0 3px;white-space:nowrap;position:relative;z-index:2}.v284pp.hurt img{filter:grayscale(.5) brightness(.8) drop-shadow(0 4px 6px rgba(0,0,0,.6))}.v284pp.hurt small{border-color:#ff6b6b}"
  +".v284ban{position:absolute;left:10px;top:10px;z-index:2;font-size:12px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;padding:3px 10px;border-radius:999px;background:rgba(0,0,0,.55);color:#5ee08a;border:1px solid currentColor}.v284sc.fail .v284ban{color:#ff6b6b}"
  +".v284none{opacity:.7}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV284={stats:v284Stats,keys:function(id,deep){return v284Keys(v284Dng(id),deep)},chance:function(id,party,deep){return v284Chance(v284Dng(id),party,deep)},
  hurtCh:function(k,id,deep,n){return v284HurtCh(k,v284Dng(id),deep,n)},scr:function(){return V284SCR},days:function(k,id,deep){return v284Days(k,v284Dng(id),deep)},mins:function(id,deep,party){return v284Mins(v284Dng(id),deep,party||[])},
  pay:function(id,deep){return v284Pay(v284Dng(id),deep)},open:v284Open,send:function(id,party,deep){V284GO={id:id,party:party,deep:deep?1:0};dngStart(id)},
  force:function(res,hurt){V284FORCE=res?{res:res,hurt:hurt==null?null:!!hurt}:null},state:v284St,home:v284Home,ST:V284ST,KEY:V284KEY,BASE:V284BASE,DEEP:V284DEEP,pk:function(){return V284PK},free:function(){return v210Free()},claim:function(k){return dngClaim(k||0)},today:function(){return today()},hurt:function(){return v214Hurt()}};
