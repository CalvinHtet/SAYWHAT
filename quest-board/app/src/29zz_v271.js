/* ---------- Cal 2026-12-01 (UI pass): the clock tower chapter is each player's own ----------
   Cal: "For the clocktower quest, make this a quest that anybody can do and is not tied to a global save file. So even if I pass this quest and
   claim the prize, other players can still complete the quest next month if they have not finished it. Provide a countdown timer in the goals
   tab to indicate how much time is left until the quest expires."
   - A chapter moved on for everyone once anyone in the town cleared it (29zz_v174.js v74Anyone read the town's worlds). Now only your own clear
     moves your story on: a player who has not cleared a chapter gets it again next month (told a little differently, as before), whoever
     else finished it.
   - The Goals row says how long is left this month ("12d 5h left", then hours and minutes on the last day). */
v74Anyone=function(m){try{return !!v74St().done[m]}catch(e){return false}};
function v271Left(){var n=new Date(),end=new Date(n.getFullYear(),n.getMonth()+1,1,0,0,0),ms=Math.max(0,end-n),d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),mi=Math.floor(ms%36e5/6e4);
  return d>0?d+"d "+h+"h left":h>0?h+"h "+mi+"m left":mi+"m left"}
var v271Goals=v67Goals;v67Goals=function(){var G=v271Goals.apply(this,arguments);try{(G.list||[]).forEach(function(r){if(r&&r.k==="ch"&&!r.done&&!r.ready&&r.s&&r.s.indexOf(" left")<0)r.s+=" · "+v271Left()})}catch(e){}return G};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV271={left:v271Left};
