/* ---------- Cal 2026-11-30: custom challenges ----------
   "The challenge tab needs to be reworked. No one is using the productivity or gym challenges. Let's simplify this and make it so we can
   choose our own challenge, duration, and what we are wagering, rather than a preset challenge."
   - "Challenge someone" now asks for: who, the challenge in your own words, how long (1, 3, 7, 14 or 30 days), and the wager: coins
     (both put in the same amount; the winner takes the pot) or anything you type ("loser buys dinner", "$20").
   - They have a day to accept. Any time after it starts, each player says who won (you, them, or a draw). When both say the same, it
     settles: coins go to the winner (a draw gives both stakes back); a typed wager says who owes what. If you disagree, the card says so
     and either can change their answer. With no agreement 7 days after the end, each stake goes back.
   - The challenge text and a typed wager live in the pair's private doc (duelq/<writer>~<other>~<id>, firestore.rules: read by those two
     only), never in the duel doc everyone can read. The duel doc holds only the plain facts under new keys (cout, cans, cres), so older
     versions never read a custom challenge as a quest-XP one.
   - The preset challenges and Gym Pacts can no longer be started; any still running finish as before (29w_duel.js). The Gym Challenge
     bounty is no longer offered. */
var CDL={days:[1,3,7,14,30],ask:24*36e5,settle:7*864e5,maxOut:3,txt:{},f:{to:"",days:7,wt:"c",stake:250,what:"",life:""},maxTxt:140,maxLife:80};
function cdlTxtId(a,b,cid){return a+"~"+b+"~"+cid}
function cdlAll(){var out=[],me=MYUID,now=Date.now();if(!me)return out;
  Object.keys(DL.docs||{}).forEach(function(from){var d=DL.docs[from]||{},o=d.cout||{};
    Object.keys(o).forEach(function(cid){var c=o[cid];if(!c||!c.to||(from!==me&&c.to!==me))return;var td=DL.docs[c.to]||{};
      var ch={cid:cid,from:from,to:c.to,stake:Math.max(0,Math.min(DL.maxCoins,Math.round(+c.stake||0))),life:!!c.life,days:CDL.days.indexOf(+c.days)>=0?+c.days:7,t:+c.t||0,cancel:!!c.cancel,
        ans:(td.cans||{})[cid]||null,resF:(d.cres||{})[cid]||null,resT:(td.cres||{})[cid]||null};
      ch.me=from===me?"from":"to";ch.other=ch.me==="from"?c.to:from;ch.otherName=ch.me==="from"?(td.name||c.toName||"Someone"):(d.name||"Someone");
      ch.mine=ch.me==="from"?ch.resF:ch.resT;ch.theirs=ch.me==="from"?ch.resT:ch.resF;
      if(ch.cancel)ch.st="cancel";else if(!ch.ans)ch.st=now<ch.t+CDL.ask?"ask":"expired";else if(!ch.ans.acc)ch.st="declined";
      else{ch.start=+ch.ans.t||ch.t;ch.end=ch.start+ch.days*864e5;ch.st=now<ch.end?"live":"over"}
      var tx=CDL.txt[cdlTxtId(from,c.to,cid)];ch.what=tx&&tx.ct||"";ch.lifeTxt=tx&&tx.lt||"";
      out.push(ch)})});
  return out.sort(function(a,b){return b.t-a.t})}
/* the agreed result, or null */
function cdlAgreed(c){var a=c.mine&&c.mine.w,b=c.theirs&&c.theirs.w;if(!a||!b)return null;return a===b?a:null}
/* this player's doc, keeping the new maps and dropping entries over 60 days old */
function cdlWrite(mut){return dlWrite(function(d){["cout","cans","cres"].forEach(function(k){if(!d[k]||typeof d[k]!=="object")d[k]={}});mut(d);
  var old=Date.now()-60*864e5;["cout","cans","cres"].forEach(function(f){Object.keys(d[f]).forEach(function(k){if(!(d[f][k]&&d[f][k].t>=old))delete d[f][k]})})})}
