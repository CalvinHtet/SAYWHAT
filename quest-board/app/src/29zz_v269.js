/* ---------- Cal 2026-12-01 (UI pass): the player card screen ----------
   Cal: "clicking the profile picture should take you to the screen that you get to after you click on the profile button again ... In this
   profile card screen where you can currently choose the face, I want there to only have a button for Change Banner and Closet and Saved Looks
   that are side by side by side, and then Post My Card button on the bottom. Remove the version number from this card." And: "In the player
   card screen, remove the faces. i want these faces to all by purchasable in the stylist shop."
   - The card, then one row of three: Change banner, Closet, Saved looks; then Post my card on its own, full width, when posting is on.
   - No Face row (faces move to the Stylist), no Profile button (the profile screen is going), no version line. */
var v269Open=pcOpen;pcOpen=function(){var r=v269Open.apply(this,arguments);
  try{var m=document.querySelector("#layer .pcm");if(!m)return r;[].forEach.call(m.querySelectorAll(".pc-faces,.v238ver,.pc-row [data-act='char']"),function(e){e.remove()});
    var row=m.querySelector(".pc-row");if(row&&!row.classList.contains("v269row")){row.classList.add("v269row");var post=row.querySelector("[data-act='pcpost']"),bg=row.querySelector("[data-act='pcbgs']"),lk=row.querySelector(".v242btn");
      if(lk)lk.textContent="Saved looks";var cl=document.createElement("button");cl.type="button";cl.className="btn ghost v269cl";cl.setAttribute("data-v269","closet");cl.textContent="Closet";
      row.innerHTML="";[bg,cl,lk].forEach(function(b){if(b)row.appendChild(b)});if(post){post.classList.add("v269post");row.insertAdjacentElement("afterend",post)}}}catch(e){}return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-v269="closet"]');if(!b)return;e.preventDefault();e.stopPropagation();
  try{closeModals()}catch(x){}view="shop";window._qsSeen=1;try{shubGo("closet")}catch(x){}render();window.scrollTo(0,0)},true);
htabCss("qb-v269-css","#layer .pcm .v269row{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}#layer .pcm .v269row .btn{min-width:0;padding-left:6px;padding-right:6px;font-size:13px;white-space:normal;line-height:1.15}"
  +"#layer .pcm .v269post{display:block;width:100%;margin-top:10px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV269={};
