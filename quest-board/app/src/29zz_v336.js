/* ---------- Cal 2026-12-05: "there is still no exit X button on the letters page. Review every menu and make sure we can exit out of it" ----------
   LEAD's audit (every tab, every Shop screen, every window, iPhone insets 59/34 at 390, 375 and 320): the letters all pass (the X is on top
   and stays while you scroll, in Chromium and WebKit). What failed is the exits that sit under the iPhone's status bar, where iOS takes the tap
   (QA's root cause in 29zz_v233.js):
   - The workout screen (Training, a plan): its X and "See full workout" were 14 px from the top, under the status bar, and scrolled away with
     the page; the screen covers the tab bar, so the X is the only way out. The top row now starts below the status bar and stays on top while
     you scroll.
   - The Full workout list had no X at all, only "Back to card" (also under the status bar). It gets the same X, closing the workout screen.
   - The Pet Store's Return (with a companion or still choosing one) sat 35 px from the top, on the hero card. It moves below the status bar.
   No change where there is no inset (desktop, Android without a notch): every max() keeps the old spacing. */
var v336Full=coachFull;coachFull=function(){var r=v336Full.apply(this,arguments);
  try{var t=CSCR&&CSCR.querySelector(".ctop");if(t&&!t.querySelector('[data-ca="x"]'))t.insertAdjacentHTML("beforeend",'<button class="btn ghost csm" data-ca="x" aria-label="Close">&times;</button>')}catch(e){}return r};
/* the top row's own background reaches up behind the status bar, so nothing scrolled shows through above it */
htabCss("qb-v336-css",".coachscr .cinner{padding-top:0}"
  +".coachscr .ctop{position:sticky;top:0;z-index:6;margin:0 -16px;padding:max(14px,calc(env(safe-area-inset-top,0px) + 6px)) 16px 8px;background:rgba(14,12,28,.94);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-radius:0 0 14px 14px}"
  +".qshop.shub-pets .p2top{top:max(8px,calc(env(safe-area-inset-top,0px) - 18px))}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV336={full:function(){return coachFull()}};
