/* ---------- Cal 2026-11-30: "The edit button doesn't work and freezes the game" (a workout's exercise screen) ----------
   The ✎ Edit on a workout's exercise screen (29zz_v136.js) opens a window (modal(), z-index 30) while the workout screen (.coachscr,
   z-index 40) is up, so the window opened behind it, unseen and out of reach, and the tap seemed to do nothing. Any window opened over
   the workout screen now sits above it. */
htabCss("qb-v235-css","#layer .coachscr ~ .modal{z-index:45}"
  /* QA MED 1: the toasts ("Saved", "Back to ...") are shown over a workout too. They are plain text and never take a tap (QA 11-30:
     on top, a toast ate the tap meant for Next or Keep going under it for about 1.7 s) */
  +"#layer .coachscr ~ .pop,.coachscr ~ .pop,body:has(.coachscr) .pop{z-index:46}"
  +".pop{pointer-events:none}"
  +"#layer .modal.v235hold{display:none!important}");
/* QA MED 2: windows that open by themselves (a story beat's offer, a brand splash, the daily trial, a friend's visit, the day turning,
   an area opening, the held rewards, the style week, the drop ask, the ally scenes, the v219 reminders) each wait while a window is open
   ("#layer .modal"), but not while a workout is up; with the window now on top (above), Sable's side-quest offer opened over every
   workout a second in. While a workout is up, an empty hidden window holds them all back; it goes when the workout closes, and they
   come on their next check. The workout itself never looks for windows (coachClick), so it runs as before. */
function v235Hold(){try{var L=document.getElementById("layer");if(!L)return;var c=L.querySelector(".coachscr"),h=L.querySelector(".modal.v235hold");
  if(c&&!h){h=document.createElement("div");h.className="modal v235hold";h.setAttribute("aria-hidden","true");L.appendChild(h)}else if(!c&&h)h.remove()}catch(e){}}
(function(){var go=function(){var L=document.getElementById("layer");if(!L){setTimeout(go,200);return}new MutationObserver(function(){v235Hold()}).observe(L,{childList:true});v235Hold()};go()})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV235={hold:function(){return !!document.querySelector('#layer .modal.v235hold')},start:function(){var b=document.querySelector('[data-act="wkplan"]');if(b){b.click();return b.dataset.v}return null}};
