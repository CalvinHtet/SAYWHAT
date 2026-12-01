/* ---------- Cal 2026-12-01: a "!" on the Town tab when someone posts ----------
   Cal: "whenever someone posts something in the town hall, I want there to be an exclamation point on the tab to show ppl there is
   something to check out".
   - Until now the Town tab carried a small red count of new posts (29g_town.js townBadge). It now carries the same bouncing "!" as The Loft
     and the Shop (29o_alerts.js), lit while another player has posted since the newest post you saw. The board is checked every minute
     while you are elsewhere, as before. Your own posts and reactions do not light it.
   - Inside Town, on the Chat or Players tab, the "!" sits on the Posts tab instead; opening Posts marks them seen. */
function v253New(){try{if(!SOC||!SOC.posts||!S||!S.created)return 0;var seen=socState().boardT||0;return SOC.posts.filter(function(p){return p&&p.from!==MYUID&&(p.t||0)>seen}).length}catch(e){return 0}}
var v253Tabs=alTabs;alTabs=function(){var t=v253Tabs.apply(this,arguments);try{if(v253New()&&!(typeof areaGate==="function"&&areaGate("hall")))t.hall=1}catch(e){}return t};
/* the board on screen counts as seen (it was marked only when the board repainted itself, so leaving within 20 s kept the mark) */
function v253Seen(){try{if(typeof view==="undefined"||view!=="hall"||!document.getElementById("socnb")||document.hidden)return;var o=socState(),top=0;(SOC.posts||[]).forEach(function(p){if(p&&(p.t||0)>top)top=p.t});if(top>(o.boardT||0)){o.boardT=top;persist()}}catch(e){}}
function v253Paint(){try{v253Seen();var n=v253New(),pb=document.querySelector('.htab [data-t="posts"]');if(pb)alMark(pb,!!n&&!(typeof HTAB!=="undefined"&&HTAB.tab==="posts"&&document.getElementById("socnb")))}catch(e){}}
townBadge=function(){try{[].forEach.call(document.querySelectorAll(".nav .twbadge"),function(e){e.remove()});alPaint();v253Paint()}catch(e){}};
var v253Render=render;render=function(){var r=v253Render.apply(this,arguments);v253Paint();return r};
htabCss("qb-v253-css",".htab button .nbang{top:3px;right:10px;scale:.8;transform-origin:100% 0}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV253={n:v253New,paint:function(){townBadge()}};
