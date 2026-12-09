/* ---------- Cal 2026-12-08: more dungeons, 8 treasures each (docs/specs/2026-12-08_SPEC_dungeons_expansion.md) ----------
   Cal: "There is a lvl 24 dungeon, and then the next one is 48 and then 62. This is spread way too far apart. Not enough dungeon crawl
   content. Lets make create even more dungeon crawls ... Add at 8 treasures that can be claimed in each dungeon. Weather that is an ally or
   more armory pieces. Or custom items that can only be claimed from there." On LEAD's plan: new dungeons "Yes", the mix "Yes", and "Not
   every crawl needs allies. 8 total is enough. But space them out".
   - Six new dungeons between the old seven, so one every 6 to 8 levels: Ghost Mall Food Court 7, Drowned Library 19, Abandoned Ice Rink 31
     (not 30: that is a class gate, and Cal 12-01 wants one unlock a level), Night Market Underpass 42, Sunken Aquarium 55, Starlit
     Observatory 70. Minutes and coins step between their neighbours'. They join 29zz_v274.js's table, so the level plan spreads the other
     unlocks around them.
   - No new allies: the old dungeons keep theirs, so allies come every other dungeon.
   - Treasures: each new dungeon has a 3-piece armory set and 3 relics, and the old ones get relics. Then 2 dungeon-only wearables each come in
     phase 2. As with 29zz_v216.js, a treasure can only be found once its picture exists (ui_tr_<set>_<id>.webp): until ROOMS paints it the
     dungeon simply has fewer chests, and a dungeon with none shows no chest row and never counts as cleared.
   - A scene falls back to its own colour until ROOMS's ui_crawl_<id>_win/fail.webp lands.
   - Not drawn in the Armory room yet: where (and whether) the new sets and relics stand there is ROOMS's call, without crowding the room. */
var V382NEW=[
  {after:"cellar",id:"foodcourt",name:"Ghost Mall Food Court",lv:7,mins:40,c:70,ic:"\u{1F35F}",tag:"Every tray is still warm. Nobody has eaten here in years.",key:["luck","haul"],base:64,
    grad:"linear-gradient(180deg,#2a1830,#5a2f4a 58%,#2d2230 59%,#151018)"},
  {after:"metro",id:"library",name:"Drowned Library",lv:19,mins:50,c:115,ic:"\u{1F4DA}",tag:"The books float. Some of them read back.",key:["luck","grit"],base:58,
    grad:"linear-gradient(180deg,#10202a,#24485a 58%,#1b2a30 59%,#0c1418)"},
  {after:"sewer",id:"rink",name:"Abandoned Ice Rink",lv:31,mins:75,c:180,ic:"\u{26F8}",tag:"The lights hum over ice that never melts.",key:["grit","might"],base:52,
    grad:"linear-gradient(180deg,#0f1a2e,#3a6a9a 58%,#b8d4ec 59%,#5a7a96)"},
  {after:"tower",id:"market",name:"Night Market Underpass",lv:42,mins:105,c:275,ic:"\u{1F3EE}",tag:"Lanterns, smoke, and stalls that move when you blink.",key:["haul","luck"],base:58,
    grad:"linear-gradient(180deg,#1a0f14,#5a2418 58%,#2a2024 59%,#120c0e)"},
  {after:"mines",id:"aquarium",name:"Sunken Aquarium",lv:55,mins:150,c:400,ic:"\u{1F420}",tag:"The glass cracked. The fish moved in.",key:["grit","luck"],base:50,
    grad:"linear-gradient(180deg,#061a24,#0e4a5a 58%,#0a2a30 59%,#04141a)"},
  {after:"arcade",id:"observatory",name:"Starlit Observatory",lv:70,mins:210,c:590,ic:"\u{1F52D}",tag:"The telescope points at a sky that isn't ours.",key:["might","luck"],base:48,
    grad:"linear-gradient(180deg,#0a0820,#2a2060 58%,#1a1830 59%,#08061a)"}];
