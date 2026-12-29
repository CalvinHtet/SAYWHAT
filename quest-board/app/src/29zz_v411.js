/* ---------- Cal 2026-12-15: one "Today" card on the Board (declutter #2), as mock 3 ----------
   Cal on mock 3 (via APPROVALS): "Yes build it. but remove the word priority and just leave the exclamation point. clicking the
   exclamation point will move the task up the chain in its own group." Before that, on mock 2: "I don't like how Read 20 pages takes
   up two lines. The exp text is too big. Why is there a dot next to the exp ... Make things more compact and symmetrical but still big
   enough so people with fat fingers can still press the buttons correctly"; and earlier: "remove these and silently group them
   together", plain "40 EXP" instead of the oval.
   - The category lists (Home, Fitness, Creative, People ..., and 29zz_v163's Priority list) fold into one card: TODAY, "n of m done",
     a progress bar, Edit tasks. The tasks keep their category order without headings ("silently grouped").
   - Priority (29zz_v163) now sorts a task inside its own category: !!! above !! above ! above the rest; the separate Priority list is
     gone. The button shows only the marks (no word). The hold Cal asked for on 11-25 stays (rows keep still while you tap), and the
     order now also catches up 1.5 s after the last tap; rows that moved slide into place with a short glow.
   - Rows: one line for the name, the minutes under it ("Daily"/"One-off" is on the button already), "40 EXP" in one aligned column,
     no stat dot, 56 px rows, 44 px Priority and Daily buttons at every width.
   - The bounty sits at the bottom of the card as one compact block (label, task, "+120 EXP · 2,000 (coin) · Reroll", the button).
   - The header's coin count loses its oval (as in the mock). Completed stays below the card as before, with the same row look.
   Done on the drawn Board only: no task, bounty or category data changes. Mock 3's line "Finish all 5 for today's Daily Quest
   bonus" is not built: the Daily Quest is an XP goal, not every task. */
var V411CL=null;function v411Cl(c){try{if(!V411CL){V411CL={};CLUSTERS.forEach(function(x,i){V411CL[x[0]]=i})}return c in V411CL?V411CL[c]:99}catch(e){return 99}}
function v411Xp(c){var n=c.textContent.trim(),t=document.createElement("span");t.className="v411xp";t.innerHTML=esc(n)+'<small>EXP</small>';c.replaceWith(t)}
function v411Rows(root){root.querySelectorAll(".q").forEach(function(r){if(r.classList.contains("v411r"))return;r.classList.add("v411r");
    r.querySelectorAll(".tags .chip.xp").forEach(v411Xp);
    r.querySelectorAll(".tags .chip.mult").forEach(function(c){var t=document.createElement("span");t.className="v411mult";t.textContent=c.textContent.trim();c.replaceWith(t)});
    var tg=r.querySelector(".tags"),m=tg&&tg.querySelector(".v411mult");if(m)tg.appendChild(m);
    var s=r.querySelector(".sub");if(s)s.innerHTML=s.innerHTML.replace(/\s*(&middot;|·)\s*(Daily|One-off)\s*$/,"");
    /* narrow phones (<=370 px): the EXP also goes on the minutes line, so the name keeps one line (shown only there) */
    /* QA d486a09f MED: right after the minutes, before a task's "why" (a bounty task always has one), so the ellipsis never eats it */
    var xp=tg&&tg.querySelector(".v411xp");if(s&&xp){var c=xp.cloneNode(true);c.className="v411xp v411xps";var mm=m&&m.cloneNode(true),qm=s.querySelector(".qmin"),f=document.createDocumentFragment(),sp=document.createElement("span");
      sp.className="v411xps v411sep";sp.innerHTML=" &middot; ";f.appendChild(sp);f.appendChild(c);if(mm){mm.classList.add("v411xps");f.appendChild(mm)}if(qm)qm.after(f);else s.appendChild(f)}
    var p=r.querySelector(".qpri small");if(p)p.remove()})}
