/* ---------- Cal 2026-12-05 (screenshot of the Papercut Forest preview): "Make the character and the pet a bit smaller so we can see more
   of the banner" ----------
   The two banner windows (Preview in the Shop, 29zz_v270.js; Your banner in the Owned tab and the Closet, 29zz_v297.js) drew the card's
   character at 240 px on a 260 px card, so the figure and the companion beside it hid most of the picture. They now draw at V335H (about
   a quarter smaller; the companion follows, its size comes from the same number). The card's own size and every other card (Profile,
   Town Hall posts, the player card window) are unchanged. Declared in a file of its own; 29zz_v270.js and 29zz_v297.js read it when a
   window opens, after every file has loaded. */
var V335H=185;
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV335={h:function(){return V335H}};
