/* ---------- QA LOW (12-01, on the Pet Store pass): the Shop's try-on card clears a phone's notch ----------
   The character card (and the pet's, 29zz_v255.js) sticks at top: 6px (29zz_v181.js). With viewport-fit=cover, as the game runs when
   added to the home screen, 6px is under the notch or the status bar. It now sticks 6px below the safe area, and the category tabs under
   it (v81Stick) follow the card's real top instead of assuming 6px. */
htabCss("qb-v257-css","@media (max-width:640px){.qs-mirror.v60m{top:calc(env(safe-area-inset-top,0px) + 6px)!important}}");
v81Stick=function(){try{var n=document.querySelector(".qshop .v81cats");if(!n)return;var m=document.querySelector(".qs-mirror.v60m");if(!m){var m2=document.querySelector(".qshop .qs-mirror");if(m2&&getComputedStyle(m2).position==="sticky")m=m2}
    var top=6;if(m&&window.innerWidth<=640){var t=parseFloat(getComputedStyle(m).top);top=Math.round((isNaN(t)?6:t)+m.offsetHeight+6)}n.style.top=top+"px"}catch(e){}};