function v411Bty(card,sec){if(!sec)return;var rr=sec.querySelector(".row .note");rr=rr?rr.textContent.trim():"";var wr=document.createElement("div");wr.className="bty v411btw";card.appendChild(wr);/* the bounty tour step rings .bty */
  [].slice.call(sec.querySelectorAll(".bty-card")).forEach(function(c){var row=c.querySelector(".bty-row"),out=document.createElement("div");out.className="v411bt "+c.className.replace(/\bbty-card\b/,"");
    var x=c.querySelector(".bq-x"),lab=c.querySelector(".label"),nm=c.querySelector("b"),meta=[],chips=[],act=null;
    if(row){[].slice.call(row.children).forEach(function(e){
      if(e.matches(".chip.xp"))meta.push('<span>'+esc(e.textContent.replace(/\s*XP\s*$/,""))+' EXP</span>');
      else if(e.matches(".chip.coin2")){var n=(+e.textContent.replace(/[^\d]/g,"")||0).toLocaleString("en-US");meta.push('<span>'+n+' <i class="v411coin" aria-label="coins"></i></span>')}
      else if(e.matches('[data-act="bqroll"]')){e.className="v411link";if(/^Reroll$/.test(e.textContent.trim())&&/\d+ reroll/.test(rr))e.textContent="Reroll ("+rr.match(/\d+/)[0]+" left)";meta.push(e)}
      else if(!act&&e.matches("button.btn"))act=e;else if(e.matches(".chip"))chips.push(e);else meta.push(e)})}
    var left=document.createElement("div");left.className="v411btl";if(lab)left.appendChild(lab);if(nm)left.appendChild(nm);
    var ml=document.createElement("div");ml.className="v411meta";meta.forEach(function(e,i){if(i)ml.insertAdjacentHTML("beforeend",'<span class="v411sep">&middot;</span>');if(typeof e==="string")ml.insertAdjacentHTML("beforeend",e);else ml.appendChild(e)});left.appendChild(ml);
    /* QA d486a09f LOW: status chips ("On your board", "1 of 3", "Waiting for <name>") get their own row that wraps, so no lone dot is left */
    if(chips.length){var cr=document.createElement("div");cr.className="v411chips";chips.forEach(function(e){cr.appendChild(e)});left.appendChild(cr)}
    if(x)out.appendChild(x);out.appendChild(left);if(act)out.appendChild(act);wr.appendChild(out)});if(!wr.children.length)wr.remove();
  sec.remove()}
/* Cal 12-15 later: "Change the board back to how it was organize before. It's too organized and compact now with no indication on the
   categories": the Today card is off (the category lists with their headings and 29zz_v163's Priority list are back). Kept for a later yes. */
var V411={board:false};
function v411Board(){try{if(typeof view!=="undefined"&&view!=="board")return;var app=document.getElementById("app");if(!app)return;
    /* Cal 12-15 after the revert: "change the exp gain and the 2x to the new board style as well": the category lists keep their
       headings but their rows (and Completed's) get the Today card's row look: plain "40 EXP", the 2x under it, one-line names */
    if(!V411.board){app.querySelectorAll("section.cluster,.donebox").forEach(v411Rows);
      /* the bounty too: its own small card in the Today card's bounty look ("+120 EXP · 2,000 (coin) · Reroll") */
      var bs=app.querySelector("section.bty");if(bs&&!bs.closest(".v411")){var bc=document.createElement("section");bc.className="card panel v411 v411btc";bs.parentNode.insertBefore(bc,bs);v411Bty(bc,bs)}
      return}
    var cls=[].slice.call(app.querySelectorAll("section.cluster")).filter(function(c){return !c.closest(".donebox")});
    var dbox=app.querySelector(".donebox");if(dbox)v411Rows(dbox);
    /* QA 09ce65ae LOW: with every task done (or none yet) the card still draws (6 of 6, full bar, the bounty), after the green box */
    var ac=app.querySelector("section.allclear");if(!cls.length&&!ac&&!app.querySelector("section.bty"))return;
    var byId={};(S.quests||[]).forEach(function(q,i){byId[q.id]={q:q,i:i}});
    var rows=[];cls.forEach(function(c,ci){[].slice.call(c.querySelectorAll(".q")).forEach(function(r,ri){var m=r.querySelector(".qmain[data-id]"),o=m&&byId[m.dataset.id];
      rows.push({r:r,id:m&&m.dataset.id,g:o?v411Cl(o.q.cl):99,p:o?v63Order(o.q):0,n:rows.length})})});
    /* open tasks: category order, then priority (!!! first), then the order they were drawn in (shortest first) */
    rows.sort(function(a,b){return a.g-b.g||b.p-a.p||a.n-b.n});
    var vis=(S.quests||[]).filter(function(q){return typeof visQ!=="function"||visQ(q)}),done=vis.filter(function(q){return S.done[q.id]}).length,tot=vis.length;
    var card=document.createElement("section");card.className="card panel v411";
    var ed=app.querySelector("[data-act=qedit]");
    card.innerHTML='<div class="v411top"><h3>Today</h3><span class="v411cnt">'+(tot?'<b>'+done+' of '+tot+'</b> done':'No tasks yet')+'</span></div><div class="v411bar"><i style="width:'+(tot?Math.round(done/tot*100):0)+'%"></i></div><div class="v411ed"></div><div class="v411list"></div>';
    if(ed){ed.classList.remove("v94");ed.classList.add("v411edit");ed.textContent=ed.classList.contains("on")?"Done":"Edit tasks";card.querySelector(".v411ed").appendChild(ed)}
    var lst=card.querySelector(".v411list");rows.forEach(function(x){lst.appendChild(x.r)});v411Rows(lst);
    if(cls.length)cls[0].parentNode.insertBefore(card,cls[0]);else if(ac)ac.parentNode.insertBefore(card,ac.nextSibling);else{var b1=app.querySelector("section.bty");b1.parentNode.insertBefore(card,b1)}
    cls.forEach(function(c){c.remove()});
    var qh=app.querySelector(".qhead");if(qh&&!qh.querySelector("button"))qh.remove();
    v411Bty(card,app.querySelector("section.bty"));
    v411Flip()}catch(e){}}
