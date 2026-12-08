/* ---------- Cal 2026-12-07 (via APPROVALS): Rafe's hunts move on as you finish tasks ----------
   Cal: "Lets make it so that we need to complete 1-3 tasks in order for Rafe to progress. The future hunts take longer but grant better
   rewards." No reactions to the kind of task: any Board task counts. Counts, Cal "Yes": hunt 1: 1/2/1, hunt 2: 2/2/2, hunt 3: 3/3/3,
   hunt 4: 3/3/3/3 (one more gate, before its first picture).
   - The photo passes as before. The montage then plays up to the next gate and stops there: a window with that gate's line (one fixed
     line each, a story obstacle per hunt: tide, ash, chalk marks, ice) and a dot per task, and "Back to the board".
   - The Board shows Rafe's hunt in a slim row under the tasks (above the chapter banner and Bounties): the dots and "1 of 2 tasks".
     Once enough Board tasks are finished (S.total: the Board's tasks and its bounties, like the chapter gauge; not Training or the daily chest. QA MED 12-07: kept on purpose, a bounty is a task on the Board, Cal told), the row says
     Rafe is ready, and a tap plays the next pictures.
   - Progress never goes back: an undone task keeps the dots already filled. No time limit.
   - The relic (its buff) is given after the last picture now, not when the photo passes, so it comes at the end of the hunt.
   - The next hunt is never offered while one is still under way. */
var V369G={1:[0,1,2,1],2:[0,2,2,2],3:[0,3,3,3],4:[3,3,3,3]};
var V369L={ /* Cal 12-07: the tasks are the work that gets Rafe through, never a wait */
  1:[null,"The tide has flooded the temple's lower hall. Rafe is bailing it out by hand. Every task you finish is another bucket over the side.","The rope down the shaft is frayed through. Rafe is splicing a new one. Every task you finish is another strand woven in.","The tide is turning back in. Rafe is stacking sandbags across the doorway. Every task you finish is one more bag on the wall."],
  2:[null,"Ash has buried the switchback path. Rafe is digging it out. Every task you finish clears another stretch of trail.","The smoke is too thick to see the way up. Rafe is hammering marker stakes up the slope. Every task you finish is another stake in the ground.","The cave mouth is choked with hot rubble. Rafe is shifting it rock by rock. Every task you finish moves one more."],
  3:[null,"The stairs go deeper than any map shows. Rafe is chalking every step so you can find the way back. Every task you finish is another mark.","You've passed the same corner twice. Rafe is redrawing the map from his chalk marks. Every task you finish fills in another passage.","Someone wiped the last chalk mark away. Rafe is cutting marks into the stone instead. Every task you finish is one more cut."],
  4:["A storm is burying the glacier trail. Rafe is digging a trench through the drifts. Every task you finish is another few feet of trench.","The ice wall blocks the path. Rafe is cutting steps, but he needs a steady hand. Every task you finish is one more swing.","A crevasse has opened across the path. Rafe is lashing ladders into a bridge. Every task you finish is another rung tied down.","The tunnel under the ice is dripping and cracking. Rafe is propping it with timber. Every task you finish is another prop in place."]};
