/* ---------- v2.27 candidate (QA): the redone slime auras get their own names and lines ----------
   ROOMS repainted seven slime auras (Cal: "Remove hot pink and use a color palette that compliments each pet"; QA PASS 751c25a2 and
   2b9a7fda), but the Pet Store still read the old names and lines (a hot pink comet, plum smoke, wrapped sweets, satin bows). Names from
   ROOMS's redo (shots/pending_art/pets/pet_brands_existing.md); lines say what the new art shows. */
(function(){try{var N={
  ps_comet:["Shooting Star","Three gold shooting stars with curved tails circling it."],
  ps_flames:["Spirit Fire Hoop","An ivory and gold fire hoop round it, small flames riding the rim."],
  ps_candies:["Gold Pulse","Two rings of gold light pulsing out across the ground beneath it."],
  ps_ribbons:["Light Ribbons","Two gold ribbons of light flowing round it."],
  ps_fireflies:["Rising Lights","Small ivory and gold lights drifting up around it."],
  ps_sparkle:["Sparkle Ring","A ring of tiny four-point stars in ivory and champagne twinkling round it."],
  ps_petals:["Ember Petals","Ivory, gold and copper fire petals swirling round it."]};
  Object.keys(N).forEach(function(id){PCNAME[id]=N[id];try{(PET2||[]).forEach(function(r){if(r&&r[0]===id){r[3]=N[id][0];r[4]=N[id][1]}})}catch(e){}})}catch(e){}})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV292={names:function(){var o={};["ps_comet","ps_flames","ps_candies","ps_ribbons","ps_fireflies","ps_sparkle","ps_petals"].forEach(function(i){o[i]=PCNAME[i]});return o}};
