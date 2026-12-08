/* ---------- Cal 2026-12-08: crawl lines of each dungeon's own (docs/specs/2026-12-08_SPEC_dungeons_expansion.md, item 3) ----------
   Cal: "Make this dungeon crawl section more immersive." The result card's line (29zz_v284.js V284WIN / V284FAIL) came from one shared pool, so
   the Mossy Cellar and the Spire read the same. Each dungeon now has its own win and fail lines; the shared pool is the fallback for any
   dungeon without them (a side quest's, say). Claim All (29zz_v289.js) uses the same story lines. */
var V383L={
  cellar:{win:["{N} lifted a loose flagstone and found someone's savings jar.","{N} followed the glowing mushrooms to a dry shelf of old coin tins."],
    fail:["The cellar stairs gave way. {N} climbed out empty-handed.","{N} woke a nest of rats the size of cats and left fast."]},
  foodcourt:{win:["{N} checked every tip jar in the food court. Some were still full.","{N} shook the claw machine until it gave up its prize."],
    fail:["The shutters came down all at once. {N} squeezed out under one, and the bags stayed behind.","{N} followed the smell of fresh fries and got lost for hours."]},
  metro:{win:["{N} found a lost-property office nobody had emptied in decades.","{N} rode a ghost train one stop and stepped off at a vault."],
    fail:["A train with no lights came through. {N} dove for the platform and lost the bags.","{N} took the wrong tunnel and walked out three stations away."]},
  library:{win:["{N} found a dry reading room under the dome, and a chest of overdue fines.","A book opened itself to a map. {N} followed it to a hidden shelf."],
    fail:["The water rose between the stacks. {N} swam out with nothing.","{N} read one page too many and forgot what they came for."]},
  sewer:{win:["{N} turned the right valve and a hidden hatch slid open.","{N} found where the city's lost coins wash up."],
    fail:["The neon flickered out. {N} felt along the pipes back to the ladder.","A flood came down the tunnel. {N} grabbed a pipe and let the loot go."]},
  rink:{win:["{N} skated to the centre circle and the ice gave up a frozen strongbox.","{N} found the trophy case still locked, and the key still in the scoreboard."],
    fail:["The ice cracked. {N} made it to the boards, but the bags went under.","The lights cut out mid-rink. {N} crawled back to the exit by touch."]},
  tower:{win:["{N} set the vault clock to midnight and the door swung open.","{N} climbed the gears to a room where time had stacked up coins."],
    fail:["Every clock struck at once. {N} covered their ears and ran.","{N} lost an hour on the stairs, then another, and gave up."]},
  market:{win:["{N} haggled with a stall that wasn't there a second ago, and won.","{N} followed a lantern moth to the last stall, still open."],
    fail:["The lanterns went out together. {N} found the way out by the smell of rain.","{N} blinked, the stalls moved, and the way back was gone for hours."]},
  mines:{win:["{N} tapped the humming wall and a seam of crystals fell loose.","{N} found an old miner's cart, still full."],
    fail:["The tunnel hummed louder and louder. {N} left before it sang.","A shaft collapsed behind {N}. They dug out, but the haul stayed."]},
  aquarium:{win:["{N} walked the glass tunnel, and a jellyfish lit the way to a pearl chest.","{N} found the feeding room, and what the fish had been hoarding."],
    fail:["The big tank cracked. {N} rode the wave out, empty-handed.","Something in the dark water followed {N}. They didn't wait to see what."]},
  arcade:{win:["{N} beat the high score on a drowned cabinet and it paid out in gold.","{N} found the change machine, still full and still dry."],
    fail:["Every cabinet switched on at once. {N} ran from the noise.","{N} played one more game, then another. The tokens stayed behind."]},
  observatory:{win:["{N} aimed the telescope at the strange sky and a star fell into their hands.","The orrery stopped on the right alignment, and a drawer slid open for {N}."],
    fail:["A meteor came through the dome. {N} dove clear and lost the bags.","{N} looked into the telescope too long and came home dizzy and empty-handed."]},
  spire:{win:["{N} reached a floor no map shows and found it full of gold.","{N} climbed one more floor, and this time it was the last."],
    fail:["The stairs kept going up. {N} turned back before night.","The Spire's dragon stirred. {N} left quietly, and so did the loot."]}};
var V383D=null;
var v383Claim=dngClaim;dngClaim=function(k){var was=V383D;try{var r=dngInit().runs[k];V383D=r?r.id:null}catch(e){V383D=null}
  try{return v383Claim.apply(this,arguments)}finally{V383D=was}};
var v383Line=v284Line;v284Line=function(L,names){try{var own=V383D&&V383L[V383D],pool=own&&(L===V284WIN?own.win:L===V284FAIL?own.fail:null);
    if(pool&&pool.length)return dngRand(pool).split("{N}").join(names)}catch(e){}return v383Line.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV383={lines:V383L};
