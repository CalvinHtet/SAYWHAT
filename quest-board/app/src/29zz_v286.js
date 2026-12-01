/* ---------- Cal 2026-12-01 (UI pass), QA's note: the effects that drew on the profile ----------
   The profile screen is gone (29zz_v273.js); its level card lives on as the sigil screen, which keeps the classes those effects draw on
   (.hero, .ring, .hero .xp). Checked 12-01: Scan sweep, Ring afterglow, Level halo and Glowing text all show there. Their lines in the
   Shop's Interface now say "On your sigil screen". Holo shimmer and Stat bar shimmer stay unlisted (29zz_v161.js V61DEAD). */
(function(){try{Object.keys(V61FXD).forEach(function(k){V61FXD[k]=String(V61FXD[k]).replace(/^On your profile:/,"On your sigil screen:")})}catch(e){}})();