function v369St(){var g=S.rfg;return g&&typeof g==="object"&&g.k?g:null}
function v369Name(k){var h=RFHUNT[k-1];return h?h.name.replace(/^Rafe's hunt:\s*/,""):""}
function v369Got(){var g=v369St();if(!g||!g.need)return 0;var n=Math.max(+g.got||0,(+S.total||0)-(+g.t0||0));if(n!==g.got){g.got=Math.min(n,g.need);try{persist()}catch(e){}}return Math.min(n,g.need)}
function v369Ready(){var g=v369St();return !!(g&&g.need&&v369Got()>=g.need)}
function v369Dots(n,need){var h="";for(var i=0;i<need;i++)h+='<i class="'+(i<n?"on":"")+'"></i>';return '<span class="v369dots" aria-hidden="true">'+h+'</span>'}
/* the next step of hunt k from picture j: a gate not yet passed, or the pictures up to the next gate.
   S.rfg = {k, j: next picture, open: the gate waiting (-1 none), need/got/t0 for it, ps: gates passed} */
function v369Next(){var g=v369St();if(!g)return;var k=g.k,G=V369G[k]||[0,0,0,0],j=+g.j||0;if(!g.ps||typeof g.ps!=="object")g.ps={};
  if(j>=4){v369End(k);return}
  if(G[j]>0&&!g.ps[j]){if(g.open!==j){g.open=j;g.need=G[j];g.t0=+S.total||0;g.got=0;persist()}try{render()}catch(e){}v369Gate();return}
  var to=j+1;while(to<4&&!(G[to]>0&&!g.ps[to]))to++;
  g.open=-1;g.need=0;persist();try{render()}catch(e){}
  v369Play(k,j,to,function(){var s=v369St();if(!s)return;s.j=to;persist();v369Next()})}
/* plays pictures [from, to) of hunt k: the montage with the others taken out */
function v369Play(k,from,to,done){rfMontage(k,done);try{var all=document.querySelectorAll("#layer .rfm"),el=all[all.length-1];if(!el)return;var f=[].slice.call(el.querySelectorAll(".rfm-f"));
    f.forEach(function(x,i){if(i<from||i>=to)x.remove()});f=[].slice.call(el.querySelectorAll(".rfm-f"));f.forEach(function(x,i){x.classList.toggle("on",i===0)});el.dataset.f="0"}catch(e){}}
function v369Gate(){var g=v369St();if(!g||!g.need)return;var k=g.k,n=v369Got(),L=(V369L[k]||[])[g.open]||"Rafe needs a little time.";
  modal('<div class="card box2 v369w"><span class="label">Rafe&rsquo;s hunt</span><h2>'+esc(v369Name(k))+'</h2><p class="v369line">'+esc(L)+'</p>'+v369Dots(n,g.need)
    +'<p class="note">Finish '+g.need+' task'+(g.need>1?'s':'')+' on the Board and the hunt goes on.</p><div class="btns"><button class="btn big" data-act="mclose">Back to the board</button></div></div>')}
function v369End(k){try{delete S.rfg;var r=r2Of(RFHUNT[k-1].relic);if(r&&!r2State()[r.id])r2Give(r);persist();render()}catch(e){}rfRelic(k)}
/* the hunt's side-quest: the relic waits for the end, and the ending plays gate by gate */
(function(){try{SIDEQ.forEach(function(q){if(!q.hunt)return;var k=q.hunt;q.give=function(){};q.fin=function(){S.rfg={k:k,j:0,open:-1,ps:{}};persist();v369Next()}})}catch(e){}})();
/* one hunt at a time */
var v369Due=rfDue;rfDue=function(k){if(v369St())return false;return v369Due.apply(this,arguments)};
/* the Board row */
function v369Row(){var g=v369St();if(!g||document.querySelector("#layer .rfm"))return "";var gate=g.open>=0&&g.need>0,n=gate?v369Got():0,ok=!gate||n>=g.need;
  return '<section class="card v369row'+(ok?' v369ok':'')+'" data-v369="go" role="button" tabindex="0" aria-label="Rafe&rsquo;s hunt: '+(ok?'Rafe is ready, continue':n+' of '+g.need+' tasks')+'">'
    +'<span class="v369t"><small>Rafe&rsquo;s hunt</small><b>'+esc(v369Name(g.k))+'</b></span>'+(ok?'<em class="v369go">Continue &rsaquo;</em>':'<span class="v369c">'+v369Dots(n,g.need)+'<small>'+n+' of '+g.need+' tasks</small></span>')+'</section>'}
var v369Board=boardHtml;boardHtml=function(){var h=v369Board.apply(this,arguments);try{var r=v369Row();if(!r)return h;var i=h.indexOf('<section class="card v368ch');if(i<0)i=h.indexOf('<section class="card panel bty"');
    h=i>=0?h.slice(0,i)+r+h.slice(i):h+r}catch(e){}return h};
function v369Tap(){var g=v369St();if(!g)return;if(g.open>=0&&g.need>0){if(!v369Ready()){v369Gate();return}if(!g.ps)g.ps={};g.ps[g.open]=1;g.open=-1;g.need=0;persist()}
  v369Next()}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-v369="go"]');if(!b)return;e.preventDefault();v369Tap()});
document.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target&&e.target.matches&&e.target.matches('[data-v369="go"]')){e.preventDefault();v369Tap()}});
/* the moment the gate opens: a short note, once */
var V369TOLD=null;
var v369Render=render;render=function(){var r=v369Render.apply(this,arguments);try{var g=v369St();if(g&&g.need&&v369Ready()){var key=g.k+":"+g.open+":"+g.t0;if(V369TOLD!==key){V369TOLD=key;if(typeof pop==="function")pop("Rafe is ready to move on. Tap his hunt on the Board.")}}}catch(e){}return r};
htabCss("qb-v369-css",".v369row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;cursor:pointer;-webkit-tap-highlight-color:transparent;border-left:4px solid #e0a458}"
  +".v369row:active{transform:scale(.985)}.v369row:focus-visible{outline:2px solid var(--accent);outline-offset:2px}"
  +".v369t{display:flex;flex-direction:column;gap:2px;min-width:0}.v369t small{font:700 11px/1 var(--font-mono,monospace);letter-spacing:.12em;text-transform:uppercase;color:#e0a458}.v369t b{font-size:15px;line-height:1.25;overflow-wrap:anywhere}"
  +".v369c{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex:none}.v369c small{font-size:12px;opacity:.8;white-space:nowrap}"
  +".v369dots{display:inline-flex;gap:5px}.v369dots i{width:10px;height:10px;border-radius:50%;border:1.5px solid #e0a458;box-sizing:border-box}.v369dots i.on{background:#e0a458}"
  +".v369go{font-style:normal;font-weight:800;color:#e0a458;white-space:nowrap;flex:none}.v369row.v369ok{box-shadow:0 0 0 1px #e0a458 inset,0 0 18px rgba(224,164,88,.25)}"
  +".v369w .v369line{font-size:16px;line-height:1.45;margin:8px 0 12px}.v369w .v369dots{justify-content:center;margin:4px 0 2px}.v369w .v369dots i{width:14px;height:14px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV369={st:v369St,start:function(k){S.rfg={k:k,j:0,open:-1,ps:{}};persist();v369Next()},tap:v369Tap,row:v369Row,gates:V369G,lines:V369L,got:v369Got};
