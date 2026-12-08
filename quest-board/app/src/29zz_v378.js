/* ---------- Cal 2026-12-07: every challenge has its own room ----------
   Cal: "Challenging someone should open up a separate room inside the challenge. Make it an enterable separate chat room where we can post
   comments and pictures to show our progress. This is so that we don't clutter the main chat rooms or town board".
   docs/specs/2026-12-07_SPEC_challenge_rooms.md. The same model as chat (29t_chat.js):
   - droom/<writer>~<other> = {name, r:{<challenge id>:[{x,t,p}]}, t}: one doc per player per opponent, written only by the writer and read
     only by those two (firestore.rules, like duelq; QA LOW 6fe3e66c: the room is private at the database), the last 30 lines per
     challenge, under 36,000 characters; a room's lines go 14 days after its last one. Pictures: photos/<uid>/droom_<ms>.jpg and _t.jpg,
     uploaded like chat pictures and taken out of Storage when their line leaves the doc.
   - A room reads two docs, yours and the other player's, every 5 s while it is open; the Posts tab checks for new lines once a minute.
   - A Room button on each accepted challenge and Gym Pact card. Post while it runs; read-only once it has ended. Same limits as chat; deleting a line takes two taps, like chat. */
var DRKEEP=30,DRAGE=14*864e5,DR={docs:{},armed:0,open:null,poll:0,err:"",q:null,lastT:0,sent:[],picBusy:0,peekT:0,seen:null};
function drSeen(){if(!DR.seen){try{DR.seen=JSON.parse(localStorage.getItem("qbDrSeen")||"{}")||{}}catch(e){DR.seen={}}}return DR.seen}
function drSeenSave(){try{localStorage.setItem("qbDrSeen",JSON.stringify(drSeen()))}catch(e){}}
function drImg(p,id){if(!p||typeof p!=="object"||Array.isArray(p)||typeof phUrl!=="function")return null;var f=phUrl(p.f),th=phUrl(p.th)||f;if(!f)return null;
  var sp=typeof p.sp==="string"&&p.sp.indexOf("photos/"+id+"/droom_")===0&&p.sp.length<200&&/^[\w\/~.-]+$/.test(p.sp)?p.sp:"";
  return {f:f,th:th,sp:sp,w:Math.max(0,Math.min(4096,Math.floor(+p.w)||0)),h:Math.max(0,Math.min(4096,Math.floor(+p.h)||0))}}
/* a player's room doc as read: hostile, so shapes are checked and anything odd dropped */
function drParse(id,d){var o={id:id,name:"",r:{}};if(!d||typeof d!=="object"||Array.isArray(d))return o;o.name=tchName(d.name);var r=d.r;
  if(r&&typeof r==="object"&&!Array.isArray(r))Object.keys(r).slice(0,40).forEach(function(cid){if(!/^[a-z0-9]{4,24}$/.test(cid)||!Array.isArray(r[cid]))return;var L=[];
    r[cid].slice(-DRKEEP).forEach(function(x){if(!x||typeof x!=="object")return;var t=+x.t,s=tchClean(x.x),im=drImg(x.p,id);if((s||im)&&isFinite(t)&&t>0){var q={x:s,t:t};if(im)q.p=im;L.push(q)}});
    if(L.length)o.r[cid]=L});
  return o}
function drKey(w,o){return w+"~"+o}
function drFetch(w,o){var k=drKey(w,o);return db.doc("droom/"+k).get().then(function(s){DR.err="";DR.docs[k]=drParse(w,s&&s.exists?(s.data()||{}):null);return DR.docs[k]},function(e){DR.err=(e&&e.code)||"error";throw e})}
function drLines(cid){var c=DR.open&&DR.open.cid===cid?DR.open:null,ids=c?[MYUID,c.other]:[],out=[];
  ids.forEach(function(id){var d=DR.docs[id===MYUID?drKey(MYUID,c.other):drKey(c.other,MYUID)];if(d&&d.r[cid])d.r[cid].forEach(function(x){out.push({id:id,name:id===MYUID?"You":(c&&c.otherName)||d.name,x:x.x,t:x.t,p:x.p})})});
  return out.sort(function(a,b){return a.t-b.t})}
