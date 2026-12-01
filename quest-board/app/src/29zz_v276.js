/* ---------- Cal 2026-12-01 (UI pass, via APPROVALS): the Town meter pays out ----------
   Cal, the meter's line: "Everyone fills this meter together every week by completing tasks. Once full, every participating player receives a
   reward!"; the reward: "1500 coins and a random cosmetic if we finish the town quest. higher tier items should have a less probability to
   spawn, but not impossible."
   - When the week's meter (29g_town.js townRows/townMeter) is full, every player who finished at least one task that week (their own XP that
     week is above 0) gets, once that week: 1,500 coins and one random piece of clothing from this week's brands that they do not own. The
     piece is drawn with odds falling as its price rises (weight 1/price), so pricier pieces are rarer but can come. With nothing left to
     give, the coins alone.
   - A window says so the next time the game sees the meter full (it is checked when the board's town data is loaded and on each draw). */
var V276COINS=1500;
function v276Week(){try{return townWeek()}catch(e){return ""}}
function v276Full(){try{if(!SOC||!SOC.loaded)return false;var rows=townRows(SOC.worlds),goal=TOWNGOAL*rows.length,sum=rows.reduce(function(a,r){return a+r.x},0);return goal>0&&sum>=goal}catch(e){return false}}
function v276Pick(){try{var live=(dropState().live||[]).map(function(b){return b.id}),pool=freePool({brands:live});if(!pool.length)return null;
    var w=pool.map(function(it){return 1/Math.max(50,+it[3]||50)}),t=w.reduce(function(a,b){return a+b},0),r=Math.random()*t;for(var i=0;i<pool.length;i++){r-=w[i];if(r<=0)return pool[i]}return pool[pool.length-1]}catch(e){return null}}
function v276Check(){try{if(!loaded||!S||!S.created||!v276Full())return;var wk=v276Week();if(!wk)return;if(!S.twRew||typeof S.twRew!=="object")S.twRew={};if(S.twRew[wk])return;
    if(!(townMine().x>0))return;if(document.querySelector("#layer .modal"))return;
    var it=v276Pick();S.twRew[wk]=1;S.coins+=V276COINS;S.earnedC=(S.earnedC||0)+V276COINS;if(it)S.owned[it[0]]=true;persist();try{qbSnd("big")}catch(e){}
    modal('<div class="card box2 v276m"><span class="label">Town meter</span><h2 style="font-size:24px">The town filled the meter</h2><p class="note">Everyone pulled their weight this week. Your share:</p>'
      +'<p class="v276c"><i class="coin"></i> +'+V276COINS.toLocaleString()+'</p>'+(it?'<p class="note">and <b>'+esc(it[2])+'</b> for your Closet.</p>':'')
      +'<div class="btns"><button class="btn" data-act="mclose">Nice</button></div></div>');try{burst(innerWidth/2,innerHeight/3,40)}catch(e){}render()}catch(e){}}
var v276Load=socLoad;socLoad=async function(){var r=await v276Load.apply(this,arguments);try{v276Check()}catch(e){}return r};
setInterval(v276Check,15000);
htabCss("qb-v276-css",".v276m .v276c{font:800 28px/1.2 var(--font-mono,ui-monospace,monospace);text-align:center;margin:8px 0}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV276={check:v276Check,pick:v276Pick,full:v276Full};
