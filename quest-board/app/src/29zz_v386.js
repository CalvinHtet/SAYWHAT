/* ---------- QA 8661bea7 NOTE (12-08): the win window shows its dungeon again ----------
   With all 8 allies' win pictures painted (29zz_v371.js, Cal 12-07), every won crawl showed the same lounge couch, and the 12 new dungeon
   win scenes (ROOMS, spec 2026-12-08) were only seen in the party picker. The ally's picture stays exactly as Cal asked; the window
   behind it is now that dungeon's win scene, darkened so the pictures stay in front. No extra height. Without the scene's art, the
   window keeps its colour as before. */
var v386Scene=v284Scene;v284Scene=function(d,party,win,hurt){var h=v386Scene.apply(this,arguments);
  try{if(win&&d&&h.indexOf('<div class="v371win')===0){var art=v284Art("crawl_"+d.id+"_win");
      if(art)h=h.replace('style="','style="background:linear-gradient(180deg,rgba(12,10,20,.35),rgba(12,10,20,.78)),url(&quot;'+esc(art)+'&quot;) center/cover no-repeat;')
        .replace('<div class="v371win','<div class="v371win v386bg')}}catch(e){}
  return h};
htabCss("qb-v386-css",".v386bg{box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}");
