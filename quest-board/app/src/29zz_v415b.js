/* ---------- Cal 2026-12-15 (via APPROVALS): fewer kinds of reward, part 2 (docs/specs/2026-12-15_SPEC_rewards.md) ----------
   Runs only while V415.on (29zz_v415.js). On top of part 1:
   - Scratch cards become Reward Boxes. Today's card, once 3 tasks are done (and the Scratch card area is open), is rolled at once
     with the same odds (scRoll, SCODDS) and put in a box; banked free cards (S.v288sc, levels ~31/52/76) each become a box. A golden
     mascot's clothing piece is picked when the box is opened (scGoldPiece), so it is never one you bought meanwhile. A card already
     half scratched is paid as before (scPay). The scratch screen, its Board row and its header button go away.
   - Stat points come with levels: every level-up gives +1 to the stat furthest below its cap (caps unchanged); Training, the hidden
     chest (part 1) and level crates stop giving points (a crate gives a box of coins instead). Points already earned stay.
   - Streak freezes are called Streak Shields (same count, slots and recharge; words only).
   - Reward Boxes is also in the header menu. Old saves convert once (S.rbox.v 2) and get a letter. */
var V415BX=[];
function v415bRoll(){var o=scRoll(),B=o.map(scBase),m=B[0]===B[1]&&B[1]===B[2];
  return {o:o,c:m?SCPRIZE[B[0]]:B.reduce(function(a,q){return a+SCVAL[q]},0),g:o.filter(function(q){return q==="g"}).length}}
function v415bBox(t){var r=v415bRoll();S.earnedC=(S.earnedC||0)+r.c;var b=rbAdd("sc",t,r.c);if(b&&r.g)b.g=r.g;return b}
/* today's card */
function v415bDaily(){var c=scState();if(c.done||scTasks()<SCNEED||!zxOpen("wheel"))return false;
  if(c.out&&(c.pick||[]).length){var c0=S.coins;scPay(c);var got=S.coins-c0;/* half scratched: paid as before (QA fdbd98a7 NIT: with a line, so the coins do not just appear) */
    try{setTimeout(function(){pop("+"+got.toLocaleString("en-US")+" coins: the scratch card you started")},900)}catch(e){}return true}
  var b=v415bBox("Daily card");c.done=1;c.rb=b?b.id:1;c.res="In a Reward Box";S.wheel=today();S.wheelRes=c.res;S.wheelAt=Date.now();
  try{setTimeout(function(){pop("+1 Reward Box: today’s card")},900)}catch(e){}return true}
/* banked free cards */
function v415bBank(){var n=0;while(S.v288sc>0){S.v288sc--;v415bBox("Free card");n++}return n}
/* stat points with levels */
var V415SK=["agi","vit","str","int"];
function v415bCap(k){try{return Math.round(ECON[k+"Max"]/ECON[k])}catch(e){return 0}}
function v415bSp(){var R=rbState(),lv=effLvl(),sp=stats4();if(typeof R.lv!=="number"){R.lv=lv;R.sp={};return false}if(lv<=R.lv)return false;R.sp=R.sp||{};
  for(var L=R.lv+1;L<=lv;L++){var best=null,gap=0;V415SK.forEach(function(k){var g=v415bCap(k)-(sp[k]||0);if(g>gap){gap=g;best=k}});if(best){sp[best]=(sp[best]||0)+1;R.sp[L]=best}}
  R.lv=lv;Object.keys(R.sp).forEach(function(k){if(+k<lv-40)delete R.sp[k]});return true}
/* the tick: before every render and every level-up window */
function v415bTick(){try{if(!rbOn())return;var R=rbState(),ch=0;
    if((R.v||1)<2){R.v=2;R.conv=today();ch=1}
    if(v415bBank())ch=1;if(v415bDaily())ch=1;if(v415bSp())ch=1;if(ch)persist()}catch(e){}}
