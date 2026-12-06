/* ---------- Cal 2026-12-05 (via APPROVALS): every brand gets its turn ----------
   Cal: "Instead of rarity, just space out the brands so that every shop has a chance to come into rotation." Asked about LEAD's
   proposal: one line for all brands, least recently shown first ("Yes"), "Each cycle shuffled", "I also want to keep continuously
   adding more brands to keep the rotations interesting", and on the pricier brands: "Max one rule for now if the rotation makes sense
   and it balanced" (with 5 of 11 brands pricier and 3 live, max one is not balanced: pricier brands drop about 40% less often; the
   numbers went back to Cal, V334.maxP is his answer).
   Until now (29zz_v172.js) every third drop was a pricier (Boutique or Atelier) brand and the Street brands took the rest, two pools
   of their own: a Street brand came back about every 3 weeks, a pricier one every 5, sometimes 8.
   From V334.day (a drop day; every drop before it stays exactly as it was):
   - A cycle is every brand that can drop (not held, in season) once, in a fixed-seed shuffle (the same on every phone). Each drop takes
     the next brand of the cycle that is not live and did not leave in the last V334.cool drops; when the cycle is used up, the next one
     is shuffled. So no brand waits more than about two cycles, and on average one.
   - A brand that has never dropped (a new brand, or one back from a hold for the first time) goes first, ahead of the cycle.
   - At most V334.maxP pricier brands are live at once. When the rule leaves nothing in the cycle, the brand out longest that fits
     is taken (so the rule never stops a drop), and when nothing fits at all the cycle's next brand drops anyway.
   - Three live, Monday, Wednesday and Friday at 6 am, the Sunday Vault: all as before. */
/* QA 12-05 (FIX on cc73b49c): the line dropped VENOM ROSE on 12-14 and REGIMENT on 12-21, but their new pieces only go on sale from
   12-23 and 12-30 (a drop shows the rows whose from date is on or before its start, 29zz_v201.js), so both first drops would have shown
   only old pieces and the new ones waited a whole cycle. The line now reads the from dates (and so does every brand added later):
   - a brand whose new pieces arrive within V334.soon days waits for them (it is not picked before that day, unless nothing else can drop);
   - a brand whose new pieces have arrived since it last dropped goes next, right after a brand that has never dropped. */
