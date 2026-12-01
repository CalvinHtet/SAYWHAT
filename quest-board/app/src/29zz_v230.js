/* ---------- Cal 2026-11-28: preview a room upgrade before buying it ----------
   Cal: "Can you allow for previewing room upgrades before you buy them? Just show what the asset looks like. I want the old asset on
   the left and an arrow pointing to the right and the new asset so we know what it changes to."
   Cal (same day, on the first take, which opened the pictures inside the card under "Now" and "With it"): "No. Keep as it was before,
   with a one click buy button. But add a preview button below it that shows the comparison. Don't add a now and with it text
   underneath. In the preview screen, have the option to buy it there as well."
   Each upgrade card keeps its one-tap Buy button; a Preview button sits right under it. Preview opens its own window over the room's:
   the upgrade's name, the room as it is and with that upgrade, cropped to the pieces that differ, an arrow between (no captions), and
   the card's own Buy button, so buying there is the same one tap (and the room window then shows it installed, with the usual effect).
   Close returns to the room's window. The pictures: the room drawn twice off screen, as it is and with r.a[id] set (all a purchase
   does, 30_app_b.js), the pieces that differ found with the install effect's signature compare (lfInstallFx); a new piece shows its
   empty spot on the left, a swap the old piece; a change over most of the room shows the whole room. Nothing is bought or saved. */
var V230PAD=34;/* room units around the changed pieces */
(function(){var st=document.createElement("style");st.textContent=
  /* the card is a two-column grid with its Buy button in column 2 (rows 1-2); Preview goes under it, in the same column */
  ".addon .btn.rpvbtn{grid-column:2;grid-row:auto;align-self:start;min-height:30px;margin-top:4px;font-size:11px}"
 +".addon .btn.rpvbtn.rpvwait{visibility:hidden}"
 +".rpvm h2{font-size:22px;margin:2px 0 10px}"
 +".rpv{display:flex;align-items:center;gap:8px;margin:4px 0 14px;width:100%}"
 +".rpv .rpvs{flex:1 1 0;min-width:0}"
 +".rpv .rpvs svg{display:block;width:100%;height:auto;max-height:240px;background:rgba(0,0,0,.18);border-radius:10px}"
 +".rpv .rpva{flex:0 0 auto;font-size:26px;line-height:1;opacity:.85}"
 +".rpvm .row .btn{flex:1;min-height:44px}"
 ;(document.head||document.documentElement).appendChild(st)})();
