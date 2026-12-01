/* ---------- Cal 2026-12-01 (UI pass, price via APPROVALS): card faces are bought in the Stylist ----------
   Cal: "In the player card screen, remove the faces. i want these faces to all by purchasable in the stylist shop", at "400 coins" each.
   - The Stylist has an Expressions group: the nine faces (29zz_v247.js V247FX) that have art for your body, 400 coins each. The card shows
     your character with that face; Try on shows it on you in the strip at the top; Equip puts it on your player card everywhere it shows
     (the Board card, your profile banner, posts, saved looks). Equipped once more, Remove takes it off.
   - Slot a_cface (one at a time). The card's face (pcSt().face) follows what is equipped here; a saved look that brings its own face puts that
     one on (and equips it here) when you own it.
   - A player who had picked a face before this keeps it, owned and on, free. */
var V279P=348;/* shows as 400 after the economy's x1.15 (PRICEK, 29zzz_econ.js); Cal asked for 400 */
(function(){try{var g=["a_cface","Expressions"];if(!SLOTS.some(function(x){return x[0]===g[0]}))SLOTS.push(g.slice());if(!QS_GROUPS.some(function(x){return x[0]===g[0]}))QS_GROUPS.push(g.slice());STYLIST[g[0]]=1;
    if(typeof QS_TRYSL!=="undefined"&&QS_TRYSL.indexOf("a_cface")<0)QS_TRYSL.push("a_cface");
    V247FX.forEach(function(f){var sid="bs_cf_"+f[0];if(SHOP.some(function(x){return x[0]===sid}))return;if(!v247Has("m",f[0])&&!v247Has("f",f[0]))return;
      var o={basic:{key:"cface",id:f[0]},b:"basics"};if(!v247Has("m",f[0]))o.fo=1;SHOP.push([sid,"a_cface",f[1],V279P,1,"Your player card wears this face.",o])})}catch(e){}})();
function v279Id(sid){var it=sid&&shopItem(sid);return it&&it[6]&&it[6].basic?it[6].basic.id:""}
/* the card face follows the Stylist (and a saved look's face, when owned, back into the Stylist) */
function v279Sync(){try{if(!S||!S.created)return;var o=pcSt();S.eq=S.eq||{};
    if(o._fs===undefined){o._fs=o.face||"";if(o.face){var sid0="bs_cf_"+o.face;S.owned[sid0]=true;S.eq.a_cface=sid0}persist();return}
    var eqF=S.eq.a_cface&&S.owned[S.eq.a_cface]?v279Id(S.eq.a_cface):"";
    if((o.face||"")!==o._fs){var sid="bs_cf_"+(o.face||"");if(o.face&&S.owned[sid])S.eq.a_cface=sid;else if(!o.face)delete S.eq.a_cface;else{o.face=eqF||"";if(!o.face)delete o.face}}
    else if(eqF!==(o.face||"")){if(eqF)o.face=eqF;else delete o.face}
    o._fs=o.face||""}catch(e){}}
var v279Render=render;render=function(){v279Sync();return v279Render.apply(this,arguments)};
/* the shop card: you, with that face */
var v279Thumb=qsThumb;qsThumb=function(it){if(it&&it[1]==="a_cface"){var f=v279Id(it[0]);try{var img=calImg(lookOf(),"still",150,"").replace("<img ",'<img data-clip="fx_'+f+'" data-f="0" data-hi="2" ');
      return '<div class="qs-img v279img">'+img+'</div>'}catch(e){}}return v279Thumb.apply(this,arguments)};
/* trying one on: the strip at the top shows you with it */
var v279Mirror=qsMirror;qsMirror=function(){var h=v279Mirror.apply(this,arguments);try{var t=QS_TRY&&QS_TRY.a_cface,f=t?v279Id(t):(S.eq.a_cface&&S.owned[S.eq.a_cface]?v279Id(S.eq.a_cface):"");
    if(f&&h.indexOf("data-clip=")<0)h=h.replace(/<img ([^>]*?class="calp)/,'<img data-clip="fx_'+f+'" data-f="0" $1')}catch(e){}return h};
var v279Look=lookOf;lookOf=function(ovr){var L=v279Look.apply(this,arguments);try{if(ovr&&ovr.a_cface!==undefined&&L){}}catch(e){}return L};
htabCss("qb-v279-css",".qs-card .v279img{display:flex;align-items:flex-start;justify-content:center;overflow:hidden}.qs-card .v279img img.calp{width:auto!important;height:190%!important;max-width:none;margin-top:-2%}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV279={sync:v279Sync,rows:function(){return SHOP.filter(function(x){return x[1]==="a_cface"}).map(function(x){return x[0]})}};
