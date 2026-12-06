/* ---------- Cal 2026-12-05: level-up pictures for every piece, one Acc box per piece, the Game Room earns nothing ----------
   1. "For leveling up card, I want to see what the chain drop and tide lines are by providing a small icon such as the new highlights so we
      can see what has unlocked. Can merge similar items into one line such as the highlights." The level crate's line (lvCrate,
      30_app_b.js) is a plain reward row; 29zz_v308.js only looked at the unlock rows (.v79u), so a crate never got its picture. Every
      "Level crate: <piece> (in your Closet)" row in the window is now folded into one: "Level crates: A, B (in your Closet)" with each
      piece's picture under it. A crate that paid coins or a stat point keeps its own line. A level-up shown later from the queue
      (29zz_v136.js) is painted too: the window is checked while it is open, not only when levelUp is called.
   2. "For the closet equip slots, It is confusing because there are glasses that fill into both slots. If I put glasses into one slot, the
      other slot should be empty." 29zz_v311.js took the doubled Acc box away; it now stays as an empty Acc box (+), so the row keeps its
      shape and you can see there is room for a second accessory.
   3. "The Game room is earning income and it should not. The Loft is personal stuff that adds increase to experience and maybe some coin
      gain. But the passive money comes from the next 2 buildings we unlock." Game nights (29zz_v309.js) are switched off: no rate, no
      panel, no Collect. The service setup stays gone. Its "How it works" says what it does now: upgrades add games and raise the Room
      bonus (XP on every quest). Coins already collected stay yours. */
/* 1 */
var V321CRATE=/^Level crate: (.+?) \(in your Closet\)$/;
function v321Item(name){try{return SHOP.filter(function(x){return x[2]===name&&x[6]&&(x[6].icon||x[6].gar||x[6].swatch)})[0]||null}catch(e){return null}}
function v321Paint(){try{var ok=document.getElementById("lvok");if(!ok||!ok.parentNode)return;var box=ok.parentNode;
    var rows=[].slice.call(box.querySelectorAll(".reward")).filter(function(r){var sp=r.querySelector("span");return sp&&!r.classList.contains("v321m")&&V321CRATE.test(sp.textContent.trim())});
    if(!rows.length)return;var head=box.querySelector(".reward.v321m"),names=head?JSON.parse(head.getAttribute("data-v321")||"[]"):[];
    rows.forEach(function(r){names.push(r.querySelector("span").textContent.trim().match(V321CRATE)[1])});
    if(!head){head=rows.shift();head.classList.add("v321m")}rows.forEach(function(r){r.remove()});
    head.setAttribute("data-v321",JSON.stringify(names));var ic=head.querySelector(".v308ic");if(ic)ic.remove();
    head.querySelector("span").textContent=(names.length>1?"Level crates: ":"Level crate: ")+names.join(", ")+" (in your Closet)";head.classList.add("v308d");
    var ids=names.map(v321Item).filter(Boolean).map(function(x){return x[0]});if(ids.length&&typeof v308Strip==="function"){var h=v308Strip({ids:ids});if(h)head.insertAdjacentHTML("beforeend",h)}}catch(e){}}
var v321Lv=levelUp;levelUp=function(){var r=v321Lv.apply(this,arguments);v321Paint();return r};
setInterval(function(){if(document.getElementById("lvok"))v321Paint()},500);
/* 2 */
v295SlotList=function(mine){var L=v311Slots.apply(this,arguments);
  try{var shown={};L.forEach(function(s){if(s.it&&s.k!=="acc1"&&s.k!=="acc2")shown[s.it[0]]=1});
    return L.map(function(s){return (s.k==="acc1"||s.k==="acc2")&&s.it&&shown[s.it[0]]?Object.assign({},s,{it:null,sub:""}):s})}catch(e){return L}};
/* 3 */
try{ECON.gameDay.base=0;ECON.gameDay.full=0}catch(e){}
v309Put=function(){};
try{Object.keys(ROOMHELP).forEach(function(k){var h=ROOMHELP[k];if(!h||h.t!=="The Game Room is open")return;
    h.pts=[["Make it fun","Upgrades add games and places to sit."],["Rested people level faster","Every upgrade adds to the Room bonus: up to "+ECON.roomBonus+"% more XP on every quest."],
      ["Your allies unwind here","They come by to play when they are not out on a job."]]})}catch(e){}
htabCss("qb-v321-css",".reward.v321m .v308ic{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV321={paint:v321Paint,item:function(n){var x=v321Item(n);return x?x[0]:null},slots:function(){return v295SlotList(v295Mine()).map(function(s){return s.k+":"+(s.it?s.it[0]:"")})},
  rows:function(){var ok=document.getElementById("lvok");return ok?[].slice.call(ok.parentNode.querySelectorAll(".reward")).map(function(r){return r.querySelector("span").textContent+"|"+r.querySelectorAll(".v308t").length}):null}};
