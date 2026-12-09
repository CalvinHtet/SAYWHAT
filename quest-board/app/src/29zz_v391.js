/* ---------- Cal 2026-12-09: a calmer Board ----------
   Cal: "Put the monthly chapter quest into the goals button instead of on the main board. It is starting to be really crowded."
   Cal: "I also want the bounties to take up one row rather than having 1, 2, and 3 day bounties. You should only be able to select 1 bounty
   at a time and it randomly cycles between 1,2, or 3 day bounties."
   - The chapter card (29zz_v368.js) leaves the Board and heads the Goals window, the same card with the time left this month; tapping it
     opens the story so far, as before. Its plain text row in Goals goes (the card says it all). The every-10-tasks splash stays.
   - Bounties: one card. While one is taken (or finished and waiting out its days) that is the card; otherwise one offer whose length is
     drawn at random (1, 2 or 3 days, its pay with it: 500 / 1,000 / 2,000). Reroll, a drop and a bounty running out each draw a new
     length too. One bounty at a time. Inside it is still the slot system of 29zz_v147.js (S.bq), plus S.bq.pick, the length on offer.
     A save with two running keeps both until they are done. */
/* ---- the chapter: off the Board ---- */
var v391Board=boardHtml;boardHtml=function(){var h=v391Board.apply(this,arguments);try{h=h.replace(/<section class="card v368ch[\s\S]*?<\/section>/,"")}catch(e){}return h};
/* ---- into Goals, at the top ---- */
function v391Ch(){try{var c=typeof v368Html==="function"?v368Html():"";if(!c)return "";var m=v74Month(),C=v74St();
    if(!C.done[m]&&typeof v271Left==="function"){var i=c.lastIndexOf("</span></section>");if(i>=0)c=c.slice(0,i)+'<small class="v368s v391left">'+v271Left()+'</small>'+c.slice(i)}
    return c}catch(e){return ""}}
var v391Goals=v67GoalsHtml;v67GoalsHtml=function(){var h=v391Goals.apply(this,arguments);try{var c=v391Ch();if(!c)return h;
    h=h.replace(/<(button|div)[^>]*class="v67row[^"]*" data-k="ch">[\s\S]*?<\/\1>/,"");
    var i=h.indexOf('<div class="v67list">');if(i>=0)h=h.slice(0,i)+c+h.slice(i)}catch(e){}return h};
/* tapping the card in Goals closes Goals, then the story opens (29zz_v368.js's own listener) */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('.v67modal [data-v368="story"]');if(!b)return;try{var m=b.closest(".modal");if(m)m.remove()}catch(x){}},true);
/* ---- bounties: one at a time, a random length ---- */
function v391Rand(){return 1+Math.floor(Math.random()*3)}
function v391Pick(){var b=bqState(),k=+b.pick;if(k!==1&&k!==2&&k!==3){k=b.pick=v391Rand()}return k}
function v391Draw(k0){var b=bqState(),k=v391Rand();b.pick=k;if(k!==k0)bqNext(k);return k}
function v391Live(){var b=bqState();return [1,2,3].filter(function(k){return !!b.act[k]})}
var v391Take=bqTake;bqTake=function(k){if(v391Live().length){pop("One bounty at a time");return null}return v391Take.apply(this,arguments)};
var v391Roll=bqRoll;bqRoll=function(k){var ok=v391Roll.apply(this,arguments);if(ok){v391Draw(k);persist();render()}return ok};
var v391Drop=bqDrop;bqDrop=function(k){var r=v391Drop.apply(this,arguments);try{var b=bqState();if(!b.act[k]&&!b.hold[k]){v391Draw(k);persist();render()}}catch(e){}return r};
var v391Tick=bqTick;bqTick=function(){var b0=null;try{b0=v391Live()}catch(e){}var ch=v391Tick.apply(this,arguments);
  try{if(b0&&b0.length&&!v391Live().length){var b=bqState(),k=v391Pick();if(!b.hold[k]){v391Draw(k);persist()}}}catch(e){}return ch};
btyHtml=function(){if(!S||!S.created)return '';try{if(typeof calmOn==="function"&&calmOn()&&calmDay()<3)return ''}catch(e){}
  var c='',b;try{b=bqState();var on=v391Live();c=on.length?on.map(function(k){return bqCard(k)}).join(""):bqCard(v391Pick())}catch(e){c=''}
  return c?'<section class="card panel bty v391bty"><div class="row" style="justify-content:space-between"><h3 class="label">Bounty</h3><span class="note mono">'+(b.rr<BQRR?(BQRR-b.rr)+' reroll'+(BQRR-b.rr===1?'':'s')+' left today':'Rerolls: '+BQCOST+' coins')+'</span></div><div class="bty-grid v391one">'+c+'</div></section>':''};
htabCss("qb-v391-css",".bty-grid.v391one{grid-template-columns:1fr!important}.v67g .v368ch{margin:2px 0 12px;cursor:pointer;aspect-ratio:auto;min-height:108px;min-width:0;width:auto}.v67g .v368ch .v391left{opacity:.8}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV391={pick:v391Pick,live:v391Live,ch:v391Ch};