/* the private text: written by the sender, read by both */
function cdlLoadTxt(){if(!db||!MYUID)return;cdlAll().forEach(function(c){var id=cdlTxtId(c.from,c.to,c.cid),x=CDL.txt[id];if(x&&(x.ct||now0()-x.at<60000))return;
    CDL.txt[id]={at:Date.now()};try{db.doc("duelq/"+id).get().then(function(sn){var d=sn&&sn.exists?sn.data():null;if(d&&d.ct){CDL.txt[id]={ct:String(d.ct).slice(0,CDL.maxTxt),lt:String(d.lt||"").slice(0,CDL.maxLife),at:Date.now()};dlPaint()}}).catch(function(){})}catch(e){}})}
function now0(){return Date.now()}
function cdlEach(c){return c.life?(c.lifeTxt?esc(c.lifeTxt):"a wager you set"):dlFmt(c.stake)+" coins each"}
function cdlWhat(c){return c.what?'&ldquo;'+esc(c.what)+'&rdquo;':'a challenge'}

/* ---- settling: once both say the same winner (or 7 days after the end with no agreement) ---- */
function cdlTick(){if(!dlOn()||!DL.t)return;var st=dlSt(),now=Date.now(),paid=0,msgs=[];
  cdlAll().forEach(function(c){if(st.done[c.cid])return;var held=+st.held[c.cid]||0,r=null;
    if(c.st==="cancel"||c.st==="expired"||c.st==="declined"){if(c.me==="to"&&!held){st.done[c.cid]={r:"none",t:now};return}r={r:"back",c:held,why:c.st}}
    else if(c.st==="live"||c.st==="over"){var w=cdlAgreed(c);
      if(w)r=w==="draw"?{r:"tie",c:held}:w===MYUID?{r:"won",c:held?2*c.stake:0}:{r:"lost",c:0};
      else if(c.st==="over"&&now>c.end+CDL.settle)r={r:"back",c:held,why:"noagree"}}
    if(!r)return;r.name=c.otherName;r.kind="c";r.stake=c.stake;r.life=c.life?(c.lifeTxt||"the wager"):"";r.what=c.what;r.t=now;st.done[c.cid]=r;delete st.held[c.cid];
    if(r.c){S.coins+=r.c;paid+=r.c;if(r.r==="won")S.earnedC+=c.stake}
    msgs.push(cdlLine(r,0))});
  if(msgs.length){persist();render();msgs.forEach(function(m,i){setTimeout(function(){pop(m)},i*1900)})}}
function cdlLine(r,h){var nm=h?'<b>'+esc(r.name)+'</b>':r.name,lf=r.life?(h?esc(r.life):r.life):"";
  if(r.r==="won")return lf?"You won the challenge with "+nm+". They owe you: "+lf:"You won the challenge with "+nm+": +"+dlFmt(r.c)+" coins";
  if(r.r==="lost")return lf?nm+" won the challenge. You owe them: "+lf:nm+" won the challenge";
  if(r.r==="tie")return "A draw with "+nm+(lf?". Nobody owes anything":": your "+dlFmt(r.c)+" coins are back");
  return "Challenge with "+nm+" "+(r.why==="cancel"?"cancelled":r.why==="declined"?"declined":r.why==="noagree"?"ended with no agreed winner":"not answered")+(r.c?": "+dlFmt(r.c)+" coins back":"")}

