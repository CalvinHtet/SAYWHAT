/* ---------- Cal 2026-12-01: the face you pick shows everywhere your card does ----------
   Cal: "when i changed my face in the player card screen, it did not change it for me in the main board player card. Make sure this look is
   synced over all the different menus."
   The Board's own card (29zz_v155.js v55Av, made still and sharp by 29zz_v197.js) drew the standing frame, so a chosen face (29zz_v247.js,
   card.face) showed on the big card, the profile banner, posts and other players' views but not there. It now asks for the face's frame
   the way a card pose does (data-clip, 29zz_v155.js calHyd). */
var v260Av=v55Av;v55Av=function(){var h=v260Av.apply(this,arguments);
  try{var c=pcMine()||{},f=c.face,me=pcMe();if(v247Ok(f)&&v247Has(v247Body(me&&me.look),f)&&h.indexOf("data-clip=")<0)h=h.replace(/<img ([^>]*?class="calp)/,'<img data-clip="fx_'+f+'" data-f="0" $1')}catch(e){}return h};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV260={av:function(){return v55Av()}};