var V334={day:"2026-12-14",maxP:2,cool:3,seed:"v334-one-line-7d2",soon:21,rule:2};
var V334FROM=null;
/* each brand's from dates, sorted (rows still on sale only) */
function v334Froms(){if(V334FROM)return V334FROM;var o={};try{SHOP.forEach(function(it){var m=it[6];if(!m||!m.b||!m.from||m.cut||m.gone)return;(o[m.b]=o[m.b]||[]);if(o[m.b].indexOf(m.from)<0)o[m.b].push(m.from)});Object.keys(o).forEach(function(k){o[k].sort()})}catch(e){}return V334FROM=o}
function v334Add(day,n){var p=String(day).split("-").map(Number),t=new Date(Date.UTC(p[0],p[1]-1,p[2]+n));return t.toISOString().slice(0,10)}
var v334Run=v72Run;
function v334J0(){try{return v72Slot(dropStart(V334.day))}catch(e){return -1}}
v72Run=function(k){var j0=v334J0();if(j0<0||k<j0)return v334Run.apply(this,arguments);
  v334Run(j0-1);var C=V72C;if(!C)return v334Run.apply(this,arguments);
  if(!C.v334||C.v334.key!==JSON.stringify(V334)){C.snap.length=j0;C.v334={key:JSON.stringify(V334),bag:[],r:0}}
  var X=C.v334,ids=BRANDS.map(function(b){return b.id});
  while(C.snap.length<=k){var at=C.snap.length;if(C.days.length<=at+4)C.days=v72Days(at+40);var day=C.days[at],prev=C.snap[at-1]||{live:C.live0,left:C.left0,since:C.since0||{}};
    var live=prev.live.slice(),left=Object.assign({},prev.left),since=Object.assign({},prev.since||{}),stay=live.slice(Math.max(0,live.length-(V72.live-1))),inStay={};
    stay.forEach(function(b){inStay[b.id]=1});var pc=stay.filter(function(b){return v72Prem(b.id)}).length;
    /* last time each brand dropped (slot index; the brands live or gone before the line began count from where they were) */
    var last={};(C.live0||[]).forEach(function(b){last[b.id]=-1});Object.keys(C.left0||{}).forEach(function(id){if(last[id]==null)last[id]=-2});
    (C.vault0||[]).forEach(function(b){if(last[b.id]==null)last[b.id]=-3});for(var q=0;q<at;q++){var s=C.snap[q];if(s&&s.pick)last[s.pick]=q}
    /* the day each brand last dropped (before the line: the day it went live, if known) */
    var lastDay=function(id){if(last[id]!=null&&last[id]>=0)return String(C.snap[last[id]].day);var b=(C.live0||[]).filter(function(x){return x.id===id})[0];return b&&b.start?String(b.start).slice(0,10):""};
    var F=v334Froms(),dd=String(day).slice(0,10),soon=v334Add(dd,V334.soon),
      arrived=function(id){var ld=lastDay(id);return (F[id]||[]).some(function(f){return f<=dd&&f>ld})},
      waits=function(id){return !arrived(id)&&(F[id]||[]).some(function(f){return f>dd&&f<=soon})};
    var fr=ids.filter(function(id){return !zxHeld(id,day)}),cooled=function(id){return !(since[id]!=null&&at-since[id]<V334.cool)},
      fits=function(id){return !inStay[id]&&!(v72Prem(id)&&pc>=V334.maxP)&&!waits(id)},pick=null;
    /* a new cycle: the shuffle, with the brands live or just gone moved to its end (oldest first), so none comes straight back */
    var cycle=function(){var sh=dropShuffle(fr,V334.seed+"|"+(X.r++)),recent=function(id){return live.some(function(b){return b.id===id})||(since[id]!=null&&at-since[id]<V72.live+V334.cool)};
      X.bag=sh.filter(function(id){return !recent(id)}).concat(sh.filter(recent).sort(function(a,b){return (last[a]==null?-9:last[a])-(last[b]==null?-9:last[b])}))};
    if(!X.r)cycle();
    var fresh=fr.filter(function(id){return last[id]==null&&fits(id)});
    /* new pieces arrived since the brand last dropped: oldest drop first */
    var news=fresh.length?[]:fr.filter(function(id){return last[id]!=null&&arrived(id)&&fits(id)&&cooled(id)}).sort(function(a,b){return last[a]-last[b]});
    if(fresh.length)pick=fresh[0];else if(news.length)pick=news[0];
    else{X.bag=X.bag.filter(function(id){return fr.indexOf(id)>=0});
      var from=function(){return X.bag.filter(function(id){return fits(id)&&cooled(id)})[0]};
      pick=from();if(!pick&&!X.bag.filter(function(id){return !inStay[id]}).length){cycle();pick=from()}
      if(!pick){var out=fr.filter(function(id){return fits(id)&&cooled(id)}).sort(function(a,b){return (last[a]==null?-9:last[a])-(last[b]==null?-9:last[b])});pick=out[0]||null}
      if(!pick)pick=X.bag.filter(function(id){return !inStay[id]&&!waits(id)})[0]||X.bag.filter(function(id){return !inStay[id]})[0]||fr.filter(function(id){return !inStay[id]})[0]||null}
    var bi=X.bag.indexOf(pick);if(bi>=0)X.bag.splice(bi,1);
    if(pick){live.push({id:pick,start:day});while(live.length>V72.live){var o=live.shift();left[o.id]=day;since[o.id]=at}}
    C.snap.push({live:live,left:left,since:since,pick:pick,day:day})}
  return C.snap[k]};
try{V72C=null}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV334={cfg:V334,j0:v334J0,run:function(k){return v72Run(k)},
  /* the picks from slot a to b, each with its day */
  seq:function(a,b){var o=[];for(var k=a;k<=b;k++){var s=v72Run(k);o.push([s.day,s.pick])}return o}};