/* ---- actions ---- */
function cdlStake(f){if(f.wt==="l"){var t=String(f.life||"").trim();return t?[0,t.slice(0,CDL.maxLife)]:null}var n=Math.floor(+f.stake||0);return n>=1&&n<=DL.maxCoins&&n<=S.coins?[n,""]:null}
function cdlReady(f){return !!(f.to&&String(f.what||"").trim()&&cdlStake(f))}
async function cdlSend(){var f=CDL.f,w=(SOC.worlds||[]).filter(function(x){return x.id===f.to})[0],st=dlSt(),ch=cdlAll(),what=String(f.what||"").trim().slice(0,CDL.maxTxt);
  if(!w){pop("Pick who to challenge");return}if(!what){pop("Write the challenge");return}
  var sk=cdlStake(f);if(!sk){pop(f.wt==="l"?"Write what you are wagering":"Enter a stake of 1 to "+dlFmt(S.coins)+" coins");return}
  if(CDL.days.indexOf(f.days)<0)return;
  if(ch.filter(function(c){return c.me==="from"&&c.st==="ask"}).length>=CDL.maxOut){pop("Three challenges are already waiting for an answer");return}
  var cid=dlCid(),n=sk[0],tid=cdlTxtId(MYUID,w.id,cid);S.coins-=n;if(n)st.held[cid]=n;persist();render();closeModals();
  try{await db.doc("duelq/"+tid).set({ct:what,lt:sk[1]});CDL.txt[tid]={ct:what,lt:sk[1],at:Date.now()};
    await cdlWrite(function(d){var o={to:w.id,toName:w.name,stake:n,days:f.days,t:Date.now()};if(f.wt==="l")o.life=1;d.cout[cid]=o});
    CDL.f.what="";CDL.f.life="";pop("Challenge sent to "+w.name)}
  catch(e){delete st.held[cid];S.coins+=n;persist();render();pop("Could not send ("+((e&&e.code)||"error")+")."+(n?" Your coins are back.":""))}
  dlPaint()}
function cdlFind(cid){return cdlAll().filter(function(c){return c.cid===cid})[0]||null}
async function cdlAccept(cid){var c=cdlFind(cid),st=dlSt();if(!c||c.me!=="to"||c.st!=="ask"||st.held[cid])return;
  if(S.coins<c.stake){pop("You need "+dlFmt(c.stake)+" coins to accept");return}
  S.coins-=c.stake;if(c.stake)st.held[cid]=c.stake;persist();render();
  try{await cdlWrite(function(d){d.cans[cid]={acc:true,t:Date.now()}});pop("Challenge on. "+dlLeft(c.days*864e5)+" to go.")}
  catch(e){delete st.held[cid];S.coins+=c.stake;persist();render();pop("Could not accept ("+((e&&e.code)||"error")+"). Your coins are back.")}
  dlPaint()}
async function cdlDecline(cid){var c=cdlFind(cid);if(!c||c.me!=="to"||c.st!=="ask")return;
  try{await cdlWrite(function(d){d.cans[cid]={acc:false,t:Date.now()}})}catch(e){pop("Could not answer ("+((e&&e.code)||"error")+")")}cdlTick();dlPaint()}
async function cdlCancel(cid){var c=cdlFind(cid);if(!c||c.me!=="from"||c.st!=="ask")return;
  try{await cdlWrite(function(d){if(d.cout[cid])d.cout[cid].cancel=Date.now()})}catch(e){pop("Could not cancel ("+((e&&e.code)||"error")+")")}cdlTick();dlPaint()}
async function cdlResult(cid,who){var c=cdlFind(cid);if(!c||(c.st!=="live"&&c.st!=="over")||dlSt().done[cid])return;var w=who==="me"?MYUID:who==="them"?c.other:"draw";
  try{await cdlWrite(function(d){d.cres[cid]={w:w,t:Date.now()}})}catch(e){pop("Could not save ("+((e&&e.code)||"error")+")");return}
  cdlTick();dlPaint()}

