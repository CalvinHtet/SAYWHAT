/* ---------- Cal 2026-12-07 (via APPROVALS): an ally's window opens on their card, never the avatar ----------
   Cal, on Pip's window: "I dont want the avatar in the screen such as this one for pip. The splash screen should be the animated card".
   The five story allies (Mara, Nova, Rafe, Sable, Theo) already open on their loop (29zz_v355.js). The seven allies rescued in crawls
   (Pip, Luna the Conductor (was Mara), Kit, Bram, Juno, Neo, Seraphine) have no card art yet, so their window showed the avatar figure on a spotlight.
   Now a rescued ally's window opens on, in order:
   1. their loop, ui_ally_<id>_loop.mp4 (poster ui_ally_<id>_loop.webp or the still), played like the story allies' loops;
   2. their still card, ui_ally_<id>.webp;
   3. until ROOMS paints those: a card-shaped tile in their colour with their initial (the name is the heading just under it), the same shape as the loop. Never the figure. */
function v366Url(n){try{return (window.QBART&&QBART[n])||(typeof v355Url==="function"?v355Url(n):null)}catch(e){return null}}
function v366Art(id,nm){var u=typeof v355Url==="function"?v355Url("ui_ally_"+id+"_loop.mp4"):null,still=v366Url("ui_ally_"+id+".webp");
  if(u){var ps=v366Url("ui_ally_"+id+"_loop.webp")||still||"",rm=typeof V213RM!=="undefined"&&V213RM;
    return '<video class="v355 tmj-art" data-ally="'+esc(id)+'" muted playsinline webkit-playsinline loop preload="auto" disablepictureinpicture aria-hidden="true"'+(ps?' poster="'+esc(ps)+'"':'')+(rm?'':' autoplay src="'+esc(u)+'"')+'></video>'}
  if(still)return '<img class="tmj-art v366still" src="'+esc(still)+'" alt="">';
  return '<div class="tmj-art v366tile" aria-hidden="true"><b>'+esc(String(nm||"?").charAt(0).toUpperCase())+'</b></div>'}
var v366Open=v362Open;v362Open=function(kind,id){if(kind!=="npc")return v366Open.apply(this,arguments);
  var n=v362Npc(id);if(!n)return;var I=v362NpcInfo(n);
  var h='<div class="card box2 tmj v362w" style="--tac:'+I.ac+'"><span class="label">Ally</span>'+v366Art(n.id,I.nm)
    +'<h2>'+esc(I.nm)+'</h2>'+(I.role?'<span class="chip">'+esc(I.role)+'</span>':'')+'<p class="note">'+esc(n.line||"")+'</p>'
    +'<span class="label v362h">For the team</span><p class="tmj-buff">'+esc(n.buff&&n.buff.text||"")+'</p>';
  modal(h+'<div class="row"><button class="btn" data-act="mclose">Close</button></div></div>');try{if(typeof v355Watch==="function")v355Watch()}catch(e){}};
htabCss("qb-v366-css",".v362w .v366still,.v362w video.tmj-art{width:100%;aspect-ratio:720/400;height:auto;max-height:260px;object-fit:cover;border-radius:14px;display:block}"
  +".v362w .v366tile{width:100%;aspect-ratio:720/400;height:auto;max-height:260px;border-radius:14px;display:grid;place-items:center;box-sizing:border-box;padding:12px;"
  +"background:radial-gradient(120% 90% at 50% 110%,color-mix(in srgb,var(--tac) 55%,transparent),transparent 60%),linear-gradient(160deg,#1d1a28,#0f0d16);border:1px solid color-mix(in srgb,var(--tac) 45%,transparent)}"
  +".v362w .v366tile b{font:800 72px/1 var(--font-display);color:#fff;text-align:center;letter-spacing:.02em;text-shadow:0 0 18px color-mix(in srgb,var(--tac) 70%,transparent),0 4px 16px rgba(0,0,0,.6);overflow-wrap:anywhere}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV366={art:v366Art};try{if(window.__qbV362)window.__qbV362.open=function(k,id){return v362Open(k,id)}}catch(e){}
