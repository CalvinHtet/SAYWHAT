/* ---------- Cal 2026-12-07 (via APPROVALS): the chapter's gauge banner on the Board ----------
   Cal: "I like the idea of the chapter monthly quests having a gauge as well. Can we create a banner for this at the bottom near the
   bounties so we can actively track our progress? Every 10 tasks done should trigger a splash screen with a story beat and a new still
   image banner that replaces the existing one." Placement (under Rafe's hunt row, above Bounties) and one beat per 10 tasks: "Yes".
   - The month's chapter (29zz_v174.js) shows as a banner card on the Board right above Bounties: the chapter's newest still, its number
     and title, and a gauge with a tick every 10 tasks ("37 / 90 · next at 40"). A tap opens the story so far.
   - Every 10 tasks this month: a splash with the new still, that beat's line and the count. If several beats pass at once (a first load
     mid-month), only the newest shows. The splash waits while any window or a workout is open. The last beat's still and line go into
     the chapter-complete window instead (it opens by itself, 29zz_v174.js v74Win).
   - The picture never steps back: an undone task lowers the count but keeps the still already reached.
   - Each chapter has its own goal (V368GOAL; Cal 12-07: the Monarch chapter needs 100 and may go up), so beats = goal / 10.
   - Stills are ROOMS's: ch<n>_beat<k>.webp, 1200x400 (3:1, ROOMS). One not painted yet falls back to the last painted one, then to a plain card. */
var V368GOAL={1:90,2:90,3:100};
var V368BEAT={
  /* Cal 12-07: one story line, step by step. Each beat: the way through the last obstacle (the letter sets the first), then the next one */
  1:["You and the town cleared the rubble, and behind it was a side door nobody had locked. Inside, the first flight of stairs has rotted through.",
     "New planks are down and the first flight holds. On the landing, the clock's chain has fallen in a heap of iron taller than you.",
     "The chain is wound back on its drum. Above it, the door to the gear room is rusted shut.",
     "Oil and a lot of shoving, and the gear room door swings open. Inside, the great wheel is jammed on a broken tooth.",
     "A new tooth, filed by hand, and the wheel turns again. The stairs above are pitch black, and the lamp oil is all gone.",
     "Oil cans hauled up from the cellar, and the stair lamps burn. They light a gap where three steps have fallen away.",
     "A plank bridge spans the gap. At the top of it, a trapdoor is bolted from the other side.",
     "You worked the bolt loose through the crack. The lamp room is cold and black with soot, and the great lamp won't catch.",
     "Wick trimmed, glass scrubbed, and the lamp catches. The whole town sees the tower lit. Under the last stair, something small and warm was waiting."],
  2:["You followed the hum across town to the tower. The stair door is frozen shut, under frost that came from nowhere.",
     "Kettle after kettle of hot water, and the frost lets go. On the stairs, shards of ice hang in the air, turning, blocking the way up.",
     "You knocked the shards down one by one and swept them aside. The gear room is next, and every gear in it is frozen still.",
     "The gears are thawed and turning. The hum comes from behind the clock face, and the hatch is shut with the Keeper's old padlock.",
     "The padlock gave to a borrowed file. Behind the face, the inner ladder is missing half its rungs.",
     "New rungs lashed on, and the ladder holds. At the top the hum shakes the whole frame so hard you can't get a hand near the wheel.",
     "You wedged the frame with blocks until it stopped shaking. Now the great wheel is turning too fast to reach between its teeth.",
     "A brake rope, pulled tight, slows the great wheel to a crawl. Something glints between two teeth, packed in forty years of grease.",
     "The grease scraped out, the wheel stops for one beat, and the ring drops into your hand. The air around your hand starts to move."],
  3:["You made it through the gate. The tower's first door is sealed with black stone, and it won't budge.",
     "You kept at the seal until it cracked and the door swung in. The first floor is pitch dark, and no torch will stay lit.",
     "You found the old brackets, and purple flames caught in them. They show a shadow guarding the stairs, copying your every move.",
     "You outlasted the shadow and it stepped aside. The stairs to the next floor are worn away into a steep black slope.",
     "Handholds carved one at a time, and you're up the slope. This floor is a maze of black halls that all look the same.",
     "You marked every turn and found the way through. The next stairs climb into a cold that frosts your breath and slows your legs.",
     "You pushed on through the cold. Now something is breathing on the stairs below you, climbing when you climb.",
     "You turned and faced it, and it went back down. Ahead is a door of black iron with no handle.",
     "The iron door gave at last. Past it, the last stair is a bridge with nothing under it, and your shadow won't cross.",
     "You crossed, and your shadow followed. At the top, an empty throne, and on its arm two earrings dark as the gate. When you put them on, every shadow in the room opened its eyes."]};