/* the upgrade cards a room can preview: every named card with an upgrade id (not the mystery cards) */
var v230Avail=roomAvail;roomAvail=function(i,r,T,list){var o=v230Avail.apply(this,arguments);
  try{o.avail=o.avail.map(function(h){var m=/^<div class="addon next[^"]*" data-aid="([^"]+)">/.exec(h);if(!m||/ mystery/.test(h))return h;/* QA: the Free cards are "addon next v84" */
    var btn='<button class="btn ghost rpvbtn rpvwait" data-act="rprev" data-i="'+i+'" data-id="'+esc(m[1])+'">Preview</button>';
    return h.replace(/<\/div>$/,btn+'</div>')})}catch(e){}
  /* QA (39210e7c): a card whose preview would show nothing different (a hire, a menu, a lot piece before its lot, a light) gets no
     Preview. Each card is checked just after the window opens, one at a time so the window does not stall; its button stays hidden
     until the check says there is something to see. The result is kept for the tap. */
  setTimeout(v230Check,30);
  return o};
var V230C={},V230N=0;
function v230Key(r,id){return r.t+"|"+(r.st||0)+"|"+JSON.stringify(r.a||{})+"|"+id}
/* QA 39210e7c: these change something the picture does not show (a menu, lights that only read at night); their compare picks up
   an incidental difference instead, so they get no Preview either */
var V230SKIP={r_m6:1,l_neon:1,sb_spots:1};
function v230Get(r,id){if(V230SKIP[id])return {none:true};var k=v230Key(r,id);if(k in V230C)return V230C[k];if(++V230N>200){V230C={};V230N=1}return V230C[k]=v230Pics(r,id)}
function v230Check(){var b=document.querySelector('#layer .rmodal button.rpvbtn.rpvwait');if(!b)return;
  try{var r=bslot(+b.dataset.i),P=r&&v230Get(r,b.dataset.id);if(P&&!P.none)b.classList.remove("rpvwait");else b.remove()}catch(e){b.classList.remove("rpvwait")}
  setTimeout(v230Check,16)}
/* both pictures, cropped to what changes; null if it can't be drawn */
/* QA (7ad10791): an upgrade that opens another room (the Walk-in Closet, a lot, Knock Through) changes almost nothing in this room's
   picture; its preview shows this room, then the room it opens, both whole */
function v230Opens(r,id){var ad=(ADDONS[r.t]||[]).filter(function(x){return x[0]===id})[0];return ad&&ad[3]&&ad[3].opens&&ROOMT[ad[3].opens]?ad[3].opens:null}
function v230Pics(r,id){
  var r1=JSON.parse(JSON.stringify(r));r1.a=r1.a||{};var r2=JSON.parse(JSON.stringify(r1));r2.a[id]=1;var op=v230Opens(r,id);
  var oldH=lfSeeded(function(){return lfPreview(r1,196)}),newH=lfSeeded(function(){return op?lfPreview({t:op,a:{},st:0},197):lfPreview(r2,197)});
  if(op){try{delete LFPCS[196];delete LFPCS[197]}catch(e){}var strip=function(h){return h.replace(/^<svg class="lfprev"/,'<svg')};return {old:strip(oldH),neu:strip(newH),whole:true,opens:op}}
  var CC=[LFPCS[196],LFPCS[197]];try{delete LFPCS[196];delete LFPCS[197]}catch(e){}
  var tmp=document.createElement("div");tmp.style.cssText="position:absolute;left:-9999px;top:0;width:640px;visibility:hidden";
  tmp.innerHTML=oldH+newH;document.body.appendChild(tmp);
  /* QA (ec8a5d6c): a style's desk chair is drawn by lfChairDyn as empty image slots that a timer fills by id once the room is on the
     page; both previews had the same empty slots, so a chair swap looked like no change and showed no chair. Fill them here. */
  try{CC.forEach(function(C){if(C&&C.chd&&C.chd.chair&&typeof lfChairShow==="function"){C.chd.k="";lfChairShow(C,[C.chd.chair.front,1],null)}})}catch(e){}
  try{var sv=tmp.querySelectorAll("svg");if(sv.length<2)return null;var A=sv[0],B=sv[1];
    var light=function(e){return e.classList.contains("lflt")||/mix-blend/.test(e.getAttribute("style")||"")||!!e.querySelector(".lflt,[style*='mix-blend']")||e.hasAttribute("filter")||e.hasAttribute("clip-path")};
    var diff=function(X,Y){var base={};lfKids(Y).forEach(function(e){var s=lfSig(e);base[s]=(base[s]||0)+1});
      return lfKids(X).filter(function(e){var s=lfSig(e);if(base[s]>0){base[s]--;return false}return !light(e)})};
    var added=diff(B,A),gone=diff(A,B),all=lfKids(B).length;
    var vb=B.getAttribute("viewBox"),box=null;
    var unite=function(svg,els){var M=svg.getScreenCTM();if(!M)return;var I=M.inverse();els.forEach(function(e){var b=e.getBoundingClientRect();if(!b.width&&!b.height)return;
      [[b.left,b.top],[b.right,b.bottom]].forEach(function(p){var q=svg.createSVGPoint();q.x=p[0];q.y=p[1];q=q.matrixTransform(I);
        if(!box)box=[q.x,q.y,q.x,q.y];else{box[0]=Math.min(box[0],q.x);box[1]=Math.min(box[1],q.y);box[2]=Math.max(box[2],q.x);box[3]=Math.max(box[3],q.y)}})})};
    var whole=!(added.length+gone.length)||added.length>all*.5;
    if(!whole){unite(B,added);unite(A,gone)}
    if(box){var p=V230PAD,w=box[2]-box[0]+2*p,h=box[3]-box[1]+2*p,s=Math.max(w,h*1.25);/* a little wider than tall, so a lamp is not a sliver */
      var cx=(box[0]+box[2])/2,cy=(box[1]+box[3])/2,hh=Math.max(h,s/1.25);vb=[cx-s/2,cy-hh/2,s,hh].map(function(v){return v.toFixed(1)}).join(" ")}
    [A,B].forEach(function(svg){svg.setAttribute("viewBox",vb);svg.removeAttribute("class");svg.setAttribute("preserveAspectRatio","xMidYMid meet")});
    /* QA 449c687f: a repaint (walls, floor, a style) recolours pieces that are already there, so no piece is added or gone; "nothing
       different" is only two identical pictures, ids aside (the two are drawn with different ids) */
    /* ids renamed by order of appearance (I0, I1, ...) and their references with them, so the two drawings compare as pictures; a
       reference to a different element still differs */
    var norm=function(svg){var h=svg.outerHTML.replace(/\s(data-i|data-k)="[^"]*"/g,''),ids=[],m,re=/\sid="([^"]+)"/g;while((m=re.exec(h)))ids.push(m[1]);
      ids.forEach(function(id,k){h=h.split('"'+id+'"').join('"I'+k+'"').split('#'+id+')').join('#I'+k+')').split('#'+id+'"').join('#I'+k+'"')});return h};
    var none=!(added.length+gone.length)&&norm(A)===norm(B);
    return {old:A.outerHTML,neu:B.outerHTML,whole:!box,none:none}}
  catch(e){return null}finally{tmp.remove()}}
var v230Act=baseAct;baseAct=function(a,b,e){
  if(a==="rprev"&&b&&b.dataset){try{var i=+b.dataset.i,id=b.dataset.id,r=bslot(i),card=b.closest&&b.closest(".addon");if(!r)return true;
      var ad=(ADDONS[r.t]||[]).filter(function(x){return x[0]===id})[0],P=v230Get(r,id);
      if(!P||P.none){pop("Nothing to see for this one");return true}
      /* the card's own Buy button (or its "Reach level ..." / "need more" state), so buying here is exactly buying there */
      var buy=card&&card.querySelector('button[data-act="raddon"],button.btn[disabled]:not(.rpvbtn)');
      var m=modal('<div class="card box2 rpvm"><span class="label">Preview</span><h2>'+esc(ad?ad[1]:"Upgrade")+'</h2>'
        +'<div class="rpv"><div class="rpvs">'+P.old+'</div><div class="rpva" aria-hidden="true">&#10140;</div><div class="rpvs">'+P.neu+'</div></div>'
        +'<div class="row">'+(buy?buy.outerHTML:'')+'</div></div>');
      if(m)m.classList.add("rpvwin")}catch(x){}
    return true}
  return v230Act.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV230={pics:v230Pics,get:v230Get};