/* ---- drawing ---- */
function cdlItem(c){var h='<div class="dli cdli">',what=cdlWhat(c),pot=c.life?'Wager: '+cdlEach(c):'Pot '+dlFmt(2*c.stake)+' coins';
  if(c.st==="ask"&&c.me==="to")h+='<p><b>'+esc(c.otherName)+'</b> challenges you: '+what+' for '+c.days+' day'+(c.days>1?'s':'')+'.</p><p class="note">'+(c.life?'Wager: '+cdlEach(c)+'. The app keeps the result; you settle it yourselves.':'You each put in '+dlFmt(c.stake)+' coins. The winner takes '+dlFmt(2*c.stake)+'.')+'</p>'
    +'<div class="dlgo"><button class="btn sm" data-cdl="acc" data-c="'+esc(c.cid)+'"'+(S.coins<c.stake?' disabled':'')+'>'+(c.stake?'Accept, put in '+dlFmt(c.stake):'Accept')+'</button><button class="btn ghost sm" data-cdl="dec" data-c="'+esc(c.cid)+'">Decline</button></div>'
    +'<small class="note">'+(S.coins<c.stake?'You need '+dlFmt(c.stake)+' coins. ':'')+dlLeft(c.t+CDL.ask-Date.now())+' left to answer.</small>';
  else if(c.st==="ask")h+='<p>Waiting for <b>'+esc(c.otherName)+'</b> to accept: '+what+', '+c.days+' day'+(c.days>1?'s':'')+'.</p><div class="dlgo"><button class="btn ghost sm" data-cdl="can" data-c="'+esc(c.cid)+'">Cancel</button></div><small class="note">'+(c.stake?'Your '+dlFmt(c.stake)+' coins are in the pot. ':'')+dlLeft(c.t+CDL.ask-Date.now())+' left to accept.</small>';
  else{var my=c.mine&&c.mine.w,th=c.theirs&&c.theirs.w,lab=function(w){return w==="draw"?"a draw":w===MYUID?"you won":"they won"},thLab=function(w){return w==="draw"?"a draw":w===MYUID?"you won":esc(c.otherName)+" won"};
    h+='<p>'+(c.st==="live"?'':'<b>Time is up.</b> ')+'Against <b>'+esc(c.otherName)+'</b>: '+what+'</p><p class="note">'+pot+' &middot; '+(c.st==="live"?dlLeft(c.end-Date.now())+' left':'ended')+'</p>';
    h+='<h4 class="label">Who won?</h4><div class="dlseg cdlres" role="radiogroup">'+[["me","I won"],["them",esc(c.otherName)+" won"],["draw","Draw"]].map(function(o){var w=o[0]==="me"?MYUID:o[0]==="them"?c.other:"draw",on=my===w;
      return '<button type="button" role="radio" aria-checked="'+on+'" class="'+(on?'on':'')+'" data-cdl="res" data-w="'+o[0]+'" data-c="'+esc(c.cid)+'">'+o[1]+'</button>'}).join("")+'</div>';
    h+='<small class="note">'+(my&&th&&my!==th?'You don\'t agree: you say '+lab(my)+', '+esc(c.otherName)+' says '+thLab(th)+'. Talk it out; either of you can change your answer.':my&&!th?'Waiting for '+esc(c.otherName)+' to say who won.':!my&&th?esc(c.otherName)+' says '+thLab(th)+'. Your answer settles it if you agree.':'It settles when you both say the same.')
      +(c.st==="over"?' With no agreement by '+dlLeft(c.end+CDL.settle-Date.now())+' from now, the stakes go back.':'')+'</small>'}
  return h+'</div>'}
