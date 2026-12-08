/* ---------- Cal 2026-12-07: the (i) sheets say it in 3 or 4 short bullets ----------
   Cal: "The daily quest info icon has way too many words. Simplify this to 3-4 bullet points that are short and concise. There should not
   be this many words anywhere on the app."
   Every QBINFO sheet is rewritten here: at most 4 bullets, each one short line, the live numbers kept. The sheet shows them as a bullet
   list. 29zz_v294.js's rule still holds: a save with no business hears nothing about rooms earning (v294Biz). */
function v375Biz(){try{return typeof v294Biz!=="function"||v294Biz()}catch(e){return true}}
function v375N(n){return Number(n||0).toLocaleString()}
QBINFO.dq=["Daily Quest",function(){var w=(ECON&&ECON.wqDays)||4,x=0;try{x=wqXp()}catch(e){}return [
  v375Biz()?"Tasks fill the bar. The fuller it is, the more your rooms earn today.":"Tasks fill the bar. Big tasks fill it fastest.",
  "Pass a chest to open it. A hidden one past the end adds 10%"+(v375Biz()?"":" XP")+" tomorrow.",
  "Weekly Quest: active (50+ XP) on "+w+" days, +"+v375N(x)+" XP and coins.",
  "Back after "+SURGEAWAY+"+ days away? Your first "+SURGEN+" tasks pay double XP."]}];
QBINFO.trial=["Level trial",function(){var d=(ECON&&ECON.trialDays)||2;return [
  "Your XP keeps counting while the bar is full.",
  "Pass with a fresh photo of you being active.",
  "Or pass by being active (50+ XP) on "+d+" days.",
  "Old photos and screenshots fail. Photos are never saved."]}];
QBINFO.train=["Training",function(){var wb={xp:0,coins:0};try{wb=weekBonus()}catch(e){}return [
  "Prove a Workout quest with a live photo, once a day.",
  "4 in a week: +"+v375N(wb.xp)+" XP, +"+v375N(wb.coins)+" coins and a prize.",
  "Each week in a row adds x0.25 coins, up to x2.",
  "A missed week takes x0.25 off."]}];
QBINFO.gym=["Gym plans",["Every session is balanced and about an hour.","Pick a body part and the plan builds around it.","Swap changes an exercise for good."]];
QBINFO.own=["Your own workouts",["No gym? Add a run, a walk, yoga or a sport.","It gets its own plan and the same log."]];
QBINFO.wk=["Logging a workout",["Set the weight, then tap the set you did.","Next time it shows what you lifted.","A finished session pays XP and coins once a day.",
  "The big reward: prove the Workout quest with a photo."]];
QBINFO.crawl=[(QBINFO.crawl&&QBINFO.crawl[0])||"Dungeon Crawls",["Tap Crawl on a dungeon and pick who goes.","They come back on their own. Tap Claim.",
  "A lit chest is a rare find still hidden there.","Above your level, allies can come home hurt."]];
QBINFO.allies=["Allies",["Each ally has a perk of their own.","Someone is trapped in every dungeon.","Find them on a crawl and they join for good."]];
QBINFO.wheel=["Scratch card",function(){var n=3;try{n=SCNEED}catch(e){}return ["One card a day, after "+n+" tasks.","Scratch 3 of the 9 panels. Three of a kind wins.",
  "Mascots pay most, then orange, then cyan.","No match? Every icon still pays a few coins."]}];
QBINFO.likes=["Likes",function(){var pz="";try{pz="Top 3 win "+FSHPRIZE.map(function(c){return v375N(c)}).join(" / ")+" coins and a medal."}catch(e){}return [
  "Tap a look to like it.","2 votes a week, for 2 other people. Use both to qualify.","The week ends Sunday 7 pm Pacific."].concat(pz?[pz]:[])}];
QBINFO.coach=["Coaches",["A new coach runs each session.","Every session levels that coach up.","Higher levels boost your quests."]];
QBINFO.vault=["The Vault",["Only 3 brands stay live.","A 4th drop sends the oldest here, back much later.","Pieces you own stay in your Closet."]];
QBINFO.duel=["Challenges",["Bet coins, or real money you settle yourselves.","Most quest or Training XP in 1, 3 or 7 days takes the pot.",
  "Gym Pact: you both aim for 3 to 5 workout days a week."]];
QBINFO.meter=["Town meter",["Everyone fills it together with tasks, every week.","When it's full, everyone who helped gets a reward."]];
qbInfo=function(k){var e=QBINFO[k];if(!e)return;var t=typeof e[1]==="function"?e[1]():e[1];
  modal('<div class="card box2 qbinfo"><span class="label">How it works</span><h2>'+esc(e[0])+'</h2><ul class="v375l">'+t.slice(0,4).map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>'
    +'<div class="row"><button type="button" class="btn" data-act="mclose">Got it</button></div></div>')};
htabCss("qb-v375-css",".v375l{margin:10px 0 12px;padding-left:20px;display:flex;flex-direction:column;gap:7px}.v375l li{line-height:1.4;opacity:.92}.v375l li::marker{color:var(--accent)}");
/* The room welcome windows (ROOMHELP, "How it works"): most were already 2 short points. The four long ones are cut to 3 points of one
   line each, and every "Takings build up in the room. Tap the coin bubble to collect them." becomes one line. Applied when a window opens,
   so a sheet set later (26_world.js roomDef help) is trimmed too. */
var V375ROOM={
  restaurant:{sub:"Your first business. Guests eat and pay, even while you're away.",pts:[["Collect","Tap the coin bubble. It holds 8 hours."],["Your quests run the kitchen","No quests, no takings."],["Upgrade it","Gear and staff earn more."]]},
  garden:{sub:"Your own beds, right next door.",pts:[["Water the beds","Tap Water the plants. It lasts a day; rain counts."],["Grow and sell","Tap Sell to turn produce into coins."],["Upgrade it","More beds and tools grow more, faster."]]},
  crawls:{sub:"Your allies live here. Send them into dungeons for coins and rare finds.",pts:[["Send someone","Tap Crawl on a dungeon and pick who goes."],["Claim","They come back on their own. Tap Claim."],["Mind the danger","Above your level, allies can come home hurt."]]},
  gameroom:{pts:[["Make it fun","Upgrades add games and seats."],["Game nights","It earns coins on its own. Collect them here."],["Room bonus","Every upgrade adds XP, up to +3% on every quest."],["Allies unwind here","They play here between crawls."]]}};
function v375Room(k){var H=ROOMHELP[k];if(!H||H.v375)return;var R=V375ROOM[k];if(R){if(R.sub)H.sub=R.sub;if(R.pts)H.pts=R.pts.map(function(p){return p.slice()})}
  (H.pts||[]).forEach(function(p){p[1]=String(p[1]).replace(/(Takings|Coins|Ticket money) builds? up in the room\. (Tap the coin bubble to collect (them|it)|Collect it like the others)\./,"Tap the coin bubble to collect.")});H.v375=1}
var v375Splash=roomSplash;roomSplash=function(key){try{v375Room(key)}catch(e){}return v375Splash.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV375={room:function(k){v375Room(k);return ROOMHELP[k]}};
