/* ---------- Cal 2026-12-05 (screenshot of the Garden window at night): "Make the garden automatically light up at night from the street
   lamps. Right now I can't see anything" ----------
   The Garden is the one open-air room drawn with the night itself (20_loft.js lfRoomLight, out): every indoor room is lit whenever it
   is dark (lfInLS), but the lot kept the full night shade, and its lamps only cut small pools out of it. After dark the Garden is now lit
   by its lamps:
   - the night shade over the lot is lifted towards warm lamplight (V337.lift at full night, less at dusk), so the beds, paths and
     people read; the sky, the stars and the Loft outside stay as they are;
   - every lamp in the Garden (the Lantern Posts, the greenhouse, the grow lamps) throws a wider, brighter pool (V337.r, V337.k).
   Day and every other room are unchanged. */
/* Cal 12-05 (via APPROVALS, after the first version's even lift): "pools of light": darker, with brighter pools round each lamp.
   So the lot keeps most of the night shade (V337.lift is small now, only enough that nothing is pitch black), and each lamp lights a
   real pool: a bright core (its radius x V337.r, strength x V337.k) and a wide soft halo round it (V337.halo: radius x, strength) that
   carries light onto the beds and paths near it. A Garden with no lamps of its own yet gets V337.moon: a little more lift (moonlight). */
var V337={lift:.14,moon:.26,warm:"#ffe2b8",r:1.8,k:1.8,halo:[3.6,.62],
  /* QA 3847624d: the Garden Estate's wall sconces (painted into its walls, gdw_s2) are its brightest lamps but lit nothing. Each now throws
     a pool on the wall and the bed below it, smaller than a Lantern Post's: [x,y,z,colour,r,k], set a little out from the wall
     (measured on the wall art: one on the left wall, three on the right) */
  sconce:{gdw_s2:[[.6,7.8,96],[6.6,.6,96],[11.8,.6,96],[16.9,.6,96]]},sconceL:["#ffc478",1.5,.5]};
/* a lamp that throws a pool: warm light (the Lantern Posts), not the grow lamps' violet or the greenhouse's cool glass glow, which stay
   as they were (a halo of those read as a violet fog over the beds) */
function v337Warm(q){var c=String(q&&q[3]||"");if(!/^#[0-9a-f]{6}$/i.test(c))return false;var r=parseInt(c.slice(1,3),16),b=parseInt(c.slice(5,7),16);return r-b>60}
/* the night plan for the Garden: how far the shade is lifted and the lights it is drawn with (d: 0 by day, 1 at full night) */
function v337Plan(lights,d){var own=(lights||[]).filter(v337Warm),lift=(own.length?V337.lift:V337.moon)*d;
  var core=(lights||[]).map(function(q){if(!v337Warm(q))return q;var o=q.slice();o[4]=(q[4]||3)*(1+(V337.r-1)*d);o[5]=Math.min(1,(q[5]||.6)*(1+(V337.k-1)*d));return o});
  var halo=own.map(function(q){var o=q.slice();o[4]=(q[4]||3)*V337.halo[0];o[5]=V337.halo[1]*d;return o});
  return {lift:lift,lights:halo.concat(core)}}
var v337Light=lfRoomLight;lfRoomLight=function(C,uid,t,out){
  if(t!=="garden"||!out)return v337Light.apply(this,arguments);
  var L0;try{L0=lfLS()}catch(e){return v337Light.apply(this,arguments)}
  var d=lfCl((L0.dark-.12)/.5,0,1);if(d<=0)return v337Light.apply(this,arguments);
  var sc=(V337.sconce[C.shellK]||[]).map(function(q){return [q[0],q[1],q[2]].concat(V337.sconceL)});
  var keepLS=lfLS,keepL=C.lights,P=v337Plan((keepL||[]).concat(sc),d);
  lfLS=function(){var q=keepLS.apply(this,arguments);return Object.assign({},q,{mul:lfMix(q.mul,V337.warm,P.lift)})};
  C.lights=P.lights;
  try{return v337Light.apply(this,arguments)}finally{lfLS=keepLS;C.lights=keepL}};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV337={cfg:V337,plan:v337Plan,warm:v337Warm,sconces:function(k){return (V337.sconce[k]||[]).length},/* how dark it is now, and how much the Garden is lifted (0 by day) */now:function(){var L=lfLS();return {dark:L.dark,lift:lfCl((L.dark-.12)/.5,0,1),phase:L.phase}}};
