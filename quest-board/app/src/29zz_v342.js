/* ---------- Cal 2026-12-06: a smaller exercise row ----------
   Cal: "Remove 'hit the top of the rep range etc etc' It's on every card and is redundant. Make the lbs and rep box smaller and on the same
   line as the green boxes. Remove 'last: 75 lbs on etc' text. Just put the last weight I did inside the non checked boxes. And then when I
   click it, it turns green and overwrites box with today's weight. This is just to conserve more space"
   On the exercise card and on the guided screen:
   - no "Hit the top of the rep range on every set" button and no "Last: 75 lbs on 12/01. Same weight..." line;
   - the weight and reps boxes are small (the number with its unit under it) and stand on the set boxes' row;
   - a set not done shows last time's weight for that set (and "× reps") dimmed; with no history it shows its number. Tapping it saves the
     weight and reps in the boxes, as before, and the box turns green with them.
   With the button gone, a set counts as "hit" when every set was done with reps at or above the top of the range (8-10: 10); exercises
   with no reps box (Plank, timed work) count as hit when every set is done. The log's hit flag is all that used it. */
function v342Top(id){var m=String((EX[id]||[])[3]||"").match(/(\d+)(?!.*\d)/);return m?+m[1]:0}
function v342Hit(id){var wk=S.wk,E=EX[id];if(!wk||!E)return false;var NS=(wk.setsN&&wk.setsN[id])||E[2],st=wk.sets[id]||[],i;
  for(i=0;i<NS;i++)if(!st[i])return false;
  if(typeof v331Has==="function"&&v331Has(id)){var R=(wk.r&&wk.r[id])||[],top=v342Top(id);if(!top)return false;for(i=0;i<NS;i++)if(!(R[i]>=top))return false}
  return true}
function v342W(v){return Math.max(2,String(v==null?"":v).length)+.6+"ch"}
function v342Row(h,id){try{
  var ln='<div class="note">'+esc(exSuggest(id).line)+'</div>';h=h.replace(ln,"");
  h=h.replace(/<button class="hitb[^"]*"[^>]*>[\s\S]*?<\/button>/,"");
  h=h.replace(/<div class="v331col">((?:<label[\s\S]*?<\/label>)+)<\/div>/,"$1");
  h=h.replace('<div class="exrow">','<div class="exrow v342">');
  /* the boxes as wide as their number (or the reps hint) */
  h=h.replace(/(<label class="kgw[^"]*"><input [^>]*?value=")([^"]*)("[^>]*?style="width:)[^"]*("[^>]*?placeholder=")([^"]*)"/g,function(m,a,v,b,c,ph){return a+v+b+v342W(v||ph)+c+ph+'"'})}catch(e){}return h}
var v342Card=exCard;exCard=function(id){return v342Row(v342Card.apply(this,arguments),id)};
var v342Coach=coachExHtml;coachExHtml=function(id){return v342Row(v342Coach.apply(this,arguments),id)};
/* the set boxes: today's weight (green) or last time's (dimmed), reps under it; no units, the weight box carries them */
function v342N(w){var s=fmtW(w);return '<b'+(s.length>=5?' class="v342s"':'')+'>'+s+'</b>'}
var v342Sets=setBoxes;setBoxes=function(id,act){var h=v342Sets.apply(this,arguments);
  try{var E=EX[id],wk=S.wk,sets=wk.sets[id]||[],R=(wk.r&&wk.r[id])||[],reps=typeof v331Has==="function"&&v331Has(id);
    /* the row's markup stays '<div class="setb">': 29zz_v331.js puts a bodyweight lift's reps box before it (QA 50a16f94) */
    h=h.replace(/(<button class="sb[^"]*"[^>]*data-n="(\d+)"[^>]*>)[\s\S]*?<\/button>/g,function(m,open,ns){var n=+ns,v=sets[n],in_;
      if(v){var r=reps&&R[n]>0?R[n]:null;in_=(E[4]&&typeof v==="number"?v342N(v):'<b>&#10003;</b>')+(r?'<small>&times; '+r+'</small>':'')}
      else{var lw=E[4]?lastSetW(id,n):null,lr=reps&&typeof v331LastR==="function"?v331LastR(id,n):null;
        in_=lw!=null?v342N(lw)+(lr?'<small>&times; '+lr+'</small>':''):lr?'<b>&times; '+lr+'</b>':'<small>set</small><b>'+(n+1)+'</b>';
        open=open.replace('class="sb','class="sb v342l')}
      return open+in_+'</button>'})}catch(e){}return h};
/* the log's hit flag now comes from the reps */
var v342Train=trainAct;trainAct=function(a){if(a==="wkdone"&&S.wk){try{if(!S.wk.hit||typeof S.wk.hit!=="object")S.wk.hit={};
    wkList().forEach(function(id){if(EX[id]&&!EX[id][5])S.wk.hit[id]=v342Hit(id)})}catch(e){}}
  return v342Train.apply(this,arguments)};
/* typing keeps the box as wide as its number (runs after the older width handlers) */
document.addEventListener("input",function(e){var t=e.target;if(!t||!t.classList||!t.closest||!t.closest(".v342"))return;
  if(t.classList.contains("kg")||t.classList.contains("ckg")||t.classList.contains("rp")||t.classList.contains("crp"))t.style.width=v342W(t.value||t.placeholder)});
htabCss("qb-v342-css",".exrow.v342{flex-wrap:nowrap;gap:5px;align-items:stretch}"
  +".v342 .kgw{flex:none;flex-direction:column;justify-content:center;align-items:center;gap:0;padding:2px 5px;min-height:44px;margin:0}"
  +".v342 .kgw input{min-width:2.6ch;max-width:6.6ch;font-size:15px;text-align:center;padding:0}"
  +".v342 .kgw span{font-size:9px;line-height:1.1}"
  +".v342 .setb{flex:1 1 auto;min-width:0;gap:4px}"
  +".v342 .setb .sb{padding:0 2px;min-width:0;gap:0}.v342 .setb .sb b{font-size:14px}.v342 .setb .sb b.v342s{font-size:11px}.v342 .setb .sb small{font-size:10px;line-height:1.1}"
  +".v342 .setb .sb.v342l{color:var(--muted)}.v342 .setb .sb.v342l b{font-weight:500;opacity:.8}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV342={hit:v342Hit,top:v342Top};