function v368Goal(c){c=c||v74Ch(v74Month());return c?Math.max(10,+(c.goal||V368GOAL[c.n]||90)):90}
function v368Max(c){return Math.floor(v368Goal(c)/10)}
function v368Url(n){try{return (window.QBART&&QBART[n])||(typeof v355Url==="function"?v355Url(n):null)}catch(e){return null}}
/* the still for beat k (1..max), or the last painted one before it */
function v368Art(c,k){for(var i=k;i>=1;i--){var u=v368Url("ch"+c.n+"_beat"+i+".webp");if(u)return u}return null}
function v368St(){var C=v74St();if(!C.bt||typeof C.bt!=="object")C.bt={};return C}
function v368Now(c){var n=v74Count();return Math.min(v368Max(c),Math.floor(n/10))}
/* the beat shown: the highest reached this month (it never steps back) */
function v368Shown(c){var C=v368St(),m=v74Month();return Math.max(+C.bt[m]||0,v368Now(c))}
/* each chapter's goal: v74Check and the Goals row read V74GOAL */
function v368Sync(){try{var c=v74Ch(v74Month());if(c)V74GOAL=v368Goal(c)}catch(e){}}
function v368Gauge(n,goal){var t="";for(var i=10;i<goal;i+=10)t+='<i style="left:'+(i/goal*100).toFixed(2)+'%"></i>';
  return '<span class="v368bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+goal+'" aria-valuenow="'+Math.min(n,goal)+'"><b style="width:'+Math.min(100,n/goal*100).toFixed(1)+'%"></b>'+t+'</span>'}
function v368Html(){try{if(!loaded||!S||!S.created)return "";var m=v74Month(),c=v74Ch(m);if(!c)return "";var C=v368St(),goal=v368Goal(c),n=v74Count(),k=v368Shown(c),u=v368Art(c,k);
    var sub=C.done[m]?(C.open[m]?"Complete":"Complete &middot; you have a key"):Math.min(n,goal)+" / "+goal+(n<goal?" &middot; next at "+(Math.floor(n/10)+1)*10:"");
    return '<section class="card v368ch'+(u?'':' v368plain')+'" data-v368="story" role="button" tabindex="0" aria-label="Chapter '+c.n+': '+esc(c.title)+', '+Math.min(n,goal)+' of '+goal+' tasks. Open the story so far"'
      +(u?' style="background-image:url(&quot;'+esc(u)+'&quot;)"':'')+'><span class="v368in"><small class="v368n">Chapter '+c.n+'</small><b class="v368t">'+esc(c.title)+'</b>'
      +v368Gauge(n,goal)+'<small class="v368s">'+sub+'</small></span></section>'}catch(e){return ""}}
var v368Board=boardHtml;boardHtml=function(){var h=v368Board.apply(this,arguments);try{var b=v368Html();if(!b)return h;var i=h.indexOf('<section class="card panel bty"');
    h=i>=0?h.slice(0,i)+b+h.slice(i):h+b}catch(e){}return h};
/* the story so far */
function v368Story(){var m=v74Month(),c=v74Ch(m);if(!c)return;var L=V368BEAT[c.n]||[],k=v368Shown(c),goal=v368Goal(c),n=v74Count(),C=v368St(),u=v368Art(c,k),rows="";
  for(var i=k;i>=1;i--)if(L[i-1])rows+='<li><small class="mono">'+(i*10)+'</small><span>'+esc(L[i-1])+'</span></li>';
  modal('<div class="card box2 v368w"><span class="label">Chapter '+c.n+'</span><h2>'+esc(c.title)+'</h2>'+(u?'<img class="v368img" src="'+esc(u)+'" alt="">':'')
    +v368Gauge(n,goal)+'<p class="note v368cnt">'+Math.min(n,goal)+' of '+goal+' tasks this month'+(n<goal?'. The next part of the story comes at '+(Math.floor(n/10)+1)*10+'.':'.')+'</p>'
    +(rows?'<ol class="v368list">'+rows+'</ol>':'<p class="note">Every 10 tasks you finish this month tells the next part of the story.</p>')
    +'<div class="btns">'+(C.done[m]&&!C.open[m]?'<button class="btn big" data-v74="open" data-m="'+esc(m)+'">Use the key</button>':'')+'<button class="btn ghost" data-act="mclose">Close</button></div></div>')}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-v368="story"]');if(!b)return;e.preventDefault();v368Story()});
document.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target&&e.target.matches&&e.target.matches('[data-v368="story"]')){e.preventDefault();v368Story()}});
/* the splash, every 10 tasks */
function v368Busy(){return !!document.querySelector("#layer .modal,#layer .qb-held,.coachscr,#qbtour,.dropsplash,.bsplash")}
/* QA LOW 12-07: a task that also drops Surprise loot shows lootShow 1.2 s later; the beat splash holds until it has opened, then waits behind it */
var V368HOLD=0;try{var v368Loot=lootGive;lootGive=function(){V368HOLD=Date.now()+1600;return v368Loot.apply(this,arguments)}}catch(e){}
function v368Check(){try{if(Date.now()<V368HOLD)return;if(!loaded||!S||!S.created)return;var m=v74Month(),c=v74Ch(m);if(!c)return;var C=v368St(),k=v368Now(c),seen=+C.bt[m]||0,max=v368Max(c);
    if(k<=seen)return;
    if(k>=max||C.done[m]){C.bt[m]=k;persist();return}/* the last beat goes into the chapter-complete window */
    if(v368Busy())return;C.bt[m]=k;persist();v368Splash(c,k)}catch(e){}}
