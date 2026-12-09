/* ---------- Cal 2026-12-09: a failed crawl is one window, with the injured pictures; the crawl tutorial ----------
   Cal: "When a crawl fails, I want all the allies to have the injured card instead of the smiling character sprite. Pip just failed but right
   now it just shows turned back and him standing in the middle of the sewer smiling. Replace all ally injured failed crawl banners to the
   injured banners that we created a while ago. ... I see the next card which is pip getting injured and the get well soon button. Please
   merge the two so there is not so many splash screens."
   - The "Crawl failed" window (29zz_v284.js) keeps the dungeon's fail scene as a band with "Turned back", and under it each ally who went
     shows their injured picture (ROOMS's ui_hurt_<id>.webp; without one, their card art with a bandage, as 29zz_v214.js does), named,
     with "Rests N days" or "Bruised, back now" under it. The separate "<Name> is hurt" window no longer follows; the button reads
     "Get well soon" when someone rests. Claim All (29zz_v289.js) lists the hurt as before.
   Cal: "once someone unlocks their first ally for the crawl, trigger the tutorial that shows how crawls work and where to view your allies
   and how to level them up."
   - A tour ("crawl", 29zy_tour.js) runs once a player has an ally: the Crawls tab, the allies (tap one for their stats and the level-up),
     and a dungeon's Crawl button. It stands in for the one-card "away" tour, which no longer runs for a player with an ally. */
function v392Pic(k){try{var p=typeof v214Pic==="function"?v214Pic(k):null;return p}catch(e){return null}}
var v392Scene=v284Scene;v284Scene=function(d,party,win,hurt){if(win)return v392Scene.apply(this,arguments);
  try{var art=v284Art("crawl_"+d.id+"_fail"),n=party.length;
    var cards=party.map(function(k){var pic=v392Pic(k),L=v210Look(k),days=hurt&&hurt[k];
      var img=pic?'<img src="'+esc(pic.u)+'" alt="">'+(pic.real?'':'<i class="v214band" aria-hidden="true"></i>'):(L?'<span class="v392fig">'+calImg(L,"still",150,"")+'</span>':'');
      return '<figure class="v392c'+(days?' rest':'')+'" style="--c:'+v210Col(k)+'">'+img+'<figcaption><b>'+esc(v210Name(k))+'</b><small>'+(days?'Rests '+days+' day'+(days>1?'s':''):'Bruised, back now')+'</small></figcaption></figure>'}).join("");
    return '<div class="v392fail"><div class="v284sc fail v392band'+(art?'':' v284sc0')+'" style="'+(art?'background-image:url(&quot;'+esc(art)+'&quot;)':'background:'+(V284GRAD[d.id]||V284GRAD.cellar))+'">'
      +'<span class="v284ban">Turned back</span></div><div class="v392cards n'+Math.min(3,n)+'">'+cards+'</div></div>'}catch(e){return v392Scene.apply(this,arguments)}};
/* one window: the hurt cards this claim queued are already in it */
var v392Claim=dngClaim;dngClaim=function(){var n0=0;try{n0=V214SHOW.length}catch(e){}var out=v392Claim.apply(this,arguments);
  try{if(!(typeof V289F!=="undefined"&&V289F)){var all=document.querySelectorAll("#layer .modal .v284res"),m=all[all.length-1];
      if(m&&m.querySelector(".v392fail")){if(V214SHOW.length>n0)V214SHOW.splice(n0,V214SHOW.length-n0);
        var rest=m.querySelectorAll(".v392c.rest").length,b=[].filter.call(m.querySelectorAll('.btn[data-act="mclose"]'),function(x){return /^Done$/.test(x.textContent.trim())})[0];if(b&&rest)b.textContent="Get well soon"}}}catch(e){}
  return out};
/* ---- the crawl tutorial ---- */
function v392Has(){try{return v210Team().length>0}catch(e){return false}}
try{var v392At=-1;TOURS.forEach(function(t,i){if(t.id==="away"){v392At=i;var r0=t.ready;t.ready=function(){return !v392Has()&&r0.apply(this,arguments)}}});
  var v392T={id:"crawl",ready:function(){return v392Has()&&(view==="board"||view==="away")&&!!tourVis('.nav button[data-v="away"]')},steps:[
    {sel:'.nav button[data-v="away"]',t:"Your first ally!",x:"Allies go on Dungeon Crawls for you. Their home is here. Tap it.",tap:1},
    {get sel(){return tourVis(".v362g")?".v362g":".v389room,.v210room"},t:"Your allies",x:"Tap an ally to see their stats. Spend coins to level them up: every level makes them stronger on crawls."},
    {sel:'[data-act="dgo"]',t:"Send a crawl",x:"Pick a dungeon, choose who goes and check their chance of success. They come back on their own while you get on with your day."}]};
  if(v392At>=0)TOURS.splice(v392At,0,v392T);else TOURS.push(v392T)}catch(e){}
var v392TEnd=tourEnd;tourEnd=function(){var id=TOUR.id;var r=v392TEnd.apply(this,arguments);try{if(id==="crawl"){tourSeen().away=1;persist()}}catch(e){}return r};
htabCss("qb-v392-css",".v392fail{display:flex;flex-direction:column;gap:8px}.v392band{aspect-ratio:auto!important;height:84px;background-position:center 55%}"
  +".v392cards{display:grid;gap:8px;grid-template-columns:1fr}.v392cards.n2{grid-template-columns:1fr 1fr}.v392cards.n3{grid-template-columns:1fr 1fr 1fr}"
  +".v392c{position:relative;margin:0;border-radius:12px;overflow:hidden;background:#1a1410;box-shadow:0 0 0 2px var(--c) inset;aspect-ratio:3/4;max-height:300px;justify-self:center;width:100%}"
  +".v392cards.n1 .v392c{width:min(100%,225px)}.v392c img{display:block;width:100%;height:100%;object-fit:cover}.v392c .v214band{position:absolute}"
  +".v392fig{display:flex;justify-content:center;align-items:flex-end;height:100%;filter:grayscale(.5) brightness(.85)}.v392fig img{width:auto;height:92%;object-fit:contain}"
  +".v392c figcaption{position:absolute;left:0;right:0;bottom:0;padding:16px 6px 6px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.85));display:flex;flex-direction:column;align-items:center;line-height:1.15}"
  +".v392c figcaption b{font-size:13px;color:#fff}.v392c figcaption small{font-size:11px;color:#cfd5dc}.v392c.rest figcaption small{color:#ff9a9a;font-weight:700}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV392={scene:function(id,party,hurt){return v284Scene(v284Dng(id),party,0,hurt||{})},has:v392Has};
