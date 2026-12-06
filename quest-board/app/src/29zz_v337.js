/* ---------- Cal 2026-12-05 (screenshot of the Garden window at night): "Make the garden automatically light up at night from the street
   lamps. Right now I can't see anything" ----------
   The Garden is the one open-air room drawn with the night itself (20_loft.js lfRoomLight, out): every indoor room is lit whenever it
   is dark (lfInLS), but the lot kept the full night shade, and its lamps only cut small pools out of it. After dark the Garden is now lit
   by its lamps:
   - the night shade over the lot is lifted towards warm lamplight (V337.lift at full night, less at dusk), so the beds, paths and
     people read; the sky, the stars and the Loft outside stay as they are;
   - every lamp in the Garden (the Lantern Posts, the greenhouse, the grow lamps) throws a wider, brighter pool (V337.r, V337.k).
   Day and every other room are unchanged. */
var V337={lift:.5,warm:"#ffe2b8",r:1.6,k:1.35};
var v337Light=lfRoomLight;lfRoomLight=function(C,uid,t,out){
  if(t!=="garden"||!out)return v337Light.apply(this,arguments);
  var L0;try{L0=lfLS()}catch(e){return v337Light.apply(this,arguments)}
  var d=lfCl((L0.dark-.12)/.5,0,1);if(d<=0)return v337Light.apply(this,arguments);
  var keepLS=lfLS,keepL=C.lights;
  lfLS=function(){var q=keepLS.apply(this,arguments);return Object.assign({},q,{mul:lfMix(q.mul,V337.warm,V337.lift*d)})};
  C.lights=(keepL||[]).map(function(q){var o=q.slice();o[4]=(q[4]||3)*(1+(V337.r-1)*d);o[5]=Math.min(1,(q[5]||.6)*(1+(V337.k-1)*d));return o});
  try{return v337Light.apply(this,arguments)}finally{lfLS=keepLS;C.lights=keepL}};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV337={cfg:V337,/* how dark it is now, and how much the Garden is lifted (0 by day) */now:function(){var L=lfLS();return {dark:L.dark,lift:lfCl((L.dark-.12)/.5,0,1),phase:L.phase}}};