var v411Render=render;render=function(){var r=v411Render.apply(this,arguments);v411Board();return r};
/* the order catches up 1.5 s after the last priority tap, and rows that moved slide into place */
var V411T=0,V411POS=null;
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-act=qpri]");if(!b)return;clearTimeout(V411T);V411T=setTimeout(function(){V411T=0;v63Release()},1500)},true);
var v411Release=v63Release;v63Release=function(){clearTimeout(V411T);V411T=0;try{if(V63SNAP){V411POS={};document.querySelectorAll("#app .v411 .q .qmain[data-id]").forEach(function(m){V411POS[m.dataset.id]=m.closest(".q").getBoundingClientRect().top})}}catch(e){V411POS=null}
  return v411Release.apply(this,arguments)};
function v411Flip(){var P=V411POS;V411POS=null;if(!P)return;try{document.querySelectorAll("#app .v411 .q .qmain[data-id]").forEach(function(m){var r=m.closest(".q"),y=P[m.dataset.id];if(y===undefined)return;var d=y-r.getBoundingClientRect().top;if(Math.abs(d)<2)return;
    r.style.transition="none";r.style.transform="translateY("+d+"px)";r.getBoundingClientRect();r.style.transition="transform .35s ease";r.style.transform="";if(d>0){r.classList.add("v411glow");setTimeout(function(){r.classList.remove("v411glow")},1200)}})}catch(e){}}