var v415bRender=render;render=function(){v415bTick();try{if(rbOn()&&view==="wheel")view="board"}catch(e){}var r=v415bRender.apply(this,arguments);try{if(rbOn())v415bWords(document.getElementById("app"))}catch(e){}return r};
var v415bLvUp=levelUp;levelUp=function(){v415bTick();return v415bLvUp.apply(this,arguments)};
var v415bV288=v288Tick;v288Tick=function(){var r=v415bV288.apply(this,arguments);try{if(rbOn()&&v415bBank())persist()}catch(e){}return r};
/* the level-up window's lines */
var v415bLine=v288Line;v288Line=function(L){var t=v415bLine.apply(this,arguments);if(!rbOn()||!t)return t;
  if(/scratch card/i.test(t))return "A Reward Box (free card)";if(/^Level chest/.test(t))return "A Reward Box (level chest)";return t};
var v415bUn=v79Unlocks;v79Unlocks=function(from,lv){var out=v415bUn.apply(this,arguments);if(!rbOn())return out;
  try{out=out.map(function(t){return typeof t==="string"&&/scratch card/i.test(t)?"A Reward Box every day you finish 3 tasks":t});
    var R=rbState(),sp=R.sp||{};for(var L=from+1;L<=lv;L++)if(sp[L])out.push("+1 "+STATN[sp[L]]+": "+STATD[sp[L]])}catch(e){}return out};
/* no scratch screen, Board row or header button */
var v415bSpin=zxSpin;zxSpin=function(){return rbOn()?"":v415bSpin.apply(this,arguments)};
if(typeof v56Btn==="function"){var v415bScBtn=v56Btn;v56Btn=function(){return rbOn()?"":v415bScBtn.apply(this,arguments)}}
/* Training and crates stop giving stat points */
var V415NOSP=0;
var v415bTrained=econTrained;econTrained=function(){if(!rbOn())return v415bTrained.apply(this,arguments);var sp=stats4(),o=JSON.stringify(sp),r=v415bTrained.apply(this,arguments);
  try{var a=JSON.parse(o);Object.keys(a).forEach(function(k){sp[k]=a[k]});V415NOSP=Date.now()+5000}catch(e){}return r};
var v415bPop=pop;pop=function(m){if(rbOn()&&typeof m==="string"){if(V415NOSP>Date.now()&&/^\+1 (STR|AGI|VIT|INT): /.test(m))return;m=v415bW(m)}return v415bPop.apply(this,arguments.length>1?[m].concat([].slice.call(arguments,1)):[m])};
var v415bCrate=lvCrate;lvCrate=function(L){if(!rbOn())return v415bCrate.apply(this,arguments);var sp=stats4(),o=JSON.stringify(sp),r=v415bCrate.apply(this,arguments);
  try{if(JSON.stringify(sp)!==o){var a=JSON.parse(o);Object.keys(a).forEach(function(k){sp[k]=a[k]});var c=econScaled((typeof ECON!=="undefined"&&ECON.chestNone)||300);S.earnedC=(S.earnedC||0)+c;
      rbAdd("crate","Level "+(L||effLvl()),c);persist();if(typeof r==="string")r=r.replace(/\+1 (STR|AGI|VIT|INT)$/,"a Reward Box")}}catch(e){}return r};
/* a golden mascot's piece, picked when its box is opened */
var v415bOpen=rbOpen;rbOpen=function(id){var o=v415bOpen.apply(this,arguments);
  try{if(o&&o.g){var g=scGoldPiece(o.g);if(g){var it=g.it;S.owned[it[0]]=true;o.it=it[0];V415BX.push(SCGOLD[o.g][1]+": "+it[2]+(hasRoom("closet")?" (in your Closet)":" (saved for later)"));persist()}}}catch(e){}return o};
var v415bHtml=rbHtml;rbHtml=function(open){var h=v415bHtml.apply(this,arguments);if(open&&V415BX.length){var x=V415BX.map(function(t){return '<p class="rbx">+ '+esc(t)+'</p>'}).join("");V415BX=[];h=h.replace('<p class="note">',x+'<p class="note">')}else if(!open)V415BX=[];return h};
/* Streak Shield: the words */
function v415bW(s){if(typeof s!=="string"||!/reeze/.test(s))return s;
  return s.replace(/\b[Ss]treak freezes\b/g,"Streak Shields").replace(/\b[Ss]treak freeze\b/g,"Streak Shield")
    .replace(/\bfreeze slots\b/g,"Shield slots").replace(/\bfreeze slot\b/g,"Shield slot").replace(/\+1 freeze\b/g,"+1 Streak Shield").replace(/>Freezes</g,">Shields<")
    .replace(/\bA freeze is used\b/g,"A Shield is used").replace(/\bA used freeze\b/g,"A used Shield").replace(/\ba freeze is used\b/g,"a Shield is used")
    .replace(/^Freezes$/,"Shields")}
