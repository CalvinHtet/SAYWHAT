/* ---------- Cal 2026-12-05: every window has its X, top right ----------
   Cal (the Inbox's Read tab, no X): "There's no exit button here. Fix this asap. And make sure all menus in the game have exit buttons on
   the top right."
   modal() (30_app_b.js) gives each window an X (.mx) as the card's first child. A window that redraws by swapping its card for a new one
   loses it: the Inbox on a tab switch and on Back from a letter (29zz_v203.js, 29x_inbox.js), and any other window built the same
   way. Now every window in the layer keeps an X: whenever the layer changes, a card without one gets it back, in the same place, with
   the same close (data-act="mclose", closed on the finger lifting: 29zz_v233.js). The one window with no X by design stays so: the class
   choice (pickModal, 10_app_a.js: the choice is required). A window can opt out with data-nox. */
function v323Fix(){try{var L=document.getElementById("layer");if(!L)return;[].forEach.call(L.children,function(m){if(!m.classList||!m.classList.contains("modal")||m.hasAttribute("data-nox"))return;
      var cd=m.firstElementChild;if(!cd||cd.classList.contains("pick")||cd.hasAttribute("data-nox"))return;
      for(var i=0;i<cd.children.length;i++){var c=cd.children[i];if(c.classList.contains("mx")||(c.tagName==="BUTTON"&&(c.getAttribute("aria-label")==="Close"||c.textContent==="✕")))return}
      var x=document.createElement("button");x.className="mx";x.setAttribute("data-act","mclose");x.setAttribute("aria-label","Close");x.textContent="✕";cd.insertBefore(x,cd.firstChild)})}catch(e){}}
(function v323Watch(){var L=document.getElementById("layer");if(!L||typeof MutationObserver!=="function"){setTimeout(v323Watch,500);return}
  var busy=0;new MutationObserver(function(){if(busy)return;busy=1;try{v323Fix()}finally{busy=0}}).observe(L,{childList:true,subtree:true});v323Fix()})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV323={fix:v323Fix};
