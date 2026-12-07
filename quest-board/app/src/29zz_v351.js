/* ---------- Cal 2026-12-07: a card posted to the Town board keeps its face ----------
   Cal (screenshot of the Town board): "I have a crying expression but when I post it to the board, it defaults to the smiling normal
   default expression. Fix this so it reflects my profile banner properly."
   A card post carries a snapshot of the card (29zz_v152.js pcSnap: banner, rank, class, pose, level, companion), but not its face
   (29zz_v247.js card.face), so the post drew the default face. The snapshot now keeps the face too; pcSafe (29zz_v247.js) already lets
   a known face through when the post is drawn, for your own posts and other players'. Posts made before this have no face saved and stay
   on the default face. */
var v351Snap=pcSnap;pcSnap=function(){var s=v351Snap.apply(this,arguments);try{var f=pcMine().face;if(s&&typeof v247Ok==="function"&&v247Ok(f))s.face=f}catch(e){}return s};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV351={snap:function(){return pcSnap()},
  draw:function(from,snap){var q=pcOfPost({from:from==="me"?MYUID:from,name:"X",t:Date.now(),text:PCTXT,look:lookOf(),snap:snap});return {face:q.card&&q.card.face,html:pcHtml(q,200)}}};