function cdlPast(r){return '<div class="dli"><p class="'+(r.r==="won"?'dlwin':r.r==="lost"?'dllose':'')+'">'+cdlLine(r,1)+(r.what?' <span class="note">&middot; &ldquo;'+esc(r.what)+'&rdquo;</span>':'')+'</p></div>'}
var v240Card=dlCard;dlCard=function(){if(!dlOn())return "";var h=v240Card.apply(this,arguments);
  try{var st=dlSt(),act=cdlAll().filter(function(c){return (c.st==="ask"||c.st==="live"||c.st==="over")&&!st.done[c.cid]});
    var d=document.createElement("div");d.innerHTML=h;var sec=d.querySelector("#dlcard");if(!sec)return h;
    [].forEach.call(sec.querySelectorAll(":scope > p.note"),function(p){if(!/Could not reach/.test(p.textContent))p.remove()});
    var hasOld=sec.querySelector(".dli");var head=sec.querySelector(".row");
    var add=document.createElement("div");add.innerHTML=act.map(cdlItem).join("")+(!act.length&&!hasOld?'<p class="note">Challenge a friend to anything: write the challenge, pick how long, and bet coins or anything you like. You both say who won, and it settles when you agree.</p>':'');
    if(head)head.after.apply(head,[].slice.call(add.childNodes));
    var past=Object.keys(st.done).map(function(k){return st.done[k]}).filter(function(r){return r&&r.kind==="c"&&r.r&&r.r!=="none"}).sort(function(a,b){return b.t-a.t}).slice(0,3);
    if(past.length){var det=sec.querySelector("details");if(!det){det=document.createElement("details");det.innerHTML='<summary class="note">Finished</summary>';var er=[].filter.call(sec.querySelectorAll("p.note"),function(p){return /Could not reach/.test(p.textContent)})[0];sec.insertBefore(det,er||null)}
      det.insertAdjacentHTML("beforeend",past.map(cdlPast).join(""))}
    h=d.innerHTML}catch(e){}
  return h};
function cdlNewHtml(){var f=CDL.f,ws=(SOC.worlds||[]).filter(function(w){return w&&w.id&&w.name&&w.id!==MYUID});if(f.to&&!ws.some(function(w){return w.id===f.to}))f.to="";
  var seg=function(k,list,lab){return '<div class="dlseg" role="radiogroup">'+list.map(function(v){var on=f[k]===v;return '<button type="button" role="radio" aria-checked="'+on+'" class="'+(on?'on':'')+'" data-cdl="f" data-k="'+k+'" data-v="'+esc(String(v))+'">'+lab(v)+'</button>'}).join("")+'</div>'};
  var h='<div class="card box2 dlm cdlm"><div class="rm-head"><h3>Challenge someone</h3>'+coinPillHtml()+'</div><p class="note">Make up any challenge. They have a day to accept. When it is over you both say who won, and it settles when you agree.</p>';
  h+='<h4 class="label">Who</h4>'+(ws.length?seg("to",ws.slice(0,24).map(function(w){return w.id}),function(id){var w=ws.filter(function(x){return x.id===id})[0];return esc(w.name)+' <small class="note">Lv '+(+w.lv||1)+'</small>'}):'<p class="note">'+(SOC.loaded?'No one else in town yet.':'Looking for players...')+'</p>');
  h+='<h4 class="label">The challenge</h4><textarea id="cdlwhat" class="field cdlta" rows="2" maxlength="'+CDL.maxTxt+'" placeholder="First to run 5 km, most books read, no sugar all week..." aria-label="The challenge">'+esc(f.what||"")+'</textarea>';
  h+='<h4 class="label">How long</h4>'+seg("days",CDL.days,function(d){return d+' day'+(d>1?'s':'')});
  h+='<h4 class="label">Wager</h4>'+seg("wt",["c","l"],function(k){return k==="c"?'Coins':'Something else'});
  h+=f.wt==="l"?'<div class="dlamt"><input id="cdllife" class="field" type="text" maxlength="'+CDL.maxLife+'" autocomplete="off" placeholder="Loser buys dinner" value="'+esc(String(f.life||""))+'" aria-label="What you are wagering"></div><p class="note">The app records who won and who owes what. You settle it yourselves.</p>'
    :'<div class="dlamt"><input id="cdlstake" class="field" type="text" inputmode="numeric" autocomplete="off" value="'+esc(String(f.stake||""))+'" aria-label="Coins each"><span class="note">coins each &middot; you have '+dlFmt(S.coins)+'</span></div>';
  h+='<button class="btn" data-cdl="send"'+(cdlReady(f)?'':' disabled')+'>Send challenge</button>';
  return h+'</div>'}