function drNewest(cid,other){var n=0;[other].forEach(function(id){var d=DR.docs[drKey(id,MYUID)];if(d&&d.r[cid])d.r[cid].forEach(function(x){if(x.t>n)n=x.t})});return n}
/* writes: this player's own doc read fresh, changed, written whole, one at a time */
function drPics(d){var o={};Object.keys((d&&d.r)||{}).forEach(function(k){d.r[k].forEach(function(x){if(x.p&&x.p.sp)o[x.p.sp]=1})});return o}
function drWrite(other,mut){var run=function(){if(!socOn())return Promise.reject({code:"offline"});
    return drFetch(MYUID,other).then(function(me){var before=drPics(me),now=tchNow();mut(me);
      Object.keys(me.r).forEach(function(k){var a=me.r[k];if(a.length>DRKEEP)a.splice(0,a.length-DRKEEP);if(!a.length||now-a[a.length-1].t>DRAGE)delete me.r[k]});
      var t=Math.max(now,DR.lastT+1),doc={name:tchName((S.char&&S.char.name)||""),r:me.r,t:t},n=0;
      while(tchDocLen(doc)>36000&&n++<80){var old=null;Object.keys(doc.r).forEach(function(k){var a=doc.r[k];if(a.length&&(!old||a[0].t<old[0].t))old=a});if(!old)break;old.shift()}
      DR.lastT=t;DR.docs[drKey(MYUID,other)]=me;
      return db.doc("droom/"+drKey(MYUID,other)).set(JSON.parse(JSON.stringify(doc))).then(function(){var now2=drPics(me),h=typeof PH!=="undefined"&&PH.host;
        if(h)Object.keys(before).forEach(function(sp){if(!now2[sp])[sp+".jpg",sp+"_t.jpg"].forEach(function(f){try{h.del(f).catch(function(){})}catch(e){}})})})})};
  var p=(DR.q||Promise.resolve()).then(run);DR.q=p.catch(function(){});return p}
function drRate(){var now=tchNow();DR.sent=DR.sent.filter(function(t){return now-t<60000});
  if(DR.sent.length&&now-DR.sent[DR.sent.length-1]<1000){pop("Slow down a little");return false}if(DR.sent.length>=10){pop("That's 10 messages this minute. Give it a few seconds.");return false}return true}
function drAdd(c,line){var cid=c.cid;return drWrite(c.other,function(me){var a=me.r[cid]||(me.r[cid]=[]),last=a.length?a[a.length-1].t:0;line.t=Math.max(tchNow(),last+1);a.push(line)})}
function drSend(){var c=DR.open,inp=document.getElementById("drin"),x=tchClean(inp?inp.value:"");if(!c||!x||c.st!=="live")return;if(!drRate())return;
  DR.sent.push(tchNow());inp.value="";drAdd(c,{x:x}).then(drPaint,function(er){var i2=document.getElementById("drin");if(i2&&!i2.value)i2.value=x;pop(er&&er.code==="permission-denied"?"Rooms are not switched on yet":"Could not send: "+((er&&er.code)||"error"))})}
