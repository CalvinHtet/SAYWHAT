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
  ps_petals:["Ember Petals","Ivory, gold and copper fire petals swirling round it."],
  /* v2.28: the rest of ROOMS's redo (QA PASS); pv_feathers and pw_aurora were repainted after Cal's no (below) */
  ps_goldfish:["Honey Orbs","Glowing amber orbs of light drifting round it."],
  ps_planets:["Little Nebula","Three tiny spiral galaxies of star dust circling it."],
  pw_cloud:["Frost Gale","Three gusts of frost wind swirling round it."],
  pw_icefly:["Ice Spirit Flames","White and silver frost flames flickering round it."],
  pw_pawtrail:["Glowing Paw Trail","Frost-light paw prints glowing on the ground behind it."],
  pw_pinecones:["Frost Spikes","A ring of ice spikes rising from the ground round it."],
  pw_snowballs:["Frost Lightning","Arcs of frost lightning crackling round it."],
  pw_snowflakes:["Frost Twinkle","Frost-star sparkles twinkling round it."],
  pw_wisps:["Moonlight Glow","A silver crescent moon glowing behind its head."],
  pv_bolts:["Storm Crackle","Branching fire-lightning arcs crackling round it."],
  pv_embers:["Ember Spiral","Orange and gold embers spiralling round it."],
  pv_gears:["Molten Ring","A ring of lava glowing at its feet."],
  pv_gems:["Amber Shards","Glowing amber crystal shards floating round it."],
  pv_lanterns:["Will-o'-Wisps","Three fire wisps with curling tails circling it."],
  pv_planes:["Forge Sparks","Fire sparks rising round it like a forge."],
  pv_scrolls:["Fire Swirl","A ring of dragonfire swirling round its belly."],
  pv_stars:["Gold Twinkle","Ten gold four-point stars twinkling round it."],
  /* v2.29: Cal's replacements for the two he rejected (ROOMS, at QA) */
  pv_feathers:["Gyro Rings","Two slim rings of molten gold light spin crossways round it."],
  pw_aurora:["Frost Gyro","Two slim rings of frost light spin crossways round it."],
  /* ROOMS's no-hot-pink recolour (5e3fbc25, QA PASS; Cal 12-01): the lines say the new colours */
  ps_phones:["Glow Headphones","Chunky gold headphones with a gold band over the ears, glowing amber cups with a star on each."],
  ps_crown:["Tilted Jewel Crown","A small gold crown tilted to one side between the ears, amber-gold gems, tiny pearl tips."],
  ps_cape:["Heart-Clasp Cape","A tiny champagne satin cape over the back, a warm lining, a gold heart clasp."],
  ps_scarf:["Chunky Striped Scarf","A chunky tan and brown striped knit scarf wound round the base, pompom ends."],
  /* Cal 12-05 via APPROVALS, "No hot pink at all": ROOMS recoloured the soft pinks too (36b5d5a7); the lines follow */
  ps_ruffle:["Lace Ruffle Collar","A frilly ivory lace ruffle round the base with an caramel ribbon bow at the front."],
  ps_pearls:["Heart Pearl Belt","A string of big pearls round the base, a champagne-gold heart charm hanging at the front."],
  ps_pack:["Star Charm Backpack","A champagne mini backpack with gold zips and an caramel star charm."],
  ps_float:["Candy Swim Ring","A cream and amber-gold striped rope ring round its middle, with a small gold bow."]};
  Object.keys(N).forEach(function(id){PCNAME[id]=N[id];try{(PET2||[]).forEach(function(r){if(r&&r[0]===id){r[3]=N[id][0];r[4]=N[id][1]}})}catch(e){}})}catch(e){}})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV292={names:function(){var o={};Object.keys(PCNAME).filter(function(i){return /^(ps|pw|pv)_/.test(i)}).forEach(function(i){o[i]=PCNAME[i]});return o}};
