/* ---------- LEAD 12-09: a test hook for Cal's full cosmetics QA (Thu 12-10): the pet pieces drawn by the game's own compositor ----------
   rigtest/lead/petsheet1210.js draws every pet piece on each pet it fits, in every frame (idle, move, sit, sleep, fun move, crying), base
   and evolved form, through pzSprite (the same picture the room, the card and the Pet Store use). Test builds only; nothing in play changes. */
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV398={
  sprite:function(who,f,worn,form){return new Promise(function(done){try{var o=p2(),P=o&&o.own&&o.own[who];if(P)P.form=form?1:0;
      /* a plain stand-in comes back while the composite is drawn: wait for the callback then (or for the cache) */
      var w=worn||{},any=Object.keys(w).some(function(k){return w[k]}),s=pzSprite(who,f,w,function(x){done(x&&x.u||null)});if(s&&s.u&&(!s.plain||!any))done(s.u);
      var key=pzKey(who,f,w),n=0,t=setInterval(function(){if(PZSPR[key]){clearInterval(t);done(PZSPR[key].u)}else if(++n>80){clearInterval(t);done(null)}},100)}catch(e){done(null)}})},
  cl:function(){return pzCl()},name:function(id){try{return (PCNAME[id]||[])[0]||""}catch(e){return ""}},anch:function(k){try{var P=pzData().pets[k];return !!(P&&P.anchors)}catch(e){return false}},evo:function(){return PEVO},pets:function(){return Object.keys(PETS)}};
