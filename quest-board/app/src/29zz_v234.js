/* ---------- Pet clothes added after release (Cal 11-30: "I want more clothing pieces for the pets"; ROOMS pets_clothes2.md) ----------
   Each piece QA passes gets a row here: [id, creature line, kind, name, line]. It is appended to its line's order (PCNAME_ADD), never
   shuffled in, so no earlier drop changes; it joins the Tuesday/Thursday rotation of its kind (29zz_v232.js) at once. Its art and placement
   live in data/pet_clothes.json (ROOMS); a row whose art is not in yet is skipped by the drop. pzLine is the seeded first set only: the
   names added here are kept out of it (adding them to PCNAME would otherwise reshuffle every line's first order). */
var PET2=[
 ["pw_antlers","wolf","head","Frost Crystal Antlers","A slim silver headband between the ears with two small branching icy cyan ice-crystal antlers, a glint on each tip."],
 ["pv_beret","wyvern","head","Painter's Beret","A deep burgundy beret tilted between the horns, an amber pompom, a small brass paintbrush pin at the side."],
 ["ps_sunhat","slime","head","Straw Sun Hat","A small cream straw sun hat tilted over one ear, a navy ribbon band, a gold daisy pin at the side."],
 ["pw_cowl","wolf","neck","Cable Knit Cowl","A chunky cream cable-knit cowl round the neck, two navy stripes, a silver toggle at the front."],
 ["pv_egg","wyvern","neck","Dragon-Egg Pendant","A tiny cream-and-gold speckled egg held in a silver wire cage, hanging on a fine silver chain."],
 ["pw_parka","wolf","body","Frost Parka","A mustard-amber parka with a white faux-fur hood down on its back, a silver zip and drawstring toggles."],
 ["ps_daisybelt","slime","base","Daisy Chain Belt","A chain of small cream daisies with gold centres on a navy cord round the base, a gold bead at the front."],
 ["pv_argyle","wyvern","body","Amber Argyle Sweater","A cream and amber argyle sweater fitted to each pose, two slits for the wings, gold ribbed cuffs."],
 ["ps_wings","slime","body","Tiny Golden Wings","Two small gold feathered wings on its back, cream inner feathers, fitted to each pose."],
 ["pw_icefly","wolf","aura","Ice Butterflies","About six small frosted-white crystal butterflies with gold edges fluttering round the pup, far apart, solid and outlined."],
 ["pv_gears","wyvern","aura","Clockwork Gears","Six small brass gears of different sizes turning round the wyvern far apart, each with an amber centre."],
 ["ps_planets","slime","aura","Tiny Planets","Three small planets orbiting it (one cream, one navy, one gold with a thin ring), far apart, solid and outlined."],
 ["pv_headlamp","wyvern","head","Miner's Headlamp","A brass headlamp with a bright amber lens on a brown leather strap round the brow below the horns, brass rivets along the strap."],
 ["ps_teacup","slime","head","Teacup Hat","A tiny cream porcelain teacup worn right way up on its head between the ears, a gold rim and handle, a navy dot pattern."],
 ["pw_earmuffs","wolf","head","Snowball Earmuffs","Fluffy white earmuffs on the sides of the head on a thin silver band arching between the ears, a navy snowflake on each puff."],
 ["pw_icicles","wolf","neck","Icicle Fang Necklace","A tan leather cord round the neck with three small frosted-white icicle fangs and silver bead caps."],
 ["ps_pompom","slime","base","Pompom Fringe Band","A navy band round the base hung with a row of fluffy cream pompoms, a gold bead between each."],
 ["pv_compass","wyvern","neck","Brass Compass Necklace","A small brass compass on a brown leather cord, an amber needle, a cream enamel rim."],
 ["pw_sweater","wolf","body","Snowflake Knit Sweater","A cream knit sweater fitted to each pose, a navy snowflake band down the back and flank, a navy ribbed neck and cuffs."],
 ["pv_saddle","wyvern","body","Tiny Rider's Saddle","A small brown leather saddle on its back between the wings, brass stirrups, an amber blanket under it with gold trim."],
 ["ps_shell","slime","body","Spiral Shell","A cream and gold spiral snail shell worn on its back, a navy stripe along the spiral, fitted to each pose."],
 ["pw_tophat","wolf","head","Tiny Frost Top Hat","A small slate blue-grey top hat tilted between the ears, a silver satin band, an amber snowflake pin at the side."],
 ["pv_halo","wyvern","head","Floating Ember Ring","A small circlet of solid amber embers floating just above its head between the horns, gold sparks between them."],
 ["pw_feathers","wolf","neck","Snow Owl Feather Collar","A collar of soft white feathers round the neck, a row of small silver beads, an amber bead at the front."],
 ["pv_mantle","wyvern","neck","Velvet Collar Mantle","A short burgundy velvet mantle round the neck and shoulders, gold braid trim, an amber clasp at the front."],
 ["ps_chainbelt","slime","base","Gold Chain Belt","A chunky gold chain round the base, an amber teardrop charm hanging at the front."],
 ["pw_gilet","wolf","body","Quilted Frost Gilet","A quilted burgundy gilet fitted to each pose, a silver zip and pull, a high cream fleece collar."],
 ["pv_feathers","wyvern","aura","Golden Feathers","About six small gold feathers drifting round the wyvern at mid height, amber tips, solid and outlined."],
 ["pw_pawtrail","wolf","aura","Frost Paw Trail","A loose ring of small solid silver-white paw prints floating round the pup at mid height, a few amber specks between."],
 ["ps_petals","slime","aura","Drifting Petals","About eight cream and gold flower petals drifting round it at mid height, far apart."],
 ["ps_cardigan","slime","body","Cream Knit Cardigan","A cropped cream cable-knit cardigan wrapped round the lower body, navy edging, two gold buttons, fitted to each pose."],
 ["pv_bolts","wyvern","aura","Spark Bolts","Small solid amber lightning bolts with gold edges hovering in a wide low ring round the wyvern, far apart."],
 ["ps_fireflies","slime","aura","Gold Fireflies","Six small solid amber-gold fireflies circling it, each with a tiny cream wing pair, far apart."],
 ["pw_wisps","wolf","aura","Frost Wisp Orbs","Five small frosted white orbs with a thin gold rim, each in a soft frost halo with gold sparkles, floating round the pup far apart."],
 ["ps_sailor","slime","head","Navy Sailor Cap","A small navy sailor cap between the ears, a wide cream band, a tiny gold anchor charm at the front."],
 ["pv_apron","wyvern","body","Smith's Leather Apron","A brown leather apron fitted to each pose, brass rivets, a dark brown scorch mark on the front, the wings free."],
 ["pw_snowcrown","wolf","head","Snowdrop Crown","A ring of small white snowdrop blossoms on a twisted silver wire between the ears, an amber bead at the front."],
 ["pv_horncaps","wyvern","head","Brass Horn Caps","Brass sheaths over both horns, each with a small amber gem and a ring of rivets at the base."],
 ["pw_ranger","wolf","head","Little Ranger Hat","A small cream felt ranger hat with a pinched crown tilted between the ears, a silver band, an amber pin."],
 ["pv_toque","wyvern","head","Tiny Chef Toque","A small white pleated chef's toque between the horns, an amber band, a brass pin."],
 ["ps_bunnyears","slime","head","Bunny Ear Band","A gold headband between the ears with two tall cream bunny ears, gold inner lining."],
 ["ps_partyhat","slime","head","Party Hat","A small cream and gold striped cone party hat tilted between the ears, a fluffy navy pompom on top."],
 ["pw_earcuffs","wolf","head","Bell Ear Cuffs","A silver cuff round the base of each ear, each with a tiny silver bell and an amber bead."],
 ["ps_bells","slime","base","Jingle Bell Belt","A navy cord round the base hung with small silver jingle bells, a gold bead between each."],
 ["ps_tassels","slime","base","Tassel Band","A cream band round the base with a row of small gold tassels."]
];
var V234ADDED={};
PET2.forEach(function(r){var id=r[0],line=r[1];if(!PCNAME_ADD[line]||V234ADDED[id])return;V234ADDED[id]=1;PCNAME[id]=[r[3],r[4]];PCNAME_ADD[line].push(id);PCNAME_KIND[id]=r[2]});
var v234Line=pzLine;pzLine=function(line){return v234Line.apply(this,arguments).filter(function(id){return !V234ADDED[id]})};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV234={wear:function(id){var c=pzCl()[id];if(!c)return false;var sl=c.kind==="base"?"neck":c.kind;if(!S.petw||typeof S.petw!=="object")S.petw={};if(!S.petw[c.pet])S.petw[c.pet]={};S.petw[c.pet][sl]=id;try{persist();render()}catch(e){}return sl},rows:PET2,added:V234ADDED,cell:function(id,f){var who=pzCl()[id]&&pzCl()[id].pet,fi=pzFrameInfo(who,f),r=pzPlace(id,who,f,fi,false);return r?r.c.cell:null}};
