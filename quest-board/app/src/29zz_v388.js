/* ---------- Cal 2026-12-08 (via APPROVALS): the Veil's "+1 crawl a day" made real; ally lines ----------
   Rafe's third hunt ends with the Veil of the Thousand Doors (r2_veil, ECON.relicBuff crawl:1). Its "+1 crawl a day" did nothing since
   29zz_v215.js (2 crawls a day for each teammate) replaced the day's total. Cal: keep it and make it real: while the Veil is owned,
   Rafe can go on 3 crawls a day (2 + the relic's crawl), and the day's total grows by the same one.
   - Only Rafe, and only while he is on the team. Every other ally keeps 2.
   - The relic's line reads "Rafe can crawl 3 times a day" (the player has finished his hunt, so nothing is given away).
   - Economy: one more crawl a day once the third hunt is done (level 28 on, 29zz_v379.js). At 28 a player has 4 to 6 allies, so 8 to 12
     crawls a day; one more is a mid-level haul (ECONOMY.md: Clocktower 85-205, Mines 110-265, before buffs), about 100 to 170 coins a
     day as LEAD estimated for Cal: 8 to 12% more crawl coins, small next to the day's quests.
   Also Cal's answers on the rescue lines (12-08):
   - "How they joined" for Rafe, Nova and Theo after a rescue (V379HOW): "No, remove this." Their ally window and New ally window show no
     such line (an empty line is hidden). A player who met them the old way keeps the old line.
   - Nova's "Are you the owner?": reworded to make sense after the rescue (her mall scene waits for it).
   - Rafe's first hunt opens with the spec's line, "You got me out of one hole. Let me show you a better one." It fits: he was rescued from
     the Cellar, and the hunt is a drowned temple. The old "That sunken temple I keep talking about?" assumed the bar, which may not be open.
   - Rafe's rescue picture: Cal wants a cellar scene. ROOMS paints ui_rescue_<id>.webp (720x400, Rafe first); the Rescued window uses it
     when it is there, and the card picture as before when not. His bar card ui_team_rafe.webp stays for everything else. */
function v388Extra(k){try{if(k&&k!=="t:rafe")return 0;if(!(typeof teamHas==="function"&&teamHas("rafe")))return 0;return Math.max(0,+r2Sum("crawl")||0)}catch(e){return 0}}
function v388Cap(k){return V215PER+v388Extra(k)}
var v388Per=dngPerDay;dngPerDay=function(){return v388Per.apply(this,arguments)+v388Extra()};
/* 29zz_v215.js's filter drops anyone at 2; Rafe with the Veil comes back until his third */
var v388Free=v210Free;v210Free=function(){var L=v388Free.apply(this,arguments);
  try{var x=v388Extra("t:rafe");if(x>0&&L.indexOf("t:rafe")<0&&v215Used("t:rafe")<v388Cap("t:rafe")){
      var all=v215Free.apply(this,arguments);if(all.indexOf("t:rafe")>=0)L=L.concat(["t:rafe"])}}catch(e){}return L};
var v388Txt=r2BuffTxt;r2BuffTxt=function(id){var s=v388Txt.apply(this,arguments);
  try{var b=(ECON.relicBuff||{})[id]||{};if(b.crawl)s=s.replace(/\+\d+ crawl a day/,"Rafe can crawl "+(V215PER+b.crawl)+" times a day")}catch(e){}return s};
/* the Rescued window's picture: the rescue still when ROOMS has painted one */
var v388Pic=v379Pic;v379Pic=function(id,cls){try{if(/\bv379art\b/.test(cls||"")){var n="ui_rescue_"+id+".webp",u=typeof v366Url==="function"?v366Url(n):(window.QBART&&QBART[n]);
      if(u)return '<img class="'+cls+' v388res" src="'+esc(u)+'" alt="">'}}catch(e){}return v388Pic.apply(this,arguments)};
/* the hunts' reward lines were written at load, before the wrap above */
try{SIDEQ.forEach(function(q){if(!q.hunt)return;var h=RFHUNT[q.hunt-1],r=h&&r2Of(h.relic);if(r)q.reward=r.name+": "+r2BuffTxt(h.relic)})}catch(e){}
/* no "how they joined" after a rescue */
try{["rafe","nova","theo"].forEach(function(id){var T=TEAM[id];if(!T)return;var d=Object.getOwnPropertyDescriptor(T,"how")||{},g=d.get,v=d.value;
    Object.defineProperty(T,"how",{configurable:true,enumerable:true,get:function(){try{if(v379St().res[id])return ""}catch(e){}return g?g.call(T):v}})})}catch(e){}
htabCss("qb-v388-css",".tmj p.note:empty{display:none}");
/* Nova after her rescue */
try{var v388N=v379Step("nova");if(v388N&&v388N.scene)v388N.scene.lines=["Nova is outside your clothing store, ring light clipped to her phone, already rolling.",
  "\"You pulled me out of that arcade, and you own this place too? My followers keep asking where I shop. Could I film here every week?\""]}catch(e){}
/* Rafe's first hunt */
try{if(RFHUNT[0])RFHUNT[0].ask=["\"You got me out of one hole. Let me show you a better one.\"","\"There's a drowned temple off the Coral Reach, and I found the way in. There's a crown at the bottom.\"",
  "\"I need someone who can keep up. Show me you can. A picture of you outside, moving. A walk counts.\""]}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV388={extra:v388Extra,cap:v388Cap,free:function(){return v210Free()},perDay:function(){return dngPerDay()},txt:function(id){return r2BuffTxt(id)},hunt:function(k){var q=SIDEQ.filter(function(x){return x.hunt===k})[0];return q?{reward:q.reward,ask:q.ask}:null},nova:function(){var s=v379Step("nova");return s&&s.scene?s.scene.lines:null}};