function drSendPic(file){var c=DR.open;if(!c||!file||c.st!=="live")return;if(file.type&&!/^image\//.test(file.type)){pop("That is not a photo");return}
  if(typeof phOn!=="function"||!phOn()){pop("Photos can't be sent right now");return}if(DR.picBusy){pop("One photo at a time");return}if(!drRate())return;
  var inp=document.getElementById("drin"),x=tchClean(inp?inp.value:""),h=PH.host,sp="photos/"+MYUID+"/droom_"+Date.now(),up=[];DR.picBusy=1;pop("Sending the photo");
  phImages(file,"",!!h.local).then(function(im){return h.put(sp+".jpg",im.full).then(function(fu){up.push(sp+".jpg");return h.put(sp+"_t.jpg",im.thumb).then(function(th){up.push(sp+"_t.jpg");return {f:fu,th:th,sp:sp,w:im.w,h:im.h}})})})
  .then(function(p){DR.sent.push(tchNow());if(inp)inp.value="";return drAdd(c,{x:x,p:p})})
  .then(function(){DR.picBusy=0;drPaint()},function(er){DR.picBusy=0;up.forEach(function(f){try{h.del(f).catch(function(){})}catch(e){}});pop("Could not send the photo: "+((er&&(er.code||er.name||er.message))||"error"))})}
function drDel(c,t){var cid=c.cid;drWrite(c.other,function(me){if(me.r[cid])me.r[cid]=me.r[cid].filter(function(x){return x.t!==t})}).then(drPaint,function(er){pop("Could not delete: "+((er&&er.code)||"error"))})}
/* the room */
function drLogHtml(c){var L=drLines(c.cid);if(DR.err==="permission-denied")return '<p class="note dr-empty">Rooms are not switched on yet.</p>';
  if(!L.length)return '<p class="note dr-empty">'+(c.st==="live"?'Nothing here yet. Post your progress.':'Nobody posted in this one.')+'</p>';
  return L.map(function(m){var mine=m.id===MYUID;return '<div class="dr-m'+(mine?' me':'')+'"><div class="dr-h"><b>'+esc(m.name)+'</b><small>'+esc(tchTime(m.t))+'</small>'
    +(mine?(DR.armed===m.t?'<button type="button" class="dr-x on" data-dr="del" data-t="'+m.t+'" aria-label="Tap again to delete">Delete</button>':'<button type="button" class="dr-x" data-dr="del" data-t="'+m.t+'" aria-label="Delete this message">&times;</button>'):'')+'</div>'
    +(m.p?'<button type="button" class="dr-pic" data-dr="pic" data-u="'+esc(m.id)+'" data-t="'+m.t+'"><img src="'+esc(m.p.th)+'" alt="Photo from '+esc(m.name)+'" loading="lazy"></button>':'')+(m.x?'<p>'+esc(m.x)+'</p>':'')+'</div>'}).join("")}
function drHead(c){return '<div class="dr-top"><span class="label">'+(c.pact?'Gym Pact':'Challenge')+' room</span><h2>You vs '+esc(c.otherName)+'</h2><small class="note">'
  +(c.st==="live"?dlLeft(c.end-Date.now())+' left':'Ended. Read only.')+'</small></div>'}
function drOpen(c){if(!c)return;DR.open=c;closeModals();
  var m=modal('<div class="card box2 drm">'+drHead(c)+'<div class="dr-log" id="drlog">'+drLogHtml(c)+'</div>'
    +(c.st==="live"?'<div class="dr-in"><label class="btn ghost sm dr-pb" aria-label="Post a photo">&#128247;<input type="file" accept="image/*" id="drfile" hidden></label><input id="drin" maxlength="'+TCHMAX+'" placeholder="Post your progress" autocomplete="off"><button type="button" class="btn sm" data-dr="send">Send</button></div>':'')
    +'<button type="button" class="btn ghost" data-act="mclose">Close</button></div>');
  if(m)m.classList.add("drmm");var f=document.getElementById("drfile");if(f)f.addEventListener("change",function(){var x=f.files&&f.files[0];f.value="";drSendPic(x)});
  var i=document.getElementById("drin");if(i)i.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();drSend()}});
  clearInterval(DR.poll);var tick=function(){if(!document.getElementById("drlog")){clearInterval(DR.poll);DR.poll=0;DR.open=null;return}if(document.hidden)return;
    Promise.all([drFetch(MYUID,c.other),drFetch(c.other,MYUID)]).then(drPaint,drPaint)};DR.poll=setInterval(tick,5000);tick()}
function drPaint(){var c=DR.open,el=document.getElementById("drlog");if(!c||!el)return;var low=el.scrollHeight-el.scrollTop-el.clientHeight<40,h=drLogHtml(c);
  if(el.dataset.h!==h){el.innerHTML=h;el.dataset.h=h;if(low||!el.dataset.once){el.scrollTop=el.scrollHeight;el.dataset.once=1}}
  var n=drNewest(c.cid,c.other);if(n){drSeen()[c.cid]=n;drSeenSave()}}
function drPicOpen(uid,t){var m=drLines(DR.open&&DR.open.cid).filter(function(q){return q.id===uid&&q.t===t&&q.p})[0];if(!m)return;
  var back=DR.open,mm=modal('<div class="card box2 tch-pv"><div class="tch-h"><b>'+esc(m.name)+'</b><small>'+esc(tchTime(m.t))+'</small></div><div class="tch-pvimg" style="background-image:url(\''+esc(m.p.th)+'\')"><img src="'+esc(m.p.f)+'" alt=""></div>'
    +(m.x?'<p class="tch-pvx">'+esc(m.x)+'</p>':'')+'<button type="button" class="btn ghost" data-dr="back">Back to the room</button></div>');if(mm)mm.classList.add("tch-pvm");DR.back=back}
