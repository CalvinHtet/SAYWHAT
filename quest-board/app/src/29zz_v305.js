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
  l2:["a_tatleg","tatLeg","Moon Phases","The moon's phases down the shin.",700],
  /* the second pair of each (ROOMS 12-04), a small step up: their rows appear as the art lands */
  a3:["a_tatarm","tatArm","Paper Crane","A folded paper crane on the outer forearm.",750],
  a4:["a_tatarm","tatArm","Twin Swallows","Two swallows in flight up the forearm.",750],
  l3:["a_tatleg","tatLeg","Long Feather","A single long feather down the front of the leg.",750],
  l4:["a_tatleg","tatLeg","Wave Band","A band of curling waves round the calf.",750],
  p3:["a_pierce","pierce","Septum Ring","A thin silver ring through the septum.",650],
  p4:["a_pierce","pierce","Crystal Nose Stud","A tiny crystal stud at the nostril.",650],
  e3:["a_ear","ear","Pearl Studs","A small pearl stud in each ear.",650],
  e4:["a_ear","ear","Ear Climber","A silver cuff that climbs the ear's edge.",650],
  /* the third pair of each (ROOMS 12-04), a step further: 800 tattoos, 700 piercings and earrings */
  a5:["a_tatarm","tatArm","Long-Stem Rose","A single long-stemmed rose up the outer forearm.",800],
  a6:["a_tatarm","tatArm","Mountain Band","A fine-line mountain range round the wrist.",800],
  l5:["a_tatleg","tatLeg","Star Trail","A trail of small stars down the outer calf.",800],
  l6:["a_tatleg","tatLeg","Dagger and Rose","A dagger through a rose on the shin.",800],
  p5:["a_pierce","pierce","Stacked Nose Studs","Two tiny silver studs up one nostril.",700],
  p6:["a_pierce","pierce","Upper Lip Stud","A small silver stud above the centre of the upper lip.",700],
  e5:["a_ear","ear","Triple Hoops","Three tiny silver hoops up the ear's edge.",700],
  e6:["a_ear","ear","Crimson Drop","A small red gem hanging from the lobe on a short gold chain.",700],
  /* the fourth pair of each (ROOMS 12-04, LEAD's swaps: p7 was a second Septum Ring; a7 and l7 renamed away from l1 and a1), 850 / 750 */
  a7:["a_tatarm","tatArm","Bramble Wrap","A thorny bramble winding round the forearm.",850],
  a8:["a_tatarm","tatArm","Lightning Bolt","A jagged lightning bolt down the outer arm.",850],
  l7:["a_tatleg","tatLeg","Coiled Viper","A small viper coiled round the lower leg.",850],
  l8:["a_tatleg","tatLeg","Barbed Band","Two bands of barbed wire round the calf.",850],
  p7:["a_pierce","pierce","Twin Lip Rings","Two thin silver rings at the corners of the lower lip.",750],
  p8:["a_pierce","pierce","Labret Stud","A small silver stud just below the centre of the lower lip.",750],
  e7:["a_ear","ear","Gold Huggies","Two small gold hoops hugging the lobe.",750],
  e8:["a_ear","ear","Industrial Bar","A silver bar across the top of the ear.",750],
  a9:["a_tatarm","tatArm","Howling Wolf","A wolf's head howling up the outer forearm.",900],
  a10:["a_tatarm","tatArm","Hourglass","An hourglass with running sand on the inner forearm.",900],
  /* the sixth set (ROOMS 12-05; LEAD: l9 off a knee web, a prison tattoo; l12 the shark, p10 the dimple studs, clear of the bridge scar) */
  l9:["a_tatleg","tatLeg","Mushroom Cluster","A cluster of speckled mushrooms up the shin.",900],
  l10:["a_tatleg","tatLeg","Scorpion","A scorpion on the calf, its tail hooked at the end.",900],
  l11:["a_tatleg","tatLeg","Raven","A raven swooping down the shin, talons out.",900],
  l12:["a_tatleg","tatLeg","Shark","A shark diving down the shin.",900],
  p9:["a_pierce","pierce","Monroe Stud","A tiny crystal stud above one corner of the upper lip.",800],
  p10:["a_pierce","pierce","Dimple Studs","A tiny silver stud in each cheek, where dimples sit.",800],
  e9:["a_ear","ear","Safety Pin","A silver safety pin through the lobe.",800],
  e10:["a_ear","ear","Chain Cuff","A silver cuff at the top of the ear joined by a fine chain to a stud in the lobe.",800],
  a11:["a_tatarm","tatArm","Octopus","An octopus wrapping its tentacles round the forearm.",950],
  a12:["a_tatarm","tatArm","Cracked Skull","A cracked skull grinning on the outer forearm.",950],
  /* the eighth and last set (ROOMS 12-05; LEAD swapped p11 off a brow bar (fringes hide brows), p12 off a bridge bar (on s3's spot),
     e12 off a dagger (two daggers already)) */
  a13:["a_tatarm","tatArm","Crawling Panther","A black panther crawling down the forearm, claws out.",1000],
  a14:["a_tatarm","tatArm","Lit Match","A struck match burning up the inner forearm.",1000],
  l13:["a_tatleg","tatLeg","Centipede","A centipede crawling up the shin.",950],
  l14:["a_tatleg","tatLeg","Padlock Anklet","A fine chain with a tiny padlock inked round the ankle.",950],
  p11:["a_pierce","pierce","Centre Lip Ring","A thin silver ring through the centre of the lower lip.",850],
  p12:["a_pierce","pierce","Nose Chain","A fine silver chain from a nose stud back to the ear.",850],
  e11:["a_ear","ear","Spike Studs","A small black spike stud in each lobe.",850],
  e12:["a_ear","ear","Key Drop","A tiny silver key hanging from the lobe.",850]};
