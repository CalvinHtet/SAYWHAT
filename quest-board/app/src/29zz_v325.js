/* ---------- 2026-12-05: QA's three LOWs on Cal's 12-05 batch ----------
   1. The level-up crate's picture (29zz_v321.js) was found by the piece's name, and four names belong to two pieces each (Retro
      Runners, Layered Chrome Chains, Satin Tube Top, Cropped Puffer), so a crate of the second showed the first. The crate now
      remembers the id it gave; a crate shown later (after a reload) picks the copy you own.
   2. The no-photo words (29zz_v322.js) took the camera off real chores: "Delete old junk from the garage", "Fix the sleep mask strap".
      "delete" now counts only for screen things (apps, photos, emails, files, accounts...), and "sleep" only for sleeping itself
      (get more sleep, sleep by 11, 8 hours of sleep), not things that are named after it.
   3. (15_shop.js) a basic cut whose label already ends in "Cut" (Wolf Cut, Buzz Cut) is not sold as "Wolf Cut Cut". */
/* 1 */
var V325GOT={};
var v325Crate=lvCrate;lvCrate=function(){var before={};try{Object.keys(S.owned||{}).forEach(function(k){if(S.owned[k])before[k]=1})}catch(e){}
  var r=v325Crate.apply(this,arguments);
  try{Object.keys(S.owned||{}).forEach(function(k){if(S.owned[k]&&!before[k]){var x=SHOP.filter(function(y){return y[0]===k})[0];if(x)V325GOT[x[2]]=k}})}catch(e){}return r};
var v325Item=v321Item;v321Item=function(name){try{var L=SHOP.filter(function(x){return x[2]===name}),B=L.filter(function(x){return x[6]&&x[6].b});if(B.length)L=B;/* a crate gives brand pieces and basics only */if(L.length<2)return L[0]||null;
    var got=V325GOT[name];return L.filter(function(x){return x[0]===got})[0]||L.filter(function(x){return S.owned&&S.owned[x[0]]})[0]||L[0]}catch(e){return v325Item.apply(this,arguments)}};
/* 1b. (found cutting v2.42) v321Item only took pieces with an icon, a garment or a swatch, so a crate's hair, dye, eyes or face
   (Cry, Wolf Cut...) had no picture. v308Strip draws any Shop piece (qsThumb), so the name alone picks it; faces are hydrated as
   29zz_v308.js does. */
var v325Paint=v321Paint;v321Paint=function(){var r=v325Paint.apply(this,arguments);try{[].forEach.call(document.querySelectorAll(".reward.v321m img.calp"),function(im){calHyd(im)})}catch(e){}return r};
/* 2 */
V322NOWORD=/\b(unfollow\w*|unsubscrib\w*|delete\b(?=.*\b(apps?|photos?|pictures?|pics|emails?|e-mails?|files?|accounts?|messages?|texts?|contacts?|screenshots?|downloads?|posts?|tabs?|bookmarks?|notifications?)\b)|apps?|settings?|passwords?|journal\w*|meditat\w*|(get|got|more|enough|extra) (some |more |enough )?sleep|sleep (by|before|at|early|in|\d)|\d+ ?(h|hrs?|hours?) (of )?sleep|bed ?time|go to bed|screen ?time|social media|log ?out|uninstall\w*)\b/i;
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV325={item:function(n){var x=v321Item(n);return x?x[0]:null},strip:function(n){var x=v321Item(n);return x?v308Strip({ids:[x[0]]}):""},stripId:function(id){return v308Strip({ids:[id]})},pool:function(){return freePool({slots:/^a_/,brands:"all",basics:true}).map(function(x){return x[0]})},got:V325GOT,noword:function(t){return V322NOWORD.test(t)}};
