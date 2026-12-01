/* ---------- Cal 2026-12-01: later rooms cost a bit more, and inside a room what earns costs more than what only looks nice ----------
   Cal, 2026-12-01: "The later room upgrades should also be a bit more expensive but make sense. Opening up a movie theater for more passive
   income should cost more than opening up your patio in the loft. Buying a popcorn machine should cost more than a small plant that goes in the
   loft. But make sure this is all achievable."
   Runs once at load, after every room price is set (29e_economy.js econPrice/econRules/econEarn, 29i_garden.js) and before 29zzz_econ.js's
   PRICEK x1.15, so every final price is this x1.15, rounded as before. Nothing a player owns changes; only what is not bought yet costs more.
   - Room tier (where the room sits in the unlock order, read from its existing price phase ECON.phase): x (1 + V275.k x (phase - V275.from)).
     The Loft (Bedroom, Walk-in Closet, Sky Patio, Game Room, Hero's Lair, Armory) and the Garden stay exactly as they are, so a new player is
     not slowed. Restaurant x1.03, Lock and Key x1.054, Rooftop x1.06, Boba x1.072, Dessert x1.084, Mall x1.09, Theater and Auditorium
     x1.102, Arcade x1.114, Rhythm and VR x1.12, Bowling x1.126, Karaoke x1.132, Nightclub x1.15. An upgrade that opens a room, and a lot on
     the street, take the tier of the room it opens (Movie Theater lot 15,500 -> 17,150; the Sky Patio's door stays 2,400).
   - Item value inside a room (business rooms past the Garden), on top of the tier: looks only (no "+N%") x0.9, a small earner x1, equipment
     x1.04, a big piece, expansion or the room's big moment x1.08, and an earner whose name says it is the room's machine, bar, stage, screen,
     projector, kitchen gear or staff x1.12 (V275.feat). No price ever goes below today's, so looks-only pieces stay where they are and stay
     the cheapest thing in their room (econRules rule 1). Popcorn Cart 4,100 -> 5,050; a Loft Fiddle Leaf stays 350.
   - Whole cost of every room upgrade: 1,162,940 -> 1,345,140 (+15.7%), all of it from the Restaurant on (Nightclub +24%).
   - Income: each business's day (ECON.bizDay) is unchanged. econEarn re-splits each repriced room's "+N%" by the new prices, so a pricier
     piece earns more and every earner still pays itself back in the same number of days; a fully upgraded room earns exactly what it did.
     Someone who owns only part of a repriced room can see its coins a day move by a few percent either way.
   - econSort re-orders each list by the new prices. */
var V275={k:.06,from:1.3,
  keep:{bedroom:1,closet:1,patio:1,gameroom:1,lair:1,trophy:1,garden:1},
  val:{looks:.9,furniture:1,equipment:1.04,big:1.08,grand:1.08,feature:1.12},
  feat:/\b(machines?|projector|screen|stage|bar|lanes?|piano|pool|tub|oven|range|grill|fryer|station|counter|cookers?|popcorn|soda|concessions?|nacho|roller|dj|pods?|treadmill|escalator|booths?|kitchen|hire|staff|cook|chef|bartender|barista|singer|pianist|usher)\b/i};
function v275Room(k){if(!k||V275.keep[k])return 1;var ph=(ECON.phase||{})[k];return ph?Math.max(1,1+V275.k*(ph-V275.from)):1}
function v275Val(k,a){var e=a[3]||{},T=ROOMT[k]||{},biz=!!(T.coin||T.food),kind=(typeof ECONKIND!=="undefined"&&ECONKIND[k+"|"+a[0]])||"furniture";
  if(e.opens)return 1;
  var hard=!!(e.fixed||e.g==="Expansion"),bare=!(+e.p>0)&&!e.xp&&!e.cap&&!e.shelf&&!e.fresh&&!e.dish;
  if(biz&&bare&&!hard)return V275.val.looks;
  var v=V275.val[kind]||1;
  if(hard||((ECON.bigMoment||{})[k]||[]).indexOf(a[0])>=0)v=Math.max(v,V275.val.big);
  if(+e.p>0&&V275.feat.test(a[1]))v=Math.max(v,V275.val.feature);
  return v}
var V275WAS={};/* id -> price before this pass (before PRICEK), for checks */
(function(){try{
  Object.keys(ADDONS).forEach(function(k){(ADDONS[k]||[]).forEach(function(a){var e=a[3]||{};if(!a[2]||e.retired)return;
    var m=e.opens?v275Room(e.opens):v275Room(k)===1?1:v275Room(k)*v275Val(k,a);if(m===1)return;V275WAS[a[0]]=a[2];a[2]=Math.max(a[2],Math.round(a[2]*m/50)*50)})});/* never cheaper than today */
  /* lots on the street, and the Restaurant (the Garden's knock-through keeps the Restaurant's own price, as in 29e_economy.js) */
  ["restaurant","boba","mall","theater","club"].forEach(function(k){var T=ROOMT[k];if(T&&T.cost)T.cost=Math.round(T.cost*v275Room(k)/50)*50});
  (ADDONS.garden||[]).forEach(function(a){if(a[0]==="gd_rest"&&ROOMT.restaurant)a[2]=ROOMT.restaurant.cost});
  Object.keys(ECON.bizDay||{}).forEach(function(k){if(v275Room(k)!==1&&typeof econEarn==="function")econEarn(k)});
  if(typeof econSort==="function")econSort();
}catch(e){}})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV275={room:v275Room,val:v275Val,was:V275WAS};