function v368Splash(c,k){var L=V368BEAT[c.n]||[],u=v368Art(c,k),goal=v368Goal(c),n=v74Count();
  var md=modal('<div class="card box2 v368sp"><span class="label">Chapter '+c.n+'</span><h2 class="v368h">'+esc(c.title)+'</h2>'+(u?'<img class="v368img" src="'+esc(u)+'" alt="">':'')
    +'<p class="v368line">'+esc(L[k-1]||"")+'</p>'+v368Gauge(n,goal)+'<p class="note v368cnt">'+Math.min(n,goal)+' / '+goal+' tasks this month</p>'
    +'<div class="btns"><button class="btn big" data-act="mclose">Continue</button></div></div>');try{if(md)md.classList.add("v368spm")}catch(e){}return md}
/* the chapter-complete window carries the last beat */
var v368Win=v74Win;v74Win=function(m){var md=v368Win.apply(this,arguments);try{var c=v74Ch(m),max=v368Max(c),L=V368BEAT[c.n]||[],u=v368Art(c,max),card=md&&md.querySelector(".v74win");
    if(card){var h2=card.querySelector("h2");if(h2)h2.insertAdjacentHTML("afterend",(u?'<img class="v368img" src="'+esc(u)+'" alt="">':'')+(L[max-1]?'<p class="v368line">'+esc(L[max-1])+'</p>':''))}}catch(e){}return md};
var v368Render=render;render=function(){v368Sync();var r=v368Render.apply(this,arguments);setTimeout(v368Check,700);return r};
setInterval(function(){if(!document.hidden)v368Check()},2500);
htabCss("qb-v368-css",".v368ch{position:relative;padding:0;overflow:hidden;aspect-ratio:3/1;min-height:120px;background:#15121d center/cover no-repeat;cursor:pointer;-webkit-tap-highlight-color:transparent;display:flex;align-items:flex-end}"
  +".v368ch.v368plain{background:radial-gradient(120% 140% at 80% 0%,rgba(255,210,122,.18),transparent 55%),linear-gradient(160deg,#221c2e,#100e16)}"
  +".v368ch:active{transform:scale(.985)}.v368ch:focus-visible{outline:2px solid var(--accent);outline-offset:2px}"
  +".v368in{display:flex;flex-direction:column;gap:4px;width:100%;box-sizing:border-box;padding:28px 14px 12px;background:linear-gradient(transparent,rgba(8,6,12,.82) 45%)}"
  +".v368n{font:700 11px/1 var(--font-mono,monospace);letter-spacing:.14em;text-transform:uppercase;color:#ffd27a}.v368t{font:800 18px/1.15 var(--font-display);color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.6)}"
  +".v368s{font-size:12px;color:rgba(255,255,255,.82)}"
  +".v368bar{position:relative;display:block;height:8px;border-radius:999px;background:rgba(255,255,255,.16);overflow:hidden;margin:2px 0}"
  +".v368bar b{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:linear-gradient(90deg,#ffb347,#ffd27a)}"
  +".v368bar i{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:rgba(8,6,12,.55)}"
  +".v368img{display:block;width:100%;aspect-ratio:3/1;object-fit:cover;border-radius:14px;margin:10px 0}.v368sp h2.v368h{font-size:26px;line-height:1.1;margin:4px 0 2px}"
  +".v368line{font-size:16px;line-height:1.45;margin:6px 0 10px}.v368cnt{margin-top:6px}"
  +".v368list{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:10px;text-align:left}.v368list li{display:flex;gap:10px;line-height:1.4}.v368list small{flex:none;width:26px;color:#ffd27a;padding-top:2px}");
/* QA b97e3684 LOW (29zz_v362.js): "Old Bram the Clockmaker" showed as "Old" (the first word of his name, ALLOOK has no entry for him) */
var v368Info=v362NpcInfo;v362NpcInfo=function(n){var I=v368Info.apply(this,arguments);try{if(!(window.ALLOOK&&ALLOOK[n.id])){var nm=n.name.split(" the ")[0].replace(/^Old\s+/,"");if(nm)I.nm=nm}}catch(e){}return I};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV368={html:v368Html,check:v368Check,goal:function(){return v368Goal()},shown:function(){var c=v74Ch(v74Month());return c?v368Shown(c):-1},beats:V368BEAT,story:v368Story,npc:function(id){var n=v362Npc(id);return n?v362NpcInfo(n).nm:null}};
