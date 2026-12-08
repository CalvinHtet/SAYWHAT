/* ---------- Cal 2026-12-07: workout history is never lost ----------
   Cal (answering a player's workout suggestion): "Always save the workout data and reps and sets from previous days even if we delete a
   full workout plan or edit it to make it our own".
   Before this, history went three ways:
   1. Trimming (wkTrim, 30_app_b.js): after 35 days a log kept one slim entry a week (date and top weight, no sets or reps), and after
      182 days it was deleted. Now every entry is kept whole, forever. Only if the two logs together pass ~400 KB of the save (years of
      daily training) do entries older than two years shrink to their week's best; nothing is ever deleted.
   2. Hidden history: Personal bests, the graphs and a session's tops show only exercises that still exist (EX). Deleting your own
      activity, or putting a renamed exercise back to its original name, hid everything logged under it. Each logged exercise's name and
      unit are now stored with the log (S.exName), and an exercise that no longer exists comes back as a stand-in under that name: its
      bests, graph and past sessions show again. A stand-in never shows in a plan or in the Swap list. (Anything deleted before this
      version has no stored name and shows as "Past exercise".)
   3. A crash: an open session holding an activity that was deleted. Those leave the open session now; the rest of it stays.
   The graphs gain "1 year" and "All" ranges, so the whole history can be seen. */
var V359CAP=400000,V359OLD=730;
/* 1: keep everything */
function v359Sort(L){return (L||[]).filter(function(x){return x&&typeof x==="object"&&x.d}).map(function(x,i){return [x,i]})
  .sort(function(a,b){return a[0].d<b[0].d?-1:a[0].d>b[0].d?1:a[1]-b[1]}).map(function(p){return p[0]})}
gymKeep=function(L){return v359Sort(L)};
sessKeep=function(L){L=v359Sort(L);try{if(JSON.stringify(S.gymlog||{}).length+JSON.stringify(L).length>V359CAP)L=v359Shrink(L)}catch(e){}return L};
/* the size guard: entries older than two years become their week's best; every week stays, nothing is deleted */
function v359Shrink(sess){var f=WKFULL,k=WKKEEP;WKFULL=V359OLD;WKKEEP=Infinity;
  try{Object.keys(S.gymlog||{}).forEach(function(id){S.gymlog[id]=wkTrim(S.gymlog[id]||[],function(x){return +x.w||0},function(x){return {d:x.d,w:x.w,u:x.u}})});
    sess=wkTrim(sess,function(x){return +x.load||0},function(x){return {d:x.d,plan:x.plan,n:x.n,load:x.load,u:x.u}},function(x){return x.plan})}
  finally{WKFULL=f;WKKEEP=k}return sess}
/* 2: names kept with the log, stand-ins for exercises that are gone */
function v359Sync(){try{cexSync()}catch(e){}try{zxExSync()}catch(e){}try{v36SwSync()}catch(e){}}
function v359Names(){var G=S.gymlog;if(!G||typeof G!=="object")return;if(!S.exName||typeof S.exName!=="object")S.exName={};
  Object.keys(G).forEach(function(id){var E=EX[id];if(!E||E.v359)return;var o=S.exName[id],n=String(E[0]||""),u=exU(id),w=E[4]?1:0;
    if(n&&(!o||o.n!==n||o.u!==u||o.w!==w))S.exName[id]={n:n,u:u,w:w}})}
function v359Ghosts(){var G=S.gymlog;if(!G||typeof G!=="object")return;var N=S.exName||{};
  Object.keys(G).forEach(function(id){if(EX[id]||!Array.isArray(G[id])||!G[id].length)return;var o=N[id]||{},L=G[id],last=L[L.length-1]||{};
    var u=o.u||last.u||"lb",w=o.w!=null?o.w:L.some(function(x){return x&&Array.isArray(x.ws)})?1:0;
    var E=[o.n||"Past exercise","gone",3,"",w?5:0,u,"\u{1F3CB}️"];E.v359=1;EX[id]=E})}
/* a stand-in that comes back for real (a rename made again, the same id) is replaced by the real one at its next sync */
/* 3: an open session never holds a missing or stand-in exercise */
function v359Clean(){var wk=S.wk;if(!wk||!Array.isArray(wk.list))return false;var bad=wk.list.filter(function(id){return !EX[id]||EX[id].v359});if(!bad.length)return false;
  /* sets already tapped today for it are logged under its stored name first (QA 86859f29 LOW: they were dropped with it) */
  bad.forEach(function(id){try{var st=(wk.sets&&wk.sets[id])||[],ns=st.filter(Boolean).length;if(!ns)return;var o=(S.exName||{})[id]||{},ws=st.map(function(x){return typeof x==="number"?x:null});
    if(!S.gymlog)S.gymlog={};S.gymlog[id]=gymKeep((S.gymlog[id]||[]).concat([{d:today(),w:Math.max.apply(null,ws.map(function(x){return x||0})),ws:o.w?ws:null,n:ns,hit:false,u:o.u||"lb"}]))}catch(e){}});
  wk.list=wk.list.filter(function(id){return bad.indexOf(id)<0});
  bad.forEach(function(id){["roles","notes","setsN","sets","w","hit"].forEach(function(k){if(wk[k]&&typeof wk[k]==="object")delete wk[k][id]})});
  if(!wk.list.length)S.wk=null;return true}
function v359All(){v359Ranges();v359Sync();v359Names();v359Ghosts();var r=v359Clean();if(r)v359Ghosts();return r}
var v359Train=trainHtml;trainHtml=function(){try{if(v359All())setTimeout(persist,0)}catch(e){}return v359Train.apply(this,arguments)};
var v359Act=trainAct;trainAct=function(a,b){try{v359Ranges();v359Sync();v359Names()}catch(e){}var r=v359Act.apply(this,arguments);
  try{if(a==="wkcxdel"||a==="wkdone"){v359Ghosts();v359Clean()}}catch(e){}return r};
/* the graphs: two longer ranges, one point a week */
/* WKRANGES is set by 30_app_b.js, which runs after this file: added on first use */
var V359RG=0;function v359Ranges(){if(V359RG||typeof WKRANGES==="undefined"||!WKRANGES)return;V359RG=1;
  WKRANGES.push(["1y","1 year",366,1,"the last year"],["all","All",1e6,1,"all time"]);
  try{var r=sessionStorage.getItem("qbWkRange");if(WKRANGES.some(function(x){return x[0]===r}))WKRG=r}catch(e){}}
htabCss("qb-v359-css",".wkrgt button{white-space:nowrap;padding-left:2px;padding-right:2px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV359={all:v359All,ghosts:v359Ghosts,names:v359Names,clean:v359Clean,shrink:v359Shrink,sort:v359Sort,cap:function(n){if(n)V359CAP=n;return V359CAP},ex:function(id){return id?EX[id]:Object.keys(EX)},drop:function(id){delete EX[id]},ranges:function(){return WKRANGES.map(function(r){return r[0]})}};
