/* ---------- Cal 2026-12-07 (via APPROVALS): a success picture when allies come home from a crawl ----------
   Cal: "when they return from a dungeon crawl, I want them to have another banner still that shows them holding a treasure bag or a chest
   or something that shows their success from their mission".
   - ROOMS paints ui_win_<id>.webp (900x1200, like ui_hurt_<id>.webp) for the 8 crawl allies (sable, rafe, nova, theo, pip, kit, bram, juno; mara, neo and sera left crawls in 29zz_v379.js).
   - A successful crawl's return window shows it: alone, the ally's picture; a party, the first ally with a picture large and the rest small
     beside it (their own picture, or their figure if theirs isn't painted yet). "Success" stays on the band, no other text on the art.
   - While no one in the party has a picture, the dungeon scene of 29zz_v284.js shows as before. Failed crawls are unchanged. */
function v371Pic(k){try{var id=String(k).split(":")[1];return id?v284Art("win_"+id):null}catch(e){return null}}
var v371Scene0=v284Scene;v284Scene=function(d,party,win,hurt){try{if(win&&party&&party.length){var lead=null;party.forEach(function(k){if(!lead&&v371Pic(k))lead=k});
    if(lead){var rest=party.filter(function(k){return k!==lead});
      return '<div class="v371win'+(rest.length?' v371party':'')+'" style="--c:'+v210Col(lead)+'"><span class="v371bw"><img class="v371big" src="'+esc(v371Pic(lead))+'" alt="'+esc(v210Name(lead))+' with the haul"><span class="v284ban">Success</span></span>'
        +(rest.length?'<div class="v371sm">'+rest.map(function(k){var u=v371Pic(k),L=u?null:v210Look(k);
          return '<span class="v371s" style="--c:'+v210Col(k)+'">'+(u?'<img src="'+esc(u)+'" alt="">':(L?calImg(L,"still",84,""):''))+'<small>'+esc(v210Name(k))+'</small></span>'}).join("")+'</div>':'')
        +'</div>'}}}catch(e){}
  return v371Scene0.apply(this,arguments)};
htabCss("qb-v371-css",".v371win{position:relative;display:flex;gap:8px;align-items:flex-end;justify-content:center;margin:8px 0 10px;padding:10px;border-radius:16px;"
  +"background:radial-gradient(90% 70% at 50% 100%,color-mix(in srgb,var(--c) 40%,transparent),transparent 70%),linear-gradient(180deg,#1a1626,#0d0b14);border:1px solid color-mix(in srgb,var(--c) 45%,transparent)}"
  +".v371bw{position:relative;display:block;width:min(64%,230px);flex:0 1 auto;min-width:0}.v371win:not(.v371party) .v371bw{width:min(78%,280px)}.v371big{display:block;width:100%;aspect-ratio:3/4;height:auto;object-fit:cover;border-radius:12px;box-shadow:0 6px 22px rgba(0,0,0,.5)}"
  +".v371sm{display:flex;flex-direction:column;gap:6px;flex:0 1 84px;min-width:0}.v371s{display:flex;flex-direction:column;align-items:center;gap:2px;width:100%}"
  +".v371s img{width:100%;aspect-ratio:3/4;height:auto;object-fit:cover;border-radius:9px;border:1px solid color-mix(in srgb,var(--c) 50%,transparent)}"
  +".v371s small{font-size:11px;opacity:.85;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
  +".v371bw .v284ban{left:8px;top:8px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV371={pic:v371Pic,scene:function(d,party,win){return v284Scene(v284Dng(d),party,win,{})},modal:function(h){modal(h)}};
/* QA 52b434bb LOW: at 320 a party of 3 stood its side column about 100 px above the big picture; on narrow screens the side tiles share the big picture's height; a drawn figure is fitted whole, a painted picture keeps its top (QA d5fb5db5 NIT) */
htabCss("qb-v371b-css","@media (max-width:360px){.v371party{align-items:stretch}.v371party .v371sm{align-self:stretch}.v371party .v371s{flex:1 1 0;min-height:0}.v371party .v371s>img,.v371party .v371s>.calp{flex:1 1 0;min-height:0;height:0;aspect-ratio:auto;object-fit:cover;object-position:50% 20%}.v371party .v371s>img.calp{object-fit:contain;object-position:50% 100%}}");