var V305M={t7:["Crescent","A solid navy crescent on the cheekbone under the outer eye."],t8:["Dagger","A small dagger along the cheekbone."],
  s5:["Claw Trio","Three claw marks along the jaw."],s6:["Lip Nick","A small healed nick at the corner of the lip."],
  /* the fifth set (ROOMS 12-04; s7 swapped off a brow slash, which fringes hide, to an under-eye scar: s3 is the bridge scar) */
  s7:["Under-Eye Scar","A small curved healed line just under one eye."],s8:["Chin Nick","A small healed line across the point of the chin."],
  s9:["Stitch Scar","A healed cut across the cheek with stitch marks either side."],s10:["Burn Mark","A rough healed burn patch low on the cheek."],
  t9:["Wing Flick","A sharp inked flick sweeping out and down from the outer corner of the eye onto the cheekbone."],t10:["Broken Heart","A small heart split by a crack, high on the cheekbone."],
  /* the seventh set (ROOMS 12-05) */
  s11:["Zigzag Scar","A jagged zigzag scar down the cheek."],s12:["Branch Scar","A faint scar branching over the cheek like cracked ice."],
  s13:["Graze","A faded patch of healed scrapes high on the cheekbone."],s14:["Bite Marks","Two small round healed puncture marks on the jaw, like an old bite."],
  t11:["Hanging Spider","A tiny spider hanging on a thread from below the outer eye."],t12:["Serpent Scales","A small patch of serpent scales across the cheekbone."]};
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
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV305={look:function(){var L=lookOf();return {pierce:L.rig.pierce,ear:L.rig.ear,tatArm:L.rig.tatArm,tatLeg:L.rig.tatLeg,markT:L.rig.markT,markS:L.rig.markS}},rows:function(){return SHOP.filter(function(x){return /^pl_/.test(x[0])||/^bs_mark_(t7|t8|t9|t10|t11|t12|s5|s6|s7|s8|s9|s10|s11|s12|s13|s14)$/.test(x[0])}).map(function(x){return x[0]})}};