/* every accepted challenge and pact: its card gets the Room button */
function drAllC(){var L=[];try{L=L.concat(cdlAll())}catch(e){}try{L=L.concat(dlAll())}catch(e){}try{L=L.concat(gpAll().map(function(c){c.pact=1;return c}))}catch(e){}return L.filter(function(c){return c.st==="live"||c.st==="over"})}
function drFind(cid){return drAllC().filter(function(c){return c.cid===cid})[0]||null}
function drBtn(c){if(!c||(c.st!=="live"&&c.st!=="over"))return "";var n=drNewest(c.cid,c.other),un=n>(+drSeen()[c.cid]||0);
  return '<div class="dlgo dr-go"><button type="button" class="btn ghost sm" data-dr="open" data-c="'+esc(c.cid)+'">Enter room'+(un?'<i class="dr-dot" aria-label="new"></i>':'')+'</button></div>'}
function drWrap(fn){return function(c){var h=fn.apply(this,arguments);try{var b=drBtn(c);if(b)h=h.replace(/<\/div>$/,b+'</div>')}catch(e){}return h}}
try{cdlItem=drWrap(cdlItem)}catch(e){}try{dlItem=drWrap(dlItem)}catch(e){}try{gpItem=drWrap(gpItem)}catch(e){}
/* the Posts tab: the other players' room docs, once a minute, for the new-line dot */
function drPeek(){if(!socOn()||Date.now()-DR.peekT<60000||DR.err==="permission-denied")return;DR.peekT=Date.now();var ids={};
  drAllC().forEach(function(c){ids[c.other]=1});
  var L=Object.keys(ids);if(L.length)Promise.all(L.map(function(u){return drFetch(u,MYUID).catch(function(){})})).then(function(){try{dlPaint()}catch(e){}})}
var drPosts=htabPosts;htabPosts=function(){var h=drPosts.apply(this,arguments);try{setTimeout(drPeek,0)}catch(e){}return h};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-dr]");if(!b)return;e.preventDefault();e.stopPropagation();var a=b.dataset.dr;
  if(a==="open")drOpen(drFind(b.dataset.c));else if(a==="send")drSend();else if(a==="del"&&DR.open){var t=+b.dataset.t;if(DR.armed!==t){DR.armed=t;b.classList.add("on");b.textContent="Delete";setTimeout(function(){if(DR.armed===t)DR.armed=0;if(b.isConnected){b.classList.remove("on");b.innerHTML="&times;"}drPaint()},4000);return}DR.armed=0;drDel(DR.open,t)}
  else if(a==="pic")drPicOpen(b.dataset.u,+b.dataset.t);else if(a==="back"&&DR.back)drOpen(DR.back)},true);
htabCss("qb-v378-css",".drmm .drm{display:flex;flex-direction:column;gap:10px;max-height:calc(100dvh - 40px)}.dr-top h2{margin:2px 0}.dr-log{flex:1;min-height:200px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:4px 2px}"
  +".dr-m{max-width:86%;align-self:flex-start;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid var(--line)}.dr-m.me{align-self:flex-end;background:color-mix(in srgb,var(--accent) 16%,transparent);border-color:color-mix(in srgb,var(--accent) 40%,transparent)}"
  +".dr-m p{margin:4px 0 0;overflow-wrap:anywhere}.dr-h{display:flex;gap:8px;align-items:baseline}.dr-h small{opacity:.6;font-size:11px}.dr-x{margin-left:auto;background:none;border:0;color:var(--muted);font-size:16px;cursor:pointer;padding:0 2px}.dr-x.on{font-size:11px;font-weight:700;color:#fff;background:#c0313f;border-radius:6px;padding:2px 7px}"
  +".dr-pic{display:block;margin-top:6px;padding:0;border:0;background:none;cursor:pointer}.dr-pic img{display:block;max-width:100%;max-height:220px;border-radius:9px}"
  +".dr-in{display:flex;gap:6px;align-items:center}.dr-in input#drin{flex:1;min-width:0}.dr-pb{cursor:pointer}.dr-empty{text-align:center;margin:auto 0}"
  +".dr-go{margin-top:6px}.dr-go .btn{position:relative}.dr-dot{position:absolute;top:3px;right:4px;width:8px;height:8px;border-radius:50%;background:#ff4d5e}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV378={parse:drParse,find:drFind,open:function(c){drOpen(c)},btn:drBtn,docs:DR.docs,state:DR};