function cdlNew(){closeModals();if(CDL.f.wt==="c"&&S.coins<CDL.f.stake)CDL.f.stake=Math.max(1,Math.floor(S.coins));var m=modal(cdlNewHtml());m.classList.add("cdlmm");if(!SOC.loaded&&typeof socLoad==="function")socLoad().then(dlPaint)}
var v240Paint=dlPaint;dlPaint=function(){var r=v240Paint.apply(this,arguments);
  try{var m=document.querySelector("#layer .cdlmm .cdlm");if(m){var x=m.querySelector(".mx"),ae=document.activeElement,fid=ae&&ae.id,t2=document.createElement("div");t2.innerHTML=cdlNewHtml();var nm=t2.firstElementChild;if(x)nm.insertBefore(x,nm.firstChild);m.replaceWith(nm);
      if(fid){var fe=document.getElementById(fid);if(fe){fe.focus();try{var L=fe.value.length;fe.setSelectionRange(L,L)}catch(e){}}}}}catch(e){}return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-dl="new"]');if(!b)return;e.preventDefault();e.stopPropagation();cdlNew()},true);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-cdl]");if(!b||b.disabled)return;var a=b.dataset.cdl,cid=b.dataset.c;
  if(a==="f"){var k=b.dataset.k,v=b.dataset.v;CDL.f[k]=k==="days"?+v:v;dlPaint();var fi=document.getElementById(k==="wt"?(v==="l"?"cdllife":"cdlstake"):"");if(fi)fi.focus()}
  else if(a==="send"){b.disabled=true;cdlSend()}else if(a==="acc"){b.disabled=true;cdlAccept(cid)}else if(a==="dec"){b.disabled=true;cdlDecline(cid)}else if(a==="can"){b.disabled=true;cdlCancel(cid)}
  else if(a==="res")cdlResult(cid,b.dataset.w)});
document.addEventListener("input",function(e){var t=e.target;if(!t||!/^cdl(what|life|stake)$/.test(t.id))return;
  if(t.id==="cdlstake"){var d=t.value.replace(/[^0-9]/g,"");if(d!==t.value)t.value=d;CDL.f.stake=+d||0}else if(t.id==="cdllife")CDL.f.life=t.value.slice(0,CDL.maxLife);else CDL.f.what=t.value.slice(0,CDL.maxTxt);
  var sb=document.querySelector('#layer .cdlm [data-cdl="send"]');if(sb)sb.disabled=!cdlReady(CDL.f)});
/* a new challenge pops once; the text is fetched; settling runs with every read */
var v240Notice=dlNotice;dlNotice=function(){var r=v240Notice.apply(this,arguments);try{var st=dlSt(),n=0;cdlLoadTxt();cdlAll().forEach(function(c){if(c.me!=="to"||c.st!=="ask"||st.seen[c.cid])return;st.seen[c.cid]=1;n++;
    pop(c.otherName+" challenged you"+(c.what?": "+c.what:"")+". See the Town Hall.")});if(n)persist()}catch(e){}return r};
var v240Tick=dlTick;dlTick=function(){var r=v240Tick.apply(this,arguments);try{cdlTick()}catch(e){}return r};
/* the Gym Challenge bounty is no longer offered (it opened a preset fitness challenge) */
var v240Pool=bqPool;bqPool=function(){return v240Pool.apply(this,arguments).filter(function(x){return x.ty!=="d"})};
htabCss("qb-v240-css",".cdlm .cdlta{width:100%;box-sizing:border-box;font-size:16px;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--fg);resize:vertical;min-height:60px;margin:6px 0 10px;font-family:inherit}"
  +".cdlm #cdllife{flex:1 1 auto;min-width:0;font-size:16px;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--fg)}"
  +".dlc .cdli .cdlres{margin:6px 0 6px}.dlc .cdli h4.label{margin:8px 0 0}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV240={me:function(){return MYUID},txt:function(){cdlLoadTxt()},st:CDL,all:cdlAll,send:cdlSend,accept:cdlAccept,decline:cdlDecline,cancel:cdlCancel,result:cdlResult,tick:cdlTick,open:cdlNew,html:cdlNewHtml};