htabCss("qb-v411-css",
  ".v411{padding:16px 14px 14px}.v411 .v411top{display:flex;align-items:baseline;justify-content:space-between;gap:8px}"
  +".v411 h3{margin:0;font-family:Cinzel,serif;letter-spacing:.18em;font-size:15px;color:#f1d48a;text-transform:uppercase}.v411 .v411cnt{font-size:14px;color:#e9e2cf}"
  +".v411 .v411bar{height:8px;border-radius:6px;background:#1b2340;margin:10px 0 4px;overflow:hidden}.v411 .v411bar i{display:block;height:100%;background:linear-gradient(90deg,#c99a3c,#f6dc8e);transition:width .3s}"
  +".v411 .v411ed{display:flex;justify-content:flex-end;min-height:8px}.v411 .v411edit{background:none;border:0;color:#cdbf98;text-decoration:underline;font:inherit;font-size:13px;padding:8px 2px;min-height:36px;cursor:pointer}"
  +".v411 .v411edit.on{color:var(--accent,#f6dc8e);font-weight:700}.v411 .v411list{margin-top:2px}"
  +".v411 .q,.donebox .q.v411r{margin-bottom:6px;min-height:56px;transition:box-shadow .4s}.v411 .q.v411glow{box-shadow:0 0 0 2px #f6dc8e,0 0 14px rgba(246,220,142,.45)}"
  +".q.v411r .qmain{display:flex!important;grid-template-columns:none!important;min-height:56px;padding:6px 8px;gap:8px;align-items:center;flex-wrap:nowrap!important}.q.v411r .qmain>.tags{order:0!important;margin:0!important;grid-column:auto!important}.q.v411r .qmain>span:nth-child(2){flex:1 1 auto;min-width:0;overflow:hidden}"
  +".q.v411r .name{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:15px;line-height:20px}"
  +".q.v411r .sub{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px;line-height:16px;opacity:.75}.q.v411r .dot{display:none}"
  +".q.v411r .tags{flex:0 0 52px;width:52px;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:0}"
  +".v411xp{font-size:14px;font-weight:700;color:#f6dc8e;white-space:nowrap;display:inline-flex;align-items:baseline;gap:3px}.v411xp small{font-size:9px;letter-spacing:.08em;color:#cdbf98;font-weight:600}"
  +".v411mult{font-size:11px;font-weight:700;color:#f6dc8e;line-height:12px}.q.done .v411xp{opacity:.6}"
  +".q.v411r .qpri,.q.v411r .qrep{flex:0 0 44px;width:44px;min-width:44px!important;min-height:56px;padding:4px 0!important}"
  +".q.v411r .qrep small{display:block!important;font-size:9px;letter-spacing:.04em}.q.v411r .qpri b{font-size:20px}.q.v411r .box{width:26px;height:26px;flex:0 0 26px}"
  +".v411 .v411bt{position:relative;display:flex;align-items:center;gap:10px;border:1px solid #6b5a30;border-radius:12px;padding:10px 12px;margin-top:12px;background:#11172c}"
  +".v411 .v411btl{flex:1;min-width:0}.v411 .v411bt .label{display:block;font-family:Cinzel,serif;font-size:11px;letter-spacing:.15em;color:#f1d48a}"
  +".v411 .v411bt b{display:block;font-size:15px;font-weight:500;color:#e9e2cf;margin:2px 0}.v411 .v411meta{display:flex;flex-wrap:wrap;align-items:center;gap:4px;color:#cdbf98;font-size:12px}"
  +".v411 .v411list:empty{display:none}.v411 .v411meta .chip{font-size:11px;padding:2px 8px}.v411 .v411meta{flex-wrap:nowrap;white-space:nowrap}.v411 .v411chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;min-width:0}.v411 .v411chips .chip{font-size:11px;padding:2px 8px;white-space:normal;max-width:100%;overflow-wrap:anywhere}.v411 .v411link{background:none;border:0;padding:6px 0;min-height:32px;color:#cdbf98;text-decoration:underline;font:inherit;font-size:12px;cursor:pointer}"
  +".v411 .v411bt>button.btn{flex:0 0 auto;min-height:44px;padding:8px 14px}.v411 .v411bt .bq-x{position:absolute;top:2px;right:4px}.v411 .v411bt.on{padding-right:30px}"
  +".v411coin{display:inline-block;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff1b8,#e8b33e 60%,#b07a1c);vertical-align:-2px}"
  +".v411xps{display:none!important}@media (max-width:370px){.v411{padding:14px 8px 12px}.q.v411r .qmain{padding:6px 4px 6px 6px;gap:6px}.q.v411r .tags{display:none!important}.q.v411r .v411xps{display:inline!important}.q.v411r .sub .v411xp.v411xps{display:inline-flex!important}.q.v411r .sub .v411xp{font-size:12px}.q.v411r .sub .v411mult{margin-left:4px;font-size:11px}.v411 .v411bt{flex-wrap:wrap}.v411 .v411bt>button.btn{flex:1 1 100%}}"
  +".cluster .q.v411r{min-height:56px}.v411.v411btc{padding:4px 12px 12px}"
  /* Cal 12-15: "make the category banners smaller and not take up such a big row" (was 62 px tall with 10 px padding) */
  +"#app .cluster header.hasart{min-height:40px;padding:4px 10px;align-items:center;background-position:0 0,50% 40%}#app .cluster header.v94h.hasart .note{align-self:center}#app .cluster header.hasart .label{margin:0}"
  +"#app .cluster header.v94h .qedit.v94{min-height:32px;padding:4px 12px}"
  +".strip .coinpill{background:transparent!important;border-color:transparent!important;box-shadow:none!important}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV411={run:v411Board,order:function(){return [].slice.call(document.querySelectorAll("#app .v411 .q .qmain[data-id]")).map(function(m){return m.dataset.id})}};
