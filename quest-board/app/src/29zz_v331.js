/* ---------- Cal 2026-12-05: reps for every set ----------
   Cal: "For the workout tab, I want to be able to edit how many reps I did for each exercise as well rather than a general 8-10 reps that
   applies to all sets. Under the weight boxes, add a second box for reps and that way we can see how many reps we did on set 1, 2, 3, etc."
   - Under the weight box (on the exercise card and on the guided screen) sits a reps box. Lifts without weight (dips, chin-ups) get the
     reps box alone; timed or distance activities (a unit like min or mi) get none.
   - Tapping a set saves the weight and the reps typed into that set. A done set reads "135 lbs × 8"; a set not done yet shows
     "last 135 lbs × 8" from last time.
   - The reps box starts at what you typed, else the reps of the last set saved today, else that set's reps last time, else empty with
     the plan's range ("8-10") as its hint. Reps are a whole number, 1 to 999; an empty box saves the set without reps, as before.
   - The log keeps each set's reps (rs, next to ws) with the session, so next week's boxes start from them. */
/* who gets a reps box: plan lifts without a unit, unless their range is a time (Plank "45 sec"), and your own or swapped lifts in lb or
   kg; activities counted in reps, minutes or miles already count in their set box (QA FIX 2 and 3, 805c06f9) */
function v331Has(id){var E=EX[id];if(!E)return false;if(E[5])return /^(lb|lbs|kg)$/i.test(String(E[5]));return !/\b(sec|secs|second|seconds|min|mins|minute|minutes|ft|feet|yd|yds|yard|yards|m|meter|meters|metre|metres|km|mi|mile|miles|walk|carry)\b/i.test(String(E[3]||""))}
/* QA 53083e7e: distance targets (Farmer Carry "120 ft walk") count like timed ones: no reps box, hit when every set is done (29zz_v342.js) */
function v331Num(v){var n=parseInt(String(v==null?"":v).replace(/[^0-9]/g,""),10);return n>0&&n<1000?n:null}
function v331LastR(id,n){try{var l=lastLog(id);return l&&l.rs&&l.rs[n]>0?l.rs[n]:null}catch(e){return null}}
function v331Next(id){var wk=S.wk;if(!wk)return "";if(wk.rv&&wk.rv[id]!=null&&wk.rv[id]!=="")return wk.rv[id];
  var R=(wk.r&&wk.r[id])||[],k;for(k=R.length-1;k>=0;k--)if(R[k]>0)return R[k];
  var sets=wk.sets[id]||[],n=0;while(n<sets.length&&sets[n])n++;var l=v331LastR(id,n);if(l)return l;
  try{var L=lastLog(id),rs=(L&&L.rs)||[];for(k=rs.length-1;k>=0;k--)if(rs[k]>0)return rs[k]}catch(e){}return ""}
function v331Box(id,cls){var E=EX[id],v=v331Next(id);
  return '<label class="kgw v331r"><input class="'+cls+'" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" enterkeyhint="done" data-ex="'+id+'" value="'+esc(v)+'" style="width:'+kgW(v||E[3])+'" placeholder="'+esc(E[3])+'" aria-label="'+esc(E[0])+' reps for the next set"><span>reps</span></label>'}
/* the box under the weight box: weight and reps stand in one column at the start of the row */
function v331Put(h,id,cls){if(!v331Has(id)||h.indexOf('class="'+cls+'"')>=0)return h;
  var re=/<label class="kgw">[\s\S]*?<\/label>/,m=h.match(re),box=v331Box(id,cls);
  if(m)return h.replace(re,'<div class="v331col">'+m[0]+box+'</div>');
  return h.replace('<div class="setb">','<div class="v331col">'+box+'</div><div class="setb">')}
