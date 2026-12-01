/* ---------- Cal 2026-11-30: card faces (docs/specs/2026-11-30_SPEC_faces_poses.md) ----------
   "for all characters, I want different faces that are the same as the face emotes in maplestory (F2-F8) or something close enough."
   Nine faces drawn by ROOMS (QA-passed per body): Smile, Troubled, Cry, Angry, Shocked, Blank Stare, Love, Wink, Fierce. On the player
   card a Face row (free, like the poses) picks one; it shows wherever the card shows (the big card, the profile banner, card posts and
   other players' views: card.face, whitelisted like card.pose). The Loft keeps the normal face.
   Each face is a still pose: the standing pose with its face swapped in (src/look.js layers fx_<id>), its own tinted eye colour where
   the eye opening differs (angry, shock, wink, fierce), no eye colour where the eyes are drawn shut or as lines (smile, cry, blank,
   love), the default one for troubled (QA's review). A face is offered only when its art exists for the player's body. */
var V247FX=[["smile","Smile","none"],["troubled","Troubled","keep"],["cry","Cry","none"],["angry","Angry","own"],["shock","Shocked","own"],["blank","Blank Stare","none"],["love","Love","none"],["wink","Wink","own"],["fierce","Fierce","own"]];
function v247Has(b,id){var f=b+"_fx_"+id+"_front.webp";try{return !!((window.QBART&&QBART[f])||(QBLoft.data&&QBLoft.data.arthash&&QBLoft.data.arthash[f]))}catch(e){return false}}
/* the body the rig really draws (src/look.js: choice.body, else the creator default), never the save's sex field (QA: a body-less rig drew m) */
function v247Body(look){try{var s=(look&&look.rig&&look.rig.body)||(QBLoft.data&&QBLoft.data.creator&&QBLoft.data.creator.defaults&&QBLoft.data.creator.defaults.body)||"m";return /^f/.test(s)?"f":"m"}catch(e){return "m"}}
function v247Faces(b){return V247FX.filter(function(x){return v247Has(b,x[0])})}
/* the poses and clips, added to the rig's own (the same objects the bridge renders from) */
(function reg(){if(!window.QBLoft||!QBLoft.poses||!QBLoft.clips){setTimeout(reg,300);return}var P=QBLoft.poses,C=QBLoft.clips,idle=P.idle;if(!idle)return;
  V247FX.forEach(function(x){var id=x[0],sw={face:"fx_"+id,mouth:null};if(x[2]==="none")sw.iris=null;else if(x[2]==="own")sw.iris="fx_"+id+"_iris";
    P["fxp_"+id]=Object.assign({},idle,{swap:sw});C["fx_"+id]={keys:["fxp_"+id,"fxp_"+id],frames:2,fps:1,loop:true}})})();
/* the card: a face is a Stand variant, offered through the pose list but never shown in the Pose row */
V247FX.forEach(function(x){PCPOSE.push(["fx_"+x[0],x[1],"fx_"+x[0],0]);PCPOSEOK["fx_"+x[0]]=1});
function v247Ok(id){return !!id&&V247FX.some(function(x){return x[0]===id})}
var v247Mine=pcMine;pcMine=function(){var r=v247Mine.apply(this,arguments);try{var o=pcSt();if(v247Ok(o.face))r.face=o.face}catch(e){}return r};
var v247Safe=pcSafe;pcSafe=function(c){var r=v247Safe.apply(this,arguments);try{if(r&&c&&v247Ok(c.face))r.face=c.face}catch(e){}return r};
var v247Html=pcHtml;pcHtml=function(p,H,tryBg,tryPose){try{var card=p.me?pcMine():(p.card||{}),pose=tryPose||card.pose||"stand",fc=V247TRY!=null&&p.me?V247TRY:card.face;
    if(pose==="stand"&&v247Ok(fc)&&v247Has(v247Body(p.look),fc))return v247Html.call(this,p,H,tryBg,"fx_"+fc)}catch(e){}return v247Html.apply(this,arguments)};
var V247TRY=null;
/* the Face row in the player card window */
function v247Row(){var b=v247Body(lookOf()),L=v247Faces(b);if(!L.length)return "";var cur=pcSt().face||"";
  return '<div class="pc-faces" role="group" aria-label="Face"><span class="label">Face</span><div class="pc-fl">'+[["","Default"]].concat(L).map(function(x){var on=(x[0]||"")===(v247Ok(cur)?cur:"");
    return '<button type="button" class="pc-pose v247f'+(on?" on":"")+'" data-v247="'+x[0]+'" aria-pressed="'+on+'">'+esc(x[1])+'</button>'}).join("")+'</div></div>'}
var v247Open=pcOpen;pcOpen=function(){var r=v247Open.apply(this,arguments);
  try{var m=document.querySelector("#layer .pcm");if(m){[].forEach.call(m.querySelectorAll('.pc-poses [data-id^="fx_"]'),function(x){x.remove()});var pr=m.querySelector(".pc-poses");if(pr&&pr.querySelectorAll(".pc-pose").length<2)pr.remove();
      var row=m.querySelector(".pc-row");if(row&&!m.querySelector(".pc-faces"))row.insertAdjacentHTML("beforebegin",v247Row())}}catch(e){}return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v247]");if(!b)return;e.preventDefault();e.stopPropagation();var id=b.dataset.v247,o=pcSt();
  if(id&&!v247Ok(id))return;if((o.face||"")===id)return;if(id)o.face=id;else delete o.face;persist();try{socPublish(true)}catch(x){}pcOpen();render()},true);
htabCss("qb-v247-css",".pc-faces{margin:12px 0 0}.pc-faces .label{display:block;text-align:center;margin-bottom:6px}.pc-faces .pc-fl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV247={faces:function(b){return v247Faces(b||v247Body(lookOf()))},open:function(){pcOpen()},set:function(id){var o=pcSt();if(id)o.face=id;else delete o.face}};
