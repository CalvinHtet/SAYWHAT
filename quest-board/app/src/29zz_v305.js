/* ---------- The Tattoo Parlor's own pieces: piercings, earrings, arm and leg tattoos, and the new face marks ----------
   Cal 12-01: tattoos (arm, leg, face), scars, piercings and earrings in the Tattoo Parlor; "clothes should behave normally and cover tattoos
   if worn over them". Slots decided with ROOMS on 12-02 (docs/specs/2026-12-02_SPEC_parlor_closet.md): data/rig.json pierce (over the
   brows and nose, under glasses and hair), ear (over the hair, under hats), tatArm and tatLeg (on the skin, under every piece of clothing);
   src/look.js draws <b>_prc_<id>_front, <b>_ear_<id>_front/_back, <b>_tat_<id>_front/_back.
   - lookOf carries what you wear (or try on) in a_pierce, a_ear, a_tatarm and a_tatleg to the drawing, as it does for face marks.
   - Each piece is a Shop row only once its art is in the build, so the Parlor shows nothing it can't draw (the Parlor's order and its
     level drops are 29zz_v296.js). Names are ROOMS's; placeholders until a piece is named.
   - The face marks ROOMS added for the Parlor (t7, t8, s5, s6) join the existing ones (29zz_v152.js). */
var V305P={
  p1:["a_pierce","pierce","Nose Ring","A small gold hoop at the nostril.",600],
  p2:["a_pierce","pierce","Side Lip Ring","A thin silver ring at the far corner of the lip.",600],
  e1:["a_ear","ear","Small Gold Hoops","A pair of small gold hoops.",600],
  e2:["a_ear","ear","Chain Drop","A single long fine chain hanging from one ear.",600],
  a1:["a_tatarm","tatArm","Arm Snake","A snake winding down the arm, shoulder to wrist.",700],
  a2:["a_tatarm","tatArm","Inner-Arm Moth","A moth with open wings on the inner forearm.",700],
  l1:["a_tatleg","tatLeg","Thorn Vine Anklet","A thorn vine wrapped round the ankle.",700],
  l2:["a_tatleg","tatLeg","Moon Phases","The moon's phases down the shin.",700]};
var V305M={t7:["Crescent","A solid navy crescent on the cheekbone under the outer eye."],t8:["Dagger","A small dagger along the cheekbone."],
  s5:["Claw Trio","Three claw marks along the jaw."],s6:["Lip Nick","A small healed nick at the corner of the lip."]};
function v305Art(stem){try{var D=window.QBDATA,QA=window.QBART;return ["m","f"].some(function(b){var n=b+"_"+stem+"_front.webp";return !!((QA&&QA[n])||(D&&D.arthash&&D.arthash[n]))})}catch(e){return false}}
var V305FILE={pierce:"prc",ear:"ear",tatArm:"tat",tatLeg:"tat"};
function v305Rows(){try{
    Object.keys(V305P).forEach(function(id){var p=V305P[id],sid="pl_"+id;if(SHOP.some(function(x){return x[0]===sid})||!v305Art(V305FILE[p[1]]+"_"+id))return;
      SHOP.push([sid,p[0],p[2],p[4],1,p[3],{basic:{key:p[1],id:id},b:"basics",icon:V305FILE[p[1]]+"_"+id}])});
    Object.keys(V305M).forEach(function(id){var sid="bs_mark_"+id;if(SHOP.some(function(x){return x[0]===sid})||!v305Art("mark_"+id))return;var tat=id.charAt(0)==="t";
      SHOP.push([sid,tat?"a_tattoo":"a_scar",V305M[id][0],PCMARKP[id.charAt(0)],1,V305M[id][1],{basic:{key:tat?"markT":"markS",id:id},b:"basics",icon:"mark_"+id}])})}catch(e){}}
v305Rows();
var v305Look=lookOf;lookOf=function(ovr,base){var L=v305Look.apply(this,arguments);
  try{["a_pierce","a_ear","a_tatarm","a_tatleg"].forEach(function(sl){var id=(ovr&&ovr[sl]!==undefined)?ovr[sl]:(base?null:((S.eq&&S.eq[sl]&&S.owned&&S.owned[S.eq[sl]])?S.eq[sl]:null));
      var it=id?shopItem(id):null,bs=it&&it[6]&&it[6].basic;if(!bs)return;L.rig=Object.assign({},L.rig);L.rig[bs.key]=bs.id})}catch(e){}return L};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV305={look:function(){var L=lookOf();return {pierce:L.rig.pierce,ear:L.rig.ear,tatArm:L.rig.tatArm,tatLeg:L.rig.tatLeg,markT:L.rig.markT,markS:L.rig.markS}},rows:function(){return SHOP.filter(function(x){return /^pl_/.test(x[0])||/^bs_mark_(t7|t8|s5|s6)$/.test(x[0])}).map(function(x){return x[0]})}};