var v331Card=exCard;exCard=function(id){return v331Put(v331Card.apply(this,arguments),id,"rp")};
var v331Coach=coachExHtml;coachExHtml=function(id){return v331Put(v331Coach.apply(this,arguments),id,"crp")};
/* the set buttons: "× 8" on a done set, "last ... × 8" on one to do */
var v331Sets=setBoxes;setBoxes=function(id,act){var h=v331Sets.apply(this,arguments);if(!v331Has(id))return h;
  try{var R=(S.wk.r&&S.wk.r[id])||[],sets=S.wk.sets[id]||[],i=-1;
    h=h.replace(/<button class="sb[^"]*"[^>]*>[\s\S]*?<\/button>/g,function(b){i++;var n=i;
      if(sets[n]){var r=R[n];return r?b.replace(/<\/button>$/,'<small class="v331x">&times; '+r+'</small></button>'):b}
      var lr=v331LastR(id,n);if(!lr)return b;
      if(/<small>last [^<]*<\/small>/.test(b))return b.replace(/(<small>last [^<]*)(<\/small>)/,'$1 &times; '+lr+'$2');
      return b.replace(/<\/button>$/,'<small>last &times; '+lr+'</small></button>')})}catch(e){}return h};
/* tapping a set saves the reps in its box */
function v331Input(id){var root=(typeof CSCR!=="undefined"&&CSCR&&CSCR.isConnected)?CSCR:document;
  return root.querySelector('.crp[data-ex="'+id+'"]')||root.querySelector('.rp[data-ex="'+id+'"]')||document.querySelector('.rp[data-ex="'+id+'"]')}
var v331Tap=wkSetTap;wkSetTap=function(id,n,val){var wk=S.wk,inp=v331Has(id)?v331Input(id):null,rv=inp?inp.value:null,r=v331Tap.apply(this,arguments);
  try{if(wk&&v331Has(id)){if(!wk.r||typeof wk.r!=="object")wk.r={};var R=wk.r[id]=wk.r[id]||[];
      if(wk.sets[id]&&wk.sets[id][n]){R[n]=v331Num(rv);if(wk.rv)delete wk.rv[id]}else R[n]=null}}catch(e){}return r};
/* what you type stays in the box through a redraw */
document.addEventListener("input",function(e){var t=e.target;if(!t||!t.classList||!(t.classList.contains("rp")||t.classList.contains("crp"))||!S.wk)return;
  if(!S.wk.rv||typeof S.wk.rv!=="object")S.wk.rv={};S.wk.rv[t.dataset.ex]=String(t.value).replace(/[^0-9]/g,"").slice(0,3);t.style.width=kgW(t.value||t.placeholder)},true);
/* the log: each set's reps beside its weight */
var v331Train=trainAct;trainAct=function(a){if(a!=="wkdone"||!S.wk)return v331Train.apply(this,arguments);
  var R=S.wk.r||{},before={};try{Object.keys(R).forEach(function(id){var L=(S.gymlog&&S.gymlog[id])||[];before[id]=L[L.length-1]||null})}catch(e){}
  var out=v331Train.apply(this,arguments);
  try{Object.keys(R).forEach(function(id){var L=(S.gymlog&&S.gymlog[id])||[],x=L[L.length-1];if(!x||x===before[id]||!R[id].some(function(v){return v>0}))return;
      var NS=(x.ws&&x.ws.length)||R[id].length,rs=[];for(var i=0;i<NS;i++)rs.push(R[id][i]>0?R[id][i]:null);x.rs=rs});persist()}catch(e){}return out};
/* trimming old log entries keeps reps on the ones it keeps whole (gymKeep slims only weeks-old entries to date and top weight) */
htabCss("qb-v331-css",".v331col{display:flex;flex-direction:column;align-items:flex-start;gap:6px;flex:0 0 auto}"
  +".v331col .kgw{margin:0}.sb .v331x{display:block;font-size:11px;opacity:.85;line-height:1.1}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV331={next:v331Next,lastR:v331LastR,num:v331Num,has:v331Has};