function v415bWords(root){if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];while((n=w.nextNode()))if(/reeze/.test(n.nodeValue))L.push(n);
  L.forEach(function(t){var v=v415bW(t.nodeValue);if(v!==t.nodeValue)t.nodeValue=v})}
var v415bModal=modal;modal=function(h){if(rbOn()&&typeof h==="string")h=v415bW(h);return v415bModal.apply(this,[h].concat([].slice.call(arguments,1)))};
/* tours: the freeze tour's text is a getter, so the words are changed where a step is drawn */
var v415bTour=tourDraw;tourDraw=function(){var r=v415bTour.apply(this,arguments);try{if(rbOn())v415bWords(document.getElementById("qbtour"))}catch(e){}return r};
/* the header menu: Reward Boxes */
(function(){var hb=document.createElement("button");hb.type="button";hb.hidden=true;hb.className="v415menu";hb.setAttribute("data-rb","menu");
  var add=function(){if(!hb.parentNode&&document.body)document.body.appendChild(hb)};add();document.addEventListener("DOMContentLoaded",add);
  hb.addEventListener("click",function(e){e.stopPropagation();setTimeout(function(){rbWin()},0)})})();
/* the row stays in V407ROWS while boxes are on (the menu's click handler looks the row up there) */
var v415bMenu=v407Open;v407Open=function(b){var i=-1;V407ROWS.forEach(function(r,k){if(r[0]==="rb")i=k});if(rbOn()&&i<0)V407ROWS.splice(1,0,["rb","button.v415menu","Reward Boxes"]);else if(!rbOn()&&i>=0)V407ROWS.splice(i,1);
  try{return v415bMenu.apply(this,arguments)}finally{
    try{var row=document.querySelector('#v407menu [data-v407row="rb"]');if(row){var sv=row.querySelector("svg");if(sv)sv.outerHTML=V415BOX.replace('class="rbic"','class="rbic" width="20" height="20"');
        var n=rbState().list.length;if(n){var t=document.createElement("i");t.className="v407n";t.textContent=n;row.appendChild(t)}}}catch(e){}}};
/* the letter for saves that were there before the switch */
var V415LETTER={id:"rbox415",from:"Cal",d:"",subj:"Reward Boxes",coins:0,body:'<ul class="wl">'
  +'<li>Surprise rewards now come as Reward Boxes: Daily Quest chests, streak chests, lucky finds, level chests and the daily card. The same coins are inside. Open them from the top of your Board or the menu.</li>'
  +'<li>Your saved scratch cards are Reward Boxes now, waiting for you. A card you had started was paid out.</li>'
  +'<li>Streak freezes are now called Streak Shields. You keep every one.</li>'
  +'<li>Each level-up now gives +1 to a stat, the one furthest from its cap first. Training no longer gives stat points; the ones you have stay.</li>'
  +'<li>Crawl rewards stay in the Crawls tab, as before.</li></ul>'};
INBOXGEN.push(function(){try{if(!rbOn())return [];var R=rbState();if(!R.conv)return [];var I=ibState(),join=I.at.welcome||today();return join<R.conv?[Object.assign({},V415LETTER,{d:R.conv})]:[]}catch(e){return []}});
htabCss("qb-v415b-css","@media (max-width:360px){.rbrow b{font-size:14.5px;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rbrow{gap:10px;padding:10px}.rbrow .rbic{width:34px;height:34px}}"+".rbwin .rbx{margin:2px 0 6px;font-weight:600;color:#f6dc8e}#v407menu [data-v407row=\"rb\"] .rbic{width:20px;height:20px;flex:none}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV415b={tick:v415bTick,cap:v415bCap,words:v415bW,letter:V415LETTER};