var V382SETS={
  court:{name:"Food Court Regalia",art:"court",lore:"Somebody ruled the food court once. They left their armour by the fountain.",bonus:{text:"Dungeon crawls bring home 3% more coins",mission:.03},
    pieces:[{id:"tray_buckler",name:"Tray Buckler",d:"A cafeteria tray, riveted round and strapped on for a shield.",buff:{text:"Dungeon crawls bring home 2% more coins",mc:.02}},
      {id:"skewer_spear",name:"Skewer Spear",d:"Still smells faintly of grilled onions.",buff:{text:"Dungeon crawls come back 2% sooner",mt:.02}},
      {id:"paperhat_helm",name:"Paper-Hat Helm",d:"Folded so many times it turned to armour.",buff:{text:"Every quest earns 1% more XP",xp:1}}]},
  archivist:{name:"The Archivist's Kit",art:"archivist",lore:"The last librarian never left. Their kit dried out on the top shelf.",bonus:{text:"Dungeon crawls bring home 3% more coins",mission:.03},
    pieces:[{id:"quill_rapier",name:"Quill Rapier",d:"The nib is sharper than it should be.",buff:{text:"Dungeon crawls bring home 2% more coins",mc:.02}},
      {id:"bookbinder_bracers",name:"Bookbinder's Bracers",d:"Leather from a hundred old covers.",buff:{text:"Dungeon crawls come back 2% sooner",mt:.02}},
      {id:"lamp_helm",name:"Reading-Lamp Helm",d:"It switches on when someone whispers.",buff:{text:"Every quest earns 1% more XP",xp:1}}]},
  frostline:{name:"Frostline Armour",art:"frostline",lore:"Skated out of the cold by someone who never came back for it.",bonus:{text:"Dungeon crawls bring home 3% more coins",mission:.03},
    pieces:[{id:"skate_glaive",name:"Skate-Blade Glaive",d:"Two skate blades bolted to a hockey stick. It works.",buff:{text:"Dungeon crawls bring home 2% more coins",mc:.02}},
      {id:"frost_visor",name:"Frost Visor",d:"Never fogs. Never thaws.",buff:{text:"Dungeon crawls come back 2% sooner",mt:.02}},
      {id:"rink_plate",name:"Rink Plate",d:"Cut from the boards around the ice.",buff:{text:"Every quest earns 1% more XP",xp:1}}]},
  stall:{name:"The Stallkeeper's Gear",art:"stall",lore:"The stall that moved the most was run by someone in this.",bonus:{text:"Dungeon crawls bring home 3% more coins",mission:.03},
    pieces:[{id:"lantern_mace",name:"Lantern Mace",d:"A paper lantern with an iron heart.",buff:{text:"Dungeon crawls bring home 2% more coins",mc:.02}},
      {id:"abacus_gauntlets",name:"Abacus Gauntlets",d:"The beads click when a deal is bad.",buff:{text:"Dungeon crawls come back 2% sooner",mt:.02}},
      {id:"awning_cloak",name:"Awning Cloak",d:"Striped canvas, patched a dozen times.",buff:{text:"Every quest earns 1% more XP",xp:1}}]},
  reef:{name:"Reefguard Armour",art:"reef",lore:"Worn by whoever kept the big tank clean. They're still down there, somewhere.",bonus:{text:"Dungeon crawls bring home 3% more coins",mission:.03},
    pieces:[{id:"coral_trident",name:"Coral Trident",d:"It grew into this shape on its own.",buff:{text:"Dungeon crawls bring home 2% more coins",mc:.02}},
      {id:"jelly_helm",name:"Jellyfish Helm",d:"Glows softly. Doesn't sting. Mostly.",buff:{text:"Dungeon crawls come back 2% sooner",mt:.02}},
      {id:"shell_pauldrons",name:"Shell Pauldrons",d:"Two shells, older than the city.",buff:{text:"Every quest earns 1% more XP",xp:1}}]},
  starwright:{name:"The Starwright's Regalia",art:"starwright",lore:"Whoever built the orrery wore this to work.",bonus:{text:"Dungeon crawls bring home 3% more coins",mission:.03},
    pieces:[{id:"orrery_staff",name:"Orrery Staff",d:"The planets on top still turn.",buff:{text:"Dungeon crawls bring home 2% more coins",mc:.02}},
      {id:"comet_cloak",name:"Comet Cloak",d:"It trails a little light behind you.",buff:{text:"Dungeon crawls come back 2% sooner",mt:.02}},
      {id:"lens_crown",name:"Lens Crown",d:"Every jewel is a tiny telescope.",buff:{text:"Every quest earns 1% more XP",xp:1}}]},
  relic:{name:"Curio Shelf",art:"relic",lore:"Small things the crawls bring home. Each one has a story.",bonus:{text:"Rare finds come home a little more often",gift:.02},
    pieces:[["fortune_cookie","Golden Fortune Cookie","The fortune inside changes every morning."],["soda_cup","Endless Soda Cup","Never empty. Never cold enough."],
      ["escalator_key","Escalator Key","Turns any stairs into moving ones. Briefly."],["atlas","Waterlogged Atlas","Some of the countries are new."],
      ["silent_bell","Silent Bell","You feel it ring instead of hearing it."],["bookmark","Bookmark of Returning","It always finds its way back to page one."],
      ["score_digit","Frozen Score Digit","A 7 from the scoreboard, iced solid."],["mitten","Lost Mitten","The other one is still out there."],
      ["whistle","Penalty Whistle","Blow it and everyone stops. For a second."],["haggle_scale","Brass Haggling Scale","It tips toward a fair deal."],
      ["moth_jar","Lantern Moth in a Jar","It lights up when you need it to."],["stall_token","Token of the Last Stall","Good for one thing, nobody knows what."],
      ["pearl","Fist-Sized Pearl","Warm to the touch."],["shark_key","Shark-Tooth Key","Opens a door that isn't built yet."],
      ["glass_starfish","Glass Starfish","Five arms, one wish each."],["bottled_star","Bottled Starlight","Don't open it indoors."],
      ["star_chart","Brass Star Chart","None of these stars are ours."],["meteorite","Meteorite Shard","Still faintly warm."],
      ["mushroom_jar","Glowing Mushroom Jar","A night light that keeps growing."],["cellar_key","Rusty Cellar Key","Fits a lock nobody has found."],
      ["pantry_ledger","Old Pantry Ledger","Someone counted every jar, every day."],["ticket","Never-Punched Ticket","For the 9:15 that never came."],
      ["pocket_watch","Conductor's Pocket Watch","Always a minute late."],["valve_wheel","Neon Valve Wheel","Turn it and the pipes sing."],
      ["stopped_gear","Stopped Gear","The one that held the vault clock still."],["gold_token","Golden Arcade Token","Worth one more life."]].map(function(r,i){
        return {id:r[0],name:r[1],d:r[2],buff:i%2?{text:"Dungeon crawls come back 1% sooner",mt:.01}:{text:"Dungeon crawls bring home 1% more coins",mc:.01}}})}};
