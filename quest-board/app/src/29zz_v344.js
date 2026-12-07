/* ---------- Cal 2026-12-06: the Restaurant waits for 10,000 in Garden sales ----------
   Cal (seeing "Garden sales: 3000 of 3000 coins"): "I'm assuming that is for unlocking the restaurant? Make it 10,000 required. Which
   should not be that long since I now make 1000 coins a day."
   - The Restaurant opens when the Garden has made 10,000 coins (was 3,000, 29e_economy.js ECON.unlock.restaurant, docs/ECONOMY.md).
   - A save that reached 3,000 and was offered the Restaurant but has not built it waits again until 10,000 (the line reads
     "Garden sales: N of 10,000 coins"). Mara stays on the team; when the Garden gets there, the Restaurant opens without playing her
     scene a second time. A Restaurant already built is untouched. */
var V344={coins:10000};
try{ECON.unlock.restaurant.coins=V344.coins}catch(e){}
function v344Hold(){try{if(!S||!S.created||!styHas("garden")||styHas("restaurant"))return;var o=styState();
    if(o.offer.chef&&!o.done.chef&&roomEarn("garden")<V344.coins){delete o.offer.chef;persist()}}catch(e){}}
var v344Scene=styScene;styScene=function(s){try{var o=styState();if(s&&s.id==="chef"&&o.seen&&o.seen.chef&&o.team&&o.team.mara)return styOpen(s)}catch(e){}return v344Scene.apply(this,arguments)};
var v344Render=render;render=function(){v344Hold();return v344Render.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV344={cfg:V344,hold:v344Hold,line:function(){return unlockLine("restaurant")},scene:function(s){return styScene(s)}};
