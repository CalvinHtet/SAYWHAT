/* ---------- Cal 2026-12-01 (UI pass): the player info strip is the Board's alone ----------
   Cal: "there are lots of other sub menus where the old layout of the small buttons and sigil are there when they dont need to be. Such as
   the training tab can do without the profile banner, coins, plus button, sigil, message icon, or scratch card icon", and the scratch card,
   the Lounge, the building and room views each without it.
   The strip (your card, coins, +, sigil, mail, goals) is drawn on the Board only. Every other screen starts with its own top: its Return
   button and its own title or space (the Loft keeps its coins in its own corner, the Shop and the Pet Store theirs). */
var v266Strip=stripHtml;stripHtml=function(){try{if(typeof view!=="undefined"&&view!=="board")return ""}catch(e){}return v266Strip.apply(this,arguments)};
htabCss("qb-v266-css","body:not(:has(.strip)) .zx-coins{display:none!important}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV266={};
