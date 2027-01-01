/* ---------- LEAD 2026-12-31: your pet hops again when you finish a chore ----------
   ifOnDone (16_interface.js) makes the pet hop, but it still asks for ".hero .pet", the picture the Board had before the player card
   (29zz_v152.js). On the card the pet is img.fsh-pet, so since then a finished chore never moved it.
   - Two quick hops right after the tick, on the Board's header card. A moving aura (the canvas of 29zz_v306.js beside it) hops along.
   - Battery saver and reduced motion: it stays still, as before. */
var V426MS=760;
(function(){var st=document.createElement("style");st.textContent="@keyframes v426hop{0%,46%,100%{translate:0 0;scale:1 1}8%{scale:1.06 .92}24%{translate:0 -15px;scale:.97 1.05}52%{scale:1.05 .94}70%{translate:0 -8px;scale:.99 1.02}92%{translate:0 0;scale:1.02 .98}}"
  +".v426on .fsh-pet,.v426on .v306cv{animation:v426hop "+V426MS+"ms ease-in-out both;transform-origin:50% 100%}";document.head.appendChild(st)})();
function v426Hop(){try{if(v306Off())return 0;var n=0;[].forEach.call(document.querySelectorAll(".avbtn .pc-fig,.pcard .pc-fig"),function(f){if(!f.offsetParent||!f.querySelector("img.fsh-pet")||f.closest(".modal,.sheet,[role=dialog]"))return;
    f.classList.remove("v426on");void f.offsetWidth;f.classList.add("v426on");n++;clearTimeout(f._v426);f._v426=setTimeout(function(){f.classList.remove("v426on")},V426MS+60)});return n}catch(e){return 0}}
var v426Done=ifOnDone;ifOnDone=function(){var r=v426Done.apply(this,arguments);setTimeout(v426Hop,90);return r};