var V382WHERE={foodcourt:[["court",["tray_buckler","skewer_spear","paperhat_helm"]],["relic",["fortune_cookie","soda_cup","escalator_key"]]],
  library:[["archivist",["quill_rapier","bookbinder_bracers","lamp_helm"]],["relic",["atlas","silent_bell","bookmark"]]],
  rink:[["frostline",["skate_glaive","frost_visor","rink_plate"]],["relic",["score_digit","mitten","whistle"]]],
  market:[["stall",["lantern_mace","abacus_gauntlets","awning_cloak"]],["relic",["haggle_scale","moth_jar","stall_token"]]],
  aquarium:[["reef",["coral_trident","jelly_helm","shell_pauldrons"]],["relic",["pearl","shark_key","glass_starfish"]]],
  observatory:[["starwright",["orrery_staff","comet_cloak","lens_crown"]],["relic",["bottled_star","star_chart","meteorite"]]],
  cellar:[["relic",["mushroom_jar","cellar_key","pantry_ledger"]]],metro:[["relic",["ticket","pocket_watch"]]],sewer:[["relic",["valve_wheel"]]],
  tower:[["relic",["stopped_gear"]]],arcade:[["relic",["gold_token"]]]};
try{V382NEW.forEach(function(n){if(DNG.some(function(d){return d.id===n.id}))return;var i=-1;DNG.forEach(function(d,j){if(d.id===n.after)i=j});
    DNG.splice(i+1,0,{id:n.id,name:n.name,lv:n.lv,_lv0:n.lv,mins:n.mins,c:[n.c,n.c],loot:"",ic:n.ic,tag:n.tag});
    V274DNG[n.id]=[n.lv,n.mins,n.c];V284KEY[n.id]=n.key;V284BASE[n.id]=n.base;try{V284GRAD[n.id]=n.grad}catch(e){}});
  V274PLAN=null;V274K=""}catch(e){}
try{Object.keys(V382SETS).forEach(function(k){if(!TSETS[k])TSETS[k]=V382SETS[k]});
  Object.keys(V382WHERE).forEach(function(d){V382WHERE[d].forEach(function(L){var ok=L[1].filter(function(id){return v216Art(L[0],id)});if(ok.length)(DGLOOT[d]=DGLOOT[d]||[]).push([L[0],ok])})})}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV382={NEW:V382NEW,SETS:V382SETS,WHERE:V382WHERE,dng:function(){return DNG.map(function(d){return [d.id,d.lv,d.mins,d.c[0]]})},
  /* tests only: pretend every picture exists, so the treasures can be found (QA can see the full 8 before ROOMS paints them) */
  allArt:function(){Object.keys(V382WHERE).forEach(function(d){V382WHERE[d].forEach(function(L){var have=(DGLOOT[d]||[]).filter(function(x){return x[0]===L[0]})[0];
      if(have)L[1].forEach(function(id){if(have[1].indexOf(id)<0)have[1].push(id)});else (DGLOOT[d]=DGLOOT[d]||[]).push([L[0],L[1].slice()])})})}};
