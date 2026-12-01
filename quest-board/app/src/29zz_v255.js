/* ---------- Cal 2026-12-01: the Pet Store shows your pet the way the Shop shows you; and it opens at level 10 ----------
   Cal: "Make the pet shop have the same mechanic as the regular shop, where I can also see my character as I'm previewing items. I want to
   see the pet while I'm trying things on. Also make the pet shop be available at level 10. Right now, the only person at level 10 is
   Sydney. So next time she logs in, she should see the splash screen for the pet story unlocking."
   - A pet's clothes page had its picture as a big card at the top, so it scrolled away while you picked pieces lower down. It is now the
     Shop's own character card (.qs-mirror, which 29zz_v160.js / 29zz_v181.js keep stuck to the top while the page scrolls): your pet
     wearing what it has on plus what you are trying, what that is, and the Buy and Take off buttons.
   - PETLV 25 -> 10, then 15 the same day (Cal: "Change the shop to be available at level 15. It's not ready yet"). Everything follows it: the Shop's Pet Store door, the "!" on the Shop, the level-up line ("The Pet Store is open",
     29zz_v179.js) and the one-time unlock window (29zz_v204.js "pets"). A player already past 10 who never had it (S.unl.pets unset) gets
     that window on their next visit; players who had it are not told again. */
PETLV=15;
p2TryHead=function(k){var o=p2(),P=o.own[k];if(!P)return "";var C=pzCl(),tl=p2TryList(k),worn=Object.assign({},pzWorn(k));tl.forEach(function(id){worn[pzSlot(C[id].kind)]=id});
  var sp=null;try{sp=pzSprite(k,0,worn)}catch(e){}var pic=sp?'<img class="p2mirpic" data-pzk="'+esc(pzKey(k,0,worn))+'" src="'+sp.u+'" alt="'+esc(P.n)+'">':"";
  var names=["head","neck","body","aura"].map(function(s){return worn[s]}).filter(function(id){return id&&C[id]}).map(function(id){return esc((PCNAME[id]||[id])[0])});
  var cost=tl.reduce(function(a,id){return a+(PC_PRICE[C[id].kind]||400)},0);
  /* the Shop's card exactly (29zz_v160.js, 29zz_v216.js): what is on, then Checkout (n) and Take off in one row */
  var bask=tl.length?'<div class="qs-bask">'
    +(S.coins>=cost?'<button class="qs-btn" data-act="p2check" data-id="'+k+'">Checkout ('+tl.length+')</button>':'<button class="qs-btn ghost" disabled><i class="coin"></i>'+cost.toLocaleString()+' &middot; need '+(cost-S.coins).toLocaleString()+' more</button>')
    +'<button class="qs-link" data-act="p2tryoff" data-id="'+k+'">Take off</button></div>':"";
  return '<aside class="qs-mirror v60m p2mir'+(tl.length?" trying":"")+'"><div class="qs-glass p2glass">'+pic+'</div><div class="qs-worn"><small>'+(names.length?names.join(" &middot; "):esc(P.n)+" has nothing on")+'</small>'+bask+'</div></aside>'};
htabCss("qb-v255-css",".qs-mirror.p2mir .p2glass{display:flex;align-items:flex-end;justify-content:center;overflow:hidden}.qs-mirror.p2mir .p2mirpic{max-width:92%;max-height:92%;object-fit:contain;display:block;margin:auto}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV255={lv:function(){return PETLV},head:function(k){return p2TryHead(k)}};
